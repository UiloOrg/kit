import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync, rmSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const categories = ['basic', 'form', 'feedback', 'layout', 'navigation', 'overlay', 'data'];
const runId =
  process.env.UILO_TEST_RUN_ID ?? `components-${new Date().toISOString().replaceAll(':', '-')}`;
const PORT = 4175;

function portPids() {
  try {
    return execFileSync('lsof', ['-ti', `tcp:${PORT}`], { encoding: 'utf8' })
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
      throw new Error(`端口 ${PORT} 仍被占用，无法启动隔离的测试服务`);
    }
    Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 200);
  }
}

const components = [];
for (const category of categories) {
  const categoryDir = join(root, 'packages', category);
  let entries = [];
  try {
    entries = readdirSync(categoryDir, { withFileTypes: true });
  } catch {
    continue;
  }
  for (const entry of entries.filter((item) => item.isDirectory())) {
    const componentDir = join(categoryDir, entry.name);
    try {
      statSync(join(componentDir, 'playwright.config.ts'));
      statSync(join(componentDir, 'tests', 'e2e'));
      const pkg = JSON.parse(readFileSync(join(componentDir, 'package.json'), 'utf8'));
      components.push({ category, name: entry.name, pkgName: pkg.name });
    } catch {
      // 没有独立 E2E 的组件跳过
    }
  }
}

console.info(`组件测试（PC + 移动端）：${components.length} 个组件，runId=${runId}`);
const failures = [];
const unitFailures = [];
for (const [index, component] of components.entries()) {
  const prefix = `[${index + 1}/${components.length}] ${component.category}/${component.name}`;
  try {
    execFileSync('pnpm', ['--filter', component.pkgName, 'exec', 'vitest', 'run'], {
      cwd: root,
      env: { ...process.env, CI: '1' },
      stdio: 'pipe',
      encoding: 'utf8',
      timeout: 180_000,
    });
  } catch {
    console.error(`${prefix} 单元测试失败`);
    unitFailures.push(component);
  }
  releasePort();
  waitPortFree();
  rmSync(
    join(
      root,
      'packages',
      component.category,
      component.name,
      'tests',
      'artifacts',
      runId,
      'coverage',
    ),
    { recursive: true, force: true },
  );
  try {
    execFileSync('pnpm', ['--filter', component.pkgName, 'exec', 'playwright', 'test'], {
      cwd: root,
      env: {
        ...process.env,
        UILO_TEST_RUN_ID: runId,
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
    failures.push(component);
  }
}

const failedCount = new Set([...failures, ...unitFailures]).size;
console.info(`组件测试完成：通过 ${components.length - failedCount}，失败 ${failedCount}`);
if (unitFailures.length > 0) {
  console.error(
    `单元测试失败组件：${unitFailures.map((item) => `${item.category}/${item.name}`).join('、')}`,
  );
}
try {
  execFileSync('node', [join(root, 'scripts', 'collect-component-report.mjs')], {
    cwd: root,
    env: { ...process.env, UILO_TEST_RUN_ID: runId },
    stdio: 'inherit',
    timeout: 120_000,
  });
} catch {
  process.exitCode = 1;
}

if (failures.length > 0 || unitFailures.length > 0) process.exitCode = 1;
