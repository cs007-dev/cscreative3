// @ts-check
import { defineConfig } from 'astro/config';

// TODO: set `site` to the production domain once it's chosen (used for canonical + OG URLs).
export default defineConfig({
  // site: 'https://www.example.com',
  trailingSlash: 'never',
  build: { format: 'directory' },
  image: { layout: 'constrained' },
});
