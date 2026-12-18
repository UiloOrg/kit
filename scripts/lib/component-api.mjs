import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, extname, join, resolve } from 'node:path';

import ts from 'typescript';

const SCRIPT_RE = /<script\b[^>]*>([\s\S]*?)<\/script>/gi;
const SOURCE_EXTENSIONS = ['.ts', '.tsx', '.d.ts', '.vue', '.mts', '.cts'];
const DEFINE_TYPE_KEYS = {
  defineProps: 'props',
  defineEmits: 'emits',
  defineSlots: 'slots',
};
const TYPE_SUFFIX = { props: 'Props', emits: 'Emits', slots: 'Slots' };
const UTILITY_PASSTHROUGH = new Set(['Partial', 'Required', 'Readonly', 'NonNullable']);
const NON_VALUE_NAMES = new Set(['string', 'number', 'any', 'unknown']);
const NON_VALUE_KINDS = new Set([
  ts.SyntaxKind.StringKeyword,
  ts.SyntaxKind.NumberKeyword,
  ts.SyntaxKind.AnyKeyword,
  ts.SyntaxKind.UnknownKeyword,
  ts.SyntaxKind.ObjectKeyword,
  ts.SyntaxKind.UndefinedKeyword,
  ts.SyntaxKind.NullKeyword,
  ts.SyntaxKind.VoidKeyword,
  ts.SyntaxKind.NeverKeyword,
]);

const EMPTY_API = () => ({ props: [], events: [], slots: [] });

const hasExportModifier = (node) =>
  Boolean(node.modifiers?.some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword));

const typeNameText = (name) => {
  if (!name) return '';
  if (ts.isIdentifier(name)) return name.text;
  if (ts.isQualifiedName(name)) return name.right.text;
  return '';
};

const expressionNameText = (expression) => {
  if (!expression) return '';
  if (ts.isIdentifier(expression)) return expression.text;
  if (ts.isPropertyAccessExpression(expression)) return expression.name.text;
  return '';
};

const memberNameText = (name) => {
  if (!name) return null;
  if (
    ts.isIdentifier(name) ||
    ts.isStringLiteral(name) ||
    ts.isNumericLiteral(name) ||
    ts.isNoSubstitutionTemplateLiteral(name)
  ) {
    return name.text;
  }
  return null;
};

const normalizeWhitespace = (text) => text.replace(/\s+/g, ' ').trim();

const unique = (values) => [...new Set(values)];

function createModuleInfo(file) {
  return {
    file,
    dir: dirname(file),
    declarations: new Map(),
    imports: new Map(),
    exports: new Map(),
    stars: [],
    defineTypes: { props: [], emits: [], slots: [] },
  };
}

function registerDeclaration(info, sourceFile, statement) {
  const name = statement.name.text;
  const kind = ts.isInterfaceDeclaration(statement)
    ? 'interface'
    : ts.isTypeAliasDeclaration(statement)
      ? 'type'
      : 'enum';
  const declaration = { kind, name, node: statement, sourceFile, module: info };
  info.declarations.set(name, declaration);
  if (hasExportModifier(statement)) {
    info.exports.set(name, { kind: 'local', local: name });
  }
}

function registerImportBindings(info, spec, clause) {
  if (clause.name) info.imports.set(clause.name.text, { spec, imported: 'default' });
  const bindings = clause.namedBindings;
  if (!bindings) return;
  if (ts.isNamespaceImport(bindings)) {
    info.imports.set(bindings.name.text, { spec, imported: '*' });
    return;
  }
  for (const element of bindings.elements) {
    info.imports.set(element.name.text, {
      spec,
      imported: element.propertyName?.text ?? element.name.text,
    });
  }
}

function registerReExports(info, statement) {
  const spec = statement.moduleSpecifier.text;
  if (!statement.exportClause) {
    info.stars.push(spec);
    return;
  }
  for (const element of statement.exportClause.elements) {
    info.exports.set(element.name.text, {
      kind: 'reexport',
      spec,
      imported: element.propertyName?.text ?? element.name.text,
    });
  }
}

function registerLocalExports(info, statement) {
  for (const element of statement.exportClause.elements) {
    info.exports.set(element.name.text, {
      kind: 'local',
      local: element.propertyName?.text ?? element.name.text,
    });
  }
}

function registerImport(info, statement) {
  if (!ts.isStringLiteral(statement.moduleSpecifier) || !statement.importClause) return;
  registerImportBindings(info, statement.moduleSpecifier.text, statement.importClause);
}

