---
name: uilo-kit-zh-cn
description: "Uilo 前端组件与能力库：覆盖组件、函数与组合式函数。在使用 @uilo/kit 构建或修改页面、表单、表格、弹窗、导航与样式时使用。"
---

# uilo-kit-zh-cn 组件库技能

Uilo 前端组件与能力库：覆盖组件、函数与组合式函数。在使用 @uilo/kit 构建或修改页面、表单、表格、弹窗、导航与样式时使用。

## 使用方式

1. 先阅读下方索引，按组件或能力名称定位对应资源文件。
2. 打开索引指向的资源文件获取安装、示例与 API，再开始写代码。
3. 示例统一按包名导入，优先使用聚合包或单个子包，不复制组件实现。
4. 样式只消费 `--uilo-*` 设计变量；布局使用 `@uilo/kit-unit` 的 `px()`，字号使用字体 token。
5. 浮层与弹窗走组件提供的命令式或声明式 API；不要使用系统原生弹窗。
6. `resources/` 下每个文件都是独立子技能，带自己的名称与触发说明；只加载需要的子技能。

## 索引

文档站：https://uiloorg.github.io/kit/zh-CN/

### 基础

- resources/avatar.md — 图片头像与文字回退，支持尺寸、形状与在线状态。
- resources/badge.md — 状态与分类标签，支持圆点模式。
- resources/button.md — 触发动作的基础控件，支持变体、尺寸、加载态与块级布局。
- resources/button-group.md — 紧贴排列的按钮组，共享边框与圆角。
- resources/icon.md — 统一图标尺寸与可访问性；内置常用预置图标，也支持 SVG 插槽自定义。
- resources/link.md — 链接组件：支持普通地址与站内路由跳转（经 kit-navigation），带激活态、导航守卫与自定义渲染。
- resources/tag.md — 轻量分类与状态标记，支持语义色、尺寸、可关闭、可点击与图标。
- resources/typography.md — 统一标题、正文、说明与代码的字号、行高、色调和截断，保持页面层级一致。

### 表单

- resources/auto-complete.md — 输入关键词联想并选择建议项，支持本地与远程数据、自定义过滤、聚焦展开、默认高亮、循环导航、键盘操作和触屏内联列表。
- resources/calendar.md — 单月日期面板，支持单选与范围选择、最小/最大日期、禁用规则、周序号、日期格插槽与完整键盘操作。
- resources/cascader.md — 按层级逐级选择单个或多个选项，支持搜索路径高亮、悬停/点击展开、标签折叠、懒加载、自定义字段、路径分隔、加载态、键盘操作与移动端层级 tabs 下钻。
- resources/checkbox.md — 布尔选择控件，支持半选、只读、尺寸、原生表单属性、标签插槽与禁用。
- resources/checkbox-group.md — 管理一组复选值，支持选项列表、自定义插槽、全选半选、最少/最多选择与禁用。
- resources/color-picker.md — 可视化选择颜色，支持色板拖动、色相调节、十六进制输入与预设色。
- resources/date-picker.md — 选择日期、月份、年份或季度，支持范围选择、单月范围、自定义格式、可选区间、清空、日期格插槽与触屏底部面板。
- resources/date-time-picker.md — 在同一个面板内组合日历与时间列选择日期时间，支持步长、可选区间、清空与触屏分段面板。
- resources/form.md — 表单容器：统一字段布局与标签位置，提供原生校验、提交、重置与 invalid 事件。
- resources/form-field.md — 标签、提示、错误与控件的组合容器。
- resources/input.md — 单行文本输入，支持尺寸、原生属性、无效态、字符计数、可清空与前后缀。
- resources/input-number.md — 按固定步长增减数值，支持边界、精度、对齐、校验、表单属性与键盘操作。
- resources/input-otp.md — 一次性验证码输入，支持自动填充、格式化、布尔/字符遮罩、逐字符正则约束、按索引分隔、每格无障碍名称、表单提交与填满自动提交。
- resources/label.md — 表单字段的说明标签。
- resources/mentions.md — 基于多行输入的提及组件，支持多触发字符、候选过滤与查询校验、整块删除、键盘选择、错误/必填状态、自定义插槽与触屏内联列表。
- resources/radio.md — 单个单选项，支持受控与非受控、只读、必填、尺寸与按钮外观。
- resources/radio-group.md — 一组互斥的单选项，支持受控与非受控、只读、必填、尺寸、按钮外观与自定义选项。
- resources/rate.md — 在固定分值范围内打分，支持半星、只读、禁用、键盘调整与当前分值展示。
- resources/select.md — 自定义下拉选择器，支持本地筛选、远程搜索、多选新建、标签折叠、键盘导航与可访问性属性。
- resources/slider.md — 在连续或离散区间内选择数值，支持双滑块范围、格式化、尺寸与可访问性属性。
- resources/switch.md — 即时生效的布尔开关，支持受控与非受控、加载、异步确认、尺寸与表单属性。
- resources/textarea.md — 多行文本输入，支持自动高度、字数统计、尺寸、原生属性与可访问性关联。
- resources/time-picker.md — 以时/分/秒列选择时间，支持步长、可选区间、范围选择、清空与触屏底部面板。
- resources/transfer.md — 在两个列表之间移动选项，支持搜索命中高亮与自定义过滤、可关闭全选、单向添加、目标排序、错误/警告状态、面板底部插槽以及移动端逐项添加/移除。
- resources/tree-select.md — 从层级数据中选择单个或多个节点，支持搜索、路径、勾选联动、字段映射与移动端面板。
- resources/upload.md — 文件选择与拖拽上传入口，支持受控列表、类型/大小/数量校验、原生属性、自动上传事件与预览事件。

