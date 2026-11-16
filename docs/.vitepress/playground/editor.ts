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

const TEXT_PRIMARY = 'var(--uilo-color-text-primary)';

const theme = EditorView.theme({
  '&': {
    height: '100%',
    backgroundColor: 'var(--uilo-color-bg-canvas)',
    color: TEXT_PRIMARY,
    fontSize: '13px',
  },
  '.cm-scroller': {
    overflow: 'auto',
    fontFamily: 'var(--uilo-font-mono)',
    lineHeight: '21px',
  },
  '.cm-content': {
    padding: '14px 0',
    caretColor: 'var(--uilo-color-action-primary)',
  },
  '.cm-line': {
    padding: '0 16px',
  },
  '.cm-gutters': {
    borderRight: '1px solid var(--uilo-color-border-subtle)',
    backgroundColor: 'var(--uilo-color-bg-canvas)',
    color: 'var(--uilo-color-text-muted)',
  },
  '.cm-lineNumbers .cm-gutterElement': {
    minWidth: '34px',
    padding: '0 10px 0 14px',
  },
  '.cm-activeLine': {
    backgroundColor: 'color-mix(in oklch, var(--uilo-color-action-primary) 6%, transparent)',
  },
  '.cm-activeLineGutter': {
    backgroundColor: 'transparent',
    color: 'var(--uilo-color-text-secondary)',
  },
  '&.cm-focused': { outline: 'none' },
  '.cm-cursor, .cm-dropCursor': {
    borderLeftColor: 'var(--uilo-color-action-primary)',
    borderLeftWidth: '2px',
  },
  '.cm-selectionBackground, ::selection': {
    backgroundColor: 'color-mix(in oklch, var(--uilo-color-action-primary) 20%, transparent)',
  },
  '&.cm-focused .cm-selectionBackground': {
    backgroundColor: 'color-mix(in oklch, var(--uilo-color-action-primary) 24%, transparent)',
  },
  '.cm-matchingBracket, .cm-nonmatchingBracket': {
    borderRadius: '3px',
    backgroundColor: 'color-mix(in oklch, var(--uilo-color-action-primary) 14%, transparent)',
    outline: '1px solid color-mix(in oklch, var(--uilo-color-action-primary) 35%, transparent)',
  },
  '.cm-selectionMatch': {
    backgroundColor: 'color-mix(in oklch, var(--uilo-color-action-primary) 10%, transparent)',
  },
  '.cm-tooltip': {
    border: '1px solid var(--uilo-color-border-default)',
    borderRadius: 'var(--uilo-radius-md)',
    backgroundColor: 'var(--uilo-color-bg-surface)',
    color: TEXT_PRIMARY,
    boxShadow: 'var(--uilo-shadow-lg)',
  },
  '.cm-tooltip-autocomplete': {
    overflow: 'hidden',
  },
  '.cm-tooltip-autocomplete > ul': {
    padding: '4px',
    maxHeight: '240px',
  },
  '.cm-tooltip-autocomplete > ul > li': {
    padding: '5px 8px',
    borderRadius: 'var(--uilo-radius-sm)',
    fontSize: '12px',
  },
  '.cm-tooltip-autocomplete > ul > li[aria-selected]': {
    backgroundColor: 'color-mix(in oklch, var(--uilo-color-action-primary) 12%, transparent)',
    color: TEXT_PRIMARY,
  },
  '.cm-completionIcon': {
    paddingRight: '6px',
    opacity: '0.7',
  },
  '.cm-completionDetail': {
    marginLeft: '8px',
    color: 'var(--uilo-color-text-muted)',
    fontStyle: 'normal',
  },
  '.cm-panels': {
    borderColor: 'var(--uilo-color-border-subtle)',
    backgroundColor: 'var(--uilo-color-bg-surface)',
    color: TEXT_PRIMARY,
  },
  '.cm-searchMatch': {
    backgroundColor: 'color-mix(in oklch, var(--uilo-color-state-warning) 28%, transparent)',
  },
  '.cm-searchMatch.cm-searchMatch-selected': {
    backgroundColor: 'color-mix(in oklch, var(--uilo-color-state-warning) 48%, transparent)',
  },
});

