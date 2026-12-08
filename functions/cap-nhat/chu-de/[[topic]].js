export async function onRequest({ request, env, next }) {
  const url = new URL(request.url);
  const match = url.pathname.match(/^\/cap-nhat\/chu-de\/([^/]+)(\/[2-9]\d*|\/1\d+)?(?:\/index\.html|\/)?$/);
  if (!match || !match[1].includes('%')) return next();

  let legacySlug;
  try {
    legacySlug = decodeURIComponent(match[1]).normalize();
  } catch {
    return next();
  }
  if (/^[a-z0-9-]+$/.test(legacySlug)) return next();

  const asset = await env.ASSETS.fetch(new URL('/update-topic-redirects.json', url));
  if (!asset.ok) return next();
  const redirects = await asset.json();
  if (!Object.hasOwn(redirects, legacySlug)) return next();

  url.pathname = `/cap-nhat/chu-de/${redirects[legacySlug]}${match[2] || ''}/`;
  return Response.redirect(url.href, 301);
}
