import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Necessario para canonical, OG e sitemap absolutos.
  site: 'https://casannova.com.br',

  // O GitHub Pages serve /contato/index.html e redireciona /contato para
  // /contato/. Fixar 'always' alinha links internos, canonical e sitemap na
  // mesma forma — sem redirect a cada clique e sem sinal conflitante para o
  // Google.
  trailingSlash: 'always',

  integrations: [sitemap()],

  vite: {
    plugins: [tailwindcss()],
  },
});
