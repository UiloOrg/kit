import type { TokenGroupKey } from '../../../../packages/commons/tokens/src/token-meta';

export interface ThemeMessages {
  trigger: string;
  panelTitle: string;
  panelIntro: string;
  modified: (count: number) => string;
  search: string;
  reset: string;
  resetConfirm: string;
  resetDone: string;
  export: string;
  exported: string;
  import: string;
  imported: (count: number) => string;
  importError: string;
  cancel: string;
  clear: string;
  noResults: string;
  groups: Record<TokenGroupKey, string>;
  overviewTitle: string;
  triggerHint: string;
  globalMode: string;
  globalModeHint: string;
  minimize: string;
  syncTitle: (label: string, family: string) => string;
  syncBody: (count: number) => string;
  syncConfirm: string;
  syncCancel: string;
  unit: string;
  numberMode: string;
  textMode: string;
  variableHint: string;
}

const MESSAGES: Record<string, ThemeMessages> = {
  'zh-CN': {
    trigger: '定制主题',
    panelTitle: '配置设计变量',
    panelIntro: '修改后立即应用到文档站与所有组件。',
    modified: (count) => `已修改 ${count} 项`,
    search: '搜索变量名或说明',
    reset: '重置',
    resetConfirm: '确认重置？',
    resetDone: '已恢复默认主题',
    export: '导出配置',
    exported: '已导出 uilo-theme.json',
    import: '导入配置',
    imported: (count) => `已导入 ${count} 项变量`,
    importError: '文件格式不正确，请选择导出的 JSON',
    cancel: '取消',
    clear: '恢复默认值',
    noResults: '没有匹配的变量',
    groups: {
      brand: '品牌色',
      neutral: '中性色',
      blue: '信息色板',
      green: '成功色板',
      amber: '警告色板',
      red: '危险色板',
      text: '文字',
      background: '背景',
      border: '边框',
      action: '操作',
      state: '状态',
      scrollbar: '滚动条与代码',
      focus: '焦点',
      media: '媒体层',
      space: '间距',
      radius: '圆角',
      typography: '字体排版',
      icon: '图标尺寸',
      density: '密度',
      shadow: '阴影',
      motion: '动效',
      'z-index': '层级',
      component: '组件尺寸',
      other: '其他',
    },
    overviewTitle: '组件总览',
    triggerHint: '打开主题定制面板',
    globalMode: '跨页编辑',
    globalModeHint: '开启后可在其他页面继续编辑主题',
    minimize: '最小化',
    syncTitle: (label, family) => `「${label}」可联动${family}`,
    syncBody: (count) => `还有 ${count} 个可推导的相关项，是否按当前值自动填充？`,
    syncConfirm: '自动填充',
    syncCancel: '仅修改此项',
    unit: '单位',
    numberMode: '切换为数字输入',
    textMode: '切换为文本输入',
    variableHint: '文本模式支持变量引用，如 var(--uilo-space-4)',
  },
  'en-US': {
    trigger: 'Customize theme',
    panelTitle: 'Design tokens',
    panelIntro: 'Changes apply to the docs site and every component immediately.',
    modified: (count) => `${count} changed`,
    search: 'Search token name or description',
    reset: 'Reset',
    resetConfirm: 'Confirm reset?',
    resetDone: 'Default theme restored',
    export: 'Export',
    exported: 'Exported uilo-theme.json',
    import: 'Import',
    imported: (count) => `Imported ${count} tokens`,
    importError: 'Invalid file. Choose a JSON exported from this panel.',
    cancel: 'Cancel',
    clear: 'Restore default',
    noResults: 'No matching tokens',
    groups: {
      brand: 'Brand',
      neutral: 'Neutrals',
      blue: 'Blue palette',
      green: 'Green palette',
      amber: 'Amber palette',
      red: 'Red palette',
      text: 'Text',
      background: 'Background',
      border: 'Borders',
      action: 'Actions',
      state: 'States',
      scrollbar: 'Scrollbar & code',
      focus: 'Focus',
      media: 'Media',
      space: 'Spacing',
      radius: 'Radius',
      typography: 'Typography',
      icon: 'Icon sizes',
      density: 'Density',
      shadow: 'Shadow',
      motion: 'Motion',
      'z-index': 'Z-index',
      component: 'Component sizes',
      other: 'Other',
    },
    overviewTitle: 'All components',
    triggerHint: 'Open the theme customizer',
    globalMode: 'Edit across pages',
    globalModeHint: 'Keep editing the theme on other pages',
    minimize: 'Minimize',
    syncTitle: (label, family) => `${label} can update the ${family}`,
    syncBody: (count) => `${count} related tokens are derivable. Fill them with the same rule?`,
    syncConfirm: 'Auto-fill',
    syncCancel: 'Only this token',
    unit: 'Unit',
    numberMode: 'Switch to number input',
    textMode: 'Switch to text input',
    variableHint: 'Text mode supports references such as var(--uilo-space-4)',
  },
};

const FALLBACK_LOCALE = 'en-US';

const normalizeLocale = (locale: string): string => locale.trim().toLowerCase();

export const themeMessages = (locale: string): ThemeMessages => {
  const normalized = normalizeLocale(locale);
  if (MESSAGES[locale]) return MESSAGES[locale];
  const exact = Object.keys(MESSAGES).find((key) => normalizeLocale(key) === normalized);
  if (exact) return MESSAGES[exact];
  const prefix = normalized.split('-')[0];
  const matched = Object.keys(MESSAGES).find(
    (key) => normalizeLocale(key).split('-')[0] === prefix,
  );
  return MESSAGES[matched ?? FALLBACK_LOCALE];
};
