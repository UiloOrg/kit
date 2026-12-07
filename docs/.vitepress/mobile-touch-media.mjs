/**
 * 文档站移动预览：iframe 内是桌面浏览器上下文，CSS 的 `(pointer: coarse)` 不会命中。
 * 运行器会给根节点写 `data-uilo-touch`，这里把组件自身的触控规则镜像一份到该属性下，
 * 让预览与真实触屏设备表现一致，同时不修改组件源码。
 */
export default function mobileTouchMedia() {
  return {
    postcssPlugin: 'uilo-mobile-touch-media',
    OnceExit(root, { result }) {
      const file = result.opts.from ?? '';
      if (/tokens\.css$/.test(file) || /preview-touch\.css$/.test(file)) return;
      root.walkAtRules('media', (atRule) => {
        if (!/pointer\s*:\s*coarse/.test(atRule.params)) return;
        const rest = atRule.params
          .split(/\s+and\s+/i)
          .filter((part) => !/pointer\s*:\s*coarse/.test(part))
          .join(' and ')
          .trim();
        if (rest && !/^\(.*\)$/.test(rest)) return;
        const clone = atRule.clone();
        clone.params = rest || 'all';
        clone.walkRules((rule) => {
          rule.selectors = rule.selectors.map((selector) => `html[data-uilo-touch] ${selector}`);
        });
        atRule.after(clone);
      });
    },
  };
}

mobileTouchMedia.postcss = true;
