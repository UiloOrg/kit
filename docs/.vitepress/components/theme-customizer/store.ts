import { computed, reactive, ref } from 'vue';

import { uiloConfig } from '../../../../packages/commons/config/src';
import {
  tokenMeta,
  type TokenGroupKey,
  type TokenMeta,
} from '../../../../packages/commons/tokens/src/token-meta';

import { themeRelations } from './relations';
import { buildSyncProposal, type SyncProposal } from './sync';

export type TokenEntry = TokenMeta;

export interface TokenGroup {
  key: TokenGroupKey;
  entries: TokenEntry[];
}

export const tokens: readonly TokenEntry[] = tokenMeta;
export const tokenNames = tokens.map((token) => token.name);
const tokenMap = new Map<string, TokenMeta>(tokens.map((token) => [token.name, token]));
const INTERNAL_TOKEN = /^--uilo-(unit|size-\d)/;

export const isColorToken = (name: string): boolean => tokenMap.get(name)?.isColor ?? false;

export const overrides = reactive<Record<string, string>>({});
export const pendingSync = ref<SyncProposal | null>(null);

const resolveValue = (name: string, useOverrides: boolean): string => {
  const lookup = (target: string): string =>
    (useOverrides ? overrides[target] : undefined) ?? tokenMap.get(target)?.defaultValue ?? '';
  let value = lookup(name);
  const seen = new Set<string>();
  while (/^var\(--[\w-]+\)$/.test(value)) {
    const target = value.slice(4, -1).trim();
    if (seen.has(target)) break;
    seen.add(target);
    value = lookup(target);
  }
  return value;
};

export const resolveDefaultValue = (name: string): string => resolveValue(name, false);

/** 解析当前表单中的有效值：显式覆盖优先，其次沿 var 引用继续查找覆盖。 */
export const resolveEffectiveValue = (name: string): string => resolveValue(name, true);

const hexCache = new Map<string, string>();

const cssToHex = (value: string): string => {
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  if (!context) return '#000000';
  context.fillStyle = value;
  context.fillRect(0, 0, 1, 1);
  const [red, green, blue] = context.getImageData(0, 0, 1, 1).data;
  return `#${[red, green, blue].map((channel) => channel.toString(16).padStart(2, '0')).join('')}`;
};

const hexOf = (value: string): string => {
  const cached = hexCache.get(value);
  if (cached) return cached;
  const next = cssToHex(value);
  hexCache.set(value, next);
  return next;
};

export const defaultHexValue = (name: string): string => {
  if (typeof document === 'undefined') return '#000000';
  return hexOf(resolveDefaultValue(name));
};

export const effectiveHexValue = (name: string): string => {
  if (typeof document === 'undefined') return '#000000';
  return hexOf(resolveEffectiveValue(name));
};

export const groups = computed<TokenGroup[]>(() => {
  const result: TokenGroup[] = [];
  const index = new Map<string, TokenGroup>();
  for (const token of tokens) {
    if (INTERNAL_TOKEN.test(token.name)) continue;
    let group = index.get(token.group);
    if (!group) {
      group = { key: token.group, entries: [] };
      index.set(token.group, group);
      result.push(group);
    }
    group.entries.push(token);
  }
  return result;
});

export const search = ref('');
export const panelOpen = ref(false);
export const globalMode = ref(false);
export const modifiedCount = computed(() => Object.keys(overrides).length);

export const filteredGroups = computed<TokenGroup[]>(() => {
  const keyword = search.value.trim().toLowerCase();
  if (!keyword) return groups.value;
  return groups.value
    .map((group) => ({
      ...group,
      entries: group.entries.filter(
        (token) =>
          token.name.toLowerCase().includes(keyword) ||
          token.labelZh.toLowerCase().includes(keyword) ||
          token.labelEn.toLowerCase().includes(keyword),
      ),
    }))
    .filter((group) => group.entries.length > 0);
});

const applyToken = (name: string, value: string | null | undefined): void => {
  if (typeof document === 'undefined') return;
  uiloConfig.set({ tokens: { [name]: value ?? null } });
};

export const setOverride = (name: string, value: string): void => {
  const next = value.trim();
  if (!next) {
    clearOverride(name);
    return;
  }
  overrides[name] = next;
  applyToken(name, next);
};

export const clearOverride = (name: string): void => {
  Reflect.deleteProperty(overrides, name);
  applyToken(name, null);
};

export const resetOverrides = (): void => {
  pendingSync.value = null;
  for (const name of Object.keys(overrides)) applyToken(name, null);
  for (const name of Object.keys(overrides)) Reflect.deleteProperty(overrides, name);
};

export const applyOverrides = (next: Record<string, string>): void => {
  resetOverrides();
  for (const [name, value] of Object.entries(next)) setOverride(name, value);
};

export const proposeSync = (name: string, value: string, locale: string): void => {
  pendingSync.value = buildSyncProposal(name, value, {
    all: tokens,
    resolve: resolveDefaultValue,
    resolveHex: defaultHexValue,
    isOverridden: (token) => Boolean(overrides[token]),
    relations: themeRelations,
    locale,
  });
};

export const dismissSync = (): void => {
  pendingSync.value = null;
};

export const applySync = (): void => {
  const proposal = pendingSync.value;
  if (!proposal) return;
  for (const candidate of proposal.candidates) {
    if (candidate.clear) clearOverride(candidate.name);
    else if (candidate.value) setOverride(candidate.name, candidate.value);
  }
  pendingSync.value = null;
};

export const exportPayload = (): string =>
  JSON.stringify({ version: 1, tokens: { ...overrides } }, null, 2);

export const parseImport = (input: string): Record<string, string> => {
  const data = JSON.parse(input) as unknown;
  const source =
    data && typeof data === 'object' && 'tokens' in data
      ? (data as { tokens?: unknown }).tokens
      : data;
  if (!source || typeof source !== 'object') throw new Error('invalid theme');
  const next: Record<string, string> = {};
  for (const [name, value] of Object.entries(source)) {
    if (name.startsWith('--uilo-') && typeof value === 'string' && value.trim()) {
      next[name] = value.trim();
    }
  }
  if (Object.keys(next).length === 0) throw new Error('empty theme');
  return next;
};

export const openPanel = (): void => {
  panelOpen.value = true;
};

export const closePanel = (): void => {
  panelOpen.value = false;
};