### 反馈

- resources/alert.md — 页面级语义提示，支持图标、操作区、关闭生命周期、实色/通栏与居中布局。
- resources/async-content.md — 为异步页面或区块编排加载、成功与错误三态，并提供统一重试入口。
- resources/loading-block.md — 页面居中加载块：固定居中、不锁滚动、不自动消失，可配合异步动作使用。
- resources/loading-overlay.md — 全屏加载遮罩：延迟显示、最短时长、滚动锁与命令式 API。
- resources/progress.md — 展示任务完成进度，支持确定/不确定、条纹与格式化文本。
- resources/result.md — 统一展示空、信息、警告、错误、成功与加载状态，共用同一套布局与操作区。
- resources/skeleton.md — 加载中的占位骨架。推荐使用 CLI 插件 `@uilo/cli-skeleton` 从真实页面生成形状。
- resources/spinner.md — 不确定进度的加载指示。
- resources/toast.md — 短暂显示操作结果，支持类型、关闭、悬停暂停、堆叠与内联预览。

### 布局

- resources/app-shell.md — 页面级骨架布局：由页头、侧栏、主内容与页脚组合；含页头或页脚时自动纵向排列，其余情况横向排列。
- resources/aspect-ratio.md — 按固定宽高比约束内容区域，宽度随容器变化，高度自动计算。
- resources/card.md — 内容分组容器，支持头部、操作、封面、主体与底部插槽。
- resources/collapse.md — 按组收起与展开内容，支持手风琴、受控展开、禁用与键盘导航。
- resources/divider.md — 分隔内容区域，支持文本、线型、对齐与间距。
- resources/grid.md — 24 栏响应式网格：行控制间距、对齐与换行，列控制跨栏、偏移、移动、顺序与断点。
- resources/splitter.md — 可拖拽的分割布局：水平或垂直分栏，支持初始尺寸、最小/最大限制、面板级禁用、键盘调整与嵌套。
- resources/stack.md — 按方向排列子元素的弹性布局。
- resources/sticky.md — 基于 CSS sticky 与 IntersectionObserver 的吸顶容器，支持偏移、层级、滚动容器与状态事件。
- resources/tabs.md — 在同级内容之间切换，支持受控/非受控、禁用项、line/card/card-border/icon 形态、吸顶、全部展开、滚动联动与键盘导航。
- resources/toolbar.md — 承载操作按钮的横向或纵向工具条。

### 导航

- resources/breadcrumb.md — 展示当前页面的层级路径。
- resources/menu.md — 导航菜单，支持纵向/水平排列、折叠图标模式、禁用项与键盘导航。
- resources/pagination.md — 页码导航，支持总数、每页条数、受控页码、省略号、禁用态，支持 layout 组合（总数、每页条数、跳转、右对齐）、页码数量、尺寸、单页隐藏、朴素/纯数字/实底/描边风格、圆形按钮与简洁模式。
- resources/segmented.md — 在少量互斥选项之间快速切换，支持受控、尺寸、块级、禁用与方向键导航。
- resources/steps.md — 展示多步骤流程的当前进度与状态。

### 浮层