const highlightStyle = HighlightStyle.define([
  {
    tag: [tags.keyword, tags.modifier, tags.controlKeyword, tags.definitionKeyword],
    color: 'var(--doc-syntax-keyword)',
  },
  {
    tag: [tags.string, tags.special(tags.string), tags.inserted],
    color: 'var(--doc-syntax-string)',
  },
  {
    tag: [tags.number, tags.bool, tags.null, tags.atom, tags.unit],
    color: 'var(--doc-syntax-number)',
  },
  {
    tag: [
      tags.function(tags.variableName),
      tags.definition(tags.function(tags.variableName)),
      tags.labelName,
    ],
    color: 'var(--doc-syntax-function)',
  },
  {
    tag: [tags.typeName, tags.className, tags.namespace],
    color: 'var(--doc-syntax-type)',
  },
  {
    tag: [tags.tagName, tags.angleBracket],
    color: 'var(--doc-syntax-tag)',
  },
  {
    tag: [tags.attributeName],
    color: 'var(--doc-syntax-attribute)',
  },
  {
    tag: [tags.comment, tags.meta, tags.documentMeta, tags.annotation],
    color: 'var(--doc-syntax-comment)',
    fontStyle: 'italic',
  },
  {
    tag: [tags.operator, tags.operatorKeyword, tags.regexp, tags.escape, tags.url],
    color: 'var(--doc-syntax-operator)',
  },
  {
    tag: [tags.variableName, tags.propertyName, tags.name],
    color: 'var(--doc-syntax-text)',
  },
  {
    tag: [tags.punctuation, tags.separator, tags.bracket],
    color: 'var(--doc-syntax-punctuation)',
  },
  { tag: tags.strong, fontWeight: '600' },
  { tag: tags.emphasis, fontStyle: 'italic' },
  { tag: tags.link, color: 'var(--doc-syntax-link)', textDecoration: 'underline' },
  { tag: tags.heading, fontWeight: '600' },
  { tag: tags.invalid, color: 'var(--doc-syntax-invalid)' },
]);

export interface EditorHandle {
  setDoc: (doc: string) => void;
  destroy: () => void;
  focus: () => void;
  isComposing: () => boolean;
}

export interface EditorOptions {
  onChange: (value: string) => void;
  onRun: () => void;
}

export const createEditor = (
  parent: HTMLElement,
  doc: string,
  options: EditorOptions,
): EditorHandle => {
  let syncing = false;
  let composing = false;
  const view = new EditorView({
    parent,
    state: EditorState.create({
      doc,
      extensions: [
        basicSetup,
        vue(),
        keymap.of([
          indentWithTab,
          {
            key: 'Mod-Enter',
            run: () => {
              options.onRun();
              return true;
            },
          },
        ]),
        EditorState.tabSize.of(2),
        autocompletion({ override: [completionSource], activateOnTyping: true }),
        syntaxHighlighting(highlightStyle),
        theme,
        EditorView.updateListener.of((update) => {
          if (update.docChanged && !syncing) options.onChange(update.state.doc.toString());
        }),
      ],
    }),
  });

  const onCompositionStart = (): void => {
    composing = true;
  };
  const onCompositionEnd = (): void => {
    composing = false;
    options.onChange(view.state.doc.toString());
  };
  view.contentDOM.addEventListener('compositionstart', onCompositionStart);
  view.contentDOM.addEventListener('compositionend', onCompositionEnd);

  return {
    setDoc(next) {
      if (next === view.state.doc.toString()) return;
      syncing = true;
      view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: next } });
      syncing = false;
    },
    destroy() {
      view.contentDOM.removeEventListener('compositionstart', onCompositionStart);
      view.contentDOM.removeEventListener('compositionend', onCompositionEnd);
      view.destroy();
    },
    focus() {
      view.focus();
    },
    isComposing: () => composing,
  };
};
