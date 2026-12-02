export interface HomeFeature {
  icon: string;
  title: string;
  body: string;
}

export interface HomeStatLabels {
  components: string;
  packages: string;
  categories: string;
  themes: string;
}

export interface HomeCardCopy {
  title: string;
  body: string;
  link: string;
  linkLabel: string;
}

export interface HomeStep {
  index: string;
  title: string;
  body: string;
  code: string;
  language: string;
}

export interface HomeCopy {
  eyebrow: string;
  title: string;
  lead: string;
  primary: string;
  secondary: string;
  playground: string;
  github: string;
  install: string;
  copyLabel: string;
  copiedLabel: string;
  meta: string[];
  hero: {
    cardTitle: string;
    cardBody: string;
    cardInput: string;
    cardSwitch: string;
    cardAction: string;
    cardBadge: string;
    listTitle: string;
    listRows: { name: string; version: string; status: string }[];
    progressLabel: string;
  };
  stats: HomeStatLabels;
  showcase: {
    eyebrow: string;
    title: string;
    body: string;
    all: string;
    cards: HomeCardCopy[];
    preview: {
      running: string;
      stopped: string;
      notify: string;
      save: string;
      progress: string;
      done: string;
      tableName: string;
      tableVersion: string;
      tableStatus: string;
    };
  };
  featuresTitle: string;
  featuresBody: string;
  features: HomeFeature[];
  quick: {
    eyebrow: string;
    title: string;
    body: string;
    steps: HomeStep[];
  };
  cta: {
    title: string;
    body: string;
  };
}