- resources/dialog.md — 模态对话框，支持尺寸、宽度覆盖、遮罩与 Esc 关闭、焦点管理以及头/脚插槽。
- resources/drawer.md — 从四边滑出的面板，支持自定义尺寸、非模态、头部显隐、关闭拦截与完整开合事件；移动端动作面板可用底部抽屉加可点击列表实现。
- resources/dropdown.md — 触发器展开的操作菜单，支持分组、键盘导航、自定义内容与列表语义。
- resources/image-viewer.md — 全屏图片查看：双指/滚轮缩放、旋转、触摸滑动与方向键切换、点/数字指示器、Esc 关闭、焦点循环与焦点恢复，支持内联预览与减少动画偏好。
- resources/popconfirm.md — 在触发元素旁就地确认操作，替代系统原生 confirm；支持危险操作、加载态、受控与自定义操作。
- resources/popover.md — 点击或悬停触发的浮层。
- resources/popup.md — 独立淡入淡出遮罩、位置、过渡、滚动锁与焦点管理的弹层基元。
- resources/tooltip.md — 悬浮、聚焦或点击时显示简短说明，支持 12 个方向、箭头、延迟、受控显示与自动翻转。

### 数据

- resources/carousel.md — 图片轮播：自动播放、循环、指示器、箭头、悬停暂停与键盘切换，尊重减少动画偏好。
- resources/countdown.md — 按目标时间计算剩余或已用时间，支持天数/时分秒、格式占位、自定义间隔、开始/暂停/继续与结束事件。
- resources/descriptions.md — 以标签-值的形式展示多项只读信息，支持列数、边框、横向/纵向排列与跨列。
- resources/image.md — 带占位与失败回退的图片组件，支持填充方式、原生懒加载、原生图片属性与点击预览事件（不内置查看器）。
- resources/list.md — 纵向排列的内容列表，支持描述、图标、值、激活项、键盘操作、加载骨架、空状态与头尾插槽。
- resources/statistic.md — 突出展示关键指标，支持千分位、精度、前后缀、趋势与自定义格式化。
- resources/table.md — 轻量数据表格，支持列宽、对齐、省略、排序、行选择、固定表头、加载骨架、空状态与自定义单元格。
- resources/timeline.md — 按时间顺序展示事件，支持左右与交替布局、倒序、语义节点颜色与自定义节点。
- resources/tree.md — 层级数据的展开、选择与勾选，支持父子联动、键盘导航、空状态与自定义节点。

### 通用

- resources/kit-config.md — Uilo 前端全局配置：应用级配置实例、Provider 子作用域、组件默认值与内置文案语言包。
- resources/kit-style.md — Uilo 初始化样式：引入 design tokens，默认只初始化 Uilo 组件自身样式，可按配置开启全站初始化。
- resources/kit-sub-components.md — 复合组件透传的共享实现：把「内部子组件配置」与「组件自身 props/events」按固定优先级合并。
- resources/kit-tokens.md — Uilo 的 design tokens：颜色、间距、字号、圆角、阴影与主题变量，统一以 CSS 自定义属性 `--uilo-*` 暴露。

### 函数

- resources/kit-canvas.md — canvas 与图片的通用能力：加载图片、按 JSON 配置生成图片、导出 data URL / Blob、触发下载、绘制到 canvas。具体业务模板内容由调用方提供。
- resources/kit-clipboard.md — 复制与读取系统剪贴板：优先使用异步 Clipboard API，不可用时回退到临时 textarea。
- resources/kit-env.md — 浏览器与容器环境识别：移动端、iOS / Android、微信、Electron、独立应用（PWA）与查询参数。
- resources/kit-i18n.md — 前端运行时多语言：对象访问、ICU 格式化与 Vue 集成。服务端语言包与生成 CLI 在 `@uilo/i18n`。
- resources/kit-navigation.md — 统一 Vue 3 应用的导航入口：`push / replace / go / back / forward`、插件管道、跳转策略分流与透传参数。
- resources/kit-overlay.md — 命令式组件调用与浮层基础能力。
- resources/kit-script.md — 动态注入外部脚本：按地址去重、可设超时、支持 `data-*` 属性与 SRI。
- resources/kit-unit.md — 按当前响应式方案转换传入尺寸：布局输出 `calc(n * var(--uilo-unit))`（默认 1px），字号输出 `calc(n * var(--uilo-font-unit))`（默认 0.0625rem），不随触屏模式切换布局单位。

### 组合式函数

- resources/kit-use-async-action.md — 包装一次异步点击 / 提交动作，提供并发去重与 `loading` 状态；不内置全局 toast 或 loading 单例。
- resources/kit-use-controllable-state.md — 统一受控与非受控状态，供 `v-model` 组件复用。
- resources/kit-use-id.md — 为组件生成稳定、可读、可用于 `label` / `aria-*` 关联的 id。
