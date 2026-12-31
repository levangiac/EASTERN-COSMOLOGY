// Mục "Luận theo Thập Dực": đủ mục cho 64 quẻ và cho mọi kết quả gieo, đúng lời cần đọc, HTML cân thẻ.
import { hexByNum, readingFromValues } from '../src/logic';
import { luanGieoHtml, luanQueHtml } from '../src/kinh/luan-html';
import { LUAN_SAU, NHAN_GOI_Y } from '../src/kinh/luan-sau';
import { DUC_VIET } from '../src/kinh/thap-duc';

let n = 0;
const loi: string[] = [];
const ok = (c: boolean, m: string) => { n++; if (!c) loi.push(m); };
const dem = (s: string, t: string) => s.split(t).length - 1;
const chung = (h: string, m: string) => {
  ok(!/undefined|\[object|NaN/.test(h), `${m}: có giá trị hỏng`);
  for (const t of ['details', 'p', 'h4', 'div', 'span', 'summary']) ok(dem(h, `<${t}>`) + dem(h, `<${t} `) === dem(h, `</${t}>`), `${m}: thẻ ${t} không cân`);
  ok(!/<q lang="zh"><\/q>|class="q-vi"><\/span>/.test(h), `${m}: căn cứ trống`);
  ok(dem(h, NHAN_GOI_Y) === 1, `${m}: lời gợi ý phải có đúng một nhãn`);
};

for (let k = 1; k <= 64; k++) {
  const h = luanQueHtml(hexByNum(k)), s = LUAN_SAU[k], l = DUC_VIET[k].luan;
  chung(h, `quẻ ${k}`);
  const doan = [l.cotLoi.v, l.tuong.v, l.thoi.v, l.hao.v, s.viSao.v, ...s.hao.map((d) => d.v), ...(s.dung ? [s.dung.v] : []), s.goiY];
  doan.forEach((v, i) => ok(dem(h, v) === 1, `quẻ ${k}: đoạn ${i + 1} hiện ${dem(h, v)} lần`));
}

for (let c = 0; c < 4096; c++) {
  const v = Array.from({ length: 6 }, (_, i) => 6 + ((c >> (2 * i)) & 3));
  const r = readingFromValues(v), h = luanGieoHtml(r), s = LUAN_SAU[r.chu.num];
  chung(h, v.join());
  const truoc = h.split('<details><summary>')[0]; // phần hiện ngay, trước các mục gập
  for (const x of r.chuHi.reads) {
    const sx = LUAN_SAU[x.hex.num];
    const d = x.kind === 'thoan' ? sx.viSao : x.kind === 'hao' ? sx.hao[x.line!] : sx.dung!;
    ok(truoc.includes(d.v), `${v}: thiếu luận ${x.label}`);
  }
  r.moving.forEach((i) => ok(r.chuHi.n === 6 || dem(h, s.hao[i].v) === 1, `${v}: hào động ${i + 1}`));
  ok(dem(h, s.viSao.v) === 1, `${v}: "vì sao" của quẻ chủ`);
}
if (loi.length) { console.error(`${loi.length} lỗi:\n${loi.slice(0, 20).join('\n')}`); process.exit(1); }
console.log(`luan-html: ${n} kiểm tra đạt (64 quẻ, 4096 kết quả gieo)`);
