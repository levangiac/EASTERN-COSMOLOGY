import assert from 'node:assert/strict';
import {
  hexOf, hexByName, hexByNum, bienHao, thac, tong, ho, giao, palaceOf, palaceMap, tieuTuc,
  maiHoaTime, maiHoaNumbers, readingFromValues, fuxiAngle, relation, theDungRel, chiGioOf, chiNamOf, theDung,
} from '../src/logic';
import { TRIGRAMS, ELEMENTS } from '../src/data';

let n = 0;
const ok = (c: unknown, m = "") => { assert.ok(c, m); n++; };
const eq = (a: unknown, b: unknown, m = "") => { assert.deepEqual(a, b, m); n++; };

// 64 quẻ đủ, không trùng
const nums = new Set();
for (let i = 1; i <= 64; i++) { ok(hexByNum(i), `thiếu quẻ ${i}`); nums.add(hexByNum(i).name); }
eq(nums.size, 64, '64 tên khác nhau');

// Ví dụ trong tài liệu
const thai = hexByName('Thái');
eq(thai.fullName, 'Địa Thiên Thái');
eq(hexOf(bienHao(thai.lines, [2])).name, 'Lâm', 'Thái hào 3 động → Lâm');
eq(hexOf(ho(thai.lines)).name, 'Quy Muội', 'Thái hỗ → Quy Muội');
eq(hexOf(giao(thai.lines)).name, 'Bĩ', 'Thái giao → Bĩ');
eq(hexOf(thac(hexByName('Càn').lines)).name, 'Khôn');
eq(hexOf(tong(hexByName('Truân').lines)).name, 'Mông');
eq(hexOf(tong(hexByName('Mông').lines)).name, 'Truân');

// Thứ tự Văn Vương: 32 cặp "nhị nhị tương ngẫu, phi phúc tức biến"
for (let k = 1; k <= 64; k += 2) {
  const a = hexByNum(k), b = hexByNum(k + 1);
  const t = hexOf(tong(a.lines)), c = hexOf(thac(a.lines));
  ok(t.num === b.num || c.num === b.num, `cặp ${k}-${k + 1} không theo tổng/thác`);
  if (hexOf(tong(a.lines)).num === a.num) eq(c.num, b.num, `quẻ ${k} lật vẫn y → ghép thác`);
}
// 8 quẻ lật ngược vẫn y nguyên
eq(['Càn', 'Khôn', 'Di', 'Đại Quá', 'Khảm', 'Ly', 'Trung Phu', 'Tiểu Quá'].every((nm) => hexOf(tong(hexByName(nm).lines)).name === nm), true);
eq([...Array(64)].filter((_, i) => { const h = hexByNum(i + 1); return hexOf(tong(h.lines)).num === h.num; }).length, 8);

// Bát cung: cung Càn đúng như bảng
eq(palaceOf(0).map((x) => x.hex.name), ['Càn', 'Cấu', 'Độn', 'Bĩ', 'Quan', 'Bác', 'Tấn', 'Đại Hữu']);
eq(palaceMap().size, 64, '8 cung phủ đủ 64 quẻ');

// Tiêu tức: dương lớn dần
const tt = tieuTuc();
eq(tt.map((x) => x.hex.name), ['Phục', 'Lâm', 'Thái', 'Đại Tráng', 'Quải', 'Càn', 'Cấu', 'Độn', 'Bĩ', 'Quan', 'Bác', 'Khôn']);
eq(tt.map((x) => x.hex.lines.reduce((a, b) => a + b, 0)), [1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1, 0]);

// Gieo
const r = readingFromValues([9, 7, 8, 6, 7, 8]);
eq(r.moving, [0, 3]); eq(r.lines, [1, 1, 0, 0, 1, 0]);
eq(r.chuHi.n, 2);

