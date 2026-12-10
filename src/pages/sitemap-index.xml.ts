import type { APIRoute } from 'astro';
import { renderSitemapIndex } from '../lib/sitemap';

export const prerender = true;
export const GET: APIRoute = ({ site, url }) => renderSitemapIndex(site ?? url);
