// Locales and their copy. To add a language: write src/i18n/<code>.ts, register it in `dicts`,
// and (optionally) translate the case studies under src/content/projects/<code>/.
import { ko } from './ko';
import { en } from './en';

export type Dict = typeof ko;

export const dicts = { ko, en } satisfies Record<string, Dict>;
export type Locale = keyof typeof dicts;
export const locales = Object.keys(dicts) as Locale[];

// Served without a path prefix (/, /about/). Every other locale lives under /<code>/.
export const defaultLocale: Locale = 'ko';
// Where search engines send visitors whose language has no page here (hreflang x-default).
export const fallbackLocale: Locale = 'en';

export function t(locale: Locale): Dict {
  return dicts[locale];
}

// localePath('en', '/about/') -> '/en/about/'; the default locale keeps the path as is.
export function localePath(locale: Locale, path = '/'): string {
  return locale === defaultLocale ? path : `/${locale}${path}`;
}

// getStaticPaths entries for a page under src/pages/[...locale]/.
export function localeStaticPaths() {
  return locales.map((locale) => ({
    params: { locale: locale === defaultLocale ? undefined : locale },
    props: { locale },
  }));
}
