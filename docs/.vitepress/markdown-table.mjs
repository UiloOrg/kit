const plainText = (value) =>
  value
    .replace(/`([^`]*)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1');

const escapeAttr = (value) =>
  value.replace(/&/g, '&amp;').replace(/'/g, '&#39;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const appendCell = (state, inline, context) => {
  if (!state.row) return;
  if (inline?.type !== 'inline') {
    state.row.push('');
    return;
  }
  state.row.push(
    state.inHead ? plainText(inline.content) : context.md.renderInline(inline.content, context.env),
  );
};

const closeRow = (state) => {
  if (!state.row) return;
  if (state.inHead) state.headers.push(...state.row);
  else state.rows.push(state.row);
  state.row = null;
};

const applyToken = (state, token, nextToken, context) => {
  if (token.type === 'thead_open') state.inHead = true;
  else if (token.type === 'thead_close') state.inHead = false;
  else if (token.type === 'tr_open') state.row = [];
  else if (token.type === 'tr_close') closeRow(state);
  else if (token.type === 'th_open' || token.type === 'td_open') {
    appendCell(state, nextToken, context);
  }
};

const collectTable = (tokens, start, end, context) => {
  const state = { headers: [], rows: [], row: null, inHead: false };
  for (let index = start + 1; index < end; index += 1) {
    applyToken(state, tokens[index], tokens[index + 1], context);
  }
  return { headers: state.headers, rows: state.rows };
};

const findTableEnd = (tokens, start) => {
  let end = start + 1;
  while (end < tokens.length && tokens[end].type !== 'table_close') end += 1;
  return end;
};

const toContentTable = (headers, rows) =>
  `<ContentTable :headers='${escapeAttr(JSON.stringify(headers))}' :rows='${escapeAttr(
    JSON.stringify(rows),
  )}' />\n`;

/** 所有 Markdown 表格统一渲染为 ContentTable 组件，页面无需逐处声明。 */
export const tableComponentPlugin = (md) => {
  md.core.ruler.push('uilo-table-component', (state) => {
    const { tokens } = state;
    for (let index = 0; index < tokens.length; index += 1) {
      if (tokens[index].type !== 'table_open') continue;
      const end = findTableEnd(tokens, index);
      if (end >= tokens.length) continue;
      const context = { md, env: state.env };
      const { headers, rows } = collectTable(tokens, index, end, context);
      const token = new state.Token('html_block', '', 0);
      token.block = true;
      token.level = tokens[index].level;
      token.content = toContentTable(headers, rows);
      tokens.splice(index, end - index + 1, token);
    }
  });
};
