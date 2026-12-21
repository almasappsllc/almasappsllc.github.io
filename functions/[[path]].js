// Cloudflare Pages Function: writes today's times into the English city pages, and Lebanon's Arabic ones (namaz/tools/build-pages.js).
// _routes.json, written by the same build, keeps assets, guides and other languages' pages away from it.
// A city page holds <!--today--> inside <p class="today-line"> and <!--rows--> inside the timetable's
// <tbody>; this replaces them with the day's sentence and rows from /data/today/<slug>.json, "today"
// being the date in the city's own time zone. The rows are written as app.js writes them, which keeps
// them until its own (in the visitor's settings) are ready. Any failure serves the page untouched (the
// empty line hides itself, app.js fills the table), so it can't take a page down.
//
// Source: growth namaz/functions/; publish.py copies it to the Pages repo's root functions/.
// Free plan: 10 ms CPU a request. The work is a JSON parse (~30 KB) and two string replaces: well under.
const TODAY = '<!--today-->';
const ROWS = '<!--rows-->';
const MARKERS = new Set([1, 4]); // Sunrise and Sunset: quieter rows, as app.js marks them
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const longDate = (date, locale) => new Intl.DateTimeFormat(locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
  .format(new Date(`${date}T12:00:00Z`));

export async function onRequestGet({ request, env, next }) {
  const page = await next();
  try {
    if (page.status !== 200 || !(page.headers.get('content-type') || '').includes('text/html')) return page;
    // /<slug>/, or /<lang>/<slug>/ for a localized page with its own file (cities.json "today_local").
    const parts = new URL(request.url).pathname.split('/').filter(Boolean);
    if (parts.length < 1 || parts.length > 2 || !parts.every(part => /^[a-z0-9-]+$/.test(part))) return page;
    const slug = parts.join('/');
    const data = await env.ASSETS.fetch(new URL(`/data/today/${slug}.json`, request.url));
    if (!data.ok) return page;
    const { zone, lead, names, table, days, line: sentence, locale = 'en-GB', comma = ', ' } = await data.json();
    const date = new Intl.DateTimeFormat('en-CA', { timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
    const times = days[date];
    const html = await page.clone().text();
    if (!times || !html.includes(TODAY)) return page;
    const list = times.map((time, i) => names[i] && `${names[i]} ${time}`).filter(Boolean).join(comma);
    const line = sentence ? sentence.replace('{date}', longDate(date, locale)).replace('{times}', list) : `Today, ${longDate(date, locale)}, ${lead}: ${list}.`;
    const rows = times.map((time, i) => {
      const [clock, period] = time.split(' ');
      return `<tr${MARKERS.has(i) ? ' class="marker"' : ''}><th scope="row">${esc(table[i])}</th><td>${esc(clock)}<span class="period">${esc(period)}</span></td></tr>`;
    }).join('');
    const headers = new Headers(page.headers);
    headers.delete('content-length');
    headers.delete('etag');
    // The times change at the city's midnight: let browsers and Cloudflare keep the page a few minutes only.
    headers.set('cache-control', 'public, max-age=300');
    return new Response(html.replace(TODAY, esc(line)).replace(ROWS, rows), { status: 200, headers });
  } catch {
    return page;
  }
}
