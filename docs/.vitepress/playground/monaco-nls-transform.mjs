// @vue/repl 内置的 monaco-editor-core 保留了字符串 NLS key，而官方 _VSCODE_NLS_MESSAGES 只认数字索引。
// 这里给 localize/localize2 补上字符串 key 的运行时词典查询，编辑器右键菜单才能随文档语言切换。
const LOCALIZE_PATTERN =
  /function localize\(data, message, \.\.\.args\) \{\s*if \(typeof data === "number"\) return (_format\$\d+)\(lookupMessage\(data, message\), args\);\s*return \1\(message, args\);\s*\}/;
const LOCALIZE2_PATTERN =
  /function localize2\(data, originalMessage, \.\.\.args\) \{\s*let message;\s*if \(typeof data === "number"\) message = lookupMessage\(data, originalMessage\);\s*else message = originalMessage;\s*const value = (_format\$\d+)\(message, args\);/;

const lookup = () =>
  'const nls = globalThis.__UILO_MONACO_NLS__; const translated = typeof data === "string" && nls ? nls[data] : void 0;';

export const patchMonacoNls = (code) => {
  const localized = code.replace(LOCALIZE_PATTERN, (_match, format) => {
    return `function localize(data, message, ...args) {
	if (typeof data === "number") return ${format}(lookupMessage(data, message), args);
	${lookup()}
	return ${format}(typeof translated === "string" ? translated : message, args);
}`;
  });
  const patched = localized.replace(LOCALIZE2_PATTERN, (_match, format) => {
    return `function localize2(data, originalMessage, ...args) {
	let message;
	if (typeof data === "number") message = lookupMessage(data, originalMessage);
	else {
		${lookup()}
		message = typeof translated === "string" ? translated : originalMessage;
	}
	const value = ${format}(message, args);`;
  });
  const replacements = patched.match(/__UILO_MONACO_NLS__/g)?.length ?? 0;
  if (replacements !== 2) {
    throw new Error(
      'Monaco NLS patch failed: @vue/repl monaco localize implementation changed. Update monaco-nls-transform.mjs.',
    );
  }
  return patched;
};

export const monacoNlsPlugin = () => ({
  name: 'uilo-repl-monaco-nls',
  enforce: 'pre',
  transform(code, id) {
    if (!id.includes('@vue/repl/dist/monaco-editor.js')) return null;
    return patchMonacoNls(code);
  },
});
