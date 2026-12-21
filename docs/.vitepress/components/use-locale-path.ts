import { withLocale } from '@uilo/docs-theme/locale-path';
import { useData, withBase } from 'vitepress';

export const useLocalePath = (lang?: string) => {
  const { lang: currentLang } = useData();
  const activeLang = lang ?? currentLang.value;
  return (path: string) => withBase(withLocale(path, activeLang));
};
