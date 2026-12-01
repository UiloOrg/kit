export interface SyncToken {
  name: string;
  labelZh: string;
  isColor: boolean;
}

export interface SyncCandidate {
  name: string;
  value: string;
}

export interface SyncProposal {
  source: string;
  sourceLabel: string;
  familyLabel: string;
  candidates: SyncCandidate[];
}

const COLOR_FAMILY = /^--uilo-color-(brand|neutral|blue|green|amber|red)-(\d+)$/;
const SIZE_FAMILY =
  /^--uilo-(space|font-size|icon-size|radius|control-height|row-height|popup-width|drawer-width|drawer-height)-([\w-]+)$/;
const SKIP_SIZE_NAMES = new Set(['--uilo-radius-full']);

const FAMILY_LABEL: Record<string, { 'zh-CN': string; 'en-US': string }> = {
  'color-brand': { 'zh-CN': '品牌色阶', 'en-US': 'brand scale' },
  'color-neutral': { 'zh-CN': '中性色阶', 'en-US': 'neutral scale' },
  'color-blue': { 'zh-CN': '信息色阶', 'en-US': 'info scale' },
  'color-green': { 'zh-CN': '成功色阶', 'en-US': 'success scale' },
  'color-amber': { 'zh-CN': '警告色阶', 'en-US': 'warning scale' },
  'color-red': { 'zh-CN': '危险色阶', 'en-US': 'danger scale' },
  space: { 'zh-CN': '间距', 'en-US': 'spacing' },
  'font-size': { 'zh-CN': '字号', 'en-US': 'font size' },
  'icon-size': { 'zh-CN': '图标尺寸', 'en-US': 'icon size' },
  radius: { 'zh-CN': '圆角', 'en-US': 'radius' },
  'control-height': { 'zh-CN': '控件高度', 'en-US': 'control height' },
  'row-height': { 'zh-CN': '行高', 'en-US': 'row height' },
  'popup-width': { 'zh-CN': '浮层宽度', 'en-US': 'popup width' },
  'drawer-width': { 'zh-CN': '抽屉宽度', 'en-US': 'drawer width' },
  'drawer-height': { 'zh-CN': '抽屉高度', 'en-US': 'drawer height' },
};

interface SyncContext {
  all: SyncToken[];
  resolve: (name: string) => string;
  resolveHex: (name: string) => string;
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

const parsePx = (value: string): number | null => {
  const match = /^(-?\d+(?:\.\d+)?)px$/.exec(value.trim());
  return match ? Number.parseFloat(match[1]) : null;
};

const familyKey = (name: string): { key: string; kind: 'color' | 'size' } | null => {
  const color = COLOR_FAMILY.exec(name);
  if (color) return { key: `color-${color[1]}`, kind: 'color' };
  const size = SIZE_FAMILY.exec(name);
  if (size) return { key: size[1], kind: 'size' };
  return null;
};

const familyLabel = (key: string, locale: string): string =>
  FAMILY_LABEL[key]?.[locale === 'zh-CN' ? 'zh-CN' : 'en-US'] ?? key;

const colorCandidates = (
  source: string,
  value: string,
  family: string,
  context: SyncContext,
): SyncCandidate[] | null => {
  const rgb = hexToRgb(value);
  const sourceRgb = hexToRgb(context.resolveHex(source));
  if (!rgb || !sourceRgb) return null;
  const sourceHsl = rgbToHsl(rgb);
  return context.all
    .filter((token) => {
      const match = COLOR_FAMILY.exec(token.name);
      return token.name !== source && match !== null && `color-${match[1]}` === family;
    })
    .map((token) => {
      const targetRgb = hexToRgb(context.resolveHex(token.name));
      if (!targetRgb) return null;
      const targetHsl = rgbToHsl(targetRgb);
      return {
        name: token.name,
        value: hslToHex({ h: sourceHsl.h, s: sourceHsl.s, l: targetHsl.l }),
      };
    })
    .filter((candidate): candidate is SyncCandidate => candidate !== null);
};

const sizeCandidates = (
  source: string,
  value: string,
  family: string,
  context: SyncContext,
): SyncCandidate[] | null => {
  if (SKIP_SIZE_NAMES.has(source)) return null;
  const next = parsePx(value);
  const base = parsePx(context.resolve(source));
  if (next === null || base === null || base === 0) return null;
  const ratio = next / base;
  return context.all
    .filter((token) => {
      const match = SIZE_FAMILY.exec(token.name);
      return (
        token.name !== source &&
        match !== null &&
        match[1] === family &&
        !SKIP_SIZE_NAMES.has(token.name)
      );
    })
    .map((token) => {
      const targetBase = parsePx(context.resolve(token.name));
      if (targetBase === null) return null;
      return {
        name: token.name,
        value: `${Math.max(0, Math.round(targetBase * ratio))}px`,
      };
    })
    .filter((candidate): candidate is SyncCandidate => candidate !== null);
};

export const buildSyncProposal = (
  source: string,
  value: string,
  context: SyncContext,
): SyncProposal | null => {
  const family = familyKey(source);
  if (!family) return null;
  const sourceToken = context.all.find((token) => token.name === source);
  if (!sourceToken) return null;
  const candidates =
    family.kind === 'color'
      ? colorCandidates(source, value, family.key, context)
      : sizeCandidates(source, value, family.key, context);
  if (!candidates || candidates.length === 0) return null;
  return {
    source,
    sourceLabel: sourceToken.labelZh.split(/[，,]/)[0].trim(),
    familyLabel: familyLabel(family.key, context.locale),
    candidates,
  };
};
