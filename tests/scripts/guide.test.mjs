import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { describe, it } from 'node:test';

const kitRoot = resolve(import.meta.dirname, '../..');
const docsRoot = join(kitRoot, 'docs');
const config = readFileSync(join(docsRoot, '.vitepress/config.mts'), 'utf8');

const sidebarBlock = config.slice(
  config.indexOf('const guideSidebar = {'),
  config.indexOf('export default defineDocsSiteConfig', config.indexOf('const guideSidebar = {')),
);

const zhStart = sidebarBlock.indexOf("'zh-CN': [");
const guideLinks = (locale) => {
  const start = sidebarBlock.indexOf(`'${locale}': [`);
  const end = locale === 'en-US' ? zhStart : sidebarBlock.length;
  const block = sidebarBlock.slice(start, end);
  return {
    links: [...block.matchAll(/link: '([^']+)'/g)].map((match) => match[1]),
    groups: [...block.matchAll(/text: '([^']+)',\n\s*items:/g)].map((match) => match[1]),
  };
};

const en = guideLinks('en-US');
const zh = guideLinks('zh-CN');

const toFile = (link) =>
  link.endsWith('/')
    ? join(docsRoot, link.slice(1), 'index.md')
    : join(docsRoot, `${link.slice(1)}.md`);

const markdownLinks = (text) => [...text.matchAll(/\]\((\/[^)\s]+)\)/g)].map((match) => match[1]);

describe('指南文档', () => {
  it('侧栏条目与页面文件一一对应', () => {
    assert.equal(en.links.length, zh.links.length, '中英指南条目数量不一致');
    for (const link of [...en.links, ...zh.links]) {
      assert.ok(existsSync(toFile(link)), `侧栏链接缺少页面文件：${link}`);
    }
  });

  it('侧栏使用四个分组', () => {
    for (const groups of [en.groups, zh.groups]) {
      assert.equal(groups.length, 4, `指南分组数量应为 4，实际 ${groups.join(' / ')}`);
    }
  });

  it('中英指南页面成对存在', () => {
    const files = (dir) => readdirSync(join(docsRoot, dir)).filter((file) => file.endsWith('.md'));
    assert.deepEqual(files('guide').sort(), files('zh-CN/guide').sort());
  });

  it('英文指南不含中文', () => {
    for (const file of readdirSync(join(docsRoot, 'guide'))) {
      if (!file.endsWith('.md')) continue;
      const text = readFileSync(join(docsRoot, 'guide', file), 'utf8');
      assert.doesNotMatch(text, /[\u4e00-\u9fff]/, `英文指南含中文：${file}`);
    }
  });

  it('站内链接使用当前语言前缀', () => {
    for (const file of readdirSync(join(docsRoot, 'guide'))) {
      if (!file.endsWith('.md')) continue;
      for (const link of markdownLinks(readFileSync(join(docsRoot, 'guide', file), 'utf8'))) {
        assert.doesNotMatch(link, /^\/zh-CN\//, `英文指南链接到中文页：${file} -> ${link}`);
      }
    }
    for (const file of readdirSync(join(docsRoot, 'zh-CN/guide'))) {
      if (!file.endsWith('.md')) continue;
      for (const link of markdownLinks(readFileSync(join(docsRoot, 'zh-CN/guide', file), 'utf8'))) {
        assert.doesNotMatch(link, /^\/kit\//, `中文指南链接不应包含站点 base：${file} -> ${link}`);
        assert.doesNotMatch(
          link,
          /^\/zh-CN\/zh-CN\//,
          `中文指南链接出现重复语言前缀：${file} -> ${link}`,
        );
      }
    }
  });
});
