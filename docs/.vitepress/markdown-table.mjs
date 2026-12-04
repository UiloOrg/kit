const plainText = (value) =>
  value
    .replace(/`([^`]*)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1');

const escapeAttr = (value) =>
  value.replace(/&/g, '&amp;').replace(/'/g, '&#39;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const collectTable = (tokens, start, end, md, env) => {
  const headers = [];
  const rows = [];
  let row = null;
  let inHead = false;
  for (let index = start + 1; index < end; index += 1) {
    const token = tokens[index];
    if (token.type === 'thead_open') inHead = true;
    else if (token.type === 'thead_close') inHead = false;
    else if (token.type === 'tr_open') row = [];
    else if (token.type === 'tr_close') {
      if (row) {
        if (inHead) headers.push(...row);
        else rows.push(row);
      }
      row = null;
    } else if ((token.type === 'th_open' || token.type === 'td_open') && row) {
      const inline = tokens[index + 1];
      if (inline?.type !== 'inline') {
        row.push('');
      } else {
        row.push(inHead ? plainText(inline.content) : md.renderInline(inline.content, env));
      }
    }
  }
  return { headers, rows };
};

/** 所有 Markdown 表格统一渲染为 ContentTable 组件，页面无需逐处声明。 */
export const tableComponentPlugin = (md) => {
  md.core.ruler.push('uilo-table-component', (state) => {
    const tokens = state.tokens;
    for (let index = 0; index < tokens.length; index += 1) {
      if (tokens[index].type !== 'table_open') continue;
      let end = index + 1;
      while (end < tokens.length && tokens[end].type !== 'table_close') end += 1;
      if (end >= tokens.length) continue;
      const { headers, rows } = collectTable(tokens, index, end, md, state.env);
      const token = new state.Token('html_block', '', 0);
      token.block = true;
      token.level = tokens[index].level;
      token.content = `<ContentTable :headers='${escapeAttr(
        JSON.stringify(headers),
      )}' :rows='${escapeAttr(JSON.stringify(rows))}' />\n`;
      tokens.splice(index, end - index + 1, token);
    }
  });
};
