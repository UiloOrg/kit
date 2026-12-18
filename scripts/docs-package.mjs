#!/usr/bin/env node
import { fileURLToPath } from 'node:url';

import { parseOnlyTargets, runDocsPipeline } from './lib/docs-pipeline.mjs';

const kitRoot = fileURLToPath(new URL('..', import.meta.url));

const index = process.argv.indexOf('--only');
const onlyArg = index >= 0 ? process.argv[index + 1] : '';
const targets = parseOnlyTargets(onlyArg);
if (targets.length === 0) throw new Error('需要 --only <category/name[,category/name]>');

runDocsPipeline({ kitRoot, only: targets });
console.log(`文档站增量更新：${targets.map((item) => item.key).join(', ')}`);
