import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://jamadri.fyi',
  // T3D used to be called T3dstudio. Old links still arrive.
  redirects: { '/work/t3dstudio': '/work/t3d/' },
});
