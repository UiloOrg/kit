import { getKitHomeStats, kitVersion } from './home/kit-meta';

export interface HomeFeature {
  icon: string;
  title: string;
  body: string;
}

export interface HomeStatLabels {
  components: string;
  packages: string;
  categories: string;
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
  skill: {
    eyebrow: string;
    title: string;
    body: string;
    code: string;
    link: string;
    linkLabel: string;
  };
  cta: {
    title: string;
    body: string;
  };
}

const enStats = getKitHomeStats('en-US');
const zhStats = getKitHomeStats('zh-CN');

export const homeCopy: Record<'zh' | 'en', HomeCopy> = {
  en: {
    eyebrow: 'UILO KIT',
    title: 'More than a component library.\nA frontend capability suite.',
    lead: `${enStats.components} components as independent npm packages, with built-in responsive layout, pluggable routing, imperative APIs, sub-component passthrough, layered design tokens, and global defaults. Turn your UI library into infrastructure.`,
    primary: 'Get started',
    secondary: 'Browse components',
    playground: 'Open playground',
    github: 'GitHub',
    install: 'pnpm add @uilo/kit',
    copyLabel: 'Copy install command',
    copiedLabel: 'Copied',
    meta: ['Vue 3.5+', 'TypeScript', `${enStats.components} components`, 'SSR / Electron'],
    hero: {
      cardTitle: 'Install application',
      cardBody: 'Choose a version and install it into your library.',
      cardInput: 'Application name',
      cardSwitch: 'Auto update',
      cardAction: 'Install',
      cardBadge: 'Stable',
      listTitle: 'Recent installs',
      listRows: [
        { name: 'Uilo Hub', version: kitVersion, status: 'Installed' },
        { name: 'Uilo Launcher', version: kitVersion, status: 'Installed' },
      ],
      progressLabel: 'Installing',
    },
    stats: {
      components: 'components',
      packages: 'packages',
      categories: 'categories',
    },
    showcase: {
      eyebrow: 'Components',
      title: 'Components for real desktop screens.',
      body: 'From status badges to tables and feedback, covering the structures common to desktop screens. Every page ships with live examples and the full API.',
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
    featuresTitle: 'Not another component library.',
    featuresBody:
      'Components, hooks and browser capabilities built as configurable, composable, testable infrastructure. Each component and capability publishes unit and E2E test reports, with 100% line coverage required on src/**.',
    features: [
      {
        icon: 'grid',
        title: 'Responsive to the interaction layer',
        body: 'Container queries plus pointer detection. Layout stays in px, type in rem, and touch switches to the right surface.',
      },
      {
        icon: 'location',
        title: 'Routing without coupling',
        body: 'Strategies and a plugin pipeline keep components off vue-router. External links go through the injected openExternal.',
      },
      {
        icon: 'external-link',
        title: 'Imperative APIs with full power',
        body: 'openDialog and openImperative accept props, events, slots and exit transitions, matching declarative components.',
      },
      {
        icon: 'list',
        title: 'Sub-components you can customize',
        body: 'subComponents passes props, events and slots with one priority model, plus template slots and exposed refs.',
      },
      {
        icon: 'settings',
        title: 'Layered design tokens',
        body: 'Primitive to semantic to component, OKLCH color scales, per-token runtime overrides and scoped themes.',
      },
      {
        icon: 'filter',
        title: 'Global defaults for props, events and slots',
        body: 'componentsDefault covers props, events and slots. Nested providers merge, scope and restore automatically.',
      },
      {
        icon: 'download',
        title: 'One package per capability',
        body: 'Install a single component with its own version, tests and CI; the aggregate entry only re-exports.',
      },
      {
        icon: 'check',
        title: 'Accessible by default',
        body: 'APG keyboard and focus patterns, ARIA semantics, focus traps and reduced-motion handling live in the component.',
      },
      {
        icon: 'eye',
        title: 'Engineered delivery',
        body: 'Real-browser E2E, mobile audits, per-component unit + E2E reports and a docs site. Open Test reports in the nav to inspect any component; src/** line coverage must stay at 100%.',
      },
    ],
    quick: {
      eyebrow: 'Quick start',
      title: 'Three steps, then scale.',
      body: 'Install one package or the suite, set defaults once, then call components declaratively or imperatively.',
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
          title: 'Set defaults',
          body: 'Set density, theme and component defaults once.',
          code: "config.set({ theme: 'dark', componentsDefault: { UButton: { props: { size: 'sm' } } } })",
          language: 'ts',
        },
        {
          index: '03',
          title: 'Call it',
          body: 'Declarative or imperative, with the same power.',
          code: "openDialog({ message: 'Saved', events: { confirm } })",
          language: 'ts',
        },
      ],
    },
    skill: {
      eyebrow: 'AI agent skill',
      title: 'Every component, ready for coding agents.',
      body: 'The package ships English and Chinese Agent Skills–compatible skills. Each SKILL.md indexes every component and capability, and each resources/*.md file is a sub-skill with its own APIs and examples. Sync one language skill into your agent directories and let agents open only the components they need.',
      code: 'pnpm add @uilo/kit\nnpx skills sync -y --include @uilo/kit#uilo-kit          # English\nnpx skills sync -y --include @uilo/kit#uilo-kit-zh-cn   # Chinese',
      link: '/guide/agent-skill',
      linkLabel: 'Integration guide',
    },
    cta: {
      title: 'Turn your component library into infrastructure.',
      body: `${enStats.components} components across ${enStats.categories} categories, with tokens, routing, config and overlays that stay extensible.`,
    },
  },
  zh: {
    eyebrow: 'UILO KIT',
    title: '不止组件库，\n是前端能力套件。',
    lead: `${zhStats.components} 个组件、独立 npm 包，内置响应式、可插拔路由、命令式调用、复合组件透传、三层 Design Tokens 与全局默认配置。把组件库变成可扩展的基础设施。`,
    primary: '快速开始',
    secondary: '浏览组件',
    playground: '打开演练场',
    github: 'GitHub',
    install: 'pnpm add @uilo/kit',
    copyLabel: '复制安装命令',
    copiedLabel: '已复制',
    meta: ['Vue 3.5+', 'TypeScript', `${zhStats.components} 个组件`, 'SSR / Electron'],
    hero: {
      cardTitle: '安装应用',
      cardBody: '选择版本并安装到你的应用库。',
      cardInput: '应用名称',
      cardSwitch: '自动更新',
      cardAction: '安装',
      cardBadge: '稳定版',
      listTitle: '最近安装',
      listRows: [
        { name: 'Uilo Hub', version: kitVersion, status: '已安装' },
        { name: 'Uilo Launcher', version: kitVersion, status: '已安装' },
      ],
      progressLabel: '安装中',
    },
    stats: {
      components: '个组件',
      packages: '个包',
      categories: '个分类',
    },
    showcase: {
      eyebrow: '组件',
      title: '为桌面界面准备好的组件。',
      body: '从状态标识到表格与反馈，覆盖常见桌面界面结构。每个组件页都提供可运行示例与完整 API。',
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
    featuresTitle: '不是"又一个组件库"。',
    featuresBody:
      '把组件、hooks 与浏览器能力做成可配置、可组合、可测试的基础设施。每个组件与能力都提供单元与 E2E 测试报告，src/** 行覆盖率要求 100%。',
    features: [
      {
        icon: 'grid',
        title: '响应式深入到交互层',
        body: '容器查询 + 指针能力判定；布局用 px、字号用 rem，触屏自动切换到合适的交互表面。',
      },
      {
        icon: 'location',
        title: '路由无关的 Location',
        body: '策略 + 插件管道让组件不绑定 vue-router；外链统一走注入的 openExternal，Electron 同样适用。',
      },
      {
        icon: 'external-link',
        title: '命令式调用具备全能力',
        body: 'openDialog / openImperative 支持 props、events、slots 与离场动画，和声明式组件能力对齐。',
      },
      {
        icon: 'list',
        title: '复合组件可深度定制',
        body: 'subComponents 统一透传 props/events/slots，配套模板插槽与 ref，封装不牺牲灵活性。',
      },
      {
        icon: 'settings',
        title: '三层 Design Tokens',
        body: 'Primitive → Semantic → Component，OKLCH 色阶，支持运行时逐键覆盖与作用域主题。',
      },
      {
        icon: 'filter',
        title: '全局默认覆盖 props/events/slots',
        body: 'componentsDefault 三态默认值，Provider 递归作用域，卸载后自动回退父级。',
      },
      {
        icon: 'download',
        title: '一库一仓一包',
        body: '每个组件独立安装、独立版本、独立测试与 CI；聚合入口只做 re-export。',
      },
      {
        icon: 'check',
        title: '可访问性默认开启',
        body: '按 APG 实现键盘与焦点，ARIA 语义、焦点陷阱、减少动效都由组件负责。',
      },
      {
        icon: 'eye',
        title: '工程化交付',
        body: '真实浏览器 E2E、移动端审计、逐组件单元 + E2E 测试报告与文档站。顶部「测试报告」可查看每个组件的用例与覆盖率；src/** 行覆盖率要求 100%。',
      },
    ],
    quick: {
      eyebrow: '快速开始',
      title: '三步接入，按需扩展。',
      body: '装一个包或整个套件，设一次全局默认，再用声明式或函数式调用。',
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
          title: '设默认',
          body: '统一主题、密度与组件默认值。',
          code: "config.set({ theme: 'dark', componentsDefault: { UButton: { props: { size: 'sm' } } } })",
          language: 'ts',
        },
        {
          index: '03',
          title: '调用',
          body: '声明式或函数式，能力一致。',
          code: "openDialog({ message: '已保存', events: { confirm } })",
          language: 'ts',
        },
      ],
    },
    skill: {
      eyebrow: 'AI 组件库 Skill',
      title: '每个组件都准备好给编码代理使用。',
      body: '包内自带中英双语、兼容 Agent Skills 规范的组件库 skill：每份 SKILL.md 都按分类索引全部组件与能力，每个 resources/*.md 都是带完整 API 与示例的子技能。同步一种语言到代理目录后，代理只按需打开相关组件。',
      code: 'pnpm add @uilo/kit\nnpx skills sync -y --include @uilo/kit#uilo-kit          # 英文\nnpx skills sync -y --include @uilo/kit#uilo-kit-zh-cn   # 中文',
      link: '/guide/agent-skill',
      linkLabel: '查看接入方案',
    },
    cta: {
      title: '把组件库变成你的基础设施。',
      body: `${zhStats.components} 个组件、${zhStats.categories} 个分类，从 tokens 到 location，都可配置、可扩展、可测试。`,
    },
  },
};
