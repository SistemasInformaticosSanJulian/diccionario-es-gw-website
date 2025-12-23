// @ts-check
import { defineConfig, envField } from 'astro/config';
import yaml from '@rollup/plugin-yaml';

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [yaml()],
  }
});
