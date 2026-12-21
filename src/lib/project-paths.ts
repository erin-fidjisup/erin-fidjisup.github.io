import { languages, type Lang } from '../i18n/ui';
import { getProjects, getSlugs, slugOf } from './projects';

/** Static paths for the project pages of one language, with prev/next links and available translations. */
export async function getProjectPaths(lang: Lang) {
  const projects = await getProjects(lang);
  const slugsByLang = await Promise.all(
    (Object.keys(languages) as Lang[]).map(async (l) => [l, await getSlugs(l)] as const),
  );

  return projects.map((project, i) => {
    const slug = slugOf(project);
    return {
      params: { slug },
      props: {
        project,
        prev: projects[i - 1],
        next: projects[i + 1],
        translations: slugsByLang.filter(([, slugs]) => slugs.has(slug)).map(([l]) => l),
      },
    };
  });
}
