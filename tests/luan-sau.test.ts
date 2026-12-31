// Luận sâu (src/kinh/luan-sau.ts): đủ mục, căn cứ có thật và có nghĩa tiếng Việt, chữ dùng chung được cho ba bản.
// DU=1 đòi đủ 64 quẻ; QUE=17-32 chỉ xét khoảng ấy và đòi đủ.
import { readFileSync } from 'node:fs';
import { HAN } from '../src/kinh/han';
import { VIET } from '../src/kinh/viet';
import { chuan } from '../src/kinh/so-chu';
import { DUC_HAN } from '../src/kinh/thap-duc-han';
import { DUC_VIET } from '../src/kinh/thap-duc';
import { LUAN_SAU, nguonCua, type DoanSau } from '../src/kinh/luan-sau';

const nguon = JSON.parse(readFileSync(new URL('../docs/thap-duc/chu-hi.json', import.meta.url), 'utf8')) as { thuyetQuai: string; que: Record<string, unknown>[] };
const loi: string[] = [];
let n = 0;
const ok = (c: unknown, m: string) => { n++; if (!c) loi.push(m); };
const gom = (o: unknown): string[] => (typeof o === 'string' ? [o] : o && typeof o === 'object' ? Object.values(o).flatMap(gom) : []);
const CAM = /\b(chạm|vuốt|bấm|nhấn|màn hình|iphone|ipad|ios|android|ứng dụng)\b|may mắn|vận số|số mệnh|phát tài|tài lộc|uống thuốc|bác sĩ|\bhên\b|\bxui\b/i;
const NGUOI_KHAC = /程|王弼|孔穎達|來知德|Vương Bật|Khổng Dĩnh Đạt|Lai Tri Đức|Trình Di/;
const [tu, toi] = (process.env.QUE ?? '1-64').split('-').map(Number);
const doi = !!process.env.QUE || !!process.env.DU;
const goiY = new Map<string, number>(), nghiaCua = new Map<string, [string, string]>();
let da = 0;
for (let so = tu; so <= toi; so++) {
  const s = LUAN_SAU[so], q = `quẻ ${so}`;
  if (!s) { if (doi) ok(false, `${q}: chưa soạn`); continue; }
  da++;
  const h = DUC_HAN[so - 1], kinh = VIET[so - 1];
  const kho = [...gom(HAN[so - 1]), ...gom(h), ...gom(nguon.que[so - 1]), nguon.thuyetQuai].flatMap((x) => x.split('｜')).map(chuan);
  ok(s.hao.length === 6, `${q}: cần đủ 6 hào`);
  ok(!!s.dung === !!h.dung, `${q}: dụng cửu/dụng lục chỉ có ở Càn, Khôn`);
  const chu = (t: string, m: string) => {
    ok(t === t.normalize('NFC') && t === t.trim() && !/ {2}|[\n\t\u00a0\u200b]/.test(t), `${m}: NFC hoặc khoảng trắng: ${t}`);
    ok(!/ — |[{}<>&|*_#"]/.test(t), `${m}: ký hiệu dành riêng: ${t}`);
    ok(/[.?!)”]$/.test(t), `${m}: thiếu dấu kết: ${t}`);
    ok(!CAM.test(t) && !NGUOI_KHAC.test(t) && !/\p{Script=Han}/u.test(t), `${m}: từ cấm, chữ Hán hoặc dẫn người khác: ${t}`);
    for (const c of t.split(/[.?!;:]\s/)) ok(c.split(/\s+/).length <= 42, `${m}: câu quá dài: ${c}`);
  };
  const canCu = (han: string, viet: string, m: string) => {
    const c = chuan(han);
    ok(c.length >= 3 && kho.some((x) => x.includes(c)), `${m}: không tìm thấy căn cứ 「${han}」`);
    ok(viet.length >= 6, `${m}: thiếu nghĩa 「${han}」`);
    chu(viet, `${m} nghĩa`);
    const nhan = nguonCua(so, han), coO = (o: unknown) => gom(o).some((x) => chuan(x).includes(c));
    ok(nhan !== 'Chu Hi' || coO(nguon.que[so - 1]), `${m}: ghi nhầm là Chu Hi 「${han}」`);
    ok(nhan !== 'Thuyết quái' || coO(nguon.thuyetQuai), `${m}: ghi nhầm là Thuyết quái 「${han}」`);
    const k = `${so}|${c}`, cu = nghiaCua.get(k); // cùng một câu trong một quẻ thì dùng cùng một câu dịch
    ok(!cu || cu[0] === viet, `${m}: 「${han}」 dịch khác ở ${cu?.[1]}`);
    if (!cu) nghiaCua.set(k, [viet, m]);
  };
  const doan = (d: DoanSau, m: string, a: number, b: number) => {
    const dai = [...d.v].length;
    ok(dai >= a && dai <= b, `${m}: ${dai} chữ, cần ${a}–${b}`);
    chu(d.v, m);
    ok(d.can.length >= 1 && d.can.length <= 6, `${m}: cần 1–6 căn cứ`);
    d.can.forEach((c) => canCu(c.han, c.viet, m));
  };
  doan(s.viSao, `${q} vì sao`, 220, 620);
  s.hao.forEach((d, i) => {
    doan(d, `${q} hào ${i + 1}`, 130, 480);
    // lời hào trích trong “ ” phải đúng chữ bản dịch: chỉ dò những câu trích khớp phần đầu với lời dịch
    const giang = kinh.hao[i]?.split(' — ')[1];
    ok(!giang || !d.v.includes(giang), `${q} hào ${i + 1}: chép lại câu giảng sẵn có`);
  });
  if (s.dung) doan(s.dung, `${q} dụng`, 130, 480);
  const luan = DUC_VIET[so].luan;
  for (const k of ['cotLoi', 'tuong', 'thoi', 'hao'] as const) {
    ok(s.nghia[k]?.length === luan[k].can.length, `${q} nghĩa ${k}: ${s.nghia[k]?.length} câu, cần ${luan[k].can.length}`);
    luan[k].can.forEach((c, i) => { if (s.nghia[k]?.[i]) canCu(c, s.nghia[k][i], `${q} luận ${k} ${i + 1}`); });
  }
  const dg = [...s.goiY].length;
  ok(dg >= 80 && dg <= 320, `${q} gợi ý: ${dg} chữ, cần 80–320`);
  chu(s.goiY, `${q} gợi ý`);
  ok(!goiY.has(s.goiY), `${q}: gợi ý trùng quẻ ${goiY.get(s.goiY)}`);
  goiY.set(s.goiY, so);
}
if (loi.length) { console.error(`${loi.length} lỗi:\n${loi.join('\n')}`); process.exit(1); }
console.log(`luan-sau: ${n} kiểm tra đạt, ${da}/64 quẻ`);
