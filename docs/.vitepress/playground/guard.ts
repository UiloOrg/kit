export const AUTO_RUN_DELAY = 900;

const count = (source: string, pattern: RegExp): number => (source.match(pattern) ?? []).length;

const blockBalance = (source: string, tag: string): number =>
  count(source, new RegExp(`<${tag}(?=[\\s>])`, 'gi')) -
  count(source, new RegExp(`</${tag}\\s*>`, 'gi'));

const regionOf = (source: string, tag: string): string => {
  const match = new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*)<\\/${tag}\\s*>`, 'i').exec(source);
  return match?.[1] ?? '';
};

const scriptTail = (source: string): string => {
  const index = source.lastIndexOf('<script');
  if (index < 0) return '';
  return source
    .slice(index)
    .replace(/^<script\b[^>]*>/i, '')
    .replace(/<\/script\s*>/i, '');
};

const hasUnclosedTag = (text: string): boolean => {
  for (let index = text.indexOf('<'); index >= 0; index = text.indexOf('<', index + 1)) {
    const end = text.indexOf('>', index + 1);
    const next = text.indexOf('<', index + 1);
    if (end < 0 || (next >= 0 && next < end)) return true;
  }
  return false;
};

const BRACKET_PAIRS: Record<string, string> = { '}': '{', ')': '(', ']': '[' };

const readQuoted = (text: string, start: number): number => {
  const quote = text[start];
  for (let index = start + 1; index < text.length; index += 1) {
    if (text[index] === '\\') index += 1;
    else if (text[index] === quote) return index;
  }
  return -1;
};

const readComment = (text: string, start: number): number => {
  if (text[start + 1] === '/') {
    const end = text.indexOf('\n', start);
    return end < 0 ? text.length : end;
  }
  const end = text.indexOf('*/', start + 2);
  return end < 0 ? -1 : end + 1;
};

const isQuote = (char: string): boolean => char === '"' || char === "'" || char === '`';

const isCommentStart = (text: string, index: number): boolean =>
  text[index] === '/' && (text[index + 1] === '/' || text[index + 1] === '*');

const readToken = (text: string, index: number, stack: string[]): number => {
  if (isCommentStart(text, index)) return readComment(text, index);
  if (isQuote(text[index])) return readQuoted(text, index);
  const char = text[index];
  if (char === '{' || char === '(' || char === '[') {
    stack.push(char);
  } else if (char === '}' || char === ')' || char === ']') {
    if (stack[stack.length - 1] === BRACKET_PAIRS[char]) stack.pop();
  }
  return index;
};

const scanUnbalanced = (text: string): boolean => {
  const stack: string[] = [];
  for (let index = 0; index < text.length; index += 1) {
    const next = readToken(text, index, stack);
    if (next < 0) return true;
    index = next;
  }
  return stack.length > 0;
};

const OPEN_TAG_AT_END = /<[A-Za-z/][^<>]*$/;

const TRAILING_INCOMPLETE =
  /(?:=>|[=,({[.:+\-*/%&|<?\\]|\b(?:const|let|var|function|class|import|export|return|new|typeof|instanceof))$/;

export const isLikelyIncomplete = (source: string): boolean => {
  if (!source.trim()) return true;
  if (blockBalance(source, 'template') > 0) return true;
  if (blockBalance(source, 'script') > 0) return true;
  if (blockBalance(source, 'style') > 0) return true;
  if (OPEN_TAG_AT_END.test(source.trimEnd())) return true;

  const template = regionOf(source, 'template');
  if (count(template, /\{\{/g) > count(template, /\}\}/g)) return true;
  if (hasUnclosedTag(template)) return true;

  const script = scriptTail(source);
  if (scanUnbalanced(script)) return true;
  return script.trim()
    ? TRAILING_INCOMPLETE.test(script.trim())
    : TRAILING_INCOMPLETE.test(source.trim());
};

const INCOMPLETE_MESSAGES = [
  /Element is missing end tag/i,
  /Unexpected EOF/i,
  /Interpolation end sign was not found/i,
  /Unterminated/i,
];

export const isIncompleteError = (error: unknown): boolean => {
  const message = error instanceof Error ? error.message : String(error);
  return INCOMPLETE_MESSAGES.some((pattern) => pattern.test(message));
};
