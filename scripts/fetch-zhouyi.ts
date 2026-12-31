/**
 * Sinh src/kinh/han.ts — nguyên văn Kinh của 64 quẻ — từ hai nguồn công khai, rồi tự đối chiếu:
 *
 *  1. Lời hào (爻辭) và 用九/用六: bản 《御纂周易折中》 武英殿 1715 (theo Chu Hi 本義), do yigua.art chép
 *     lại và soát từng hào với ảnh quét Harvard-Yenching (github.com/poplolioi11/yigua-wuyingdian-lines,
 *     ghim commit bên dưới). Đây là nguồn CHÍNH cho chữ của lời hào. Bản này không có dấu câu.
 *  2. Lời quẻ (卦辭), Đại tượng (大象), và DẤU CÂU của lời hào: Wikisource tiếng Trung, trang 周易/<tên quẻ>.
 *     Wikisource có một số chữ sai / dị bản ở lời hào (vd. Bác thượng cửu 「君子德車」 thay vì 「君子得輿」),
 *     nên chỉ mượn dấu câu: căn hai chuỗi theo dãy con chung dài nhất rồi chép dấu câu sang chữ của bản 1.
 *
 * Văn bản cổ thuộc phạm vi công cộng. Chạy lại:  npx tsx scripts/fetch-zhouyi.ts
 * Mọi chỗ hai nguồn khác chữ được in ra để người soát xem.
 */
import { writeFileSync } from 'node:fs';

const WY_URL = 'https://raw.githubusercontent.com/poplolioi11/yigua-wuyingdian-lines/c1c10af9b8231a125fecaa84b3bec86237c3b56b/wuying-lines.json';
const NAMES = '乾 坤 屯 蒙 需 訟 師 比 小畜 履 泰 否 同人 大有 謙 豫 隨 蠱 臨 觀 噬嗑 賁 剝 復 无妄 大畜 頤 大過 坎 離 咸 恒 遯 大壯 晉 明夷 家人 睽 蹇 解 損 益 夬 姤 萃 升 困 井 革 鼎 震 艮 漸 歸妹 豐 旅 巽 兌 渙 節 中孚 小過 既濟 未濟'.split(' ');
const PUNCT = /[，。；：！？、]/;

