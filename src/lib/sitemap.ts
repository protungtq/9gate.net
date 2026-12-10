import { getCollection } from 'astro:content';
import games from '../data/games.json';
import { categoryPagePath, gameCategoryPaths } from './gameCategory';
import { gameImage, latestPostImageMap } from './gameArt';
import { absoluteImage } from './seo';
import { groupPostsByTag, mapPost, sortPosts, tagDirectoryPagePath, POST_PAGE_SIZE, TAG_DIRECTORY_PAGE_SIZE } from './tags';

function xmlEscape(value: string) {
  return value.replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;',
  })[char]!);
}

const PAGE_SIZE = 1000;
const xmlDeclaration = '<?xml version="1.0" encoding="UTF-8"?>\n';
const sitemapNamespace = 'http://www.sitemaps.org/schemas/sitemap/0.9';

type Entry = { path: string; image?: string; lastmod?: string };

async function collectEntries(): Promise<Entry[]> {
  const posts = await getCollection('posts');
  const postView = sortPosts(posts.map(({ id, data }) => mapPost(id, data)));
  const postImages = latestPostImageMap(postView);
  const gameBySlug = new Map(games.map((game) => [game.slug, game]));
  const categories = await Promise.all((['mobile', 'pc'] as const).map(async (category) =>
    (await gameCategoryPaths(category))
      .filter(({ props }) => !props.activeSort && props.games.length > 0)
      .map(({ props }) => categoryPagePath(category, props.currentPage, props.activeFilter)),
  ));

  const tagGroups = groupPostsByTag(postView);
  const tagDirectoryPages = Math.max(1, Math.ceil(tagGroups.length / TAG_DIRECTORY_PAGE_SIZE));

  return [
    { path: '/' },
    { path: '/dieu-khoan/' },
    { path: '/chinh-sach-bao-mat/' },
    ...Array.from({ length: tagDirectoryPages }, (_, index) => ({ path: tagDirectoryPagePath(index + 1) })),
    ...categories.flat().map((path) => ({ path })),
    ...Array.from({ length: Math.max(1, Math.ceil(posts.length / POST_PAGE_SIZE)) }, (_, index) => ({
      path: index === 0 ? '/cap-nhat/' : `/cap-nhat/${index + 1}/`,
    })),
    ...games.map((game) => ({
      path: `/game/${game.slug}/`,
      image: gameImage(game, postImages[game.slug]),
    })),
    ...postView.map((post) => ({
      path: `/p/${post.slug}/`,
      image: post.image || gameImage(gameBySlug.get(post.gameSlug)),
    })),
    ...tagGroups.flatMap((group) =>
      Array.from({ length: Math.ceil(group.posts.length / POST_PAGE_SIZE) }, (_, index) => ({
        path: `/tags/${group.slug}/${index === 0 ? '' : `${index + 1}/`}`,
      })),
    ),
  ];
}

let sitemapPages: Promise<Entry[][]> | undefined;

export function getSitemapPages() {
  return sitemapPages ??= collectEntries().then(entries =>
    Array.from({ length: Math.ceil(entries.length / PAGE_SIZE) }, (_, index) =>
      entries.slice(index * PAGE_SIZE, (index + 1) * PAGE_SIZE),
    ),
  );
}

function xmlResponse(xml: string) {
  return new Response(xmlDeclaration + xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}

export function renderSitemapPage(entries: Entry[], base: URL) {
  const rows = entries.map(({ path, image, lastmod }) => {
    const location = xmlEscape(new URL(path, base).href);
    const imageUrl = absoluteImage(image, base);
    const imageNode = imageUrl ? `<image:image><image:loc>${xmlEscape(imageUrl)}</image:loc></image:image>` : '';
    return `  <url><loc>${location}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}${imageNode}</url>`;
  });
  return xmlResponse(
    `<urlset xmlns="${sitemapNamespace}" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n`
    + rows.join('\n') + '\n</urlset>\n',
  );
}

export async function renderSitemapIndex(base: URL) {
  const pages = await getSitemapPages();
  const paths = [...pages.map((_, index) => `/sitemap-${index}.xml`), '/news-sitemap.xml'];
  const rows = paths.map(path => `  <sitemap><loc>${xmlEscape(new URL(path, base).href)}</loc></sitemap>`);
  return xmlResponse(
    `<sitemapindex xmlns="${sitemapNamespace}">\n` + rows.join('\n') + '\n</sitemapindex>\n',
  );
}
