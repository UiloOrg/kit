import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = process.cwd();
const failures = [];
const MARKER = ':global(';

const findClosingParen = (text, start) => {
  let depth = 0;
  for (let i = start; i < text.length; i += 1) {
    if (text[i] === '(') depth += 1;
    else if (text[i] === ')') {
      depth -= 1;
      if (depth === 0) return i;
    }
  }
  return start;
};

const checkGlobalPseudo = (text, file) => {
  let index = text.indexOf(MARKER);
  while (index >= 0) {
    const end = findClosingParen(text, index + MARKER.length - 1);
    const next = text.slice(end + 1, end + 16);
    if (/^\s*::(after|before)/.test(next)) {
      const line = text.slice(0, index).split('\n').length;
      failures.push(
        `${relative(root, file)}:${line} 伪元素写在 :global(...) 之外，Vue 会把它作用到元素本身`,
      );
    }
    index = text.indexOf(MARKER, end + 1);
  }
};

const checkVueFile = (file) => {
  if (!file.endsWith('.vue')) return;
  checkGlobalPseudo(readFileSync(file, 'utf8'), file);
};

const walk = (dir) => {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (['node_modules', 'dist', '.git'].includes(entry.name)) continue;
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
      continue;
    }
    checkVueFile(full);
  }
};

walk(join(root, 'packages'));

if (failures.length > 0) {
  for (const failure of failures) console.error(`- ${failure}`);
  console.error('请把 ::after/::before 放进 :global(...) 括号内。');
  process.exit(1);
}
console.log('全局伪元素写法校验通过');
