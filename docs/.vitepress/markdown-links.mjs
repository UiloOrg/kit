const LOCALE_PREFIX = '/zh-CN';
const SITE_ROOTS = ['/guide', '/components', '/playground'];

const isSitePath = (href) => {
  const path = href.split(/[?#]/)[0];
  return path === '/' || SITE_ROOTS.some((root) => path === root || path.startsWith(`${root}/`));
};

const isLocalizable = (href) =>
  href === '/' || href.startsWith(`${LOCALE_PREFIX}/`) || isSitePath(href);

const localize = (href, chinese) => {
  const [, path = '', suffix = ''] = href.match(/^([^?#]*)(.*)$/) ?? [];
  const bare =
    path === LOCALE_PREFIX
      ? '/'
      : path.startsWith(`${LOCALE_PREFIX}/`)
        ? path.slice(LOCALE_PREFIX.length)
        : path;
  if (!chinese) return `${bare}${suffix}`;
  return bare === '/' ? `${LOCALE_PREFIX}/${suffix}` : `${LOCALE_PREFIX}${bare}${suffix}`;
};

const applyExternal = (token) => {
  const href = token.attrGet('href') ?? '';
  if (!/^https?:\/\//i.test(href)) return;
  token.attrSet('target', '_blank');
  const rel = token.attrGet('rel');
  if (!rel?.includes('noopener')) {
    token.attrSet('rel', rel ? `${rel} noopener noreferrer` : 'noopener noreferrer');
  }
};

const applySite = (token, chinese) => {
  const href = token.attrGet('href') ?? '';
  if (!href || !isLocalizable(href)) return;
  token.attrSet('href', localize(href, chinese));
};

const visit = (tokens, apply) => {
  for (const token of tokens) {
    apply(token);
    if (token.children) visit(token.children, apply);
  }
};

/** 站内链接按页面语言自动补前缀，外链统一新窗口与安全属性，文档无需逐处手写。 */
export const linkPlugin = (md) => {
  md.core.ruler.push('uilo-links', (state) => {
    const chinese = String(state.env?.relativePath ?? '').startsWith('zh-CN/');
    visit(state.tokens, (token) => {
      if (token.type !== 'link_open') return;
      applySite(token, chinese);
      applyExternal(token);
    });
  });
};
