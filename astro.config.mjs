// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://gufettonerd-arch.github.io',
  // Astro 7 default ('jsx') toglie lo spazio tra elementi inline adiacenti.
  compressHTML: true,
  vite: {
    build: {
      // Senza target esplicito Lightning CSS toglie i prefissi vendor (-webkit-line-clamp, -webkit-backdrop-filter).
      cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16.4', 'ios16.4'],
    },
  },
});
