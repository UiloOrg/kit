import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

function metric(covered, total) {
  return {
    total,
    covered,
    skipped: 0,
    pct: total === 0 ? 100 : Math.floor((covered / total) * 1000) / 10,
  };
}

function summarizeFile(entry) {
  const statements = Object.keys(entry.s ?? {});
  const statementCovered = statements.filter((key) => (entry.s?.[key] ?? 0) > 0).length;
  const lineCounts = new Map();
  for (const key of statements) {
    const line = entry.statementMap?.[key]?.start?.line;
    if (typeof line !== 'number') continue;
    lineCounts.set(line, (lineCounts.get(line) ?? 0) + (entry.s?.[key] ?? 0));
  }
  const lineTotal = lineCounts.size;
  const lineCovered = [...lineCounts.values()].filter((count) => count > 0).length;
  const functions = Object.keys(entry.f ?? {});
  const functionCovered = functions.filter((key) => (entry.f?.[key] ?? 0) > 0).length;
  const branchEntries = Object.entries(entry.b ?? {});
  let branchTotal = 0;
  let branchCovered = 0;
  for (const [, counts] of branchEntries) {
    for (const count of counts ?? []) {
      branchTotal += 1;
      if (count > 0) branchCovered += 1;
    }
  }
  return {
    lines: metric(lineCovered, lineTotal),
    statements: metric(statementCovered, statements.length),
    functions: metric(functionCovered, functions.length),
    branches: metric(branchCovered, branchTotal),
  };
}

function sumMetrics(entries) {
  const keys = ['lines', 'statements', 'functions', 'branches'];
  const result = {};
  for (const key of keys) {
    let total = 0;
    let covered = 0;
    for (const entry of entries) {
      total += entry[key].total;
      covered += entry[key].covered;
    }
    result[key] = metric(covered, total);
  }
  return result;
}

export function sanitizeSfcTagPseudoLines(coverageDir) {
  const finalFile = join(coverageDir, 'coverage-final.json');
  const summaryFile = join(coverageDir, 'coverage-summary.json');
  if (!existsSync(finalFile) || !existsSync(summaryFile)) return false;
  const finalData = JSON.parse(readFileSync(finalFile, 'utf8'));
  let changed = false;
  for (const [file, entry] of Object.entries(finalData)) {
    if (!file.endsWith('.vue')) continue;
    const sourceLines = readFileSync(file, 'utf8').split('\n');
    for (const [key, location] of Object.entries(entry.statementMap ?? {})) {
      const line = location?.start?.line;
      if (typeof line !== 'number' || (entry.s?.[key] ?? 0) > 0) continue;
      const source = sourceLines[line - 1]?.trim() ?? '';
      if (!/^<\/?script\b/.test(source)) continue;
      Reflect.deleteProperty(entry.s, key);
      Reflect.deleteProperty(entry.statementMap, key);
      changed = true;
    }
  }
  if (!changed) return false;
  writeFileSync(finalFile, JSON.stringify(finalData), 'utf8');
  const summary = {};
  for (const [file, entry] of Object.entries(finalData)) {
    summary[file] = summarizeFile(entry);
  }
  summary.total = sumMetrics(Object.values(summary));
  writeFileSync(summaryFile, JSON.stringify(summary), 'utf8');
  return true;
}
