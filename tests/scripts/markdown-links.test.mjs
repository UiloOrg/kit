import assert from 'node:assert/strict';
import test from 'node:test';

import { linkPlugin } from '../../docs/.vitepress/markdown-links.mjs';

class Token {
  constructor(type, attrs = {}) {
    this.type = type;
    this.attrs = { ...attrs };
    this.children = null;
  }

  attrGet(name) {
    return this.attrs[name] ?? null;
  }

  attrSet(name, value) {
    this.attrs[name] = value;
  }
}

const render = (href, relativePath) => {
  const link = new Token('link_open', { href });
  const inline = new Token('inline');
  inline.children = [link];
  const tokens = [new Token('paragraph_open'), inline, new Token('paragraph_close')];
  let rule;
  const md = { core: { ruler: { push: (name, fn) => (rule = fn) } } };
  linkPlugin(md);
  rule({ tokens, env: { relativePath } });
  return link.attrs;
};

test('Chinese pages gain the locale prefix', () => {
  assert.equal(render('/guide/theme', 'zh-CN/guide/usage.md').href, '/zh-CN/guide/theme');
  assert.equal(
    render('/zh-CN/components/kit-i18n', 'zh-CN/guide/i18n.md').href,
    '/zh-CN/components/kit-i18n',
  );
  assert.equal(render('/playground', 'zh-CN/guide/usage.md').href, '/zh-CN/playground');
});

test('English pages keep unprefixed links and drop stray locale prefixes', () => {
  assert.equal(render('/guide/theme', 'guide/usage.md').href, '/guide/theme');
  assert.equal(render('/zh-CN/guide/theme', 'guide/usage.md').href, '/guide/theme');
});

test('non-document paths, anchors and external links are handled separately', () => {
  const asset = render('/screenshots/a.png', 'zh-CN/guide/usage.md');
  assert.equal(asset.href, '/screenshots/a.png');
  assert.equal(render('#section', 'zh-CN/guide/usage.md').href, '#section');
  const external = render('https://github.com/UiloOrg/kit', 'zh-CN/guide/usage.md');
  assert.equal(external.target, '_blank');
  assert.equal(external.rel, 'noopener noreferrer');
});

test('existing rel values are preserved without duplicate noopener', () => {
  const link = new Token('link_open', { href: 'https://example.com', rel: 'nofollow' });
  const inline = new Token('inline');
  inline.children = [link];
  let rule;
  linkPlugin({ core: { ruler: { push: (name, fn) => (rule = fn) } } });
  rule({ tokens: [inline], env: { relativePath: 'zh-CN/guide/usage.md' } });
  assert.equal(link.attrs.rel, 'nofollow noopener noreferrer');
});
