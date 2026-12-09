// Static iCalendar feed: each company's SEC deadline for its next 10-Q / 10-K, with the usual filing window in the description.
import type { APIRoute } from 'astro';
import { upcoming, asOf, nameOf } from '../lib/data';
import { addDays, slugTicker } from '../lib/sec';

const esc = (s: string) => s.replace(/[\\,;]/g, (m) => '\\' + m);
const d = (s: string) => s.replace(/-/g, '');
const fold = (line: string) => { const out: string[] = []; let s = line; while (s.length > 74) { out.push(s.slice(0, 74)); s = ' ' + s.slice(74); } out.push(s); return out.join('\r\n'); };

export const GET: APIRoute = () => {
  const stamp = `${d(asOf)}T000000Z`;
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//stockmarketnews.online//Filings Docket//EN', 'CALSCALE:GREGORIAN',
    'X-WR-CALNAME:10-Q and 10-K due dates (Filings Docket)', 'X-PUBLISHED-TTL:P1D'];
  for (const { c, next } of upcoming()) {
    if (next.due < asOf) continue;
    lines.push('BEGIN:VEVENT', `UID:${slugTicker(c.ticker)}-${next.form}-${next.due}-due@stockmarketnews.online`, `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${d(next.due)}`, `DTEND;VALUE=DATE:${d(addDays(next.due, 1))}`,
      fold(`SUMMARY:${esc(`${c.ticker} ${next.form} SEC deadline`)}`),
      fold(`DESCRIPTION:${esc(`${nameOf(c)}: SEC filing deadline for the ${next.form} covering the period ending about ${next.periodEnd}. Usual filing window ${next.windowStart} to ${next.windowEnd}, a projection from past filings, not a company announcement. Computed ${asOf} from SEC EDGAR.`)}`),
      `URL:https://stockmarketnews.online/company/${slugTicker(c.ticker)}/`, 'END:VEVENT');
  }
  lines.push('END:VCALENDAR');
  return new Response(lines.join('\r\n') + '\r\n', { headers: { 'Content-Type': 'text/calendar; charset=utf-8' } });
};
