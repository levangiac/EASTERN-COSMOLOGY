// Lời Kinh (src/kinh): đối chiếu nguyên văn với bảng 64 quẻ của ứng dụng và kiểm tra phần dịch đủ, khớp.
import assert from 'node:assert/strict';
import { HAN } from '../src/kinh/han';
import { VIET } from '../src/kinh/viet';
import { kinhOf, passageOf } from '../src/kinh';
import { guessDomain, splitGiang, toneOf } from '../src/kinh/plain';
import { hexByNum, readingFromValues } from '../src/logic';

let n = 0;
const ok = (c: unknown, m = '') => { assert.ok(c, m); n++; };
const eq = (a: unknown, b: unknown, m = '') => { assert.deepEqual(a, b, m); n++; };

eq(HAN.length, 64, 'nguyên văn đủ 64 quẻ');
eq(VIET.length, 64, 'dịch nghĩa đủ 64 quẻ');

// Tên Hán của quẻ (theo thứ tự Văn Vương) — nguồn độc lập với bảng tên tiếng Việt trong data.ts
const HAN_NAMES = '乾 坤 屯 蒙 需 訟 師 比 小畜 履 泰 否 同人 大有 謙 豫 隨 蠱 臨 觀 噬嗑 賁 剝 復 无妄 大畜 頤 大過 坎 離 咸 恒 遯 大壯 晉 明夷 家人 睽 蹇 解 損 益 夬 姤 萃 升 困 井 革 鼎 震 艮 漸 歸妹 豐 旅 巽 兌 渙 節 中孚 小過 既濟 未濟'.split(' ');
const POS = ['初', '二', '三', '四', '五', '上'];

