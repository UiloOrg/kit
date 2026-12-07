import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';

import base from '@uilo/lint-config/lint-staged';

const isDocs = (file) => file.includes('/docs/');
const quote = (file) => JSON.stringify(file);
const unitsScript = join(
  dirname(createRequire(import.meta.url).resolve('@uilo/lint-config/lint-staged')),
  'scripts/validate-units.mjs',
);

export default {
  ...base,
  '*.{css,scss,less,vue}': (files) => {
    const targets = files.filter((file) => !isDocs(file));
    const tasks = [`prettier --write ${files.join(' ')}`];
    if (targets.length) {
      tasks.unshift(`stylelint --fix ${targets.join(' ')}`);
      tasks.push(`node ${quote(unitsScript)} --files ${targets.map(quote).join(' ')}`);
    }
    return tasks;
  },
};
