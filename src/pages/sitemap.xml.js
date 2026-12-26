import { getProjects } from '../projects.js';

export async function GET({ site }) {
  const projects = await getProjects();
  const pages = ['/', '/about/', '/resume/', ...projects.filter(({ data }) => !data.placeholder).map(({ id }) => `/work/${id}/`)];
  const urls = pages.map((page) => `  <url><loc>${new URL(page, site)}</loc></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, { headers: { 'Content-Type': 'application/xml' } });
}
