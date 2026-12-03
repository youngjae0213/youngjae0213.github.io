import type { APIRoute } from 'astro';
import { reviewing } from '../lib/content';
export const GET: APIRoute = ({ site }) => new Response(
  reviewing
    ? 'User-agent: *\nDisallow: /\n'
    : 'User-agent: *\nAllow: /\nSitemap: ' + new URL('sitemap-index.xml', site) + '\n',
  { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
);
