// Header menus (language, get the app) are <details class="menu">: one open at a time, and a
// click elsewhere or Escape closes them. Loaded on every page; it also counts store-button taps (below).
(() => {
  const menus = () => [...document.querySelectorAll('details.menu')];
  document.addEventListener('click', event => {
    for (const menu of menus()) if (menu.open && !(event.target instanceof Node && menu.contains(event.target))) menu.open = false;
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    for (const menu of menus()) if (menu.open) { menu.open = false; menu.querySelector('summary')?.focus(); }
  });
  document.addEventListener('toggle', event => {
    const opened = event.target;
    if (!(opened instanceof HTMLDetailsElement) || !opened.matches('details.menu') || !opened.open) return;
    for (const menu of menus()) if (menu !== opened) menu.open = false;
  }, true);
})();

// Store-button taps: a tap on a Google Play or App Store link fetches
// /go/<store>/<campaign>/<page> (store play or apple; campaign from utm_campaign or ct), so
// Cloudflare logs the path; the address answers 404, which costs nothing. Path, not query:
// the free plan's analytics can't read query strings. almas-tools' stats/campaigns.py counts them.
// No cookie, nothing stored, no third party.
(() => {
  document.addEventListener('click', event => {
    const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
    if (!(link instanceof HTMLAnchorElement)) return;
    let url;
    try { url = new URL(link.href); } catch { return; }
    const store = url.hostname === 'play.google.com' ? 'play' : url.hostname === 'apps.apple.com' ? 'apple' : '';
    if (!store) return;
    const campaign = store === 'apple' ? url.searchParams.get('ct')
      : new URLSearchParams(url.searchParams.get('referrer') || '').get('utm_campaign');
    const page = location.pathname.replace(/^\/+|\/+$/g, '') || 'home';
    const path = `/go/${store}/${encodeURIComponent(campaign || 'none')}/${page}`;
    try { fetch(path, { keepalive: true, cache: 'no-store' }).catch(() => {}); } catch { /* never block the link */ }
  }, true);
})();
