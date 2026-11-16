export interface HomeFeature {
  index: string;
  title: string;
  body: string;
}

export interface HomeCopy {
  eyebrow: string;
  title: string;
  lead: string;
  primary: string;
  secondary: string;
  playground: string;
  github: string;
  meta: string[];
  features: HomeFeature[];
  quick: string;
  quickBody: string;
  cardTitle: string;
  cardBody: string;
  cardInput: string;
  cardSwitch: string;
  cardAction: string;
  cardBadge: string;
}

export const homeCopy: Record<'zh' | 'en', HomeCopy> = {
  en: {
    eyebrow: 'UILO KIT',
    title: 'Desktop components,\nquiet by default.',
    lead: 'Neutral surfaces, compact density, and one accent color. 40 packages, design-token driven, dark mode included.',
    primary: 'Get started',
    secondary: 'Browse components',
    playground: 'Open playground',
    github: 'GitHub',
    meta: ['Vue 3.5+', 'TypeScript', 'Dark mode', 'i18n'],
    features: [
      {
        index: '01',
        title: 'Desktop density',
        body: '13px body and 28/32/36 controls for dense desktop workflows.',
      },
      {
        index: '02',
        title: 'Token driven',
        body: 'Colors, spacing, radii, and shadows exposed as --uilo-* variables.',
      },
      {
        index: '03',
        title: 'Independent packages',
        body: 'Install only what you use; @uilo/kit re-exports everything.',
      },
      {
        index: '04',
        title: 'Accessible',
        body: 'Visible focus, keyboard paths, and sufficient contrast by default.',
      },
      {
        index: '05',
        title: 'Localized',
        body: 'Close, clear, pagination, and empty-state copy follow the locale package.',
      },
    ],
    quick: 'Quick start',
    quickBody: 'Install a component or the aggregate package.',
    cardTitle: 'Install app',
    cardBody: 'Choose a version and install it into your library.',
    cardInput: 'Application name',
    cardSwitch: 'Auto update',
    cardAction: 'Install',
    cardBadge: 'Stable',
  },
  zh: {
    eyebrow: 'UILO KIT',
    title: '桌面端基础组件库，\n安静而克制。',
    lead: '中性表面、紧凑密度、单一强调色。40 个独立组件，design token 驱动，内置深色模式。',
    primary: '快速开始',
    secondary: '浏览组件',
    playground: '打开演练场',
    github: 'GitHub',
    meta: ['Vue 3.5+', 'TypeScript', '深色模式', '国际化'],
    features: [
      {
        index: '01',
        title: '桌面紧凑',
        body: '13px 正文与 28/32/36 控件高度，面向高密度桌面工作流。',
      },
      {
        index: '02',
        title: 'Token 驱动',
        body: '颜色、间距、圆角与阴影统一走 --uilo-* 变量。',
      },
      {
        index: '03',
        title: '独立组件',
        body: '每个组件独立成包按需安装，@uilo/kit 统一聚合。',
      },
      { index: '04', title: '可访问', body: '焦点可见、键盘可达、对比度达标，尊重减少动效。' },
      {
        index: '05',
        title: '内置文案国际化',
        body: '关闭、清空、分页与空数据文案随语言包切换。',
      },
    ],
    quick: '快速开始',
    quickBody: '安装单个组件或聚合包。',
    cardTitle: '安装应用',
    cardBody: '选择版本并安装到你的应用库。',
    cardInput: '应用名称',
    cardSwitch: '自动更新',
    cardAction: '安装',
    cardBadge: '稳定版',
  },
};