export const homeCopy: Record<'zh' | 'en', HomeCopy> = {
  en: {
    eyebrow: 'UILO KIT',
    title: 'Desktop-grade Vue components,\nquiet by default.',
    lead: 'Neutral surfaces, compact density, and one accent color. Design tokens, light and dark themes, localization, and accessibility defaults out of the box.',
    primary: 'Get started',
    secondary: 'Browse components',
    playground: 'Open playground',
    github: 'GitHub',
    install: 'pnpm add @uilo/kit',
    copyLabel: 'Copy install command',
    copiedLabel: 'Copied',
    meta: ['Vue 3.5+', 'TypeScript', '66 components', 'Light & dark'],
    hero: {
      cardTitle: 'Install application',
      cardBody: 'Choose a version and install it into your library.',
      cardInput: 'Application name',
      cardSwitch: 'Auto update',
      cardAction: 'Install',
      cardBadge: 'Stable',
      listTitle: 'Recent installs',
      listRows: [
        { name: 'Uilo Hub', version: '0.2.0', status: 'Installed' },
        { name: 'Uilo Launcher', version: '0.2.0', status: 'Installed' },
      ],
      progressLabel: 'Installing',
    },
    stats: {
      components: 'components',
      packages: 'packages',
      categories: 'categories',
      themes: 'themes',
    },
    showcase: {
      eyebrow: 'Components',
      title: 'Components for real desktop screens.',
      body: 'From status badges to tables and feedback, covering the structures common to desktop screens. Open a component page for live examples and the full API.',
      all: 'Browse all components',
      cards: [
        {
          title: 'States and badges',
          body: 'Status, category and count with semantic color plus text.',
          link: '/components/tag',
          linkLabel: 'Tag',
        },
        {
          title: 'Form controls',
          body: 'Inputs, switches and actions that share one control height.',
          link: '/components/input',
          linkLabel: 'Input',
        },
        {
          title: 'Data table',
          body: 'Dense rows, status cells and right-aligned numeric columns.',
          link: '/components/table',
          linkLabel: 'Table',
        },
        {
          title: 'Feedback',
          body: 'Progress, alerts and loading states for long-running work.',
          link: '/components/progress',
          linkLabel: 'Progress',
        },
      ],
      preview: {
        running: 'Running',
        stopped: 'Stopped',
        notify: 'Notify on finish',
        save: 'Save',
        progress: 'Syncing library',
        done: 'Published',
        tableName: 'Application',
        tableVersion: 'Version',
        tableStatus: 'Status',
      },
    },
    featuresTitle: 'Built for dense desktop work.',
    featuresBody: 'One visual language across every screen, driven by tokens.',
    features: [
      {
        icon: 'grid',
        title: 'Desktop density',
        body: '13px body, 28/32/36px controls and a 4px spacing base for dense workflows.',
      },
      {
        icon: 'settings',
        title: 'Design tokens',
        body: 'Colors, spacing, radii and shadows are --uilo-* variables, not per-screen values.',
      },
      {
        icon: 'list',
        title: 'Independent packages',
        body: 'Install one component or the aggregate package; nothing else is pulled in.',
      },
      {
        icon: 'eye',
        title: 'Light and dark',
        body: 'One token set and two themes, with no duplicated component styles.',
      },
      {
        icon: 'check',
        title: 'Accessible defaults',
        body: 'Visible focus, keyboard paths, semantic ARIA and reduced-motion support.',
      },
      {
        icon: 'location',
        title: 'Localized copy',
        body: 'Close, clear, pagination and empty states follow the locale package.',
      },
    ],
    quick: {
      eyebrow: 'Quick start',
      title: 'Three steps to a screen.',
      body: 'Install once, register the provider, then import what the page uses.',
      steps: [
        {
          index: '01',
          title: 'Install',
          body: 'Add the aggregate package or a single component.',
          code: 'pnpm add @uilo/kit',
          language: 'bash',
        },
        {
          index: '02',
          title: 'Register',
          body: 'Set locale and density once at the app entry.',
          code: "app.use(UiloConfigProvider, { config: { size: 'md' } })",
          language: 'ts',
        },
        {
          index: '03',
          title: 'Use',
          body: 'Import components from their own package.',
          code: "import { UButton } from '@uilo/kit-button'",
          language: 'ts',
        },
      ],
    },
    cta: {
      title: 'Build your next desktop app on Uilo Kit.',
      body: 'Design-token driven, accessible, and ready for light and dark.',
    },
  },
  zh: {
    eyebrow: 'UILO KIT',
    title: '为桌面应用而生的\nVue 组件库。',
    lead: '中性表面、紧凑密度、单一强调色。内置 Design Tokens、浅深色主题、国际化与可访问性默认值。',
    primary: '快速开始',
    secondary: '浏览组件',
    playground: '打开演练场',
    github: 'GitHub',
    install: 'pnpm add @uilo/kit',
    copyLabel: '复制安装命令',
    copiedLabel: '已复制',
    meta: ['Vue 3.5+', 'TypeScript', '66 个组件', '浅色与深色'],
    hero: {
      cardTitle: '安装应用',
      cardBody: '选择版本并安装到你的应用库。',
      cardInput: '应用名称',
      cardSwitch: '自动更新',
      cardAction: '安装',
      cardBadge: '稳定版',
      listTitle: '最近安装',
      listRows: [
        { name: 'Uilo Hub', version: '0.2.0', status: '已安装' },
        { name: 'Uilo Launcher', version: '0.2.0', status: '已安装' },
      ],
      progressLabel: '安装中',
    },
    stats: {
      components: '个组件',
      packages: '个包',
      categories: '个分类',
      themes: '套主题',
    },
    showcase: {
      eyebrow: '组件',
      title: '为桌面界面准备好的组件。',
      body: '从状态标识到表格与反馈，覆盖常见桌面界面结构。组件页提供可运行示例与完整 API。',
      all: '浏览全部组件',
      cards: [
        {
          title: '状态与徽标',
          body: '用语义色配合文字表达状态、分类与数量。',
          link: '/components/tag',
          linkLabel: '标签',
        },
        {
          title: '表单控件',
          body: '输入框、开关与操作按钮共用同一控件高度。',
          link: '/components/input',
          linkLabel: '输入框',
        },
        {
          title: '数据表格',
          body: '紧凑行高、状态单元格与右对齐数值列。',
          link: '/components/table',
          linkLabel: '表格',
        },
        {
          title: '反馈',
          body: '为耗时任务提供进度、告警与加载状态。',
          link: '/components/progress',
          linkLabel: '进度条',
        },
      ],
      preview: {
        running: '运行中',
        stopped: '已停止',
        notify: '完成后通知',
        save: '保存',
        progress: '同步组件库',
        done: '已发布',
        tableName: '应用',
        tableVersion: '版本',
        tableStatus: '状态',
      },
    },
    featuresTitle: '为高密度桌面工作而设计。',
    featuresBody: '一套视觉语言贯穿所有页面，由 token 统一驱动。',
    features: [
      {
        icon: 'grid',
        title: '桌面紧凑',
        body: '13px 正文、28/32/36px 控件与 4px 间距基准，面向高密度工作流。',
      },
      {
        icon: 'settings',
        title: 'Design tokens',
        body: '颜色、间距、圆角与阴影统一为 --uilo-* 变量，不在页面里写死。',
      },
      {
        icon: 'list',
        title: '独立组件包',
        body: '按需安装单个组件或使用聚合包，不会额外引入未使用的包。',
      },
      {
        icon: 'eye',
        title: '浅色与深色',
        body: '一套 token、两种主题，不写重复的组件样式。',
      },
      {
        icon: 'check',
        title: '默认可访问',
        body: '焦点可见、键盘可达、语义 ARIA，并尊重减少动效。',
      },
      {
        icon: 'location',
        title: '文案国际化',
        body: '关闭、清空、分页与空数据文案随语言包切换。',
      },
    ],
    quick: {
      eyebrow: '快速开始',
      title: '三步跑起一个界面。',
      body: '安装一次、注册 Provider，然后按页面导入组件。',
      steps: [
        {
          index: '01',
          title: '安装',
          body: '添加聚合包或单个组件。',
          code: 'pnpm add @uilo/kit',
          language: 'bash',
        },
        {
          index: '02',
          title: '注册',
          body: '在应用入口统一设置语言与密度。',
          code: "app.use(UiloConfigProvider, { config: { size: 'md' } })",
          language: 'ts',
        },
        {
          index: '03',
          title: '使用',
          body: '从各自的包导入组件。',
          code: "import { UButton } from '@uilo/kit-button'",
          language: 'ts',
        },
      ],
    },
    cta: {
      title: '用 Uilo Kit 构建你的下一个桌面应用。',
      body: 'Token 驱动、默认可访问，浅色与深色开箱即用。',
    },
  },
};
