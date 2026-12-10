import type { APIRoute } from 'astro';
import { getSitemapPages, renderSitemapPage } from '../lib/sitemap';

export const prerender = true;

export async function getStaticPaths() {
  return (await getSitemapPages()).map((entries, part) => ({
    params: { part: String(part) },
    props: { entries },
  }));
}

export const GET: APIRoute = ({ site, url, props }) =>
  renderSitemapPage(props.entries, site ?? url);
