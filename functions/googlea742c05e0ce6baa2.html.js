export function onRequestGet() {
  return new Response('google-site-verification: googlea742c05e0ce6baa2.html', {
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}
