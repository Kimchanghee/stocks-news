import raw from '../data/companies.json';
import {
  type Company, type Filing, addDays, diffDays, displayName, formGroup, plainEnglish, projectNextReport, slugTicker,
} from './sec';

export const snapshot = raw as unknown as {
  asOf: string; fetchedAt: string; latestAccepted: string; source: string; sourceUrl: string;
  universe: string; universeUrl: string; stats: { fetched: number; reused: number; skipped: number };
  companies: Company[];
};
export const companies: Company[] = snapshot.companies;
export const asOf = snapshot.asOf;
export const buildDate = new Date().toISOString().slice(0, 10);
export const staleDays = diffDays(asOf, buildDate);
export const isStale = staleDays > 2;

export const companyBySlug = new Map(companies.map((c) => [slugTicker(c.ticker), c]));
export const companyPath = (c: Company) => `/company/${slugTicker(c.ticker)}/`;
export const nameOf = (c: Company) => displayName(c.name);

export type DocketEntry = {
  key: string; company: Company; form: string; filed: string; accepted: string; items: string;
  count: number; filings: Filing[]; group: ReturnType<typeof formGroup>; plain: string;
};

/** Filings from the last `days` calendar days ending at asOf; same company+form+day collapsed into one entry. */
export function docket(days = 7): DocketEntry[] {
  const from = addDays(asOf, -(days - 1));
  const map = new Map<string, DocketEntry>();
  for (const c of companies) {
    for (const f of c.filings) {
      if (f.filed < from || f.filed > asOf) continue;
      const collapse = formGroup(f.form) === 'insider' || /13G/.test(f.form);
      const key = collapse ? `${c.cik}|${f.form}|${f.filed}` : `${c.cik}|${f.acc}`;
      const e = map.get(key);
      if (e) { e.count++; e.filings.push(f); if (f.accepted > e.accepted) e.accepted = f.accepted; continue; }
      map.set(key, {
        key, company: c, form: f.form, filed: f.filed, accepted: f.accepted, items: f.items, count: 1, filings: [f],
        group: formGroup(f.form), plain: plainEnglish(f),
      });
    }
  }
  const rank: Record<string, number> = { current: 0, periodic: 1, proxy: 2, offering: 3, ownership: 4, other: 5, insider: 6 };
  return [...map.values()].sort((a, b) =>
    a.filed !== b.filed ? (a.filed < b.filed ? 1 : -1)
      : rank[a.group] !== rank[b.group] ? rank[a.group] - rank[b.group]
        : a.accepted < b.accepted ? 1 : -1);
}

export function upcoming() {
  return companies
    .map((c) => ({ c, next: projectNextReport(c, asOf) }))
    .filter((x): x is { c: Company; next: NonNullable<ReturnType<typeof projectNextReport>> } => x.next !== null)
    .sort((a, b) => (a.next.expected < b.next.expected ? -1 : a.next.expected > b.next.expected ? 1 : a.c.rank - b.c.rank));
}

export function formCount(filter: (f: Filing) => boolean, days: number): number {
  const from = addDays(asOf, -(days - 1));
  return companies.reduce((n, c) => n + c.filings.filter((f) => f.filed >= from && f.filed <= asOf && filter(f)).length, 0);
}

/** Latest filings of a form family across the watchlist (for form explainer pages). */
export function latestOf(test: (form: string) => boolean, limit = 8) {
  return companies.flatMap((c) => c.filings.filter((f) => test(f.form)).map((f) => ({ c, f })))
    .sort((a, b) => (a.f.filed < b.f.filed ? 1 : a.f.filed > b.f.filed ? -1 : a.f.accepted < b.f.accepted ? 1 : -1))
    .slice(0, limit);
}

/** 8-K item frequency across the watchlist in the last `days` days. */
export function itemFrequency(days = 90) {
  const from = addDays(asOf, -(days - 1));
  const freq = new Map<string, number>();
  let total = 0;
  for (const c of companies) for (const f of c.filings) {
    if (!f.form.startsWith('8-K') || f.filed < from) continue;
    total++;
    for (const it of f.items.split(',').map((s) => s.trim()).filter(Boolean)) freq.set(it, (freq.get(it) ?? 0) + 1);
  }
  return { total, items: [...freq.entries()].sort((a, b) => b[1] - a[1]) };
}

