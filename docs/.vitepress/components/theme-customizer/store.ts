import { computed, reactive, ref } from 'vue';

import { setTokens } from '../../../../packages/commons/tokens/src';
import tokensCss from '../../../../packages/commons/tokens/src/styles/tokens.css?raw';

import { buildSyncProposal, type RelationSettings, type SyncProposal } from './sync';

export interface TokenEntry {
  name: string;
  labelZh: string;
  labelEn: string;
  defaultValue: string;
  group: string;
  isColor: boolean;
}

export interface TokenGroup {
  key: string;
  entries: TokenEntry[];
}

interface GroupRule {
  test: RegExp;
  key: string;
}

const GROUP_RULES: GroupRule[] = [
  { test: /^color-brand-/, key: 'brand' },
  { test: /^color-neutral-/, key: 'neutral' },
  { test: /^color-blue-/, key: 'blue' },
  { test: /^color-green-/, key: 'green' },
  { test: /^color-amber-/, key: 'amber' },
  { test: /^color-red-/, key: 'red' },
  { test: /^color-text-/, key: 'text' },
  { test: /^color-bg-/, key: 'background' },
  { test: /^color-border-/, key: 'border' },
  { test: /^color-action-/, key: 'action' },
  { test: /^color-state-/, key: 'state' },
  { test: /^color-scrollbar-|^color-code-bg$/, key: 'scrollbar' },
  { test: /^color-focus-ring$|^focus-ring-/, key: 'focus' },
  { test: /^color-media-|^media-/, key: 'media' },
  { test: /^space-/, key: 'space' },
  { test: /^radius-/, key: 'radius' },
  { test: /^font-|^line-height-|^letter-spacing-/, key: 'typography' },
  { test: /^icon-size-/, key: 'icon' },
  { test: /^control-height-|^row-height-/, key: 'density' },
  { test: /^shadow-|^gradient-shimmer$/, key: 'shadow' },
  { test: /^duration-|^ease-/, key: 'motion' },
  { test: /^z-/, key: 'z-index' },
  { test: /^popup-width-|^drawer-|^app-|^scrollbar-size$|^scrollbar-radius$/, key: 'component' },
];

const FALLBACK_GROUP: GroupRule = { test: /^/, key: 'other' };

const groupOf = (name: string): GroupRule => {
  const bare = name.replace(/^--uilo-/, '');
  return GROUP_RULES.find((rule) => rule.test.test(bare)) ?? FALLBACK_GROUP;
};

const readableLabel = (name: string): string =>
  name
    .replace(/^--uilo-/, '')
    .split('-')
    .map((word) => (/^\d+$/.test(word) ? word : word.charAt(0).toUpperCase() + word.slice(1)))
    .join(' ');

const parseTokens = (css: string): TokenEntry[] => {
  const block = /:root\s*\{([\s\S]*?)\n\}/.exec(css)?.[1] ?? '';
  const pattern = /\/\*\s*([\s\S]*?)\s*\*\/|(--uilo-[\w-]+)\s*:\s*([\s\S]*?);/g;
  const entries: TokenEntry[] = [];
  let pendingLabel = '';
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(block))) {
    if (match[1]) {
      const comment = match[1].replace(/\s+/g, ' ').trim();
      if (!/^(Primitive|Semantic|Component):/i.test(comment)) pendingLabel = comment;
      continue;
    }
    const name = match[2];
    const defaultValue = match[3].replace(/\s+/g, ' ').trim();
    const group = groupOf(name);
    entries.push({
      name,
      labelZh: pendingLabel || readableLabel(name),
      labelEn: readableLabel(name),
      defaultValue,
      group: group.key,
      isColor: name.startsWith('--uilo-color-'),
    });
    pendingLabel = '';
  }
  return entries;
};

export const tokens = parseTokens(tokensCss);
export const tokenNames = tokens.map((token) => token.name);
const tokenMap = new Map(tokens.map((token) => [token.name, token]));

export const isColorToken = (name: string): boolean => tokenMap.get(name)?.isColor ?? false;

export const resolveDefaultValue = (name: string): string => {
  let value = tokenMap.get(name)?.defaultValue ?? '';
  const seen = new Set<string>();
  while (/^var\(--[\w-]+\)$/.test(value)) {
    const target = value.slice(4, -1).trim();
    if (seen.has(target)) break;
    seen.add(target);
    value = tokenMap.get(target)?.defaultValue ?? '';
  }
  return value;
};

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

export const defaultHexValue = (name: string): string => {
  if (typeof document === 'undefined') return '#000000';
  const resolved = resolveDefaultValue(name);
  const cached = hexCache.get(resolved);
  if (cached) return cached;
  const next = cssToHex(resolved);
  hexCache.set(resolved, next);
  return next;
};

export const groups = computed<TokenGroup[]>(() => {
  const result: TokenGroup[] = [];
  const index = new Map<string, TokenGroup>();
  for (const token of tokens) {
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
export const overrides = reactive<Record<string, string>>({});
export const modifiedCount = computed(() => Object.keys(overrides).length);
export const pendingSync = ref<SyncProposal | null>(null);
// 内部联动关系：down 为上级影响下级，peer 为平级互影响，none 为不关联。
// 品牌是信息色与操作色的上级；同色阶、同尺寸档位默认平级。
export const relations: RelationSettings = {
  colorScale: 'peer',
  sizeScale: 'peer',
  brandInfo: 'down',
  brandAction: 'down',
};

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
  setTokens({ [name]: value ?? null });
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
    relations,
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
