import type { APIRoute } from 'astro';
import { services } from '../data/travel';

export function getStaticPaths() {
  return process.env.SITE_URL ? ['robots.txt', 'sitemap.xml'].map(discovery => ({ params: { discovery } })) : [];
}

export const GET: APIRoute = ({ params, site }) => {
  const absolute = (path: string) => new URL(path, site).href;
  if (params.discovery === 'robots.txt') {
    return new Response('User-agent: *\nAllow: /\nSitemap: ' + absolute('/sitemap.xml') + '\n');
  }
  const paths = ['/', '/destinazioni/', '/flotta/', '/chi-siamo/', '/contatti/', ...services.map(s => '/servizi/' + s.slug + '/')];
  return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + paths.map(path => '<url><loc>' + absolute(path) + '</loc></url>').join('') + '</urlset>', { headers: { 'Content-Type': 'application/xml' } });
};
