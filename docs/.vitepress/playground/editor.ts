import {
  autocompletion,
  type Completion,
  type CompletionContext,
  type CompletionResult,
} from '@codemirror/autocomplete';
import { indentWithTab } from '@codemirror/commands';
import { vue } from '@codemirror/lang-vue';
import { HighlightStyle, syntaxHighlighting } from '@codemirror/language';
import { EditorState } from '@codemirror/state';
import { EditorView, keymap } from '@codemirror/view';
import { tags } from '@lezer/highlight';
import { basicSetup } from 'codemirror';

import { components, functions, packages, vueApis } from './meta';

const importContext = /import[^;]*$/;
const templateTag = /<([A-Z][\w]*)\s+[^<>]*$/;

const importOptions = (): Completion[] => packages.map((pkg) => ({ label: pkg, type: 'module' }));

const templateOptions = (before: string): Completion[] => {
  const tag = templateTag.exec(before);
  const current = tag ? components.find((item) => item.name === tag[1]) : undefined;
  if (current) {
    return current.props.map((prop) => ({
      label: prop.name,
      type: 'property',
      detail: prop.type,
      info: `${current.name} · ${prop.name}: ${prop.type}`,
    }));
  }
  return components.map((item) => ({ label: item.name, type: 'class', detail: item.package }));
};

const scriptOptions = (): Completion[] => [
  ...vueApis.map((api) => ({ label: api, type: 'function', detail: 'vue' })),
  ...functions.map((fn) => ({ label: fn.name, type: 'function', detail: fn.package })),
  ...components.map((item) => ({ label: item.name, type: 'class', detail: item.package })),
];

const completionSource = (context: CompletionContext): CompletionResult | null => {
  const word = context.matchBefore(/[\w$-]+/);
  const before = context.state.sliceDoc(0, context.pos);
  const inTemplate = /<template[\s\S]*$/.test(before);
  const atTag = inTemplate && /<[A-Za-z]*$/.test(before);
  if (!word && !atTag && !context.explicit) return null;

  const options: Completion[] = importContext.test(before)
    ? importOptions()
    : inTemplate
      ? templateOptions(before)
      : scriptOptions();
  if (!options.length) return null;
  return { from: word ? word.from : context.pos, options };
};

const theme = EditorView.theme({
  '&': {
    height: '100%',
    backgroundColor: 'var(--uilo-color-bg-canvas)',
    color: 'var(--uilo-color-text-primary)',
    fontSize: '12px',
  },
  '.cm-scroller': {
    overflow: 'auto',
    fontFamily: 'var(--uilo-font-mono)',
    lineHeight: '20px',
  },
  '.cm-content': {
    padding: '12px 0',
    caretColor: 'var(--uilo-color-text-primary)',
  },
  '.cm-gutters': {
    borderRight: '1px solid var(--uilo-color-border-subtle)',
    backgroundColor: 'var(--uilo-color-bg-canvas)',
    color: 'var(--uilo-color-text-muted)',
  },
  '.cm-activeLine': {
    backgroundColor: 'color-mix(in oklch, var(--uilo-color-action-primary) 5%, transparent)',
  },
  '.cm-activeLineGutter': {
    backgroundColor: 'transparent',
    color: 'var(--uilo-color-text-secondary)',
  },
  '&.cm-focused': { outline: 'none' },
  '.cm-selectionBackground, ::selection': {
    backgroundColor: 'color-mix(in oklch, var(--uilo-color-action-primary) 18%, transparent)',
  },
  '.cm-tooltip': {
    border: '1px solid var(--uilo-color-border-default)',
    borderRadius: 'var(--uilo-radius-md)',
    backgroundColor: 'var(--uilo-color-bg-surface)',
    color: 'var(--uilo-color-text-primary)',
    boxShadow: 'var(--uilo-shadow-lg)',
  },
  '.cm-tooltip-autocomplete > ul > li[aria-selected]': {
    backgroundColor: 'var(--uilo-color-bg-subtle)',
    color: 'var(--uilo-color-text-primary)',
  },
  '.cm-tooltip-autocomplete > ul > li': {
    padding: '4px 8px',
    fontSize: '12px',
  },
  '.cm-completionDetail': {
    marginLeft: '8px',
    color: 'var(--uilo-color-text-muted)',
    fontStyle: 'normal',
  },
});

const highlightStyle = HighlightStyle.define([
  { tag: tags.keyword, color: 'var(--uilo-color-action-primary)' },
  {
    tag: [tags.name, tags.deleted, tags.character, tags.propertyName, tags.macroName],
    color: 'var(--uilo-color-text-primary)',
  },
  {
    tag: [tags.function(tags.variableName), tags.labelName],
    color: 'var(--uilo-color-text-primary)',
  },
  {
    tag: [tags.typeName, tags.className, tags.number, tags.bool, tags.atom],
    color: 'var(--uilo-color-action-primary)',
  },
  {
    tag: [tags.operator, tags.operatorKeyword, tags.url, tags.escape, tags.regexp],
    color: 'var(--uilo-color-text-secondary)',
  },
  {
    tag: [tags.meta, tags.comment],
    color: 'var(--uilo-color-text-muted)',
    fontStyle: 'italic',
  },
  {
    tag: [tags.string, tags.inserted, tags.special(tags.string)],
    color: 'var(--uilo-color-text-secondary)',
  },
  { tag: tags.strong, fontWeight: '600' },
  { tag: tags.emphasis, fontStyle: 'italic' },
  { tag: tags.link, color: 'var(--uilo-color-action-primary)', textDecoration: 'underline' },
  { tag: tags.heading, fontWeight: '600' },
  { tag: tags.invalid, color: 'var(--uilo-color-danger, #dc2626)' },
]);

export interface EditorHandle {
  setDoc: (doc: string) => void;
  destroy: () => void;
  focus: () => void;
}

export const createEditor = (
  parent: HTMLElement,
  doc: string,
  onChange: (value: string) => void,
): EditorHandle => {
  let syncing = false;
  const view = new EditorView({
    parent,
    state: EditorState.create({
      doc,
      extensions: [
        basicSetup,
        vue(),
        keymap.of([indentWithTab]),
        autocompletion({ override: [completionSource], activateOnTyping: true }),
        syntaxHighlighting(highlightStyle),
        theme,
        EditorView.updateListener.of((update) => {
          if (update.docChanged && !syncing) onChange(update.state.doc.toString());
        }),
      ],
    }),
  });

  return {
    setDoc(next) {
      if (next === view.state.doc.toString()) return;
      syncing = true;
      view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: next } });
      syncing = false;
    },
    destroy() {
      view.destroy();
    },
    focus() {
      view.focus();
    },
  };
};
