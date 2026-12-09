# Kit 组件覆盖矩阵

组件目录是唯一事实源：`pnpm sync:components` 从 `packages/<分类>/<目录>` 扫描，同步聚合入口（`src/index.ts`、`package.json`）与本页“已实现”表。新增或删除组件目录后运行一次，不要再手改聚合入口；`pnpm check:components` 会在 CI/本地门禁中拦下漂移。

“缺口”表人工维护，记录与 Ant Design、Element Plus、Naive UI、shadcn/ui、Material UI、Radix Primitives 对比后仍未实现的组件。状态含义：

- `missing`：确定要补，未排期，必须标优先级；
- `deferred`：暂缓，必须写明原因与触发条件；
- `covered`：由现有组件承担，参考实现必须是已实现包。

新增组件时可先登记为 `missing`，实现后新增目录并运行同步脚本，再从缺口表移除。

## 已实现

<!-- components:implemented:start -->

| 分类       | 目录             | 包                         |
| ---------- | ---------------- | -------------------------- |
| basic      | avatar           | @uilo/kit-avatar           |
| basic      | badge            | @uilo/kit-badge            |
| basic      | button           | @uilo/kit-button           |
| basic      | button-group     | @uilo/kit-button-group     |
| basic      | icon             | @uilo/kit-icon             |
| basic      | link             | @uilo/kit-link             |
| basic      | tag              | @uilo/kit-tag              |
| basic      | typography       | @uilo/kit-typography       |
| form       | auto-complete    | @uilo/kit-auto-complete    |
| form       | calendar         | @uilo/kit-calendar         |
| form       | cascader         | @uilo/kit-cascader         |
| form       | checkbox         | @uilo/kit-checkbox         |
| form       | checkbox-group   | @uilo/kit-checkbox-group   |
| form       | color-picker     | @uilo/kit-color-picker     |
| form       | date-picker      | @uilo/kit-date-picker      |
| form       | date-time-picker | @uilo/kit-date-time-picker |
| form       | form             | @uilo/kit-form             |
| form       | form-field       | @uilo/kit-form-field       |
| form       | input            | @uilo/kit-input            |
| form       | input-number     | @uilo/kit-input-number     |
| form       | input-otp        | @uilo/kit-input-otp        |
| form       | label            | @uilo/kit-label            |
| form       | mentions         | @uilo/kit-mentions         |
| form       | radio            | @uilo/kit-radio            |
| form       | radio-group      | @uilo/kit-radio-group      |
| form       | rate             | @uilo/kit-rate             |
| form       | select           | @uilo/kit-select           |
| form       | slider           | @uilo/kit-slider           |
| form       | switch           | @uilo/kit-switch           |
| form       | textarea         | @uilo/kit-textarea         |
| form       | time-picker      | @uilo/kit-time-picker      |
| form       | transfer         | @uilo/kit-transfer         |
| form       | tree-select      | @uilo/kit-tree-select      |
| form       | upload           | @uilo/kit-upload           |
| feedback   | alert            | @uilo/kit-alert            |
| feedback   | async-content    | @uilo/kit-async-content    |
| feedback   | loading-block    | @uilo/kit-loading-block    |
| feedback   | loading-overlay  | @uilo/kit-loading-overlay  |
| feedback   | progress         | @uilo/kit-progress         |
| feedback   | result           | @uilo/kit-result           |
| feedback   | skeleton         | @uilo/kit-skeleton         |
| feedback   | spinner          | @uilo/kit-spinner          |
| feedback   | toast            | @uilo/kit-toast            |
| layout     | app-shell        | @uilo/kit-app-shell        |
| layout     | aspect-ratio     | @uilo/kit-aspect-ratio     |
| layout     | card             | @uilo/kit-card             |
| layout     | collapse         | @uilo/kit-collapse         |
| layout     | divider          | @uilo/kit-divider          |
| layout     | grid             | @uilo/kit-grid             |
| layout     | splitter         | @uilo/kit-splitter         |
| layout     | stack            | @uilo/kit-stack            |
| layout     | sticky           | @uilo/kit-sticky           |
| layout     | tabs             | @uilo/kit-tabs             |
| layout     | toolbar          | @uilo/kit-toolbar          |
| navigation | breadcrumb       | @uilo/kit-breadcrumb       |
| navigation | menu             | @uilo/kit-menu             |
| navigation | pagination       | @uilo/kit-pagination       |
| navigation | segmented        | @uilo/kit-segmented        |
| navigation | steps            | @uilo/kit-steps            |
| overlay    | dialog           | @uilo/kit-dialog           |
| overlay    | drawer           | @uilo/kit-drawer           |
| overlay    | dropdown         | @uilo/kit-dropdown         |
| overlay    | image-viewer     | @uilo/kit-image-viewer     |
| overlay    | popconfirm       | @uilo/kit-popconfirm       |
| overlay    | popover          | @uilo/kit-popover          |
| overlay    | popup            | @uilo/kit-popup            |
| overlay    | tooltip          | @uilo/kit-tooltip          |
| data       | carousel         | @uilo/kit-carousel         |
| data       | countdown        | @uilo/kit-countdown        |
| data       | descriptions     | @uilo/kit-descriptions     |
| data       | image            | @uilo/kit-image            |
| data       | list             | @uilo/kit-list             |
| data       | statistic        | @uilo/kit-statistic        |
| data       | table            | @uilo/kit-table            |
| data       | timeline         | @uilo/kit-timeline         |
| data       | tree             | @uilo/kit-tree             |

