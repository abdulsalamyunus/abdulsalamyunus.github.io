import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://os.andu.my.id',
  output: 'static',
  trailingSlash: 'ignore',
  build: {
    assets: '_astro'
  }
});
