import { getCollection, type CollectionEntry } from 'astro:content';
import { defaultLocale, type Locale } from './index';

export interface LocalizedProject {
  slug: string;
  entry: CollectionEntry<'projects'>;
}

// Projects live in src/content/projects/<locale>/<slug>.md. The default locale defines which
// projects exist; a locale without a translation of one shows the default-locale text instead,
// so every project page exists in every language.
export async function getProjects(locale: Locale): Promise<LocalizedProject[]> {
  const all = await getCollection('projects');
  const of = (l: string) =>
    new Map(all.filter((p) => p.id.startsWith(`${l}/`)).map((p) => [p.id.slice(l.length + 1), p]));
  const base = of(defaultLocale);
  const local = of(locale);
  return [...base]
    .map(([slug, entry]) => ({ slug, entry: local.get(slug) ?? entry }))
    .sort((a, b) => a.entry.data.order - b.entry.data.order);
}
