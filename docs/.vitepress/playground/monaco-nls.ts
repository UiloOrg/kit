import { MONACO_ZH_MESSAGES } from './monaco-nls.zh';

export type PlaygroundLocale = 'en' | 'zh';

type MonacoNlsGlobal = typeof globalThis & {
  __UILO_MONACO_NLS__?: Readonly<Record<string, string>>;
};

export const applyMonacoNls = (locale: PlaygroundLocale): void => {
  (globalThis as MonacoNlsGlobal).__UILO_MONACO_NLS__ =
    locale === 'zh' ? MONACO_ZH_MESSAGES : undefined;
};
