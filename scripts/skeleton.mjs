#!/usr/bin/env node
import { pathToFileURL } from 'node:url';

import { runCli } from '@uilo/cli-skeleton';

export { generateSkeleton } from '@uilo/cli-skeleton';

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await runCli();
}
