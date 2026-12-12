import type { APIRoute } from 'astro';
import { getWorks } from '../lib/sanity';
import { staticRoutes } from '../data/routes';

const escapeXml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = async ({ site }) => {
  const works = await getWorks();
  const workRoutes = works
    .map((work: { slug?: string }) => work.slug)
    .filter((slug): slug is string => Boolean(slug))
    .map((slug) => `/works/${slug}/`);
  const urls = [...new Set([...staticRoutes, ...workRoutes])].map((path) => new URL(path, site).href);
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((loc) => `  <url><loc>${escapeXml(loc)}</loc></url>`)
    .join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
