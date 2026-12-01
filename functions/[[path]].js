// Cloudflare Pages Function: writes today's dated line into the city pages that carry one
// (namaz/tools/build-pages.js TODAY_LINE). _routes.json, written by the same build, runs it on those
// pages only. The page holds <!--today--> inside <p class="today-line">; this replaces it with the
// day's sentence from /data/today/<slug>.json, "today" being the date in the city's own time zone.
// Any failure serves the page untouched (the empty line hides itself), so it can't take a page down.
//
// Source: growth namaz/functions/; publish.py copies it to the Pages repo's root functions/.
// Free plan: 10 ms CPU a request. The work is a JSON parse (~80 KB) and one string replace: well under.
const MARK = '<!--today-->';
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export async function onRequestGet({ request, env, next }) {
  const page = await next();
  try {
    if (page.status !== 200 || !(page.headers.get('content-type') || '').includes('text/html')) return page;
    const slug = new URL(request.url).pathname.split('/')[1];
    if (!/^[a-z0-9-]+$/.test(slug)) return page;
    const data = await env.ASSETS.fetch(new URL(`/data/today/${slug}.json`, request.url));
    if (!data.ok) return page;
    const { zone, days } = await data.json();
    const date = new Intl.DateTimeFormat('en-CA', { timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
    const line = days[date];
    const html = await page.clone().text();
    if (!line || !html.includes(MARK)) return page;
    const headers = new Headers(page.headers);
    headers.delete('content-length');
    headers.delete('etag');
    // The line changes at the city's midnight: let browsers and Cloudflare keep it a few minutes only.
    headers.set('cache-control', 'public, max-age=300');
    return new Response(html.replace(MARK, esc(line)), { status: 200, headers });
  } catch {
    return page;
  }
}