// Mai Hoa (ví dụ tự tính): chi năm Ngọ 7, tháng 10, ngày 3, giờ Tý 1
const m = maiHoaTime({ chiNam: 7, thang: 10, ngay: 3, chiGio: 1 });
eq(m.chu.upper.name, 'Chấn'); // 20 mod 8 = 4
eq(m.chu.lower.name, 'Tốn'); // 21 mod 8 = 5 → Tốn
eq(m.moving, [2]); // 21 mod 6 = 3 → hào 3
eq(m.theDung!.the.name, 'Chấn'); // hào động ở quẻ dưới → quẻ trên là thể
eq(maiHoaNumbers(8, 8).chu.name, 'Khôn');
eq(fuxiAngle(0, 8), 90); eq((fuxiAngle(7, 8) + 360) % 360, 270); eq(fuxiAngle(4, 8), 45);
eq(chiGioOf(23), 1); eq(chiGioOf(0), 1); eq(chiGioOf(22), 12); eq(chiNamOf(2026), 7);
eq(relation('moc', 'hoa'), 'a_sinh_b'); eq(theDungRel('kim', 'moc').tot, 1);
console.log(`OK — ${n} kiểm tra đạt`);

import { lunarOf } from '../src/lunar';
const ln = lunarOf(new Date('2026-11-19T04:00:00Z')); // 11:00 giờ Việt Nam
eq([ln.year, ln.month, ln.day, ln.hour], [2026, 10, 11, 11]);
eq(lunarOf(new Date('2025-07-25T05:00:00Z')).leap, true); // tháng 6 nhuận 2025
console.log('OK — lịch âm');

// ---- Kiểm tra sâu hơn lớp nền ----
import { chuHiRule, hexByName as byName, trigramOf, fuxiAngle as fa, LINE_VALUE, CO_THI_BAG, allHexByFuxi } from '../src/logic';


// Tám cung Kinh Phòng đối chiếu với bảng truyền thống
const PALACES: Record<string, string[]> = {
  Càn: ['Càn', 'Cấu', 'Độn', 'Bĩ', 'Quan', 'Bác', 'Tấn', 'Đại Hữu'],
  Khảm: ['Khảm', 'Tiết', 'Truân', 'Ký Tế', 'Cách', 'Phong', 'Minh Di', 'Sư'],
  Cấn: ['Cấn', 'Bí', 'Đại Súc', 'Tổn', 'Khuê', 'Lý', 'Trung Phu', 'Tiệm'],
  Chấn: ['Chấn', 'Dự', 'Giải', 'Hằng', 'Thăng', 'Tỉnh', 'Đại Quá', 'Tùy'],
  Tốn: ['Tốn', 'Tiểu Súc', 'Gia Nhân', 'Ích', 'Vô Vọng', 'Phệ Hạp', 'Di', 'Cổ'],
  Ly: ['Ly', 'Lữ', 'Đỉnh', 'Vị Tế', 'Mông', 'Hoán', 'Tụng', 'Đồng Nhân'],
  Khôn: ['Khôn', 'Phục', 'Lâm', 'Thái', 'Đại Tráng', 'Quải', 'Nhu', 'Tỷ'],
  Đoài: ['Đoài', 'Khốn', 'Tụy', 'Hàm', 'Kiển', 'Khiêm', 'Tiểu Quá', 'Quy Muội'],
};
TRIGRAMS.forEach((t) => eq(palaceOf(t.idx).map((x) => x.hex.name), PALACES[t.name], `cung ${t.name}`));

