import { compileScript, compileStyleAsync, parse } from '@vue/compiler-sfc';
import { transform } from 'sucrase';
import * as Vue from 'vue';

export interface ConsoleEntry {
  level: 'log' | 'info' | 'warn' | 'error';
  text: string;
  time: number;
}

export interface CompileResult {
  component: Record<string, unknown>;
  styles: string[];
}

const IMPORT_RE = /import\s+([\s\S]*?)\s+from\s+['"]([^'"]+)['"];?/g;

const namedToDestructure = (named: string): string =>
  named
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => part.replace(/\s+as\s+/, ': '))
    .join(', ');

const rewriteImports = (code: string): string =>
  code.replace(IMPORT_RE, (_match, clause: string, pkg: string) => {
    const source = JSON.stringify(pkg);
    const statements: string[] = [];
    let rest = clause.trim();
    const namespace = rest.match(/^\*\s+as\s+(\w+)/);
    if (namespace) {
      statements.push(`const ${namespace[1]} = __modules[${source}];`);
      rest = '';
    }
    const named = rest.match(/\{([\s\S]*?)\}/);
    if (named) {
      statements.push(`const { ${namedToDestructure(named[1])} } = __modules[${source}];`);
      rest = rest.replace(named[0], '').replace(/,\s*$/, '').trim();
    }
    if (rest) {
      statements.push(`const ${rest.replace(/,$/, '')} = __modules[${source}].default;`);
    }
    return statements.join(' ');
  });

export interface LoadModulesOptions {
  load: (pkg: string) => Promise<Record<string, unknown>> | undefined;
  extra?: Record<string, Record<string, unknown>>;
}

export const collectImports = (source: string): string[] => {
  const result = new Set<string>();
  for (const match of source.matchAll(/from\s*['"]([^'"]+)['"]/g)) result.add(match[1]);
  return [...result];
};

export const loadModules = async (
  source: string,
  options: LoadModulesOptions,
): Promise<Record<string, Record<string, unknown>>> => {
  const modules: Record<string, Record<string, unknown>> = {
    vue: Vue as unknown as Record<string, unknown>,
    ...(options.extra ?? {}),
  };
  for (const pkg of collectImports(source)) {
    if (modules[pkg]) continue;
    const loaded = await options.load(pkg);
    if (loaded) modules[pkg] = loaded;
    else throw new Error(`无法解析依赖：${pkg}`);
  }
  return modules;
};

const toMessage = (value: unknown): string => {
  if (typeof value === 'string') return value;
  if (value instanceof Error) return value.stack ?? value.message;
  try {
    return JSON.stringify(value);
  } catch {
    return String(value);
  }
};

export const describeError = (error: unknown): string =>
  error instanceof Error ? (error.stack ?? error.message) : toMessage(error);

export const compileSfc = async (
  source: string,
  id: string,
  modules: Record<string, Record<string, unknown>>,
): Promise<CompileResult> => {
  const { descriptor, errors } = parse(source, { filename: `${id}.vue` });
  if (errors.length) throw new Error(errors.map((error) => String(error)).join('\n'));

  const scopeId = `data-v-${id}`;
  const factoryName = id.replace(/[^a-zA-Z0-9_]/g, '_');
  const script = compileScript(descriptor, { id: scopeId, inlineTemplate: true });
  let code = transform(script.content, { transforms: ['typescript'] }).code;
  code = rewriteImports(code).replace(/export\s+default\s+/, 'return ');
  code = code.replace(/export\s*\{[^}]*\};?/g, '');

  const factory = new Function(
    '__modules',
    `return (function ${factoryName}() {\n${code}\n})();`,
  ) as (modules: Record<string, Record<string, unknown>>) => Record<string, unknown>;
  const component = factory(modules);
  (component as { __scopeId?: string }).__scopeId = scopeId;

  const styles: string[] = [];
  for (const style of descriptor.styles) {
    const result = await compileStyleAsync({
      source: style.content,
      filename: `${id}.vue`,
      id: scopeId,
      scoped: Boolean(style.scoped),
    });
    if (result.errors.length) {
      throw new Error(result.errors.map((error) => String(error)).join('\n'));
    }
    styles.push(result.code);
  }
  return { component, styles };
};

export const formatArgs = (args: unknown[]): string => args.map(toMessage).join(' ');
