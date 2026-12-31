// Thập Dực (src/kinh/thap-duc.ts): bản dịch đủ và khớp nguyên văn; đoạn luận nào cũng có căn cứ dò được; chữ dùng chung được cho web, Android, iOS.
// Quy tắc đầy đủ: docs/thap-duc/QUY-TAC.md. Quẻ chưa soạn thì bỏ qua; đủ 64 quẻ thì đặt DU=1 để bắt buộc; QUE=3-16 chỉ xét khoảng ấy và đòi đủ.
import { readFileSync } from 'node:fs';
import { HAN } from '../src/kinh/han';
import { VIET } from '../src/kinh/viet';
import { chuan } from '../src/kinh/so-chu';
import { DUC_HAN } from '../src/kinh/thap-duc-han';
import { DUC_VIET, type DoanLuan } from '../src/kinh/thap-duc';

const nguon = JSON.parse(readFileSync(new URL('../docs/thap-duc/chu-hi.json', import.meta.url), 'utf8')) as { thuyetQuai: string; que: Record<string, unknown>[] };
const loi: string[] = [];
let n = 0;
const ok = (c: unknown, m: string) => { n++; if (!c) loi.push(m); };
const gom = (o: unknown): string[] => (typeof o === 'string' ? [o] : o && typeof o === 'object' ? Object.values(o).flatMap(gom) : []);
const tran = (s: string) => s.toLowerCase().replace(/\([^)]*\)/g, '').replace(/[^\p{L}\s]/gu, ' ').replace(/\s+/g, ' ').trim();

// ---------- nguyên văn ----------
ok(DUC_HAN.length === 64 && nguon.que.length === 64, 'nguyên văn và chú phải đủ 64 quẻ');
DUC_HAN.forEach((h, i) => {
  const q = `quẻ ${i + 1}`;
  ok(h.tieu.length === 6 && h.thoan && h.tuQuai && h.tapQuai, `${q}: thiếu nguyên văn`);
  ok(!!h.dung === i < 2 && !!h.vanNgon === i < 2, `${q}: chỉ Càn, Khôn có Tượng của dụng cửu/lục và Văn ngôn`);
  for (const s of gom(h)) ok(!/[济丑愿云佑系{}[\]<>:=]/.test(s), `${q}: còn chữ giản thể hoặc dấu wiki: ${s}`);
  ok(!/剛柔交錯/.test(h.thoan), `${q}: 剛柔交錯 không có trong chính văn của Chu Hi`);
});

// ---------- tiếng Việt ----------
const GIAO_DIEN = /\b(chạm|vuốt|bấm|nhấn|màn hình|iphone|ipad|ios|android|ứng dụng)\b/i;
const DOAN = /may mắn|vận số|số mệnh|phát tài|tài lộc|uống thuốc|bác sĩ|\bhên\b|\bxui\b/i;
const NGUOI_KHAC = /程|王弼|孔穎達|來知德|Vương Bật|Khổng Dĩnh Đạt|Lai Tri Đức|Trình Di/;
const [tu, toi] = (process.env.QUE ?? '1-64').split('-').map(Number);
const cau = new Map<string, string>();
if (process.env.QUE) for (let i = tu; i <= toi; i++) ok(DUC_VIET[i], `quẻ ${i}: chưa soạn`);
for (const [k, v] of Object.entries(DUC_VIET)) {
  const so = Number(k);
  if (so < tu || so > toi) continue;
  const q = `quẻ ${so}`, h = DUC_HAN[so - 1], vi = VIET[so - 1];
  ok(v.tieu.length === 6, `${q}: cần 6 Tiểu tượng`);
  ok(!!v.dung === !!h.dung && (v.heTu?.length ?? 0) === (h.heTu?.length ?? 0) && (v.vanNgon?.length ?? 0) === (h.vanNgon?.length ?? 0), `${q}: số mục dịch không khớp nguyên văn`);
  // câu trích trong Tiểu tượng phải đúng chữ của bản dịch lời hào đang có
  [...v.tieu.map((s, i) => [s, vi.hao[i]]), ...(v.dung ? [[v.dung, vi.dung!]] : [])].forEach(([s, goc], i) => {
    for (const m of s.replace(/\([^)]*\)/g, '').matchAll(/“([^”]+)”/g)) ok(tran(goc.split(' — ')[0]).includes(tran(m[1])), `${q} Tiểu tượng ${i + 1}: “${m[1]}” không có trong lời dịch hào`);
  });
  const { luan, ...dich } = v;
  const doan = Object.entries(luan) as [string, DoanLuan][];
  ok(doan.length === 4, `${q}: luận phải đủ 4 đoạn`);
  // căn cứ: từng câu phải có thật trong lời Kinh, Thập Dực, Thuyết quái hoặc chú Chu Hi của quẻ này
  const kho = [...gom(HAN[so - 1]), ...gom(h), ...gom(nguon.que[so - 1]), nguon.thuyetQuai].flatMap((s) => s.split('｜')).map(chuan);
  for (const [ten, d] of doan) {
    ok(d.can.length > 0, `${q} luận ${ten}: thiếu căn cứ`);
    for (const c of d.can) { ok(chuan(c).length >= 3, `${q} luận ${ten}: căn cứ quá ngắn 「${c}」`); ok(kho.some((s) => s.includes(chuan(c))), `${q} luận ${ten}: không tìm thấy căn cứ 「${c}」`); ok(!NGUOI_KHAC.test(c), `${q} luận ${ten}: căn cứ ngoài Chu Hi và Thập Dực`); }
    const dai = [...d.v].length;
    ok(dai >= 120 && dai <= 480, `${q} luận ${ten}: ${dai} chữ, cần 120–480`);
    for (const c of d.v.split(/[.?!;:]\s/)) ok(c.split(/\s+/).length <= 38, `${q} luận ${ten}: câu quá dài: ${c}`);
    ok(!/\p{Script=Han}/u.test(d.v) && !NGUOI_KHAC.test(d.v), `${q} luận ${ten}: có chữ Hán hoặc dẫn người khác`);
  }
  for (const s of [...gom(dich), ...doan.map(([, d]) => d.v)]) {
    ok(s === s.normalize('NFC'), `${q}: chưa ở dạng NFC: ${s}`);
    ok(s === s.trim() && !/ {2}|[\n\t\u00a0\u200b]/.test(s), `${q}: khoảng trắng lạ: ${s}`);
    ok(!/ — |[{}<>&|*_#"]/.test(s), `${q}: có “ — ” hoặc ký hiệu dành riêng: ${s}`);
    ok(/[.?!)”]$/.test(s), `${q}: thiếu dấu kết: ${s}`);
    ok(!GIAO_DIEN.test(s), `${q}: nhắc tới giao diện hoặc máy: ${s}`);
    ok(!DOAN.test(s), `${q}: có lời đoán vận số hoặc khuyên y khoa: ${s}`);
    cau.set(s, q);
  }
}
const da = Object.keys(DUC_VIET).length;
if (process.env.DU) ok(da === 64, `mới có ${da}/64 quẻ`);
if (loi.length) { console.error(`${loi.length} lỗi:\n${loi.join('\n')}`); process.exit(1); }
console.log(`thap-duc: ${n} kiểm tra đạt, ${da}/64 quẻ đã soạn, ${cau.size} câu`);
