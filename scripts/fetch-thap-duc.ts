/**
 * Lấy nguyên văn Thập Dực theo từng quẻ và chú của Chu Hi, từ Wikisource tiếng Trung:
 *   src/kinh/thap-duc-han.ts     Thoán truyện, Tiểu tượng, Tự quái, Tạp quái; Văn ngôn và Hệ từ ở quẻ nào có
 *   docs/thap-duc/chu-hi.json    chú 《周易本義》 (bản Tứ khố) dưới lời quẻ, Thoán, Đại tượng, lời hào, Tiểu tượng… Chỉ để soát, không vào ứng dụng
 * Chữ và dấu câu lấy theo trang 周易/<tên quẻ>, 易傳/…; chỗ khác chữ với bản Bản nghĩa được in ra để người soát.
 * Chạy: npx tsx scripts/fetch-thap-duc.ts     (đặt CACHE=<thư mục> để khỏi tải lại)
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { HAN } from '../src/kinh/han';
import { DI, chuan } from '../src/kinh/so-chu';

const CACHE = process.env.CACHE;
async function tai(title: string, action: 'raw' | 'render'): Promise<string> {
  const tep = CACHE && join(CACHE, `${action}_${title.replace(/\//g, '_')}`);
  if (tep && existsSync(tep)) return readFileSync(tep, 'utf8');
  const res = await fetch(`https://zh.wikisource.org/w/index.php?title=${encodeURIComponent(title)}&action=${action}`, { headers: { 'User-Agent': 'zhouyi-text-fetch/1.0' } });
  if (!res.ok) throw new Error(`${title}: HTTP ${res.status}`);
  const s = await res.text();
  if (tep) { mkdirSync(CACHE!, { recursive: true }); writeFileSync(tep, s); }
  return s;
}
async function theoLo<A, B>(xs: A[], f: (a: A) => Promise<B>, n = 4): Promise<B[]> {
  const ra = new Array<B>(xs.length); let i = 0;
  await Promise.all(Array.from({ length: n }, async () => { while (i < xs.length) { const k = i++; ra[k] = await f(xs[k]); } }));
  return ra;
}

const sach = (s: string): string => s
  .replace(/-\{([^}]*)\}-/g, '$1')
  .replace(/\{\{另\|([^|}]*)\|([^}]*)\}\}/g, '$2') // {{另|dị bản|chữ thông dụng}}: Thoán, Tượng lấy chữ thông dụng
  .replace(/\{\{\*\|[^}]*\}\}/g, '').replace(/\{\{[^|}]*\|([^|}]*)\}\}/g, '$1')
  .replace(/\[\[[^\]|]*\|([^\]]*)\]\]/g, '$1').replace(/\[\[([^\]]*)\]\]/g, '$1')
  .replace(/<[^>]+>/g, '').replace(/'''?/g, '').replace(/[\s　]/g, '')
  .replace(/無/g, '无').trim();


// ---------- Bản nghĩa: dòng chính văn, chú gắn vào vị trí ----------
interface Dong { chu: string; note: { p: number; s: string }[] }
function dong(html: string): Dong {
  const s = html.replace(/<style[\s\S]*?<\/style>/g, '')
    .replace(/<img alt="(\p{Script=Han})(?=[" ])[^>]*>/gu, '$1') // chữ hiếm hiện bằng ảnh, chữ thật nằm ở alt
    .replace(/<img alt="（⿺𠃊旨）"[^>]*>/gu, '直') // dạng viết khác của 直, so với câu Trình Di mà Chu Hi dẫn: 君子主敬以直其內.replace(/<span class="wst-dl-bracket">([〈〉])<\/span>/g, '$1')
    .replace(/<small>([^<]*)<\/small>/g, '〈$1〉') // chữ lẻ cuối chú, nằm riêng một dòng
    .replace(/<span[^>]*class="pagenum[\s\S]*?<\/span><\/span>/g, '').replace(/<[^>]+>/g, '').replace(/&#?\w+;/g, '').replace(/[\s\u200b　]/g, '').replace(/〉〈/g, '');
  let chu = ''; const note: Dong['note'] = [];
  for (const m of s.matchAll(/〈([^〉]*)〉|([^〈]+)/g)) {
    if (m[2] !== undefined) chu += chuan(m[2]);
    else note.push({ p: chu.length, s: m[1] });
  }
  return { chu, note };
}
/** Tìm `han` trong khoảng [a, b) của dòng: khớp nguyên, không được thì khớp gần đúng nhất theo số chữ chung. */
function tim(d: Dong, han: string, a = 0, b = d.chu.length): { s: number; e: number; khop: number } {
  const t = chuan(han), vung = d.chu.slice(a, b), i = vung.indexOf(t);
  if (i >= 0) return { s: a + i, e: a + i + t.length, khop: 1 };
  // quy hoạch động: t khớp vào một đoạn con bất kỳ của vùng, ít sửa nhất
  let truoc = Array.from({ length: vung.length + 1 }, (_, j) => ({ c: 0, s: j }));
  for (let k = 1; k <= t.length; k++) {
    const nay = [{ c: k, s: 0 }];
    for (let j = 1; j <= vung.length; j++) {
      const x = truoc[j - 1], y = truoc[j], z = nay[j - 1], cx = x.c + (t[k - 1] === vung[j - 1] ? 0 : 1);
      nay.push(cx <= y.c + 1 && cx <= z.c + 1 ? { c: cx, s: x.s } : y.c <= z.c ? { c: y.c + 1, s: y.s } : { c: z.c + 1, s: z.s });
    }
    truoc = nay;
  }
  let tot = 0; truoc.forEach((x, j) => { if (x.c < truoc[tot].c) tot = j; });
  return { s: a + truoc[tot].s, e: a + tot, khop: 1 - truoc[tot].c / t.length };
}
const khac: string[] = [], hong: string[] = [];
/** Chú của Chu Hi nằm trong hoặc ngay sau `han`. */
function chu(d: Dong, han: string, noi: string, a?: number, b?: number): string {
  const r = tim(d, han, a, b);
  if (r.khop < 0.7) { hong.push(`${noi} (${r.khop.toFixed(2)}): ${han}`); return ''; }
  const co = d.chu.slice(r.s, r.e);
  if (r.khop < 1) khac.push(`${noi}: 「${chuan(han)}」 ↔ Bản nghĩa 「${co}」`);
  return d.note.filter((n) => n.p > r.s && n.p <= r.e).map((n) => n.s).join('｜').replace(/｜?[乾坤震巽坎離艮兌兑]下[乾坤震巽坎離艮兌兑]上$/, ''); // nhãn hai quái ở đầu quẻ sau
}

