import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://jamadri.fyi',
  // Projects that are no longer on the site. Old links still arrive.
  redirects: { '/work/t3d': '/#work', '/work/t3dstudio': '/#work' },
  markdown: { syntaxHighlight: false },
});