const clean = (s: string): string => s
  .replace(/-\{([^}]*)\}-/g, '$1')
  .replace(/\{\{另\|([^|}]*)\|[^}]*\}\}/g, '$1') // {{另|chữ chính|dị bản}}
  .replace(/\{\{\*\|[^}]*\}\}/g, '')
  .replace(/\{\{[^|}]*\|([^|}]*)\}\}/g, '$1')
  .replace(/<[^>]+>/g, '')
  .replace(/'''/g, '')
  .replace(/[ 　]/g, '')
  .replace(/無咎/g, '无咎').replace(/無悔/g, '无悔')
  .trim();
const splitHead = (s: string): [string, string] => {
  const m = /^(.+?)[：，](.*)$/.exec(s);
  if (!m) throw new Error(`Không tách được đầu hào: ${s}`);
  return [m[1], m[2]];
};

/** Chép dấu câu của `withP` (Wikisource) sang chuỗi trần `bare` (Vũ Anh điện). */
export function punctuate(withP: string, bare: string): string {
  const a: string[] = [], after: string[] = [];
  for (const ch of withP) {
    if (PUNCT.test(ch)) { if (a.length) after[a.length - 1] = (after[a.length - 1] ?? '') + ch; } else a.push(ch);
  }
  const b = [...bare];
  // LCS
  const L = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--)
    L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const pairs: [number, number][] = [];
  for (let i = 0, j = 0; i < a.length && j < b.length;) {
    if (a[i] === b[j]) { pairs.push([i, j]); i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++;
  }
  // khoảng giữa hai chỗ khớp = khối thay thế: ghép theo vị trí (chữ dị bản)
  const map = new Array<number | null>(a.length).fill(null);
  const anchors: [number, number][] = [[-1, -1], ...pairs, [a.length, b.length]];
  for (let k = 0; k < anchors.length - 1; k++) {
    const [i0, j0] = anchors[k], [i1, j1] = anchors[k + 1];
    if (i0 >= 0 && i0 < a.length) map[i0] = j0;
    for (let t = 1; i0 + t < i1 && j0 + t < j1; t++) map[i0 + t] = j0 + t;
  }
  const out: string[] = b.map(() => '');
  let last = -1;
  a.forEach((_, i) => {
    if (map[i] !== null) last = map[i]!;
    const p = after[i];
    if (p && last >= 0) out[last] = map[i] === null ? p.slice(-1) : p; // chữ bị bỏ: dấu câu cuối của nó dồn về chữ trước
  });
  let s = b.map((ch, j) => ch + out[j]).join('');
  if (!/[。！？]$/.test(s)) s = s.replace(/[，；：、]$/, '') + '。';
  return s;
}

interface Han { han: string; judg: string; xiang: string; yao: [string, string][]; yong?: [string, string] }

async function wikisource(name: string): Promise<Han> {
  const url = `https://zh.wikisource.org/w/index.php?title=${encodeURIComponent(`周易/${name}`)}&action=raw`;
  const res = await fetch(url, { headers: { 'User-Agent': 'zhouyi-text-fetch/1.0' } });
  if (!res.ok) throw new Error(`${name}: HTTP ${res.status}`);
  const lines = (await res.text()).split('\n');
  let judg = '';
  const yao: [string, string][] = [];
  let yong: [string, string] | undefined;
  for (const l of lines.filter((x) => x.includes('color:blue'))) {
    const c = clean(l.replace(/^[*#:]+/, ''));
    if (l.startsWith('***')) judg += c;
    else if (l.startsWith('**')) {
      // "乾：元亨…" → bỏ tên; "履虎尾，…", "習坎：…" (tên nằm trong lời quẻ) → giữ
      judg = c.replace(new RegExp(`^(${name}|恆)：`), '').replace(/^習坎：/, '習坎，');
    } else if (l.startsWith('*#')) {
      const [head, text] = splitHead(c);
      if (head.startsWith('用')) yong = [head, text];
      else yao.push([head, text]);
    }
  }
  const xi = lines.findIndex((l) => l.startsWith('*') && l.includes('象曰') && !l.includes('color'));
  let xiang = clean((lines.slice(xi + 1).find((l) => l.startsWith('**')) ?? '').replace(/^[*]+/, ''));
  if (name === '剝') xiang = xiang.replace('山附地上', '山附於地'); // theo Chu Hi 本義
  if (name === '剝') judg = '不利有攸往。'; // Wikisource chấm câu sai: 「不利。有攸往。」
  // Khôn: ngắt câu theo Chu Hi 本義 「先迷後得而主於利，往西南則得朋」 (Wikisource ngắt 「後得主。利西南…」)
  if (name === '坤') judg = judg.replace('先迷後得主。利西南得朋', '先迷後得，主利。西南得朋');
  if (!judg || yao.length !== 6 || !xiang) throw new Error(`${name}: thiếu dữ liệu`);
  return { han: name, judg, xiang, yao, ...(yong ? { yong } : {}) };
}

interface WyHex { number: number; name: string; status: string; lines: string[]; special?: { label: string; text: string } }
const wyRes = await fetch(WY_URL);
if (!wyRes.ok) throw new Error(`Vũ Anh điện: HTTP ${wyRes.status}`);
const WY = ((await wyRes.json()) as { hexagrams: WyHex[] }).hexagrams;
if (WY.length !== 64) throw new Error('Bản Vũ Anh điện không đủ 64 quẻ');

const strip = (s: string) => s.replace(/[，。；：！？、]/g, '');
const all: Han[] = [];
let diffs = 0;
for (const [k, name] of NAMES.entries()) {
  const ws = await wikisource(name);
  const wy = WY[k];
  if (wy.number !== k + 1) throw new Error(`Lệch thứ tự ở quẻ ${k + 1}`);
  ws.yao = ws.yao.map(([head, text], i) => {
    const [wHead, wText] = wy.lines[i].split('：');
    if (wHead !== head) throw new Error(`${name} hào ${i + 1}: đầu hào ${head} ≠ ${wHead}`);
    if (strip(text) !== wText) { diffs++; console.log(`  ${name} ${head}: WS「${text}」 → VAĐ「${wText}」`); }
    // Đại Súc cửu tam: Wikisource 「利艱貞，吉。日閑…」, Vũ Anh điện 「利艱貞曰閑…」 (không có 吉) — căn tự động lệch dấu
    if (name === '大畜' && i === 2) return [head, '良馬逐，利艱貞。曰閑輿衛，利有攸往。'];
    return [head, punctuate(text, wText)];
  });
  if (wy.special) {
    if (!ws.yong || ws.yong[0] !== wy.special.label) throw new Error(`${name}: thiếu ${wy.special.label}`);
    ws.yong = [wy.special.label, punctuate(ws.yong[1], wy.special.text)];
  }
  all.push(ws);
}
console.log(`${diffs} lời hào lấy chữ theo bản Vũ Anh điện thay vì Wikisource.`);

const body = all.map((h) => `  ${JSON.stringify(h)},`).join('\n');
writeFileSync(new URL('../src/kinh/han.ts', import.meta.url), `// TỆP SINH TỰ ĐỘNG bởi scripts/fetch-zhouyi.ts — đừng sửa tay.
// Lời hào, 用九/用六: 《御纂周易折中》 武英殿刊本 1715, yigua.art網站轉譯 (github.com/poplolioi11/yigua-wuyingdian-lines).
// Lời quẻ, Đại tượng và dấu câu: Wikisource tiếng Trung, 周易/<tên quẻ>. Văn bản cổ, phạm vi công cộng.
// Thứ tự Văn Vương 1→64. han: tên Hán · judg: lời quẻ 卦辭 · xiang: Đại tượng 大象 · yao: [đầu hào, lời hào] từ hào 1 lên.

export interface HanText { han: string; judg: string; xiang: string; yao: [string, string][]; yong?: [string, string] }

export const HAN: HanText[] = [
${body}
];
`);
console.log(`Đã ghi ${all.length} quẻ vào src/kinh/han.ts`);
