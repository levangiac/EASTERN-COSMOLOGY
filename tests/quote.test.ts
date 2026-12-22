// Mọi câu nguyên văn chữ Hán hiện trong khối "Căn cứ" phải có nghĩa tiếng Việt, và không có bản dịch thừa.
import { CLAIMS, TERM_QUOTES, WORKS, type Cite } from '../src/sources';
import { OFFICERS, ACTIVITY_RULES, officerCites } from '../src/calendar/officers';
import { PALACE_SOURCE, STAR_SOURCE, STEP_SOURCE } from '../src/calendar/tuvi-sources';
import { QUOTE_VI } from '../src/quote-vi';

const han = /\p{Script=Han}/u;
const quotes = new Set<string>([
  ...Object.values(CLAIMS).flatMap((c) => ('cites' in c ? (c.cites as readonly Cite[]) : []))
    .filter(([w]) => !('lang' in WORKS[w])).map((c) => c[2]),
  ...TERM_QUOTES,
  ...OFFICERS.flatMap((o) => officerCites(o).map((c) => c[2])),
  ...Object.values(ACTIVITY_RULES).flatMap((r) => [r.yi, r.ji]),
  ...[PALACE_SOURCE, STAR_SOURCE, STEP_SOURCE].flatMap((s) => Object.values(s).flat())
    .filter(([book]) => book === 'toanthu').map((c) => c[2]),
]);

const errors: string[] = [];
for (const q of quotes) if (!QUOTE_VI[q]) errors.push(`thiếu bản dịch: ${q}`);
for (const [q, vi] of Object.entries(QUOTE_VI)) {
  if (!quotes.has(q)) errors.push(`bản dịch thừa: ${q}`);
  if (han.test(vi)) errors.push(`bản dịch còn chữ Hán: ${vi}`);
}
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`quote.test: ${quotes.size} câu trích đều có nghĩa tiếng Việt`);
