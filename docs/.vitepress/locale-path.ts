import { useData } from 'vitepress';

/**
 * 站点默认语言（英文）在根路径，中文在 `/zh-CN/`；文档内生成的站内链接必须经此转换，
 * 否则中文页会跳到英文页、英文页会跳到不存在的 `/en/` 路径。
 */
export const withLocale = (path: string, lang: string): string =>
  `${lang.startsWith('en') ? '' : '/zh-CN'}${path.startsWith('/') ? path : `/${path}`}`;

/** 返回当前语言的站内路径生成函数；在模板或 computed 中调用即可保持响应式。 */
export const useLocalePath = (): ((path: string) => string) => {
  const { lang } = useData();
  return (path: string) => withLocale(path, lang.value);
};
