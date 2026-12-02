# 设计原则

Uilo Kit 面向桌面端高密度界面。所有组件遵循同一组取舍，避免风格漂移。

## 桌面优先

正文 13px，控件高度 28 / 32 / 36px，间距以 4px 为基准。信息密度优先于视觉留白，但不牺牲点击区域与可读性。

## 中性表面与单一强调色

界面以中性色表面构成层级，只保留一个强调色 `--uilo-color-action-primary`。语义色仅用于状态（成功、警告、危险、信息），不作为装饰。

## Token 分层

视觉值分三层：primitive → semantic → component。组件只消费 semantic token，主题、品牌与局部覆盖都在 token 层完成，不写组件选择器。

```css
[data-brand='acme'] {
  --uilo-color-action-primary: oklch(0.55 0.21 262);
}
```

## 可访问是默认值

焦点可见、键盘可达、语义 ARIA、对比度达标、尊重 `prefers-reduced-motion`。组件提供结构与默认密度，业务侧负责提供文案与页面语义。

## 独立组件包

每个组件独立成包，可按需安装与升级；`@uilo/kit` 只做聚合导出。组件的类型、样式与内置文案随包发布。

## 下一步

- [Design tokens](/zh-CN/guide/tokens)
- [主题定制](/zh-CN/guide/theme)
- [布局与密度](/zh-CN/guide/layout)
- [可访问性](/zh-CN/guide/accessibility)
