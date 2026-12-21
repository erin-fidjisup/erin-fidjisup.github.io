// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { writeFile } from 'node:fs/promises';

const site = 'https://erin-fidjisup.github.io';

// Old URLs of the 2023 HTML site (indexed by Google, shared on LinkedIn...) -> new English project pages.
const legacyPages = {
  'St-500.html': '/en/projects/st-500/',
  'gandalf.html': '/en/projects/gandalf-kms/',
  'portfolio-bl-gandalf.html': '/en/projects/gandalf-backlog/',
  'VPS.html': '/en/projects/self-hosting-vps/',
  'Recipe.html': '/en/projects/recipe-app/',
  'Golf.html': '/en/projects/golf-kempferhof/',
  'wishlist.html': '/en/projects/favorites-feature/',
  'Web.html': '/en/projects/internship-website/',
  'adminsys.html': '/en/projects/system-administration/',
  'reseau.html': '/en/projects/network-infrastructure/',
  'wpf.html': '/en/projects/file-transfer-app/',
  'signal.html': '/en/projects/signal-processing/',
  'BigData.html': '/en/projects/big-data/',
  'Kinoko.html': '/en/projects/kinoko-travel/',
  'Kinoko-Vitrine.html': '/en/projects/kinoko-travel-website/',
  'Pia-Vitrine.html': '/en/projects/pia-physio-website/',
  'Pia-WebSite.html': '/en/projects/pia-physio-website/',
  'Revizio.html': '/en/projects/revizio-e2e-tests/',
};

/**
 * GitHub Pages cannot send HTTP redirects: write one small HTML file per old URL
 * (instant meta refresh + canonical, which search engines treat as a permanent redirect).
 */
function legacyRedirects() {
  return {
    name: 'legacy-redirects',
    hooks: {
      /** @param {{ dir: URL }} options */
      'astro:build:done': async ({ dir }) => {
        await Promise.all(
          Object.entries(legacyPages).map(([file, target]) => {
            const url = new URL(target, site).href;
            const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Redirecting…</title><meta name="robots" content="noindex"><link rel="canonical" href="${url}"><meta http-equiv="refresh" content="0; url=${target}"></head><body><a href="${target}">${url}</a></body></html>\n`;
            return writeFile(new URL(file, dir), html);
          }),
        );
      },
    },
  };
}

export default defineConfig({
  site,
  trailingSlash: 'always',
  // Inline the (small) stylesheet in each page: no render-blocking CSS request.
  build: { format: 'directory', inlineStylesheets: 'always' },

  i18n: {
    defaultLocale: 'fr',
    locales: ['fr', 'en'],
    routing: { prefixDefaultLocale: false },
  },

  integrations: [
    sitemap({
      // The 404 page must not be listed.
      filter: (page) => !page.includes('/404'),
    }),
    legacyRedirects(),
  ],
});