<!-- components:implemented:end -->

## 选型：Cascader 与 TreeSelect

两者都消费树形数据，但交互模型不同，不是重复组件：

- `UCascader`：逐列下钻。PC 多列联动，移动端层级 tabs + 单列列表；强调“按路径收敛”，适合地区、分类等固定层级。
- `UTreeSelect`：下拉树。展开/收起节点，支持任意节点选择、多选、复选框与整树搜索；适合层级深、需要跨层检索的场景。

需要“按层浏览并看到路径”用 Cascader；需要“在一棵树里搜索/多选”用 TreeSelect。底层扁平化、路径查找与搜索匹配应复用同一套工具，避免两处实现漂移。

## 缺口

<!-- components:gaps:start -->

| 组件           | 状态     | 参考实现                  | 优先级 | 说明                                                                        |
| -------------- | -------- | ------------------------- | ------ | --------------------------------------------------------------------------- |
| Tour           | missing  | Ant/Element               | P1     | 分步引导                                                                    |
| Notification   | missing  | Ant/Element/Naive         | P1     | 带标题、操作与持久时长的通知，Toast 不覆盖                                  |
| ContextMenu    | missing  | shadcn/Radix              | P1     | 右键菜单                                                                    |
| Command        | missing  | shadcn                    | P1     | 命令面板与全局搜索                                                          |
| ScrollArea     | missing  | shadcn/Element(Scrollbar) | P1     | 自定义滚动条容器                                                            |
| Anchor         | missing  | Ant/Element               | P1     | 锚点导航                                                                    |
| BackTop        | missing  | Ant/Element/Naive         | P1     | 回到顶部                                                                    |
| Affix          | missing  | Ant/Element               | P1     | 固钉，滚动基准与 Sticky 不同                                                |
| ToggleGroup    | missing  | shadcn/Radix              | P1     | 单选/多选按钮组语义                                                         |
| FloatButton    | missing  | Ant                       | P1     | 悬浮操作按钮                                                                |
| InfiniteScroll | missing  | Element                   | P1     | 无限滚动加载                                                                |
| Watermark      | missing  | Ant/Element               | P1     | 页面水印                                                                    |
| QRCode         | missing  | Ant                       | P1     | 二维码                                                                      |
| PageHeader     | deferred | Ant(已弃用)/Element       | -      | 上游已弃用；触发：出现页头需求时用 Breadcrumb + Tabs + 标题组合，不单独立项 |
| Chart          | deferred | -                         | -      | 图表属业务或第三方库；触发：文档站或后台确需内置图表时再评估                |
| VirtualTable   | deferred | Ant/Element               | -      | 触发：单页数据超过 200 行且出现滚动卡顿，再为 Table 增加虚拟滚动            |
| Empty          | covered  | @uilo/kit-result          | -      | 空状态由 Result status="empty" 承担                                         |
| HoverCard      | covered  | @uilo/kit-popover         | -      | 悬浮卡片用 Popover 实现                                                     |
| Sheet          | covered  | @uilo/kit-drawer          | -      | 侧滑面板用 Drawer 实现                                                      |
| Resizable      | covered  | @uilo/kit-splitter        | -      | 可调整分区用 Splitter 实现                                                  |
| Sonner         | covered  | @uilo/kit-toast           | -      | 消息提示用 Toast 实现                                                       |
| Sidebar        | covered  | @uilo/kit-app-shell       | -      | 应用侧边栏用 AppShell 布局承担                                              |
| Menubar        | covered  | @uilo/kit-menu            | -      | 菜单栏用 Menu 横向模式承担                                                  |
| NavigationMenu | covered  | @uilo/kit-menu            | -      | 导航菜单用 Menu 承担                                                        |

<!-- components:gaps:end -->
