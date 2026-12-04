import assert from 'node:assert/strict';
import test from 'node:test';

import { tableComponentPlugin } from '../../docs/.vitepress/markdown-table.mjs';

const token = (type, content = '') => ({ type, content, level: 1 });

const renderTable = () => {
  const tokens = [
    token('table_open'),
    token('thead_open'),
    token('tr_open'),
    token('th_open'),
    token('inline', '`分组`'),
    token('th_close'),
    token('tr_close'),
    token('thead_close'),
    token('tbody_open'),
    token('tr_open'),
    token('td_open'),
    token('inline', '`common`'),
    token('td_close'),
    token('tr_close'),
    token('tbody_close'),
    token('table_close'),
  ];
  let rule;
  const md = {
    core: { ruler: { push: (name, fn) => (rule = fn) } },
    renderInline: (content) => content.replace(/`([^`]*)`/g, '<code>$1</code>'),
  };
  class Token {
    constructor(type, tag, level) {
      this.type = type;
      this.tag = tag;
      this.level = level;
      this.content = '';
      this.block = false;
    }
  }
  tableComponentPlugin(md);
  rule({ tokens, Token, env: {} });
  return tokens;
};

test('Markdown tables are replaced with ContentTable props', () => {
  const tokens = renderTable();
  assert.equal(tokens.length, 1);
  assert.equal(tokens[0].type, 'html_block');
  assert.match(tokens[0].content, /^<ContentTable :headers='/);
  assert.match(tokens[0].content, /分组/);
  assert.match(tokens[0].content, /&lt;code&gt;common&lt;\/code&gt;/);
  assert.doesNotMatch(tokens[0].content, /\|/);
});

test('ContentTable props escape quotes and angle brackets', () => {
  const tokens = [
    token('table_open'),
    token('thead_open'),
    token('tr_open'),
    token('th_open'),
    token('inline', 'A'),
    token('th_close'),
    token('tr_close'),
    token('thead_close'),
    token('tbody_open'),
    token('tr_open'),
    token('td_open'),
    token('inline', "it's <b>bold</b>"),
    token('td_close'),
    token('tr_close'),
    token('tbody_close'),
    token('table_close'),
  ];
  let rule;
  const md = {
    core: { ruler: { push: (name, fn) => (rule = fn) } },
    renderInline: (content) => content,
  };
  class Token {
    constructor(type, tag, level) {
      this.type = type;
      this.tag = tag;
      this.level = level;
      this.content = '';
      this.block = false;
    }
  }
  tableComponentPlugin(md);
  rule({ tokens, Token, env: {} });
  assert.match(tokens[0].content, /&#39;/);
  assert.match(tokens[0].content, /&lt;b&gt;/);
});
