// Lời luận 64 quẻ theo Thập Dực dạng HTML, cho chương 64 quẻ và chương giải quẻ. Thuần chuỗi, cùng bố cục với bản Android và iOS.
// Tệp này kéo theo toàn bộ lời luận (nặng), nên giao diện chỉ được nạp nó bằng import() qua ./luan-muc.ts.
import { APP_PILL, citeDetails, quoteP } from '../cite';
import { lineName, type Hex, type ReadItem, type Reading } from '../logic';
import { linePassage, passageOf } from './index';
import { LUAN_SAU, NHAN_GOI_Y, nguonCua, type DoanSau, type LuanSau } from './luan-sau';
import { splitGiang } from './plain';
import { DUC_VIET } from './thap-duc';

const MUC = [['cotLoi', 'Cốt lõi'], ['tuong', 'Tượng quẻ'], ['thoi', 'Thời của quẻ'], ['hao', 'Sáu hào nối nhau']] as const;
const MO_DAU = `<p class="hint">${APP_PILL} Theo chú của Chu Hi; chỗ Chu Hi không nói thì theo Thập Dực. Mỗi đoạn có câu gốc làm căn cứ.</p>`;

/** Một đoạn luận và khối "Căn cứ" của nó. `key` để khối đang mở không tự đóng khi vẽ lại. */
function doanHtml(num: number, key: string, d: DoanSau): string {
  const cau = d.can.map(({ han, viet }) => {
    const nguon = nguonCua(num, han);
    return quoteP(han, viet, nguon === 'Chu Hi' ? 'Chu Hi, Chu Dịch bản nghĩa' : `Kinh Dịch, ${nguon}`);
  });
  return `<p>${d.v}</p>${cau.length ? citeDetails(`luan-${num}-${key}`, `Căn cứ (${cau.length})`, cau.join('')) : ''}`;
}

function bonDoan(num: number, viSao: boolean): string {
  const s = LUAN_SAU[num], l = DUC_VIET[num].luan;
  return MUC.map(([k, nhan]) => `<h4>${nhan}</h4>${doanHtml(num, k, { v: l[k].v, can: l[k].can.map((han, i) => ({ han, viet: s.nghia[k][i] })) })}`).join('')
    + (viSao ? `<h4>Vì sao lời quẻ nói vậy</h4>${doanHtml(num, 'viSao', s.viSao)}` : '');
}

const goiY = (s: LuanSau): string => `<div class="goiy"><h4>Gợi ý để tự xét</h4><span class="pill unverified">${NHAN_GOI_Y}</span><p>${s.goiY}</p></div>`;
const loiKinh = (han: string, viet: string): string => `<div class="verse han">${han}</div><p class="yi">${splitGiang(viet).dich}</p>`;

/** Trang một quẻ: bốn đoạn luận, vì sao, từng hào, lời gợi ý. */
export function luanQueHtml(h: Hex): string {
  const s = LUAN_SAU[h.num];
  const hao = s.hao.map((d, i) => {
    const p = linePassage(h, i);
    return `<details><summary>Hào ${i + 1} · ${lineName(i, h.lines[i])}</summary>${loiKinh(p.han, p.viet)}${doanHtml(h.num, `hao${i}`, d)}</details>`;
  }).join('');
  let dung = '';
  if (s.dung) {
    const cuu = h.lines[0] === 1;
    const p = passageOf({ source: 'chu', kind: cuu ? 'dungcuu' : 'dungluc', hex: h, main: true, label: '' });
    dung = `<details><summary>${cuu ? 'Dụng cửu' : 'Dụng lục'} · khi cả sáu hào đều động</summary>${loiKinh(p.han, p.viet)}${doanHtml(h.num, 'dung', s.dung)}</details>`;
  }
  return `${MO_DAU}${bonDoan(h.num, true)}<h4>Luận từng hào</h4>${hao}${dung}${goiY(s)}`;
}

/** Đoạn luận ứng với một lời cần đọc. */
function cuaLoi(x: ReadItem): string {
  const s = LUAN_SAU[x.hex.num];
  switch (x.kind) {
    case 'thoan': return doanHtml(x.hex.num, 'viSao', s.viSao);
    case 'hao': return doanHtml(x.hex.num, `hao${x.line!}`, s.hao[x.line!]);
    case 'dungcuu':
    case 'dungluc': {
      if (!s.dung) throw new Error(`Quẻ ${x.hex.name} không có lời luận dụng cửu/dụng lục`);
      return doanHtml(x.hex.num, 'dung', s.dung);
    }
  }
}

/** Giải quẻ: luận đúng những lời cần đọc trước, hào động còn lại và luận chung của quẻ chủ để gập. */
export function luanGieoHtml(r: Reading): string {
  const doc = r.chuHi.reads, n = r.chu.num;
  const daCoViSao = doc.some((x) => x.kind === 'thoan' && x.source === 'chu');
  const con = r.moving.filter((i) => !doc.some((x) => x.kind === 'hao' && x.source === 'chu' && x.line === i));
  return MO_DAU
    + doc.map((x) => `<h4>${x.main ? '★ ' : ''}${passageOf(x).title}</h4>${cuaLoi(x)}`).join('')
    + (con.length ? `<details><summary>Các hào động khác</summary>${con.map((i) => `<h4>Hào ${i + 1} · ${lineName(i, r.chu.lines[i])}</h4>${doanHtml(n, `hao${i}`, LUAN_SAU[n].hao[i])}`).join('')}</details>` : '')
    + `<details><summary>Luận chung quẻ ${r.chu.name}</summary>${bonDoan(n, !daCoViSao)}</details>`
    + goiY(LUAN_SAU[n]);
}
