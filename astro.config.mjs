import { defineConfig } from 'astro/config';

const repoName = process.env.GITHUB_REPOSITORY?.split('/')[1];
const isUserSite = repoName && repoName.endsWith('.github.io');

const site = process.env.SITE_URL
  || (process.env.GITHUB_REPOSITORY
      ? `https://${process.env.GITHUB_REPOSITORY.split('/')[0]}.github.io`
      : 'https://abdulsalamyunus.github.io');

const base = process.env.BASE_PATH
  || (repoName && !isUserSite ? `/${repoName}` : '/');

export default defineConfig({
  site,
  base,
  output: 'static',
  build: {
    format: 'directory'
  }
});