function registerExport(info, statement) {
  const hasModule = statement.moduleSpecifier && ts.isStringLiteral(statement.moduleSpecifier);
  if (hasModule) {
    if (statement.exportClause && ts.isNamedExports(statement.exportClause)) {
      registerReExports(info, statement);
    } else if (!statement.exportClause) {
      info.stars.push(statement.moduleSpecifier.text);
    }
    return;
  }
  if (statement.exportClause && ts.isNamedExports(statement.exportClause)) {
    registerLocalExports(info, statement);
  }
}

function collectDefineTypes(info, sourceFile) {
  const visit = (node) => {
    if (ts.isCallExpression(node)) {
      const key = DEFINE_TYPE_KEYS[expressionNameText(node.expression)];
      if (key && node.typeArguments?.length) {
        info.defineTypes[key].push({
          node: node.typeArguments[0],
          sourceFile,
          module: info,
        });
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(sourceFile);
}

function collectFromSourceFile(info, sourceFile) {
  for (const statement of sourceFile.statements) {
    if (
      ts.isInterfaceDeclaration(statement) ||
      ts.isTypeAliasDeclaration(statement) ||
      ts.isEnumDeclaration(statement)
    ) {
      registerDeclaration(info, sourceFile, statement);
    } else if (ts.isImportDeclaration(statement)) {
      registerImport(info, statement);
    } else if (ts.isExportDeclaration(statement)) {
      registerExport(info, statement);
    }
  }
  collectDefineTypes(info, sourceFile);
}

function parseSfcModule(info, source) {
  let index = 0;
  for (const match of source.matchAll(SCRIPT_RE)) {
    const sourceFile = ts.createSourceFile(
      `${info.file}.${index}.ts`,
      match[1],
      ts.ScriptTarget.Latest,
      true,
      ts.ScriptKind.TS,
    );
    collectFromSourceFile(info, sourceFile);
    index += 1;
  }
}

function parseTsModule(info, source) {
  const kind = extname(info.file) === '.tsx' ? ts.ScriptKind.TSX : ts.ScriptKind.TS;
  const sourceFile = ts.createSourceFile(info.file, source, ts.ScriptTarget.Latest, true, kind);
  collectFromSourceFile(info, sourceFile);
}

function parseModuleFile(file) {
  const info = createModuleInfo(file);
  const source = readFileSync(file, 'utf8');
  if (file.endsWith('.vue')) parseSfcModule(info, source);
  else parseTsModule(info, source);
  return info;
}

function loadModule(ctx, file) {
  if (ctx.modules.has(file)) return ctx.modules.get(file);
  const info = file && existsSync(file) ? parseModuleFile(file) : null;
  ctx.modules.set(file, info);
  return info;
}

function candidatePaths(base) {
  if (SOURCE_EXTENSIONS.some((extension) => base.endsWith(extension))) return [base];
  return [
    `${base}.ts`,
    `${base}.tsx`,
    `${base}.mts`,
    `${base}.cts`,
    `${base}.vue`,
    join(base, 'index.ts'),
    join(base, 'index.tsx'),
    join(base, 'index.vue'),
    base,
  ];
}

function resolveExistingFile(base) {
  return candidatePaths(base).find((candidate) => existsSync(candidate)) ?? null;
}

function resolveWorkspaceSpecifier(ctx, spec) {
  const parts = spec.split('/');
  const packageName = parts.slice(0, 2).join('/');
  const packageDir = ctx.packageDirs.get(packageName);
  if (!packageDir) return null;
  const subpath = parts.slice(2).join('/');
  if (!subpath) {
    return (
      resolveExistingFile(join(packageDir, 'src', 'index')) ??
      resolveExistingFile(join(packageDir, 'index'))
    );
  }
  return (
    resolveExistingFile(join(packageDir, 'src', subpath)) ??
    resolveExistingFile(join(packageDir, subpath))
  );
}

function resolveModuleFile(ctx, fromFile, spec) {
  if (!spec) return null;
  if (spec.startsWith('.') || spec.startsWith('/')) {
    const base = spec.startsWith('/') ? spec : resolve(dirname(fromFile), spec);
    return resolveExistingFile(base);
  }
  if (spec.startsWith('@uilo/')) return resolveWorkspaceSpecifier(ctx, spec);
  return null;
}

function resolveExport(ctx, module, name, seen) {
  const key = `${module.file}:export:${name}`;
  if (seen.has(key)) return null;
  seen.add(key);
  const entry = module.exports.get(name);
  if (entry?.kind === 'local') {
    return resolveLocalDeclaration(ctx, module, entry.local, seen);
  }
  const resolvedReexport =
    entry?.kind === 'reexport' ? resolveReexport(ctx, module, entry, seen) : null;
  if (resolvedReexport) return resolvedReexport;
  for (const spec of module.stars) {
    const targetFile = resolveModuleFile(ctx, module.file, spec);
    const target = targetFile ? loadModule(ctx, targetFile) : null;
    if (!target) continue;
    const resolved = resolveExport(ctx, target, name, seen);
    if (resolved) return resolved;
  }
  return module.declarations.get(name) ?? null;
}

function resolveReexport(ctx, module, entry, seen) {
  const targetFile = resolveModuleFile(ctx, module.file, entry.spec);
  if (!targetFile) return null;
  const target = loadModule(ctx, targetFile);
  return target ? resolveExport(ctx, target, entry.imported, seen) : null;
}

function resolveLocalDeclaration(ctx, module, name, seen) {
  const key = `${module.file}:local:${name}`;
  if (seen.has(key)) return null;
  seen.add(key);
  if (module.declarations.has(name)) return module.declarations.get(name);
  const imported = module.imports.get(name);
  if (!imported || imported.imported === '*') return null;
  const targetFile = resolveModuleFile(ctx, module.file, imported.spec);
  if (!targetFile) return null;
  const target = loadModule(ctx, targetFile);
  return target ? resolveExport(ctx, target, imported.imported, seen) : null;
}

function literalValue(literal) {
  if (ts.isStringLiteral(literal) || ts.isNoSubstitutionTemplateLiteral(literal)) {
    return literal.text;
  }
  if (ts.isNumericLiteral(literal)) return literal.text;
  if (literal.kind === ts.SyntaxKind.TrueKeyword) return 'true';
  if (literal.kind === ts.SyntaxKind.FalseKeyword) return 'false';
  return '';
}

function literalTypeValues(typeNode) {
  const value = literalValue(typeNode.literal);
  return value ? [value] : [];
}

function declarationKey(declaration) {
  return `${declaration.module.file}:${declaration.kind}:${declaration.name}`;
}

function withDeclarationSeen(declaration, seen, callback) {
  const key = declarationKey(declaration);
  if (seen.has(key)) return [];
  seen.add(key);
  try {
    return callback();
  } finally {
    seen.delete(key);
  }
}

function enumValues(node) {
  return node.members
    .map((member) => {
      if (member.initializer && ts.isStringLiteral(member.initializer)) {
        return member.initializer.text;
      }
      if (member.initializer && ts.isNumericLiteral(member.initializer)) {
        return member.initializer.text;
      }
      return member.name.text;
    })
    .filter(Boolean);
}

function declarationLiteralStrings(declaration, module, ctx, seen) {
  return withDeclarationSeen(declaration, seen, () => {
    if (declaration.kind === 'type') {
      return extractLiteralStrings(declaration.node.type, declaration.module, ctx, seen);
    }
    if (declaration.kind === 'enum') return enumValues(declaration.node);
    return [];
  });
}

function extractLiteralStrings(typeNode, module, ctx, seen = new Set()) {
  if (!typeNode) return [];
  if (ts.isParenthesizedTypeNode(typeNode)) {
    return extractLiteralStrings(typeNode.type, module, ctx, seen);
  }
  if (ts.isLiteralTypeNode(typeNode)) return literalTypeValues(typeNode);
  if (ts.isUnionTypeNode(typeNode)) {
    return unique(
      typeNode.types.flatMap((child) => extractLiteralStrings(child, module, ctx, seen)),
    );
  }
  if (!ts.isTypeReferenceNode(typeNode)) return [];
  const name = typeNameText(typeNode.typeName);
  if (!name || NON_VALUE_NAMES.has(name)) return [];
  const declaration = resolveLocalDeclaration(ctx, module, name, new Set());
  return declaration ? declarationLiteralStrings(declaration, module, ctx, seen) : [];
}

function declarationTypeValues(declaration, module, ctx, seen) {
  return withDeclarationSeen(declaration, seen, () => {
    if (declaration.kind === 'type') {
      return extractTypeValues(declaration.node.type, declaration.module, ctx, seen);
    }
    if (declaration.kind === 'enum') return enumValues(declaration.node);
    return [];
  });
}

function referenceTypeValues(typeNode, module, ctx, seen) {
  const name = typeNameText(typeNode.typeName);
  if (!name) return [];
  if (name === 'boolean' || name === 'Boolean') return ['true', 'false'];
  if (NON_VALUE_NAMES.has(name)) return [];
  const declaration = resolveLocalDeclaration(ctx, module, name, new Set());
  return declaration ? declarationTypeValues(declaration, module, ctx, seen) : [];
}

function extractTypeValues(typeNode, module, ctx, seen = new Set()) {
  if (!typeNode) return [];
  if (ts.isParenthesizedTypeNode(typeNode)) {
    return extractTypeValues(typeNode.type, module, ctx, seen);
  }
  if (typeNode.kind === ts.SyntaxKind.BooleanKeyword) return ['true', 'false'];
  if (NON_VALUE_KINDS.has(typeNode.kind)) return [];
  if (ts.isLiteralTypeNode(typeNode)) return literalTypeValues(typeNode);
  if (ts.isUnionTypeNode(typeNode)) {
    return unique(typeNode.types.flatMap((child) => extractTypeValues(child, module, ctx, seen)));
  }
  if (!ts.isTypeReferenceNode(typeNode)) return [];
  return referenceTypeValues(typeNode, module, ctx, seen);
}

function propertyMember(member, sourceFile, module) {
  const name = memberNameText(member.name);
  if (name === null) return null;
  return { name, typeNode: member.type ?? null, sourceFile, module, rawType: null };
}

function methodMember(member, sourceFile, module) {
  const name = memberNameText(member.name);
  if (name === null) return null;
  return {
    name,
    typeNode: null,
    sourceFile,
    module,
    rawType: normalizeWhitespace(member.getText(sourceFile)),
  };
}

function toMember(member, sourceFile, module) {
  if (ts.isPropertySignature(member)) return propertyMember(member, sourceFile, module);
  if (ts.isMethodSignature(member)) return methodMember(member, sourceFile, module);
  return null;
}

function addMembers(members, sourceFile, module, sink) {
  for (const member of members) {
    const info = toMember(member, sourceFile, module);
    if (info) sink.push(info);
  }
}

function createWalkState(params) {
  return params;
}

function collectFromDeclaration(declaration, ctx, seen, sink) {
  const key = declarationKey(declaration);
  if (seen.has(key)) return;
  seen.add(key);
  try {
    const state = createWalkState({
      ctx,
      module: declaration.module,
      sourceFile: declaration.sourceFile,
      seen,
      sink,
    });
    collectDeclarationBody(declaration, state);
  } finally {
    seen.delete(key);
  }
}

function collectDeclarationBody(declaration, state) {
  if (declaration.kind === 'interface') {
    collectHeritage(declaration, state);
    addMembers(declaration.node.members, state.sourceFile, state.module, state.sink);
    return;
  }
  if (declaration.kind === 'type') collectFromTypeNode(declaration.node.type, state);
}

function collectHeritage(declaration, state) {
  for (const clause of declaration.node.heritageClauses ?? []) {
    for (const base of clause.types) {
      const name = expressionNameText(base.expression);
      if (name) handleNamedType(name, base.typeArguments, state);
    }
  }
}

function collectFilteredType(name, typeArguments, state) {
  const keys = new Set(
    extractLiteralStrings(typeArguments?.[1], state.module, state.ctx, new Set()),
  );
  if (keys.size === 0) return;
  const members = [];
  collectFromTypeNode(
    typeArguments[0],
    createWalkState({
      ctx: state.ctx,
      module: state.module,
      sourceFile: state.sourceFile,
      seen: state.seen,
      sink: members,
    }),
  );
  const filtered =
    name === 'Pick'
      ? members.filter((member) => keys.has(member.name))
      : members.filter((member) => !keys.has(member.name));
  state.sink.push(...filtered);
}

function handleUtilityType(name, typeArguments, state) {
  const first = typeArguments?.[0];
  if (!first) return false;
  if (UTILITY_PASSTHROUGH.has(name)) {
    collectFromTypeNode(first, state);
    return true;
  }
  if (name === 'Pick' || name === 'Omit') {
    collectFilteredType(name, typeArguments, state);
    return true;
  }
  return false;
}

function handleNamedType(name, typeArguments, state) {
  if (!name || handleUtilityType(name, typeArguments, state)) return;
  const declaration = resolveLocalDeclaration(state.ctx, state.module, name, new Set());
  if (declaration) collectFromDeclaration(declaration, state.ctx, state.seen, state.sink);
}

function collectFromTypeNode(typeNode, state) {
  if (!typeNode) return;
  if (ts.isParenthesizedTypeNode(typeNode)) {
    collectFromTypeNode(typeNode.type, state);
    return;
  }
  if (ts.isTypeLiteralNode(typeNode)) {
    addMembers(typeNode.members, state.sourceFile, state.module, state.sink);
    return;
  }
  if (ts.isIntersectionTypeNode(typeNode) || ts.isUnionTypeNode(typeNode)) {
    for (const child of typeNode.types) collectFromTypeNode(child, state);
    return;
  }
  if (ts.isTypeReferenceNode(typeNode)) {
    handleNamedType(typeNameText(typeNode.typeName), typeNode.typeArguments, state);
  }
}

function uniqueMembers(members) {
  const result = [];
  const indexByName = new Map();
  for (const member of members) {
    if (indexByName.has(member.name)) {
      result[indexByName.get(member.name)] = member;
    } else {
      indexByName.set(member.name, result.length);
      result.push(member);
    }
  }
  return result;
}

function findDeclaredType(ctx, module, name) {
  const declaration = resolveLocalDeclaration(ctx, module, name, new Set());
  if (!declaration) return null;
  if (declaration.kind === 'interface' || declaration.kind === 'type') return declaration;
  return null;
}

function findSuffixTypeSource(module, kind) {
  const suffix = TYPE_SUFFIX[kind];
  const fallback = [...module.declarations.values()].filter(
    (item) => (item.kind === 'interface' || item.kind === 'type') && item.name.endsWith(suffix),
  );
  return fallback.length === 1 ? { declaration: fallback[0] } : null;
}

function findTypeSource(ctx, module, kind, preferredName) {
  const declaration = findDeclaredType(ctx, module, preferredName);
  if (declaration) return { declaration };
  const defineType = module.defineTypes[kind]?.[0];
  if (defineType) {
    return {
      typeNode: defineType.node,
      sourceFile: defineType.sourceFile,
      module: defineType.module,
    };
  }
  return findSuffixTypeSource(module, kind);
}

function collectMembersForSource(ctx, source) {
  if (!source) return [];
  const sink = [];
  const seen = new Set();
  if (source.declaration) {
    collectFromDeclaration(source.declaration, ctx, seen, sink);
  } else {
    collectFromTypeNode(
      source.typeNode,
      createWalkState({
        ctx,
        module: source.module,
        sourceFile: source.sourceFile,
        seen,
        sink,
      }),
    );
  }
  return uniqueMembers(sink);
}

function toPropMeta(member, ctx) {
  const type = member.typeNode
    ? normalizeWhitespace(member.typeNode.getText(member.sourceFile))
    : (member.rawType ?? 'unknown');
  const values = member.typeNode
    ? extractTypeValues(member.typeNode, member.module, ctx, new Set())
    : [];
  return values.length ? { name: member.name, type, values } : { name: member.name, type };
}

function namesOf(members) {
  return unique(members.map((member) => member.name));
}

function extractFromModule(ctx, filePath) {
  const module = loadModule(ctx, filePath);
  if (!module) return EMPTY_API();
  const props = collectMembersForSource(ctx, findTypeSource(ctx, module, 'props', 'Props'));
  const events = collectMembersForSource(ctx, findTypeSource(ctx, module, 'emits', 'Emits'));
  const slots = collectMembersForSource(ctx, findTypeSource(ctx, module, 'slots', 'Slots'));
  return {
    props: props.map((member) => toPropMeta(member, ctx)),
    events: namesOf(events),
    slots: namesOf(slots),
  };
}

function collectPackageDirs(root) {
  const packageDirs = new Map();
  const packagesRoot = join(root, 'packages');
  if (!existsSync(packagesRoot)) return packageDirs;
  for (const category of readdirSync(packagesRoot, { withFileTypes: true })) {
    if (!category.isDirectory()) continue;
    const categoryDir = join(packagesRoot, category.name);
    for (const entry of readdirSync(categoryDir, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const packageDir = join(categoryDir, entry.name);
      const manifestFile = join(packageDir, 'package.json');
      if (!existsSync(manifestFile)) continue;
      addPackageDir(packageDirs, manifestFile, packageDir);
    }
  }
  return packageDirs;
}

function addPackageDir(packageDirs, manifestFile, packageDir) {
  try {
    const manifest = JSON.parse(readFileSync(manifestFile, 'utf8'));
    if (typeof manifest.name === 'string') packageDirs.set(manifest.name, packageDir);
  } catch {
    // 损坏的清单不参与跨包类型解析
  }
}

export function createComponentApiResolver({ root }) {
  const ctx = {
    root,
    packageDirs: collectPackageDirs(root),
    modules: new Map(),
  };
  return {
    root,
    extract(filePath) {
      return extractFromModule(ctx, filePath);
    },
  };
}

export function extractComponentApiFromFile(filePath, { root, resolver } = {}) {
  if (resolver) return resolver.extract(filePath);
  const activeRoot = root ?? join(dirname(filePath), '..');
  return createComponentApiResolver({ root: activeRoot }).extract(filePath);
}
