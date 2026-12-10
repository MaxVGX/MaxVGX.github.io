// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Le dépôt s'appelle MaxVGX.github.io : le site est servi à la racine,
// donc pas d'option `base` (cf. doc Astro « Deploy to GitHub Pages »).
export default defineConfig({
  site: 'https://maxvgx.github.io',
  trailingSlash: 'ignore',
  i18n: {
    // Seul le français est publié pour l'instant. Pour ajouter l'anglais :
    // ajouter 'en' ici, créer src/i18n/en.json et les dossiers de contenu « en ».
    defaultLocale: 'fr',
    locales: ['fr'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [sitemap()],
  image: {
    // Images responsives générées automatiquement (srcset) au build.
    layout: 'constrained',
  },
});
