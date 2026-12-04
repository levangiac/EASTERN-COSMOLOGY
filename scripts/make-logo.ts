// Sinh logo SVG từ dữ liệu quẻ thật của dự án: vòng Bát quái Tiên thiên + Thái cực đồ.
// Chạy: npx tsx scripts/make-logo.ts  →  public/logo.svg (đầy đủ), logo-mark.svg (header), favicon.svg
import { writeFileSync } from 'node:fs';
import { TRIGRAMS, DIR_ANGLE } from '../src/data';

const C = 100;
const f = (n: number): string => n.toFixed(2);
const pt = (r: number, deg: number): [number, number] => [C + r * Math.cos((deg * Math.PI) / 180), C - r * Math.sin((deg * Math.PI) / 180)];
/** cung tròn từ góc a0 đến a1 (độ, hệ toán học, y hướng lên) */
const arc = (r: number, a0: number, a1: number): string => {
  const [x0, y0] = pt(r, a0), [x1, y1] = pt(r, a1);
  const large = Math.abs(a1 - a0) > 180 ? 1 : 0;
  const sweep = a1 < a0 ? 1 : 0;
  return `M${f(x0)} ${f(y0)}A${r} ${r} 0 ${large} ${sweep} ${f(x1)} ${f(y1)}`;
};

const defs = `<defs>
  <linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbe7a8"/><stop offset=".5" stop-color="#e3b855"/><stop offset="1" stop-color="#a97420"/></linearGradient>
  <linearGradient id="gd" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#7a5418"/><stop offset="1" stop-color="#e3b855"/></linearGradient>
  <radialGradient id="bg" cx=".5" cy=".42" r=".7"><stop offset="0" stop-color="#171c3a"/><stop offset="1" stop-color="#05060f"/></radialGradient>
  <radialGradient id="halo" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#e3b855" stop-opacity=".28"/><stop offset="1" stop-color="#e3b855" stop-opacity="0"/></radialGradient>
</defs>`;

/** Thái cực đồ: nửa sáng (vàng) bên phải, nửa tối bên trái, hai chấm đối nhau — cùng chiều với đĩa trong cảnh 3D. */
function taiji(r: number): string {
  const h = r / 2, d = r / 7;
  return `<g>
    <circle cx="${C}" cy="${C}" r="${r}" fill="#0b0e1f"/>
    <path d="M${C} ${C - r}A${r} ${r} 0 0 1 ${C} ${C + r}A${h} ${h} 0 0 1 ${C} ${C}A${h} ${h} 0 0 0 ${C} ${C - r}Z" fill="url(#g)"/>
    <circle cx="${C}" cy="${C - h}" r="${d}" fill="url(#g)"/>
    <circle cx="${C}" cy="${C + h}" r="${d}" fill="#0b0e1f"/>
    <circle cx="${C}" cy="${C}" r="${r}" fill="none" stroke="url(#g)" stroke-width="1.6"/>
  </g>`;
}

// ---- bản đầy đủ ----
const RADII = [60.5, 68, 75.5]; // vạch dưới cùng gần tâm nhất
const HALF = 12.5; // nửa độ rộng một quẻ (độ)
const GAP = 3.6;
let tri = '';
TRIGRAMS.forEach((t) => {
  const a = DIR_ANGLE[t.preDir];
  t.lines.forEach((v, i) => {
    const r = RADII[i];
    // theo hướng kim đồng hồ trên màn hình = góc giảm dần
    if (v) tri += `<path d="${arc(r, a + HALF, a - HALF)}"/>`;
    else tri += `<path d="${arc(r, a + HALF, a + GAP / 2)}"/><path d="${arc(r, a - GAP / 2, a - HALF)}"/>`;
  });
});
const full = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="512" height="512" role="img" aria-label="Kinh Dịch">
${defs}
<circle cx="${C}" cy="${C}" r="97" fill="url(#bg)"/>
<circle cx="${C}" cy="${C}" r="97" fill="none" stroke="url(#g)" stroke-width="2.4"/>
<circle cx="${C}" cy="${C}" r="92" fill="none" stroke="url(#gd)" stroke-width=".7" opacity=".8"/>
<circle cx="${C}" cy="${C}" r="90" fill="url(#halo)"/>
<g fill="none" stroke="url(#g)" stroke-width="4.4" stroke-linecap="round">${tri}</g>
<circle cx="${C}" cy="${C}" r="52" fill="none" stroke="url(#gd)" stroke-width=".8"/>
${taiji(44)}
</svg>
`;
writeFileSync('public/logo.svg', full);

// ---- bản nhỏ (≤ 64px): vòng + Thái cực + 8 chấm thay cho Bát quái ----
let dots = '';
TRIGRAMS.forEach((t) => { const [x, y] = pt(76, DIR_ANGLE[t.preDir]); dots += `<circle cx="${f(x)}" cy="${f(y)}" r="${t.idx === 0 || t.idx === 7 ? 6.4 : 5}" />`; });
const mark = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="64" height="64" role="img" aria-label="Kinh Dịch">
${defs}
<circle cx="${C}" cy="${C}" r="97" fill="url(#bg)"/>
<circle cx="${C}" cy="${C}" r="96" fill="none" stroke="url(#g)" stroke-width="6"/>
<g fill="url(#g)">${dots}</g>
${taiji(52)}
</svg>
`;
writeFileSync('public/logo-mark.svg', mark);

// ---- favicon: chỉ vòng đậm + Thái cực (đọc được ở 16px) ----
const fav = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="64" height="64">
${defs}
<circle cx="${C}" cy="${C}" r="97" fill="url(#bg)"/>
<circle cx="${C}" cy="${C}" r="93" fill="none" stroke="url(#g)" stroke-width="11"/>
${taiji(70)}
</svg>
`;
writeFileSync('public/favicon.svg', fav);
console.log('đã ghi public/logo.svg, logo-mark.svg, favicon.svg');