for (let num = 1; num <= 64; num++) {
  const h = hexByNum(num), k = kinhOf(num);
  eq(k.han, HAN_NAMES[num - 1], `quẻ ${num}: tên Hán`);
  eq(k.yao.length, 6, `quẻ ${num}: 6 lời hào`);
  eq(k.hao.length, 6, `quẻ ${num}: 6 lời dịch hào`);
  k.yao.forEach(([head, text], i) => {
    // Đầu hào mã hóa cả vị trí lẫn âm dương: 初九 = hào 1 dương, 六二 = hào 2 âm, 上六 = hào 6 âm…
    // Nên đây là phép đối chiếu bảng 64 quẻ của ứng dụng với nguyên văn, từng vạch một.
    const yy = h.lines[i] ? '九' : '六';
    const want = i === 0 ? `初${yy}` : i === 5 ? `上${yy}` : `${yy}${POS[i]}`;
    eq(head, want, `quẻ ${num} (${h.name}) hào ${i + 1}: đầu hào phải là ${want}`);
    ok(text.length >= 2 && /[。！？]$/.test(text), `quẻ ${num} hào ${i + 1}: lời hào rỗng hoặc thiếu dấu kết`);
    ok(k.hao[i].trim().length > 3, `quẻ ${num} hào ${i + 1}: thiếu dịch nghĩa`);
  });
  ok(k.judg.length >= 2 && k.xiang.length > 4, `quẻ ${num}: thiếu lời quẻ / Đại tượng`);
  for (const f of ['y', 'que', 'tuong'] as const) ok(k[f].trim().length > 3, `quẻ ${num}: thiếu ${f}`);
  eq(!!k.yong, num <= 2, `quẻ ${num}: chỉ Càn, Khôn có 用九/用六`);
  eq(!!k.dung, num <= 2, `quẻ ${num}: chỉ Càn, Khôn có dịch dụng cửu/lục`);
}
// Ứng dụng đời sống: đủ 5 trường, "nên làm" không trùng giữa các quẻ, không có lời đoán vận số / y khoa
const nens = new Set<string>();
for (let num = 1; num <= 64; num++) {
  const s = kinhOf(num).song;
  for (const f of ['viec', 'quanhe', 'than', 'nen', 'tranh'] as const) ok(s[f].trim().length > 10, `quẻ ${num}: thiếu song.${f}`);
  ok(!nens.has(s.nen), `quẻ ${num}: "nên làm" trùng quẻ khác`); nens.add(s.nen);
  ok(!/may mắn|vận số|số mệnh|phát tài|tài lộc|uống thuốc|bác sĩ|hên|xui/i.test(Object.values(s).join(' ')), `quẻ ${num}: có lời đoán/khuyên y khoa`);
}
// Chuẩn hiệu đính (vòng 2): mọi hào có câu giảng; không còn cụm mơ hồ “giữ cứng”; từ đoán dịch theo bảng chuẩn
const STD: [RegExp, RegExp, string][] = [
  [/元亨/, /rất hanh thông/i, '元亨'], [/无咎/, /không lỗi|lỗi gì|không trách ai/i, '无咎'], [/悔亡/, /hối mất/i, '悔亡'],
  [/无悔/, /không hối/i, '无悔'], [/吝/, /đáng tiếc/i, '吝'], [/厲/, /nguy/i, '厲'], [/凶(?!事)/, /xấu/i, '凶'] /* 凶事 = việc hung, không phải từ đoán */,
  [/利涉大川/, /vượt sông lớn/i, '利涉大川'], [/利見大人/, /gặp bậc đại nhân/i, '利見大人'], [/无不利/, /không gì không lợi/i, '无不利'],
  [/无攸利/, /không lợi gì/i, '无攸利'], [/(?<!有)終吉/, /cuối cùng tốt/i, '終吉'] /* 有終吉 = có kết quả mà tốt */, [/勿恤/, /chớ lo/i, '勿恤'], [/貞吉/, /chính[^.;:]{0,14} thì tốt/i, '貞吉'],
];
for (let num = 1; num <= 64; num++) {
  const k = kinhOf(num);
  const pairs: [string, string, string][] = [[k.judg, k.que, 'lời quẻ'], ...k.yao.map(([, t], i) => [t, k.hao[i], `hào ${i + 1}`] as [string, string, string])];
  for (const [zh, vi, where] of pairs) {
    for (const [a, b, n] of STD) ok(!a.test(zh) || b.test(vi), `quẻ ${num} ${where}: ${n} phải dịch theo bảng chuẩn — “${vi}”`);
    ok(!/giữ cứng/.test(vi), `quẻ ${num} ${where}: còn “giữ cứng”`);
  }
  k.hao.forEach((h, i) => ok(/ — \S/.test(h), `quẻ ${num} hào ${i + 1}: thiếu câu giảng sau “ — ”`));
  if (k.dung) ok(/ — \S/.test(k.dung), `quẻ ${num}: dụng cửu/lục thiếu giảng`);
}
// Ngoại lệ có chủ ý theo Chu Hi, phải còn ghi chú trong câu dịch
ok(/chữ 吉 là chữ thừa/.test(kinhOf(50).que), 'Đỉnh: ghi chú 吉 衍文');
eq(kinhOf(2).judg.includes('先迷後得，主利。西南得朋'), true, 'Khôn: ngắt câu theo Chu Hi');
eq(kinhOf(1).yong![0], '用九'); eq(kinhOf(2).yong![0], '用六');

// Vài câu nổi tiếng phải đúng nguyên văn
eq(kinhOf(1).yao[0][1], '潛龍勿用。');
eq(kinhOf(1).xiang, '天行健，君子以自強不息。');
eq(kinhOf(2).xiang, '地勢坤，君子以厚德載物。');
eq(kinhOf(23).yao[5][1], '碩果不食，君子得輿，小人剝廬。'); // Wikisource chép nhầm 「德車」
eq(kinhOf(52).yao[2][1], '艮其限，列其夤，厲薰心。');
eq(kinhOf(61).yao[1][1], '鳴鶴在陰，其子和之，我有好爵，吾與爾靡之。');

// Mọi kết quả gieo (4^6 = 4096 tổ hợp 6/7/8/9) đều có đủ lời để đọc theo quy tắc Chu Hi
let combos = 0;
for (let m = 0; m < 4096; m++) {
  const values = [0, 1, 2, 3, 4, 5].map((i) => 6 + ((m >> (2 * i)) & 3));
  const r = readingFromValues(values);
  ok(r.chuHi.reads.length > 0 && r.chuHi.reads.filter((x) => x.main).length === 1, `tổ hợp ${values}: thiếu mục chính`);
  for (const it of r.chuHi.reads) {
    const p = passageOf(it);
    ok(p.han.length > 3 && p.viet.length > 3 && p.title, `tổ hợp ${values}: lời rỗng`);
  }
  combos++;
}
eq(combos, 4096);
// Sáu hào động ở Càn / Khôn → dụng cửu / dụng lục
eq(passageOf(readingFromValues([9, 9, 9, 9, 9, 9]).chuHi.reads[0]).han, '用九：見羣龍无首，吉。');
eq(passageOf(readingFromValues([6, 6, 6, 6, 6, 6]).chuHi.reads[0]).han, '用六：利永貞。');
// Một hào động: đọc đúng hào đó của quẻ chủ
eq(passageOf(readingFromValues([7, 7, 7, 7, 9, 7]).chuHi.reads[0]).han, '九五：飛龍在天，利見大人。');

