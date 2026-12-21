import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/ui';

export type Project = CollectionEntry<'projects'>;

/** "fr/gandalf-kms" -> "gandalf-kms" */
export const slugOf = (project: Project) => project.id.split('/').slice(1).join('/');

/** Projects of one language: featured first, then most recent first. */
export async function getProjects(lang: Lang): Promise<Project[]> {
  const all = await getCollection('projects', (p) => p.id.startsWith(`${lang}/`));
  return all.sort(
    (a, b) => Number(b.data.featured) - Number(a.data.featured) || b.data.date.getTime() - a.data.date.getTime(),
  );
}

/** Slugs that exist in a given language (to know whether a translation exists). */
export async function getSlugs(lang: Lang): Promise<Set<string>> {
  return new Set((await getProjects(lang)).map(slugOf));
}
