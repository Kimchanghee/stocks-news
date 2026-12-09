// Browser-only watchlist: tickers kept in localStorage, no account, nothing sent to a server.
const KEY = 'fd.watchlist.v1';
export const MAX_WATCH = 40;

export function getWatch(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(v) ? v.filter((t) => typeof t === 'string').slice(0, MAX_WATCH) : [];
  } catch { return []; }
}
export function setWatch(list: string[]) {
  const uniq = [...new Set(list.map((t) => t.toUpperCase()))].slice(0, MAX_WATCH);
  try { localStorage.setItem(KEY, JSON.stringify(uniq)); } catch { /* private mode: keep in memory only */ }
  document.dispatchEvent(new CustomEvent('watch:change', { detail: uniq }));
  return uniq;
}
export function toggleWatch(t: string): boolean {
  const cur = getWatch();
  const on = !cur.includes(t);
  setWatch(on ? [...cur, t] : cur.filter((x) => x !== t));
  const w = window as unknown as { gtag?: (...a: unknown[]) => void };
  w.gtag?.('event', 'tool_used', { tool: 'watchlist', value: on ? 'add' : 'remove' });
  return on;
}
export function paintButtons(root: ParentNode = document) {
  const cur = new Set(getWatch());
  root.querySelectorAll<HTMLButtonElement>('button[data-watch]').forEach((b) => {
    const on = cur.has(b.dataset.watch ?? '');
    b.setAttribute('aria-pressed', String(on));
    const star = b.querySelector('.watch-btn__star');
    if (star) star.textContent = on ? '★' : '☆';
    const label = b.querySelector('[data-watch-label]');
    if (label) label.textContent = on ? 'On my tickers' : 'Add to my tickers';
  });
}