// ---------- 2026-12-09: indexability, timelines, "what changed" ----------
/** A company page stays indexable only while the company itself filed something (not insider/third-party ownership forms) recently. */
export const INDEX_WINDOW_DAYS = 90;
const isOwnFiling = (f: Filing) => { const g = formGroup(f.form); return g !== 'insider' && g !== 'ownership'; };
export function lastOwnFiling(c: Company): Filing | undefined {
  return c.filings.filter(isOwnFiling).sort((a, b) => (a.filed < b.filed ? 1 : a.filed > b.filed ? -1 : a.accepted < b.accepted ? 1 : -1))[0];
}
export function isIndexable(c: Company): boolean {
  const from = addDays(asOf, -(INDEX_WINDOW_DAYS - 1));
  return c.filings.some((f) => isOwnFiling(f) && f.filed >= from && f.filed <= asOf);
}
export const indexableCompanies = companies.filter(isIndexable);

/** Filing counts per calendar month for the last `months` months ending at asOf (oldest first). */
export function monthlyCounts(c: Company, months = 12) {
  const [y, m] = asOf.split('-').map(Number);
  const out: { ym: string; own: number; insider: number }[] = [];
  for (let i = months - 1; i >= 0; i--) {
    const t = y * 12 + (m - 1) - i;
    out.push({ ym: `${Math.floor(t / 12)}-${String((t % 12) + 1).padStart(2, '0')}`, own: 0, insider: 0 });
  }
  const byYm = new Map(out.map((r) => [r.ym, r]));
  for (const f of c.filings) {
    const r = byYm.get(f.filed.slice(0, 7));
    if (!r || f.filed > asOf) continue;
    if (isOwnFiling(f)) r.own++; else r.insider++;
  }
  return out;
}

/** 8-K items that usually matter most to holders, ranked first in the "what changed" box. */
const ITEM_WEIGHT: Record<string, number> = {
  '1.03': 100, '4.02': 95, '1.05': 90, '5.01': 85, '2.01': 80, '2.06': 75, '3.01': 75, '4.01': 70, '1.01': 65, '1.02': 65,
  '2.05': 62, '2.02': 60, '5.02': 55, '2.03': 50, '2.04': 50, '3.03': 45, '5.03': 35, '3.02': 30, '5.07': 25, '7.01': 15, '8.01': 12,
};
function weight(f: Filing): number {
  if (f.form.startsWith('8-K')) {
    const w = Math.max(0, ...f.items.split(',').map((s) => ITEM_WEIGHT[s.trim()] ?? 0));
    return (f.form.endsWith('/A') ? 0 : 10) + w;
  }
  if (/^NT 10/.test(f.form)) return 88;
  if (/^10-K/.test(f.form)) return 58;
  if (/^10-Q/.test(f.form)) return 52;
  if (/^(SC |SCHEDULE )13D/.test(f.form)) return 48;
  if (/^(S-1|S-4|425)/.test(f.form)) return 40;
  if (/^DEF 14A/.test(f.form)) return 30;
  return 0;
}

/** Latest filing day in the snapshot (asOf itself on business days), its counts by form and the most notable filings. */
export function changedToday(top = 5) {
  const days = companies.flatMap((c) => c.filings.map((f) => f.filed)).filter((d) => d <= asOf).sort();
  const day = days.at(-1) ?? asOf;
  const rows = companies.flatMap((c) => c.filings.filter((f) => f.filed === day).map((f) => ({ c, f })));
  const byForm = new Map<string, number>();
  for (const { f } of rows) byForm.set(f.form, (byForm.get(f.form) ?? 0) + 1);
  const forms = [...byForm.entries()].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1));
  const notable = rows.filter(({ f }) => weight(f) > 0)
    .sort((a, b) => weight(b.f) - weight(a.f) || (a.f.accepted < b.f.accepted ? 1 : -1)).slice(0, top);
  return { day, total: rows.length, companies: new Set(rows.map((r) => r.c.cik)).size, forms, notable };
}
