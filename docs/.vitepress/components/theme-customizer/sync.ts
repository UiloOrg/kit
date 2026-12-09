import { actionColorLinks } from '../../../../packages/commons/tokens/src/token-meta';

export interface SyncToken {
  name: string;
  labelZh: string;
  defaultValue: string;
  isColor: boolean;
}

export interface SyncCandidate {
  name: string;
  value?: string;
  clear?: boolean;
}

export interface SyncProposal {
  source: string;
  sourceLabel: string;
  familyLabel: string;
  candidates: SyncCandidate[];
}

export type RelationMode = 'down' | 'peer' | 'none';
export type ScaleMode = 'peer' | 'none';

export interface RelationSettings {
  colorScale: ScaleMode;
  sizeScale: ScaleMode;
  brandInfo: RelationMode;
  brandAction: RelationMode;
}

const ACTION_FAMILY = 'color-action';
const BRAND_LIGHTNESS: Record<number, number> = {
  100: 0.95,
  200: 0.9,
  300: 0.82,
  400: 0.73,
  500: 0.67,
  600: 0.62,
  700: 0.54,
  800: 0.46,
  900: 0.33,
};
const ACTION_LINK_BY_CHILD = new Map<string, (typeof actionColorLinks)[number]>(
  actionColorLinks.map((link) => [link.child, link]),
);

const COLOR_FAMILY = /^--uilo-color-(brand|neutral|blue|green|amber|red)-(\d+)$/;
const NUMERIC_SIZE_FAMILY = /^--uilo-(space|font-size|icon-size)-(\d+)$/;
const NAMED_SIZE_FAMILY =
  /^--uilo-(radius|control-height|row-height|popup-width|drawer-width|drawer-height|media-control-size|border-width|pixel-offset)(?:-([\w-]+))?$/;
const SIZE_TOKEN_FAMILY =
  /^--uilo-(space|font-size|icon-size|radius|control-height|row-height|popup-width|drawer-width|drawer-height|scrollbar-size|scrollbar-radius|focus-ring-width|focus-ring-offset|media-control-size|media-dot-size|media-image-max-width|app-header-height|app-footer-height|app-aside-width|app-aside-collapsed-width|letter-spacing|border-width|pixel-offset)(?:-[\w-]+)?$/;
const UNITLESS_NUMBER_FAMILY = /^--uilo-(line-height|font-weight)(?:-[\w-]+)?$/;
const SKIP_SIZE_NAMES = new Set(['--uilo-radius-full']);

const FAMILY_LABEL: Record<string, { 'zh-CN': string; 'en-US': string }> = {
  'color-brand': { 'zh-CN': '品牌色阶', 'en-US': 'brand scale' },
  'color-neutral': { 'zh-CN': '中性色阶', 'en-US': 'neutral scale' },
  'color-blue': { 'zh-CN': '信息色阶', 'en-US': 'info scale' },
  'color-green': { 'zh-CN': '成功色阶', 'en-US': 'success scale' },
  'color-amber': { 'zh-CN': '警告色阶', 'en-US': 'warning scale' },
  'color-red': { 'zh-CN': '危险色阶', 'en-US': 'danger scale' },
  'color-action': { 'zh-CN': '操作色', 'en-US': 'action colors' },
  aliases: { 'zh-CN': '语义别名', 'en-US': 'semantic aliases' },
  space: { 'zh-CN': '间距', 'en-US': 'spacing' },
  'font-size': { 'zh-CN': '字号', 'en-US': 'font size' },
  'icon-size': { 'zh-CN': '图标尺寸', 'en-US': 'icon size' },
  radius: { 'zh-CN': '圆角', 'en-US': 'radius' },
  'control-height': { 'zh-CN': '控件高度', 'en-US': 'control height' },
  'row-height': { 'zh-CN': '行高', 'en-US': 'row height' },
  'border-width': { 'zh-CN': '边框宽度', 'en-US': 'border width' },
  'pixel-offset': { 'zh-CN': '像素对齐', 'en-US': 'pixel alignment' },
  'popup-width': { 'zh-CN': '浮层宽度', 'en-US': 'popup width' },
  'drawer-width': { 'zh-CN': '抽屉宽度', 'en-US': 'drawer width' },
  'drawer-height': { 'zh-CN': '抽屉高度', 'en-US': 'drawer height' },
  'media-control-size': { 'zh-CN': '媒体控件尺寸', 'en-US': 'media control size' },
};

interface SyncContext {
  all: SyncToken[];
  resolve: (name: string) => string;
  resolveHex: (name: string) => string;
  isOverridden: (name: string) => boolean;
  relations: RelationSettings;
  locale: string;
}

