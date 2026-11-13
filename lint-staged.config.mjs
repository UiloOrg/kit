import base from '@uilo/lint-config/lint-staged';

const isDocs = (file) => file.includes('/docs/');

export default {
  ...base,
  '*.{css,scss,less,vue}': (files) => {
    const targets = files.filter((file) => !isDocs(file));
    const tasks = [`prettier --write ${files.join(' ')}`];
    if (targets.length) tasks.unshift(`stylelint --fix ${targets.join(' ')}`);
    return tasks;
  },
};
