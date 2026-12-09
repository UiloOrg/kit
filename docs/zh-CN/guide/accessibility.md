# 可访问性

可访问性是组件的默认行为，但页面语义与文案仍由业务侧负责。

## 焦点与键盘

- 所有可交互元素都有可见焦点环：`--uilo-focus-ring-width` + `--uilo-color-focus-ring`。
- 浮层支持 `Esc` 关闭与焦点恢复；触发元素在关闭后重新获得焦点。
- 分页、树、菜单等复合组件使用原生 `button`，保证 Tab 顺序与回车/空格触发。

## 语义与名称

组件按场景输出 `role` 与 ARIA 属性：

| 场景     | 行为                                                |
| -------- | --------------------------------------------------- |
| 对话框   | `role="dialog"` + `aria-modal` + 标题关联或 `label` |
| 状态提示 | `role="alert"` / `role="status"` + `aria-live`      |
| 导航区域 | `nav` / `role="tree"` + `aria-label`                |
| 当前页码 | `aria-current="page"`                               |
| 加载中   | `aria-busy`                                         |

业务侧需要补充：

- 图标按钮必须传 `label`；
- 对话框没有可见标题时传 `label`；
- 表单控件与 `label` 建立关联（`id` + `for`）；
- 不要只用颜色表达状态，同时提供文本或图标。

## 内置文案

关闭、清除、空数据、分页与树展开/收起名称随语言包切换，默认中文：

```ts
import { createUiloConfig, enUS } from '@uilo/kit-config';

const config = createUiloConfig({ locale: enUS, localeName: 'en-US' });
app.use(config);
```

显式 props（如 `clear-label`、`prev-label`）始终优先。

## 动效与对比度

时间 token 在 `prefers-reduced-motion: reduce` 下自动归零；语义色与文本色来自同一套 token，默认满足正文对比度要求。主操作前景与背景按 4.5:1 选取（浅色 `action-primary` 取 `brand-700`，白字 5.26:1）。自定义品牌色时请自行验证对比度。

## 验证建议

- 只用键盘走完关键流程；
- 用屏幕阅读器检查名称与状态播报；
- 用 axe 等工具扫描页面；
- 在深色模式与 200% 缩放下检查溢出与焦点可见性。