interface Rgb {
  r: number;
  g: number;
  b: number;
}

interface Hsl {
  h: number;
  s: number;
  l: number;
}

const hexToRgb = (value: string): Rgb | null => {
  let hex = value.trim().replace(/^#/, '');
  if (hex.length === 3)
    hex = hex
      .split('')
      .map((char) => char + char)
      .join('');
  if (!/^[0-9a-f]{6}$/i.test(hex)) return null;
  return {
    r: Number.parseInt(hex.slice(0, 2), 16),
    g: Number.parseInt(hex.slice(2, 4), 16),
    b: Number.parseInt(hex.slice(4, 6), 16),
  };
};

const rgbToHsl = ({ r, g, b }: Rgb): Hsl => {
  const red = r / 255;
  const green = g / 255;
  const blue = b / 255;
  const max = Math.max(red, green, blue);
  const min = Math.min(red, green, blue);
  const delta = max - min;
  const l = (max + min) / 2;
  if (delta === 0) return { h: 0, s: 0, l };
  const s = delta / (1 - Math.abs(2 * l - 1));
  let h = 0;
  if (max === red) h = ((green - blue) / delta) % 6;
  else if (max === green) h = (blue - red) / delta + 2;
  else h = (red - green) / delta + 4;
  h *= 60;
  return { h: h < 0 ? h + 360 : h, s, l };
};

const hslToHex = ({ h, s, l }: Hsl): string => {
  const chroma = (1 - Math.abs(2 * l - 1)) * s;
  const hue = h / 60;
  const x = chroma * (1 - Math.abs((hue % 2) - 1));
  let rgb = [0, 0, 0];
  if (hue < 1) rgb = [chroma, x, 0];
  else if (hue < 2) rgb = [x, chroma, 0];
  else if (hue < 3) rgb = [0, chroma, x];
  else if (hue < 4) rgb = [0, x, chroma];
  else if (hue < 5) rgb = [x, 0, chroma];
  else rgb = [chroma, 0, x];
  const m = l - chroma / 2;
  return `#${rgb
    .map((channel) =>
      Math.round((channel + m) * 255)
        .toString(16)
        .padStart(2, '0'),
    )
    .join('')}`;
};

export const SIZE_UNITS = ['px', 'rem', 'em', '%'] as const;
export type SizeUnit = (typeof SIZE_UNITS)[number];
export interface SizeValue {
  number: number;
  unit: SizeUnit;
}

const UNIT_TO_PX: Record<SizeUnit, number | null> = { px: 1, rem: 16, em: 16, '%': null };

export const isUnitlessNumberToken = (name: string): boolean => UNITLESS_NUMBER_FAMILY.test(name);

export const isSizeToken = (name: string): boolean =>
  SIZE_TOKEN_FAMILY.test(name) || UNITLESS_NUMBER_FAMILY.test(name);

export const parseSizeValue = (value: string): SizeValue | null => {
  const trimmed = value.trim();
  const unitScale = /^calc\((\d+(?:\.\d+)?) \* var\(--uilo-(?:font-)?unit\)\)$/.exec(trimmed);
  if (unitScale) return { number: Number.parseFloat(unitScale[1]), unit: 'px' };
  const match = /^(-?\d+(?:\.\d+)?)(px|rem|em|%)?$/.exec(trimmed);
  if (!match) return null;
  return { number: Number.parseFloat(match[1]), unit: (match[2] as SizeUnit | undefined) ?? 'px' };
};

const toPx = ({ number, unit }: SizeValue): number | null => {
  const factor = UNIT_TO_PX[unit];
  return factor === null ? null : number * factor;
};

const fromPx = (value: number, unit: SizeUnit): SizeValue => {
  const factor = UNIT_TO_PX[unit];
  return { number: factor === null ? value : value / factor, unit };
};

export const formatSizeValue = ({ number, unit }: SizeValue): string => {
  const rounded =
    unit === 'px' || unit === '%' ? Math.round(number) : Math.round(number * 10000) / 10000;
  return `${rounded}${unit}`;
};

export const convertSizeUnit = (value: string, unit: SizeUnit): string | null => {
  const parsed = parseSizeValue(value);
  if (!parsed) return null;
  if (parsed.unit === unit) return value;
  if (parsed.unit === '%' || unit === '%') return formatSizeValue({ number: parsed.number, unit });
  const px = toPx(parsed);
  return px === null ? null : formatSizeValue(fromPx(px, unit));
};

const colorFamilyOf = (name: string): string | null => {
  const match = COLOR_FAMILY.exec(name);
  return match ? `color-${match[1]}` : null;
};

const sizeFamilyOf = (name: string): string | null => {
  const match = NUMERIC_SIZE_FAMILY.exec(name) ?? NAMED_SIZE_FAMILY.exec(name);
  return match?.[1] ?? null;
};

const familyKey = (name: string): { key: string; kind: 'color' | 'size' } | null => {
  const color = colorFamilyOf(name);
  if (color) return { key: color, kind: 'color' };
  const size = sizeFamilyOf(name);
  if (size) return { key: size, kind: 'size' };
  return null;
};

const labelForFamily = (key: string, locale: string): string =>
  FAMILY_LABEL[key]?.[locale === 'zh-CN' ? 'zh-CN' : 'en-US'] ?? key;

const sourceLabelOf = (name: string, context: SyncContext): string =>
  (context.all.find((token) => token.name === name)?.labelZh ?? name).split(/[，,]/)[0].trim();

const colorCandidatesOf = (
  source: string,
  family: string,
  transform: (target: Hsl) => Hsl,
  context: SyncContext,
): SyncCandidate[] =>
  context.all
    .filter((token) => token.name !== source && colorFamilyOf(token.name) === family)
    .map((token) => {
      const current = context.resolveHex(token.name);
      const targetRgb = hexToRgb(current);
      if (!targetRgb) return null;
      const value = hslToHex(transform(rgbToHsl(targetRgb)));
      return value.toLowerCase() === current.toLowerCase() ? null : { name: token.name, value };
    })
    .filter((candidate): candidate is SyncCandidate => candidate !== null);

const brandStepOf = (name: string): number => {
  const match = /-(\d+)$/.exec(name);
  return match ? Number(match[1]) : 700;
};

const BRAND_LIGHTNESS_TOP = 0.98;
const BRAND_LIGHTNESS_BOTTOM = 0.1;

/** 以锚点档的目标亮度为基准，把整条 L 曲线分段映射到上下界，保证严格单调。 */
const buildBrandLightness = (
  anchorStep: number,
  anchorLightness: number,
): Record<number, number> => {
  const steps = Object.keys(BRAND_LIGHTNESS)
    .map(Number)
    .sort((a, b) => a - b);
  const anchorDefault = BRAND_LIGHTNESS[anchorStep];
  const lightest = BRAND_LIGHTNESS[steps[0] ?? 100] ?? 0.95;
  const darkest = BRAND_LIGHTNESS[steps[steps.length - 1] ?? 900] ?? 0.33;
  if (anchorDefault === undefined) return { ...BRAND_LIGHTNESS };
  const lightness: Record<number, number> = {};
  for (const step of steps) {
    const defaultLightness = BRAND_LIGHTNESS[step] ?? anchorDefault;
    if (step <= anchorStep) {
      const span = Math.max(lightest - anchorDefault, 0.001);
      const ratio = Math.min(1, Math.max(0, (lightest - defaultLightness) / span));
      lightness[step] = BRAND_LIGHTNESS_TOP - (BRAND_LIGHTNESS_TOP - anchorLightness) * ratio;
    } else {
      const span = Math.max(anchorDefault - darkest, 0.001);
      const ratio = Math.min(1, Math.max(0, (anchorDefault - defaultLightness) / span));
      lightness[step] = anchorLightness - (anchorLightness - BRAND_LIGHTNESS_BOTTOM) * ratio;
    }
  }
  lightness[anchorStep] = anchorLightness;
  return lightness;
};

/**
 * 以当前编辑档为锚点推导整条品牌色阶：
 * 锚点保留用户输入，其他档沿用各自饱和度曲线，亮度按锚点重新分布。
 */
const recolorBrandFamily = (
  source: string,
  sourceHsl: Hsl,
  context: SyncContext,
): SyncCandidate[] => {
  const lightness = buildBrandLightness(brandStepOf(source), sourceHsl.l);
  return context.all
    .filter((token) => colorFamilyOf(token.name) === 'color-brand')
    .map((token) => {
      const targetLightness = lightness[brandStepOf(token.name)];
      if (targetLightness === undefined) return null;
      return {
        name: token.name,
        value: hslToHex({ h: sourceHsl.h, s: sourceHsl.s, l: targetLightness }),
      };
    })
    .filter((candidate): candidate is SyncCandidate => candidate !== null);
};

const NEUTRAL_LIGHTNESS_TOP = 0.995;
const NEUTRAL_LIGHTNESS_BOTTOM = 0.02;

/** 中性色没有色相，同组联动按亮度锚点重排整条灰阶。 */
const recolorNeutralFamily = (
  source: string,
  sourceHsl: Hsl,
  context: SyncContext,
): SyncCandidate[] => {
  const entries = context.all
    .filter((token) => colorFamilyOf(token.name) === 'color-neutral')
    .map((token) => {
      const match = /-(\d+)$/.exec(token.name);
      const rgb = hexToRgb(context.resolveHex(token.name));
      if (!match || !rgb) return null;
      return { name: token.name, step: Number(match[1]), lightness: rgbToHsl(rgb).l };
    })
    .filter((entry): entry is { name: string; step: number; lightness: number } => entry !== null)
    .sort((a, b) => a.step - b.step);
  const anchorIndex = entries.findIndex((entry) => entry.name === source);
  if (anchorIndex < 0) return [];
  const lightest = entries[0]?.lightness ?? 0.985;
  const darkest = entries[entries.length - 1]?.lightness ?? 0.145;
  const anchorDefault = entries[anchorIndex]?.lightness ?? sourceHsl.l;
  return entries
    .map((entry, index) => {
      let lightness: number;
      if (index <= anchorIndex) {
        const span = Math.max(lightest - anchorDefault, 0.001);
        const ratio = Math.min(1, Math.max(0, (lightest - entry.lightness) / span));
        lightness = NEUTRAL_LIGHTNESS_TOP - (NEUTRAL_LIGHTNESS_TOP - sourceHsl.l) * ratio;
      } else {
        const span = Math.max(anchorDefault - darkest, 0.001);
        const ratio = Math.min(1, Math.max(0, (anchorDefault - entry.lightness) / span));
        lightness = sourceHsl.l - (sourceHsl.l - NEUTRAL_LIGHTNESS_BOTTOM) * ratio;
      }
      if (index === anchorIndex) lightness = sourceHsl.l;
      return {
        name: entry.name,
        value: hslToHex({ h: sourceHsl.h, s: sourceHsl.s, l: lightness }),
      };
    })
    .filter(
      (candidate) =>
        candidate.value.toLowerCase() !== context.resolveHex(candidate.name).toLowerCase(),
    );
};

const INFO_HUE_OFFSET = 20;

const hueLinkedCandidates = (
  family: string,
  sourceHsl: Hsl,
  context: SyncContext,
  hueOffset = 0,
): SyncCandidate[] => {
  if (sourceHsl.s <= 0.02) return [];
  const hue = (sourceHsl.h + hueOffset + 360) % 360;
  return colorCandidatesOf('', family, (target) => ({ h: hue, s: target.s, l: target.l }), context);
};

const ACTION_NAMES = new Set<string>(actionColorLinks.map((link) => link.child));

const aliasClearCandidates = (
  family: string,
  changed: Set<string>,
  context: SyncContext,
): SyncCandidate[] =>
  context.all
    .filter((token) => {
      if (!context.isOverridden(token.name)) return false;
      if (changed.has(token.name)) return false;
      if (
        family === 'color-brand' &&
        context.relations.brandAction === 'none' &&
        ACTION_NAMES.has(token.name)
      ) {
        return false;
      }
      const refs = [...token.defaultValue.matchAll(/var\((--uilo-[\w-]+)\)/g)].map(
        (match) => match[1],
      );
      return refs.some((ref) => changed.has(ref));
    })
    .map((token) => ({ name: token.name, clear: true }));

const changedSet = (source: string, candidates: SyncCandidate[]): Set<string> =>
  new Set([
    ...(source ? [source] : []),
    ...candidates.filter((candidate) => candidate.value).map((candidate) => candidate.name),
  ]);

type AddCandidates = (items: SyncCandidate[], family: string) => void;

const addAliasClears = (
  family: string,
  changed: Set<string>,
  context: SyncContext,
  add: AddCandidates,
): void => {
  const clears = aliasClearCandidates(family, changed, context);
  add(
    clears.filter((candidate) => ACTION_NAMES.has(candidate.name)),
    ACTION_FAMILY,
  );
  add(
    clears.filter((candidate) => !ACTION_NAMES.has(candidate.name)),
    'aliases',
  );
};

const sizeCandidates = (
  source: string,
  value: string,
  family: string,
  context: SyncContext,
): SyncCandidate[] => {
  if (SKIP_SIZE_NAMES.has(source)) return [];
  const next = parseSizeValue(value);
  const base = parseSizeValue(context.resolve(source));
  if (!next || !base || base.number === 0) return [];
  const nextPx = toPx(next);
  const basePx = toPx(base);
  if (nextPx === null || basePx === null || basePx === 0) return [];
  const ratio = nextPx / basePx;
  return context.all
    .filter(
      (token) =>
        token.name !== source &&
        sizeFamilyOf(token.name) === family &&
        !SKIP_SIZE_NAMES.has(token.name),
    )
    .map((token) => {
      const targetBase = parseSizeValue(context.resolve(token.name));
      const targetPx = targetBase ? toPx(targetBase) : null;
      if (targetPx === null) return null;
      return {
        name: token.name,
        value: formatSizeValue(fromPx(Math.max(0, targetPx * ratio), next.unit)),
      };
    })
    .filter((candidate): candidate is SyncCandidate => candidate !== null);
};

interface SyncSet {
  candidates: SyncCandidate[];
  families: string[];
}

const colorProposal = (
  source: string,
  value: string,
  family: string,
  context: SyncContext,
): SyncSet | null => {
  const rgb = hexToRgb(value);
  if (!rgb) return null;
  const sourceHsl = rgbToHsl(rgb);
  const candidates: SyncCandidate[] = [];
  const families: string[] = [];
  const add = (items: SyncCandidate[], key: string): void => {
    if (items.length === 0) return;
    candidates.push(...items);
    families.push(key);
  };

  const own =
    context.relations.colorScale === 'none'
      ? []
      : family === 'color-brand'
        ? recolorBrandFamily(source, sourceHsl, context)
        : family === 'color-neutral'
          ? recolorNeutralFamily(source, sourceHsl, context)
          : colorCandidatesOf(
              source,
              family,
              (target) => ({ h: sourceHsl.h, s: target.s, l: target.l }),
              context,
            );
  add(own, family);
  if (family === 'color-brand' && context.relations.brandAction !== 'none') {
    families.push(ACTION_FAMILY);
  }
  addAliasClears(family, changedSet(source, own), context, add);

  if (family === 'color-brand' && context.relations.brandInfo !== 'none') {
    const linked = hueLinkedCandidates('color-blue', sourceHsl, context, -INFO_HUE_OFFSET);
    add(linked, 'color-blue');
    addAliasClears('color-blue', changedSet('', linked), context, add);
  }
  if (family === 'color-blue' && context.relations.brandInfo === 'peer') {
    const linked = hueLinkedCandidates('color-brand', sourceHsl, context);
    add(linked, 'color-brand');
    addAliasClears('color-brand', changedSet('', linked), context, add);
  }
  return { candidates, families };
};

const actionProposal = (source: string, value: string, context: SyncContext): SyncSet | null => {
  if (context.relations.brandAction !== 'peer') return null;
  const rgb = hexToRgb(value);
  if (!rgb) return null;
  const sourceHsl = rgbToHsl(rgb);
  const candidates = recolorBrandFamily(source, sourceHsl, context);
  const families = ['color-brand'];
  if (context.relations.brandInfo !== 'none') {
    const linked = hueLinkedCandidates('color-blue', sourceHsl, context, -INFO_HUE_OFFSET);
    if (linked.length > 0) {
      candidates.push(...linked);
      families.push('color-blue');
    }
  }
  const clears = aliasClearCandidates('color-brand', changedSet('', candidates), context);
  const actionClears = clears.filter((candidate) => ACTION_NAMES.has(candidate.name));
  const otherClears = clears.filter((candidate) => !ACTION_NAMES.has(candidate.name));
  if (actionClears.length > 0) {
    candidates.push(...actionClears);
    families.push(ACTION_FAMILY);
  }
  if (otherClears.length > 0) {
    candidates.push(...otherClears);
    families.push('aliases');
  }
  return { candidates, families };
};

const sizeProposal = (
  source: string,
  value: string,
  family: string,
  context: SyncContext,
): SyncSet | null => {
  const siblings =
    context.relations.sizeScale === 'none' ? [] : sizeCandidates(source, value, family, context);
  const clears = aliasClearCandidates(family, changedSet(source, siblings), context);
  return {
    candidates: [...siblings, ...clears],
    families: clears.length > 0 ? [family, 'aliases'] : [family],
  };
};

export const buildSyncProposal = (
  source: string,
  value: string,
  context: SyncContext,
): SyncProposal | null => {
  const family = familyKey(source);
  const action = ACTION_LINK_BY_CHILD.get(source);
  const result =
    family?.kind === 'color'
      ? colorProposal(source, value, family.key, context)
      : family?.kind === 'size'
        ? sizeProposal(source, value, family.key, context)
        : action
          ? actionProposal(source, value, context)
          : null;
  if (!result || result.candidates.length === 0) return null;
  return {
    source,
    sourceLabel: sourceLabelOf(source, context),
    familyLabel: [...new Set(result.families)]
      .map((key) => labelForFamily(key, context.locale))
      .join(' + '),
    candidates: result.candidates,
  };
};