// ---------- tải ----------
const TEN = HAN.map((h) => h.han);
const [que, [q1, q2, q3, q4], [tu, tap, vn, ht1, ht2, tq]] = await Promise.all([
  theoLo(TEN, (n) => tai(`周易/${n}`, 'raw')),
  theoLo([1, 2, 3, 4], async (i) => dong(await tai(`周易本義_(四庫全書本)/卷${i}`, 'render')), 2),
  theoLo(['易傳/序卦', '易傳/雜卦', '周易/文言', '易傳/繫辭上', '易傳/繫辭下', '易傳/說卦'], (t) => tai(t, 'raw'), 2),
]);

// ---------- Tự quái, Tạp quái ----------
const dongRaw = (s: string) => s.split('\n').filter((l) => l.startsWith(':')).map((l) => ({ raw: l, chu: sach(l.replace(/^:+/, '')) }));
const tuQuai = new Map<number, string>();
{
  // Wikisource sót chữ 以 ở câu Ký Tế
  const ds = dongRaw(tu.replace('故受之[[周易/既濟', '故受之以[[周易/既濟')).filter((x) => /受之以|禮儀有所錯|禮義有所錯|天.*地.*萬物生焉/.test(x.chu)).map((x) => x.chu);
  const so = [1, ...Array.from({ length: 62 }, (_, i) => i + 3)]; // Càn và Khôn chung câu đầu
  if (ds.length !== 63) throw new Error(`Tự quái: ${ds.length} câu, cần 63`);
  so.forEach((n, i) => { if (n !== 1 && n !== 31 && !chuan(ds[i]).includes(chuan(`受之以${TEN[n - 1]}`))) throw new Error(`Tự quái lệch ở ${TEN[n - 1]}: ${ds[i]}`); tuQuai.set(n, ds[i]); });
  tuQuai.set(2, tuQuai.get(1)!);
}
const tapQuai = new Map<number, string>();
for (const x of dongRaw(tap.split('==校詁版==')[0])) {
  const co = [...x.raw.matchAll(/\[\[周易\/([^|\]]+)\|/g)].map((m) => TEN.findIndex((t) => chuan(t) === chuan(m[1])) + 1);
  if (co.some((n) => !n)) throw new Error(`Tạp quái: không nhận ra quẻ trong ${x.raw}`);
  const capDoi = co.length === 2 && Math.ceil(co[0] / 2) === Math.ceil(co[1] / 2);
  if (co.length === 4 && x.chu.startsWith('乾剛')) { const [a, b] = x.chu.split('，'); tapQuai.set(1, `${a}。`).set(2, `${a}。`).set(7, b).set(8, b); continue; }
  if (co.length === 1 || capDoi) for (const n of co) tapQuai.set(n, x.chu);
  else { // tám quẻ cuối không xếp theo cặp: tách từng vế
    const vt = co.map((n) => x.chu.indexOf(TEN[n - 1]));
    co.forEach((n, i) => tapQuai.set(n, x.chu.slice(vt[i], vt[i + 1]).replace(/[，；]$/, '。')));
  }
}
if (tapQuai.size !== 64) throw new Error(`Tạp quái: ${tapQuai.size}/64 quẻ`);

// ---------- Hệ từ: đoạn nói riêng về một hào hay một quẻ, cắt theo chữ đầu … chữ cuối ----------
const boDau = (x: string) => sach(x.replace(/^[^\n]*\{\{[\s\S]*?\}\}/, '').replace(/^:+/gm, ''));
const HT = { t: boDau(ht1).replace('吉无不利。』也。', '吉无不利』也。'), h: boDau(ht2).replace('長裕而不没', '長裕而不設') }; // 不設: theo Bản nghĩa (Chu Hi: 不造作)
const HE: [number, number | null, 't' | 'h', string, string][] = [
  [61, 2, 't', '鳴鶴在陰', '可不慎乎'], [13, 5, 't', '同人先號咷', '其臭如蘭'], [28, 1, 't', '初六藉用白茅', '其无所失矣'], [15, 3, 't', '勞謙君子有終吉', '以存其位者也'],
  [1, 6, 't', '亢龍有悔子曰', '是以動而有悔也'], [60, 1, 't', '不出戶庭无咎子曰', '慎密而不出也'], [40, 3, 't', '子曰作易者其知盜', '盜之招也'], [14, 6, 't', '易曰自天祐之', '吉无不利也'],
  [31, 4, 'h', '易曰憧憧往來', '德之盛也'], [47, 3, 'h', '易曰困于石', '妻其可得見耶'], [40, 6, 'h', '易曰公用射隼', '語成器而動者也'], [21, 1, 'h', '子曰小人不恥不仁', '此之謂也'], [21, 6, 'h', '善不積不足以成名', '何校滅耳凶'],
  [12, 5, 'h', '子曰危者安其位者也', '繫于苞桑'], [50, 4, 'h', '子曰德薄而位尊', '言不勝其任也'], [16, 2, 'h', '子曰知幾其神乎', '萬夫之望'], [24, 1, 'h', '子曰顏氏之子', '元吉'], [41, 3, 'h', '天地絪縕', '言致一也'], [42, 6, 'h', '子曰君子安其身而後動', '立心勿恆凶'],
  ...([[10, '履'], [15, '謙'], [24, '復'], [32, '恆'], [41, '損'], [42, '益'], [47, '困'], [48, '井'], [57, '巽']] as [number, string][]).map(([n, t]): [number, null, 'h', string, string] => [n, null, 'h', `CUU:${t}`, '']),
];
/** Cắt theo chữ Hán đã chuẩn hóa nhưng giữ dấu câu gốc. */
function cat(s: string, dau: string, cuoi: string): string {
  const vt: number[] = []; let c = '';
  [...s].forEach((x, i) => { if (/\p{Script=Han}/u.test(x)) { vt.push(i); c += DI[x] ?? x; } });
  const a = c.indexOf(chuan(dau)), b = c.indexOf(chuan(cuoi), a + 1);
  if (a < 0 || b < 0) throw new Error(`Hệ từ: không thấy 「${dau}」…「${cuoi}」`);
  const ky = [...s]; let e = vt[b + chuan(cuoi).length - 1] + 1;
  while (e < ky.length && /[，。；：！？、」』”]/.test(ky[e])) e++;
  return ky.slice(vt[a], e).join('').replace(/[「」『』“”]/g, '').replace(/[，；：]$/, '。');
}
/** Ba lượt nói về chín quẻ của đức (三陳九卦). */
function chinDuc(t: string): string {
  const s = cat(HT.h, '履德之基也', '巽以行權').split(/[。；]/).filter(Boolean);
  const ra = s.filter((x) => chuan(x).startsWith(chuan(t)));
  if (ra.length !== 3) throw new Error(`Chín quẻ của đức: ${t} có ${ra.length} vế: ${ra}`);
  return ra.join('；') + '。';
}
/** Chu Hi chú chung sau mỗi lượt, không chú riêng từng quẻ. */
const chuChinDuc = [['履德之基也', '巽德之制也'], ['履和而至', '巽稱而隱'], ['履以和行', '巽以行權']].map(([a, b]) => chu(q3, cat(HT.h, a, b), 'chín quẻ của đức')).join('｜');
const heTu = HE.map(([n, hao, q, dau, cuoi]) => ({ n, hao, at: q === 't' ? 'Hệ từ thượng' : 'Hệ từ hạ', han: dau.startsWith('CUU:') ? chinDuc(dau.slice(4)) : cat(HT[q], dau, cuoi) }));

// ---------- Văn ngôn: đoạn mở đầu và đoạn giảng riêng từng hào (vị trí 0 là đoạn mở đầu) ----------
const [vnCan, vnKhon] = [vn.split('==坤文言==')[0], vn.split('==坤文言==')[1] ?? ''].map((s) => sach(s).replace(/==[^=]*==/g, '').replace(/[「」『』]/g, ''));
const VN: Record<number, string[]> = { // dấu câu trên Wikisource rối nên chấm lại ở đây; chữ thì máy dò với trang ấy
  1: ['元者，善之長也；亨者，嘉之會也；利者，義之和也；貞者，事之幹也。君子體仁足以長人，嘉會足以合禮，利物足以和義，貞固足以幹事。君子行此四德者，故曰：乾，元亨利貞。',
    '初九曰「潛龍勿用」，何謂也？子曰：龍德而隱者也。不易乎世，不成乎名，遯世无悶，不見是而无悶。樂則行之，憂則違之，確乎其不可拔，潛龍也。',
    '九二曰「見龍在田，利見大人」，何謂也？子曰：龍德而正中者也。庸言之信，庸行之謹，閑邪存其誠，善世而不伐，德博而化。易曰「見龍在田，利見大人」，君德也。',
    '九三曰「君子終日乾乾，夕惕若，厲无咎」，何謂也？子曰：君子進德脩業。忠信，所以進德也；脩辭立其誠，所以居業也。知至至之，可與幾也；知終終之，可與存義也。是故居上位而不驕，在下位而不憂，故乾乾因其時而惕，雖危无咎矣。',
    '九四曰「或躍在淵，无咎」，何謂也？子曰：上下无常，非為邪也；進退无恆，非離羣也。君子進德脩業，欲及時也，故无咎。',
    '九五曰「飛龍在天，利見大人」，何謂也？子曰：同聲相應，同氣相求；水流濕，火就燥；雲從龍，風從虎；聖人作而萬物覩。本乎天者親上，本乎地者親下，則各從其類也。',
    '上九曰「亢龍有悔」，何謂也？子曰：貴而无位，高而无民，賢人在下位而无輔，是以動而有悔也。'],
  2: ['坤至柔而動也剛，至靜而德方。後得主而有常，含萬物而化光。坤道其順乎，承天而時行。',
    '積善之家，必有餘慶；積不善之家，必有餘殃。臣弒其君，子弒其父，非一朝一夕之故，其所由來者漸矣，由辯之不早辯也。易曰「履霜，堅冰至」，蓋言順也。',
    '直其正也，方其義也。君子敬以直內，義以方外，敬義立而德不孤。「直方大，不習无不利」，則不疑其所行也。',
    '陰雖有美，含之以從王事，弗敢成也。地道也，妻道也，臣道也。地道无成，而代有終也。',
    '天地變化，草木蕃；天地閉，賢人隱。易曰「括囊，无咎无譽」，蓋言謹也。',
    '君子黃中通理，正位居體，美在其中，而暢於四支，發於事業，美之至也。',
    '陰疑於陽必戰。為其嫌於无陽也，故稱龍焉；猶未離其類也，故稱血焉。夫玄黃者，天地之雜也，天玄而地黃。'],
};
for (const [n, ds] of Object.entries(VN)) for (const v of ds) if (!chuan(n === '1' ? vnCan : vnKhon).includes(chuan(v))) throw new Error(`Văn ngôn quẻ ${n} lệch chữ: ${v}`);

// ---------- chỗ trang Wikisource chép sai, hoặc khác bản Chu Hi dùng: sửa theo Bản nghĩa ----------
// [quẻ, mục, chữ sai, chữ đúng]; mục 1..6 là Tiểu tượng hào ấy. Bí: Chu Hi ghi 剛柔交錯 là lời tiên nho cho rằng nên có, chính văn không có.
const SUA: [number, 'thoan' | 'tuQuai' | 'tapQuai' | number, string, string][] = [
  [1, 'thoan', '保合大和', '保合太和'], [10, 'thoan', '亨，利貞。剛中正', '亨。剛中正'], [15, 'thoan', '不可逾', '不可踰'], [22, 'thoan', '剛柔交錯，天文也', '天文也'], [25, 'thoan', '天命不佑', '天命不祐'],
  [29, 'thoan', '坎之時用', '險之時用'], [40, 'thoan', '解之時義大', '解之時大'], [49, 'thoan', '革而信也', '革而信之'], [49, 'thoan', '革之時義大', '革之時大'], [62, 'thoan', '有飛鳥遺之音', '飛鳥遺之音'],
  [47, 'thoan', '剛掩', '剛揜'], [4, 6, '利禦寇', '利用禦寇'], [14, 6, '天佑', '天祐'], [17, 2, '系小子', '係小子'], [17, 3, '系丈夫', '係丈夫'], [29, 4, '济', '際'], [40, 3, '可丑', '可醜'], [41, 5, '上佑', '上祐'], [43, 2, '莫夜有戎', '有戎勿恤'], [44, 1, '系于', '繫于'],
  [53, 3, '群丑', '群醜'], [53, 5, '所愿', '所願'], [59, 2, '得愿', '得願'], [60, 2, '不出門庭，', '不出門庭，凶，'], [61, 2, '心愿', '心願'], [61, 3, '可鼓', '或鼓'], [62, 5, '密云', '密雲'],
  [9, 'tuQuai', '所畜也，', '所畜，'], [19, 'tuQuai', '而后', '而後'], [21, 'tuQuai', '而后', '而後'], [31, 'tuQuai', '禮儀', '禮義'], [34, 'tuQuai', '不可終', '不可以終'], [40, 'tuQuai', '不可終', '不可以終'],
  [45, 'tuQuai', '而后', '而後'], [58, 'tuQuai', '而后', '而後'], [59, 'tuQuai', '而后', '而後'], [43, 'tapQuai', '道消', '道憂'],
];
/** Đại tượng nằm ở han.ts, sinh bởi fetch-zhouyi.ts, nên không sửa ở đây. */
function sua(n: number, muc: (typeof SUA)[number][1], s: string): string {
  for (const [, , a, b] of SUA.filter((x) => x[0] === n && x[1] === muc)) { if (!s.includes(a)) throw new Error(`Quẻ ${n} ${muc}: không còn 「${a}」 để sửa`); s = s.replace(a, b); }
  return s;
}

// ---------- ghép ----------
const daiTuong = (d: Dong) => [...d.chu.matchAll(/彖曰/g)].map((m) => m.index!);
const moc = [...daiTuong(q1).map((p) => ({ d: q1, p })), ...daiTuong(q2).map((p) => ({ d: q2, p }))];
if (moc.length !== 64) throw new Error(`Bản nghĩa có ${moc.length} đoạn 彖曰, cần 64`);
interface Duc { thoan: string; tieu: string[]; dung?: string; tuQuai: string; tapQuai: string; heTu?: { hao?: number; at: string; han: string }[]; vanNgon?: { hao: number; han: string }[] }
const ra: Duc[] = [], chuHi: Record<string, unknown>[] = [];
TEN.forEach((ten, i) => {
  const n = i + 1, ls = que[i].split(/文言曰|'''文言/)[0].split('\n'), t = ls.findIndex((l) => l.includes('彖曰')), x = ls.findIndex((l, k) => k > t && l.includes('象曰'));
  const thoan = sua(n, 'thoan', sach(ls.slice(t + 1, x).filter((l) => l.startsWith('*')).map((l) => l.replace(/^[*#:]+/, '')).join('')));
  const tieu = ls.slice(x + 1).filter((l) => /^\*+#/.test(l)).map((l, k) => sua(n, k + 1, sach(l.replace(/^[*#:]+/, ''))));
  const dung = n <= 2 ? tieu[6] : undefined;
  if (!thoan || tieu.length !== (n <= 2 ? 7 : 6)) throw new Error(`${ten}: Thoán ${thoan.length} chữ, Tiểu tượng ${tieu.length} câu`);
  tuQuai.set(n, sua(n, 'tuQuai', tuQuai.get(n)!)); tapQuai.set(n, sua(n, 'tapQuai', tapQuai.get(n)!));
  const h = HAN[i], he = heTu.filter((e) => e.n === n), van = VN[n]?.map((han, hao) => ({ hao, han }));
  ra.push({ thoan, tieu: tieu.slice(0, 6), ...(dung ? { dung } : {}), tuQuai: tuQuai.get(n)!, tapQuai: tapQuai.get(n)!,
    ...(he.length ? { heTu: he.map((e) => ({ ...(e.hao ? { hao: e.hao } : {}), at: e.at, han: e.han })) } : {}), ...(van ? { vanNgon: van } : {}) });
  // vùng của quẻ: từ sau Thoán của quẻ trước tới Thoán của quẻ sau
  const { d, p } = moc[i], sau = moc[i + 1]?.d === d ? moc[i + 1].p : d.chu.length, dau = moc[i - 1]?.d === d ? moc[i - 1].p : 0;
  const nd = (s: string, ten2: string, a = p) => chu(d, s, `${n} ${ten} ${ten2}`, a, sau);
  const quaHao = (s: string, k: number) => nd(h.yao[k][0] + s, `hào ${k + 1}`, n === 1 ? dau : p);
  chuHi.push({
    so: n, ten, que: nd(h.judg, 'lời quẻ', dau), thoan: nd(`彖曰${thoan}`, 'Thoán'), daiTuong: nd(h.xiang, 'Đại tượng'),
    hao: h.yao.map(([, s], k) => quaHao(s, k)), tieu: tieu.slice(0, 6).map((s, k) => nd(s, `Tiểu tượng ${k + 1}`)),
    ...(h.yong ? { dung: nd(h.yong.join(''), 'dụng', n === 1 ? dau : p), dungTuong: nd(dung!, 'Tiểu tượng dụng') } : {}),
    tuQuai: chu(q4, tuQuai.get(n)!, `${n} ${ten} Tự quái`), tapQuai: chu(q4, tapQuai.get(n)!, `${n} ${ten} Tạp quái`),
    ...(he.length ? { heTu: he.map((e) => (e.hao ? chu(q3, e.han, `${n} ${ten} ${e.at}`) : chuChinDuc)) } : {}),
    ...(van ? { vanNgon: van.map((v) => nd(v.han, `Văn ngôn ${v.hao}`)) } : {}),
  });
});

writeFileSync(new URL('../src/kinh/thap-duc-han.ts', import.meta.url), `// TỆP SINH TỰ ĐỘNG bởi scripts/fetch-thap-duc.ts — đừng sửa tay.
// Thập Dực theo từng quẻ, thứ tự Văn Vương 1→64. Wikisource tiếng Trung: 周易/<tên quẻ>, 易傳/序卦, 易傳/雜卦, 周易/文言, 易傳/繫辭. Văn bản cổ, phạm vi công cộng.
// thoan: Thoán truyện · tieu: Tiểu tượng hào 1→6 · dung: Tượng của 用九/用六 · tuQuai · tapQuai
// heTu: đoạn Hệ từ nói riêng về một hào (hao) hoặc cả quẻ · vanNgon: hao 0 là đoạn mở đầu; các đoạn Văn ngôn khác của Càn chưa lấy

export interface DucHan { thoan: string; tieu: string[]; dung?: string; tuQuai: string; tapQuai: string; heTu?: { hao?: number; at: string; han: string }[]; vanNgon?: { hao: number; han: string }[] }

export const DUC_HAN: DucHan[] = [
${ra.map((x) => `  ${JSON.stringify(x)},`).join('\n')}
];
`);
mkdirSync(new URL('../docs/thap-duc/', import.meta.url), { recursive: true });
writeFileSync(new URL('../docs/thap-duc/chu-hi.json', import.meta.url), `{"thuyetQuai":${JSON.stringify(boDau(tq))},\n"que":[\n${chuHi.map((x) => JSON.stringify(x)).join(',\n')}\n]}\n`);
console.log(`Khác chữ (${khac.length}):\n  ${khac.join('\n  ')}\nKhông tìm được trong Bản nghĩa (${hong.length}):\n  ${hong.join('\n  ')}`);