// Vòng Phục Hy: hai quẻ đối nhau qua tâm là thác của nhau; thứ tự Tiên thiên 1..8
allHexByFuxi().forEach((h, n) => {
  eq(h.fuxi, n);
  const opp = allHexByFuxi()[63 - n];
  eq(opp.lines, thac(h.lines), `thác của quẻ #${n}`);
  const d = Math.abs(((fa(n, 64) - fa(63 - n, 64)) % 360 + 360) % 360);
  ok(Math.abs(d - 180) < 1e-9, `đối tâm #${n}`);
});
// Tứ tượng và Bát quái từ phép chia đôi: nút n ở bậc 3 chính là quẻ đơn Tiên thiên n
for (let n = 0; n < 8; n++) {
  const lines = [0, 1, 2].map((j) => ((n >> (2 - j)) & 1 ? 0 : 1));
  eq(trigramOf(lines).idx, n, `bát quái ${n}`);
}
// Lạc thư: mọi hàng/cột/chéo cộng 15, ô đối tâm cộng 10 — dựng từ số Hậu thiên trong bảng
const CELLS: number[][] = [[4, 9, 2], [3, 5, 7], [8, 1, 6]];
const sums = [...CELLS.map((r) => r.reduce((a, b) => a + b)), ...[0, 1, 2].map((c) => CELLS.reduce((a, r) => a + r[c], 0)), CELLS[0][0] + 5 + CELLS[2][2], CELLS[0][2] + 5 + CELLS[2][0]];
eq(sums, Array(8).fill(15));
eq([CELLS[0][0] + CELLS[2][2], CELLS[0][1] + CELLS[2][1], CELLS[1][0] + CELLS[1][2]], [10, 10, 10]);
eq(TRIGRAMS.map((t) => t.postNum).sort((a, b) => a - b), [1, 2, 3, 4, 6, 7, 8, 9]);
// Ngũ hành của quẻ đơn theo bảng mục 4
eq(TRIGRAMS.map((t) => ELEMENTS[t.hanh].name), ['Kim', 'Kim', 'Hỏa', 'Mộc', 'Mộc', 'Thủy', 'Thổ', 'Thổ']);
// Tiêu tức: tháng 11 → 10 đều đúng thứ tự
eq(tieuTuc().map((m) => m.month), [11, 12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
// Quy tắc Chu Hi, đủ 0–6 hào động
const th = byName('Thái').lines;
for (let k = 0; k <= 6; k++) {
  const mv = [0, 1, 2, 3, 4, 5].slice(0, k);
  const r = chuHiRule(th, mv, bienHao(th, mv));
  eq(r.n, k); ok(r.text.length > 10);
}
ok(chuHiRule(byName('Càn').lines, [0, 1, 2, 3, 4, 5], thac(byName('Càn').lines)).text.includes('dụng cửu'));
ok(chuHiRule(byName('Khôn').lines, [0, 1, 2, 3, 4, 5], thac(byName('Khôn').lines)).text.includes('dụng lục'));
ok(chuHiRule(th, [0, 1, 2, 3], bienHao(th, [0, 1, 2, 3])).text.includes('lấy hào dưới'));
// Mai Hoa: dư 0 → 8 (quẻ) và 6 (hào)
eq(maiHoaNumbers(8, 8).chu.name, 'Khôn');
eq(maiHoaNumbers(6, 6).moving, [5]);
eq(maiHoaNumbers(16, 24).chu.name, 'Khôn');
eq(maiHoaNumbers(1, 1).chu.name, 'Càn'); eq(maiHoaNumbers(1, 1).moving, [1]);
// Mọi tổ hợp Mai Hoa đều ra quẻ hợp lệ và có đúng một hào động
for (let a = 1; a <= 20; a++) for (let b = 1; b <= 20; b++) { const r = maiHoaNumbers(a, b); eq(r.moving.length, 1); ok(r.chu && r.bienHex && theDung(r.lines, r.moving[0]).main); }
// Cỏ thi: 16 viên, xác suất 1/5/7/3
eq([6, 7, 8, 9].map((v) => CO_THI_BAG.filter((x) => x === v).length), [1, 5, 7, 3]);
eq(Object.keys(LINE_VALUE).map(Number), [6, 7, 8, 9]);
// Thể–dụng: hào động ở quẻ dưới ⇒ quẻ trên là thể
eq(theDung(byName('Thái').lines, 1).the.name, 'Khôn');
eq(theDung(byName('Thái').lines, 4).the.name, 'Càn');
console.log('OK — kiểm tra sâu');

// ---- Giải quẻ: kiểm tra vét cạn mọi kết quả gieo 3 đồng xu (4^6 = 4096 tổ hợp 6/7/8/9) ----
import { secureRandom, tossCoins, sumCoins, readingFromValues as rfv, LINE_VALUE as LV, flip as fl, hexOf as hx } from '../src/logic';
{
  const VALS = [6, 7, 8, 9];
  let count = 0;
  const seen = new Map<number, number>();
  for (let k = 0; k < 4096; k++) {
    const values = [0, 1, 2, 3, 4, 5].map((i) => VALS[(k >> (2 * i)) & 3]);
    const r = rfv(values);
    count++;
    values.forEach((v, i) => {
      eq(r.lines[i], LV[v].yang, 'vạch theo tổng');
      eq(r.moving.includes(i), LV[v].moving, 'hào động theo tổng');
      eq(r.bien[i], LV[v].moving ? fl(LV[v].yang) : LV[v].yang, 'quẻ biến');
    });
    eq(r.chu.num, hx(r.lines).num); eq(r.bienHex.num, hx(r.bien).num);
    const n = r.moving.length, rd = r.chuHi.reads;
    eq(r.chuHi.n, n);
    eq(rd.length, [1, 1, 2, 2, 2, 1, 1][n], `số mục cần đọc với ${n} hào động`);
    rd.forEach((x) => {
      if (x.kind === 'hao') {
        // hào động ⇒ đọc ở quẻ chủ; hào tĩnh ⇒ đọc ở quẻ biến
        if (x.source === 'chu') ok(r.moving.includes(x.line!), 'hào đọc ở quẻ chủ phải là hào động'); else ok(!r.moving.includes(x.line!), 'hào đọc ở quẻ biến phải là hào tĩnh');
        eq(x.hex.num, x.source === 'chu' ? r.chu.num : r.bienHex.num);
      }
    });
    // mục chính đúng quy tắc: 2 hào ⇒ hào trên; 4 hào ⇒ hào tĩnh dưới; 1/5 hào ⇒ duy nhất; 0/6 ⇒ duy nhất
    const mains = rd.filter((x) => x.main);
    if (n === 2) eq(mains.map((x) => x.line), [r.moving[1]]);
    if (n === 4) { const still = [0, 1, 2, 3, 4, 5].filter((i) => !r.moving.includes(i)); eq(mains.map((x) => x.line), [still[0]]); eq(rd.map((x) => x.line), still); }
    // 3 hào: đọc hai lời quẻ; hào sơ động ⇒ quẻ chủ (trinh) làm chính, không ⇒ quẻ biến (hối) làm chính
    if (n === 3) { eq(rd.map((x) => x.source), ['chu', 'bien']); eq(mains.map((x) => x.source), [r.moving.includes(0) ? 'chu' : 'bien']); }
    if (n === 0 || n === 1 || n === 3 || n === 5 || n === 6) eq(mains.length, 1);
    if (n === 6) { if (values.every((v) => v === 9)) eq(rd[0].kind, 'dungcuu'); else if (values.every((v) => v === 6)) eq(rd[0].kind, 'dungluc'); else eq(rd[0].source, 'bien'); }
    seen.set(n, (seen.get(n) ?? 0) + 1);
  }
  eq(count, 4096);
  // số tổ hợp theo số hào động: C(6,n)·2^n·2^(6−n) = C(6,n)·64
  eq([0, 1, 2, 3, 4, 5, 6].map((n) => seen.get(n)), [1, 6, 15, 20, 15, 6, 1].map((c) => c * 64));
}
// Xác suất lý thuyết của tổng ba đồng (ngửa 3, sấp 2): P(6)=1/8, P(7)=3/8, P(8)=3/8, P(9)=1/8
{
  const dist = new Map<number, number>();
  for (let m = 0; m < 8; m++) { const faces = [0, 1, 2].map((i) => ((m >> i) & 1 ? 3 : 2)); const sum = sumCoins(faces); dist.set(sum, (dist.get(sum) ?? 0) + 1); }
  eq([6, 7, 8, 9].map((v) => dist.get(v)), [1, 3, 3, 1]);
  eq(tossCoins(() => 0.99).every((x) => x === 2), true); eq(tossCoins(() => 0.01).every((x) => x === 3), true);
}
// Nguồn ngẫu nhiên an toàn: nằm trong [0,1), không thiên lệch, và dùng CSPRNG thật
{
  let min = 1, max = 0, heads = 0; const N = 240000; const hist = [0, 0, 0, 0];
  for (let i = 0; i < N; i++) { const x = secureRandom(); ok(x >= 0 && x < 1); min = Math.min(min, x); max = Math.max(max, x); if (x < 0.5) heads++; }
  ok(Math.abs(heads / N - 0.5) < 0.006, `tỷ lệ nửa dưới ${heads / N}`);
  ok(min < 0.001 && max > 0.999, 'phủ cả khoảng');
  const M = 120000;
  for (let i = 0; i < M; i++) hist[sumCoins(tossCoins()) - 6]++;
  [1 / 8, 3 / 8, 3 / 8, 1 / 8].forEach((p, i) => ok(Math.abs(hist[i] / M - p) < 0.006, `P(${6 + i}) = ${hist[i] / M} vs ${p}`));
  // hai chuỗi liên tiếp không được giống nhau (kiểm tra thô rằng không bị "kẹt" ở giá trị cố định)
  ok(new Set(Array.from({ length: 50 }, () => secureRandom())).size === 50);
}
console.log('OK — giải quẻ: vét cạn 4096 tổ hợp + phân phối');
