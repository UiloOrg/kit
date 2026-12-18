import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { KIT_CATEGORIES } from '../categories.ts';
import { COMPONENT_TEST_PORT, TEST_RUN_ID_ENV } from '../docs/.vitepress/report-config.ts';
import { componentTestRunDir } from '../docs/.vitepress/report-paths.ts';
import { sanitizeSfcTagPseudoLines } from './coverage-postprocess.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const runId =
  process.env[TEST_RUN_ID_ENV] ?? `components-${new Date().toISOString().replaceAll(':', '-')}`;
const playwrightCli = join(root, 'node_modules', 'playwright', 'cli.js');

function portPids() {
  try {
    return execFileSync('lsof', ['-ti', `tcp:${COMPONENT_TEST_PORT}`], { encoding: 'utf8' })
      .trim()
      .split('\n')
      .filter(Boolean);
  } catch {
    return [];
  }
}

function releasePort() {
  for (const pid of portPids()) {
    try {
      const command = execFileSync('ps', ['-o', 'command=', '-p', pid], { encoding: 'utf8' });
      if (command.includes('vite') && command.includes('tests/e2e/vite.config.ts')) {
        process.kill(Number(pid), 'SIGTERM');
      }
    } catch {
      // 进程可能已退出
    }
  }
}

function waitPortFree(timeoutMs = 15_000) {
  const started = Date.now();
  while (portPids().length > 0) {
    if (Date.now() - started > timeoutMs) {
      throw new Error(`端口 ${COMPONENT_TEST_PORT} 仍被占用，无法启动隔离的测试服务`);
    }
    Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 200);
  }
}

const items = [];
const setupFailures = [];
for (const category of KIT_CATEGORIES) {
  const categoryDir = join(root, category.dir);
  let entries = [];
  try {
    entries = readdirSync(categoryDir, { withFileTypes: true });
  } catch {
    continue;
  }
  for (const entry of entries.filter((item) => item.isDirectory())) {
    const itemDir = join(categoryDir, entry.name);
    let pkg;
    try {
      pkg = JSON.parse(readFileSync(join(itemDir, 'package.json'), 'utf8'));
    } catch {
      continue;
    }
    try {
      statSync(join(itemDir, 'playwright.config.ts'));
      statSync(join(itemDir, 'tests', 'e2e'));
      items.push({ category: category.id, name: entry.name, pkgName: pkg.name, dir: itemDir });
    } catch {
      setupFailures.push({ category: category.id, name: entry.name, pkgName: pkg.name });
    }
  }
}

if (setupFailures.length > 0) {
  console.error(
    `缺少 E2E 配置：${setupFailures.map((item) => `${item.category}/${item.name}`).join('、')}`,
  );
  process.exitCode = 1;
}

console.info(`组件与类库测试（单元 + E2E）：${items.length} 个，runId=${runId}`);
const failures = [];
const unitFailures = [];
for (const [index, item] of items.entries()) {
  const prefix = `[${index + 1}/${items.length}] ${item.category}/${item.name}`;
  const artifacts = componentTestRunDir(item.dir, runId);
  const unitDir = join(artifacts, 'unit');
  const coverageDir = join(artifacts, 'coverage');
  rmSync(unitDir, { recursive: true, force: true });
  rmSync(coverageDir, { recursive: true, force: true });
  mkdirSync(join(unitDir, 'coverage'), { recursive: true });
  try {
    execFileSync(
      'pnpm',
      [
        '--filter',
        item.pkgName,
        'exec',
        'vitest',
        'run',
        '--reporter=json',
        `--outputFile=${join(unitDir, 'report.json')}`,
        '--isolate=false',
        '--coverage',
        `--coverage.reportsDirectory=${join(unitDir, 'coverage')}`,
        '--coverage.reporter=json-summary',
        '--coverage.reporter=json',
        '--coverage.include=src/**',
        '--coverage.exclude=**/*.d.ts',
        '--coverage.reportOnFailure',
      ],
      {
        cwd: root,
        env: { ...process.env, CI: '1' },
        stdio: 'pipe',
        encoding: 'utf8',
        timeout: 240_000,
      },
    );
  } catch (error) {
    console.error(`${prefix} 单元测试失败`);
    unitFailures.push(item);
    if (!existsSync(join(unitDir, 'report.json'))) {
      const output = `${error.stdout ?? ''}${error.stderr ?? ''}`;
      console.error(output.trim().split('\n').slice(-8).join('\n'));
    }
  }
  sanitizeSfcTagPseudoLines(join(unitDir, 'coverage'));
  releasePort();
  waitPortFree();
  rmSync(coverageDir, { recursive: true, force: true });
  try {
    execFileSync(process.execPath, [playwrightCli, 'test'], {
      cwd: item.dir,
      env: {
        ...process.env,
        [TEST_RUN_ID_ENV]: runId,
        UILO_E2E_COVERAGE: '1',
        CI: '1',
      },
      stdio: 'pipe',
      encoding: 'utf8',
      timeout: 240_000,
    });
    console.info(`${prefix} ✓`);
  } catch (error) {
    const output = `${error.stdout ?? ''}${error.stderr ?? ''}`;
    const lastLines = output.trim().split('\n').slice(-8).join('\n');
    console.error(`${prefix} ✗\n${lastLines}`);
    failures.push(item);
  }
}

const failedCount = new Set([...failures, ...unitFailures]).size;
console.info(
  `测试完成：通过 ${items.length - failedCount}，失败 ${failedCount + setupFailures.length}`,
);
if (unitFailures.length > 0) {
  console.error(
    `单元测试失败：${unitFailures.map((item) => `${item.category}/${item.name}`).join('、')}`,
  );
}
try {
  execFileSync('node', [join(root, 'scripts', 'collect-component-report.mjs')], {
    cwd: root,
    env: { ...process.env, [TEST_RUN_ID_ENV]: runId },
    stdio: 'inherit',
    timeout: 120_000,
  });
} catch {
  process.exitCode = 1;
}

if (failures.length > 0 || unitFailures.length > 0 || setupFailures.length > 0) {
  process.exitCode = 1;
}