// Lớp đọc dễ hiểu: mọi lời hào (và dụng cửu/lục) đều có phần giảng sau " — " để thẻ "Đọc nhanh" dùng
for (let num = 1; num <= 64; num++) {
  const k = kinhOf(num);
  [...k.hao, ...(k.dung ? [k.dung] : [])].forEach((v, i) => {
    const { dich, giang } = splitGiang(v);
    ok(dich.length > 3 && giang.length > 3, `quẻ ${num} mục ${i + 1}: thiếu phần giảng sau " — "`);
  });
}
eq(splitGiang('Lời quẻ không giảng.'), { dich: 'Lời quẻ không giảng.', giang: '' });
// Sắc thái từ đoán: cụm dài trước chữ đơn
eq(toneOf(['九五：飛龍在天，利見大人。']).id, 'none');
eq(toneOf(['用九：見羣龍无首，吉。']).id, 'good');
eq(toneOf(['九三：君子終日乾乾，夕惕若，厲无咎。']).id, 'care');
eq(toneOf(['九四：悔亡。']).id, 'ok', '悔亡 không bị đếm là 悔');
eq(toneOf(['上九：亢龍有悔。']).id, 'warn');
eq(toneOf(['初六：…貞凶。']).id, 'bad');
eq(toneOf(['…終吉。', '…凶。']).id, 'mixed');
eq(toneOf(['六三：…无攸利。']).id, 'warn', '无攸利 không bị đếm là lợi');
eq(toneOf(['…无不利。']).id, 'good');
eq(toneOf(['初九：潛龍勿用。']).id, 'warn', '勿用 = chớ làm');
eq(toneOf(['六五：…无不利。']).words.map(([w]) => w), ['无不利'], '无不利 không bị đếm thêm 不利');
eq(toneOf(['九五：…无眚。']).id, 'ok', '无眚 không bị đếm là 眚');
eq(toneOf(['上六：…凶，有災眚。']).words.map(([w]) => w), ['災眚', '凶']);
// chữ trùng từ đoán nhưng phải đọc theo ngữ cảnh
{
  const hao = (num: number, i: number) => { const t = toneOf([kinhOf(num).yao[i - 1][1]]); return [t.id, t.words.map(([w]) => w).join(' ')]; };
  eq(hao(14, 3), ['none', ''], 'Đại Hữu 3: 亨 là dâng');
  eq(hao(17, 6), ['none', ''], 'Tùy 6: 亨 là tế');
  eq(hao(46, 4), ['good', '无咎 吉'], 'Thăng 4: 亨 là tế');
  eq(hao(47, 2), ['mixed', '无咎 凶'], 'Khốn 2: 亨祀 là tế');
  eq(hao(42, 3), ['ok', '无咎'], 'Ích 3: 凶事 không phải điềm xấu');
  eq(hao(24, 1), ['good', '无祗悔 元吉'], 'Phục 1');
  eq(hao(18, 3), ['care', '无大咎 悔'], 'Cổ 3');
  eq(hao(44, 3), ['care', '无大咎 厲'], 'Cấu 3');
}
// Đoán lĩnh vực câu hỏi
eq(guessDomain('Trong ba tháng tới, việc hợp tác với A có nên tiếp tục không?'), 'quanhe');
eq(guessDomain('Có nên nhận lời mời phỏng vấn ở công ty mới?'), 'viec');
eq(guessDomain('Tôi và người yêu có nên tính chuyện cưới năm sau?'), 'quanhe');
eq(guessDomain('Làm sao giữ được thói quen luyện tập đều?'), 'than');
eq(guessDomain(''), 'viec');
eq(guessDomain('Còn nên đợi không?'), 'viec', '"còn" không bị nhận là "con"');

console.log(`OK — ${n} kiểm tra lời Kinh đạt`);
