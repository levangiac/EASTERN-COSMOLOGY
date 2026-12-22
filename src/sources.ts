// CĂN CỨ cho các chương ngoài Tử Vi (Tử Vi có file riêng: calendar/tuvi-sources.ts).
// Mỗi trích dẫn là [sách, vị trí, nguyên văn], chép từ bản điện tử trên Wikisource tiếng Trung (đọc 12/2026), giữ cả dị thể
// và lỗi chép (隂, 徳, 甲巳…). Dấu câu ở bản Tứ khố (vốn không chấm câu) là do ứng dụng thêm.
// Bản điện tử chưa được soát với bản in. Sửa trích dẫn thì phải dò lại nguồn (xem docs/doi-chieu-noi-dung.md).

export interface Work { title: string; lang?: 'vi'; url?: string }
export type Cite = readonly [work: WorkId, at: string, quote: string];
export interface Claim { cites?: readonly Cite[]; note?: string }

const ws = (title: string, page: string): Work => ({ title, url: `https://zh.wikisource.org/wiki/${page.replace(/ /g, '_')}` });
/** Sách Tứ khố: `title` là tên tiếng Việt để hiện, `page` + `juan` là đường dẫn trên Wikisource. */
const sk = (title: string, page: string, juan: string): Work => ws(title, `${page} (四庫全書本)/${juan}`);

export const WORKS = {
  xici1: ws('Kinh Dịch, Hệ từ thượng', '周易/繫辭上'),
  xici2: ws('Kinh Dịch, Hệ từ hạ', '周易/繫辭下'),
  shuogua: ws('Kinh Dịch, Thuyết quái', '周易/說卦'),
  wenyan: ws('Kinh Dịch, Văn ngôn', '周易/文言'),
  meng: ws('Kinh Dịch, quẻ Mông', '周易/蒙'),
  benyi1: sk('Chu Dịch bản nghĩa, quyển 1', '周易本義', '卷1'),
  benyi2: sk('Chu Dịch bản nghĩa, quyển 2', '周易本義', '卷2'),
  benyi3: sk('Chu Dịch bản nghĩa, quyển 3', '周易本義', '卷3'),
  benyi4: sk('Chu Dịch bản nghĩa, quyển 4', '周易本義', '卷4'),
  guage: sk('Chu Dịch bản nghĩa, bài ca các quẻ', '周易本義', '卦歌'),
  qimeng1: sk('Dịch học khải mông thông thích, quyển thượng', '易學啟蒙通釋', '卷上'),
  qimeng2: sk('Dịch học khải mông thông thích, quyển hạ', '易學啟蒙通釋', '卷下'),
  taijitu: ws('Chu Đôn Di, Thái cực đồ thuyết', '太極圖說'),
  yulei: ws('Chu Tử ngữ loại, quyển 94', '朱子語類/卷094'),
  zhengyi: ws('Khổng Dĩnh Đạt, Chu Dịch chính nghĩa, sớ Tự quái', '周易正義/序卦'),
  lai0: sk('Chu Dịch tập chú, quyển đầu (thượng)', '周易集註', '卷首上'),
  lai1: sk('Chu Dịch tập chú, quyển 1', '周易集註', '卷01'),
  wbMing: ws('Vương Bật, Chu Dịch lược lệ: Minh hào thông biến', '周易略例/明爻通變'),
  wbGua: ws('Vương Bật, Chu Dịch lược lệ: Minh quái thích biến thông hào', '周易略例/明卦適變通爻'),
  wbBian: ws('Vương Bật, Chu Dịch lược lệ: Biện vị', '周易略例/辯位'),
  qzd: sk('Chu Dịch càn tạc độ, quyển thượng', '周易乾鑿度', '卷上'),
  jingshi: sk('Kinh thị Dịch truyện, quyển hạ', '京氏易傳', '卷下'),
  yili: ws('Giả Công Ngạn, Nghi lễ chú sớ, quyển 1', '儀禮註疏_(底本不詳)/卷一'),
  zengshan: ws('Tăng san bốc dịch', '增刪卜易/2'),
  meihua: ws('Mai Hoa Dịch số, quyển 1', '梅花易數/卷一'),
  huainan: ws('Hoài Nam Tử, Thiên văn huấn', '淮南子/天文訓'),
  baihu: ws('Bạch Hổ thông, quyển 3: Ngũ hành', '白虎通/卷03'),
  wuxingdayi1: ws('Tiêu Cát, Ngũ hành đại nghĩa, quyển 1', '五行大義/1'),
  wuxingdayi2: ws('Tiêu Cát, Ngũ hành đại nghĩa, quyển 2', '五行大義/2'),
  sanming1: sk('Tam mệnh thông hội, quyển 1', '三命通會', '卷01'),
  sanming2: sk('Tam mệnh thông hội, quyển 2', '三命通會', '卷02'),
  sanming3: sk('Tam mệnh thông hội, quyển 3', '三命通會', '卷03'),
  xieji1: sk('Hiệp kỷ biện phương thư, quyển 1', '欽定協紀辨方書', '卷01'),
  xieji4: sk('Hiệp kỷ biện phương thư, quyển 4', '欽定協紀辨方書', '卷04'),
  xieji6: sk('Hiệp kỷ biện phương thư, quyển 6', '欽定協紀辨方書', '卷06'),
  xieji7: sk('Hiệp kỷ biện phương thư, quyển 7', '欽定協紀辨方書', '卷07'),
  xieji10: sk('Hiệp kỷ biện phương thư, quyển 10', '欽定協紀辨方書', '卷10'),
  xieji11: sk('Hiệp kỷ biện phương thư, quyển 11', '欽定協紀辨方書', '卷11'),
  xieji35: sk('Hiệp kỷ biện phương thư, quyển 35', '欽定協紀辨方書', '卷35'),
  xieji36: sk('Hiệp kỷ biện phương thư, quyển 36', '欽定協紀辨方書', '卷36'),
  hanshu: ws('Hán thư, Luật lịch chí', '漢書/卷021'),
  jijie: ws('Nguyệt lệnh thất thập nhị hậu tập giải (đề tên Ngô Trừng, đời Nguyên)', '月令七十二候集解'),
  lunyu: ws('Luận ngữ, thiên Tử Hãn', '論語/子罕第九'),
  xunzi: ws('Tuân Tử, thiên Đại lược', '荀子/大略篇'),
  nq28: { title: 'Nghị quyết 28/2026/QH16', lang: 'vi', url: 'https://xaydungchinhsach.chinhphu.vn/toan-van-nghi-quyet-so-28-2026-qh16-ve-phat-trien-van-hoa-viet-nam-119260508142130402.htm' },
} satisfies Record<string, Work>;
export type WorkId = keyof typeof WORKS;

const claims = {
  // ---------- Thái cực, sinh thành ----------
  'taiji.sequence': { cites: [['xici1', 'ch. 11', '易有太極，是生兩儀，兩儀生四象，四象生八卦']] },
  'taiji.wuji': {
    cites: [
      ['taijitu', 'câu mở đầu', '自無極而為太極'],
      ['yulei', 'lời Chu Hy', '「無極而太極」，只是說無形而有理'],
      ['yulei', 'lời Chu Hy', '「無極而太極」，不是太極之外別有無極，無中自有此理'],
    ],
    note: 'Kinh truyện Chu Dịch chỉ nói Thái cực; “Vô cực” là chữ của Chu Đôn Di (Tống). Bản Thái cực đồ thuyết trên Wikisource chép “từ Vô cực mà thành Thái cực”, bản Chu Hy dùng chép “Vô cực mà Thái cực”: hai cách chép dẫn tới hai cách hiểu (có trước – sau, hoặc chỉ là hai cách nói về một thể). Lời ở thẻ Vô cực viết theo cách giảng của Chu Hy.',
  },
  'taiji.liangyi': {
    cites: [
      ['shuogua', 'ch. 2', '立天之道，曰陰與陽；立地之道，曰柔與剛'],
      ['benyi3', 'chú Hệ từ thượng', '始於一畫以分陰陽；四象者，次為二畫以分太少；八卦者，次為三畫'],
    ],
    note: 'Câu chú giải trên nói về Lưỡng nghi (bản điện tử chép nhầm chữ “lưỡng” 兩 thành chữ “vũ” 雨). Hình đĩa âm dương “hai con cá” không có trong kinh truyện; ứng dụng dùng làm hình minh họa. Việc chia đôi tiếp đến 64 quẻ là phép của Thiệu Ung.',
  },
  'genesis.split': {
    cites: [
      ['xici1', 'ch. 11', '易有太極，是生兩儀，兩儀生四象，四象生八卦'],
      ['qimeng1', 'dẫn Thiệu Ung', '一分為二，二分為四，四分為八，八分為十六，十六分為三十二，三十二分為六十四'],
    ],
    note: 'Cách chia đôi liên tiếp tới 64 là của Thiệu Ung và Chu Hy (Tống). Kinh văn chỉ nói tới Bát quái; Lai Tri Đức (đời Minh, sách Chu Dịch tập chú) phản bác, cho rằng 64 quẻ thành do chồng 8 quẻ lên 8 quẻ.',
  },
  'genesis.bottomUp': {
    cites: [['qzd', 'quyển thượng', '易氣從下生'], ['lai1', 'quẻ Càn', '凡畫卦者，自下而上，故謂下爻爲初']],
  },
  'genesis.yinyang': {
    cites: [
      ['shuogua', 'ch. 2', '立天之道，曰陰與陽；立地之道，曰柔與剛'],
      ['taijitu', 'phần đầu', '太極動而生陽，動極而靜，靜而生陰'],
      ['xici1', 'ch. 11', '闔戶謂之坤，闢戶謂之乾'],
      ['xici1', 'ch. 2', '剛柔者，晝夜之象也'],
    ],
    note: 'Bốn cặp động–tĩnh, sáng–tối, cứng–mềm, mở–đóng lấy từ các câu trên; chữ “tỏa ra / thu vào” là cách diễn của ứng dụng cho hai chữ “tịch” (mở) và “hạp” (đóng).',
  },

  // ---------- Bát quái ----------
  'bagua.xiantian': {
    cites: [
      ['shuogua', 'ch. 3', '天地定位，山澤通氣，雷風相薄，水火不相射'],
      ['benyi4', 'dẫn Thiệu Ung', '兑居東南，震居東北，巽居西南，艮居西北'],
      ['benyi3', 'chú Hệ từ hạ', '乾一兑二離三震四巽五坎六艮七坤八'],
    ],
    note: 'Câu Thuyết quái không nêu phương vị. Gán phương, gọi là “Tiên thiên đồ” và quy cho Phục Hy là thuyết của Thiệu Ung (Tống).',
  },
  'bagua.houtian': {
    cites: [
      ['shuogua', 'ch. 5', '帝出乎震，齊乎巽，相見乎離，致役乎坤，說言乎兌，戰乎乾，勞乎坎，成言乎艮'],
      ['shuogua', 'ch. 5', '震，東方也'],
      ['benyi4', 'dẫn Thiệu Ung', '此卦位乃文王所定'],
    ],
    note: '“Văn Vương định” là thuyết của Thiệu Ung; Thuyết quái không nói ai đặt ra.',
  },
  'bagua.luoshu': {
    cites: [
      ['wuxingdayi1', 'dẫn Hoàng Đế cửu cung kinh', '戴九。履一。左三。右七。二四爲肩。六八爲足'],
      ['wuxingdayi1', 'cùng đoạn', '坎一。坤二。震三。巽四。中宮五。乾六。兌七。艮八。離九'],
    ],
    note: 'Tên “Lạc thư” cho đồ 9 số (và “Hà đồ” cho đồ 10 số) theo Thiệu Ung, Chu Hy; Lưu Mục gọi ngược lại (sách Dịch học khải mông có bàn).',
  },
  'bagua.qualities': {
    cites: [
      ['shuogua', 'ch. 7', '乾，健也。坤，順也。震，動也。巽，入也。坎，陷也。離，麗也。艮，止也。兌，說也'],
      ['shuogua', 'ch. 9', '乾為首，坤為腹，震為足，巽為股，坎為耳，離為目，艮為手，兌為口'],
      ['shuogua', 'ch. 10', '震一索而得男，故謂之長男；巽一索而得女，故謂之長女'],
    ],
  },
  'bagua.hanh': {
    cites: [['meihua', 'mục Ngũ hành của tám cung', '乾、兌，金；坤、艮，土；震、巽，木；坎，水；離，火']],
    note: 'Gán hành cho quẻ không có trong Thập dực; Mai Hoa Dịch số đề tên Thiệu Ung nhưng là sách đời sau.',
  },
  'bagua.mnemonic': { cites: [['guage', 'bài ca lấy tượng tám quẻ', '乾三連，坤六斷，震仰盂，艮覆盌，離中虛，坎中滿，兌上缺，巽下斷']] },

  // ---------- Ngũ hành ----------
  'wuxing.def': { cites: [['baihu', 'mở đầu', '言行者，欲言為天行氣之義也']] },
  'wuxing.sheng': { cites: [['huainan', 'phần can chi', '水生木，木生火，火生土，土生金，金生水'], ['baihu', 'mục Ngũ hành', '木生火，火生土，土生金，金生水，水生木']] },
  'wuxing.ke': { cites: [['wuxingdayi2', 'thiên Luận tương khắc', '木剋土。土剋水。水剋火。火剋金。金剋木'], ['baihu', 'mục Ngũ hành', '眾勝寡，故水勝火也']] },
  'wuxing.tyhoa': {
    cites: [['sanming2', 'mục Tam hình', '比和為兄弟']],
    note: '“Tỷ hòa” (cùng hành) là thuật ngữ của các sách thuật số (Tử Bình, Mai Hoa), không có trong kinh truyện.',
  },
  'wuxing.season': {
    cites: [['huainan', 'phần can chi', '甲乙寅卯，木也；丙丁巳午，火也；戊己四季，土也；庚辛申酉，金也；壬癸亥子，水也'], ['baihu', 'mục Ngũ hành', '土王四季，各十八日']],
  },

  // ---------- 64 quẻ ----------
  'hex.six': { cites: [['shuogua', 'ch. 2', '兼三才而兩之，故易六畫而成卦']] },
  'hex.palace': {
    cites: [
      ['jingshi', 'quyển hạ', '一世二世為地易，三世四世為人易，五世六世為天易，游魂歸魂為鬼易'],
      ['guage', 'thứ tự quẻ theo tám cung', '乾為天，天風姤，天山遯，天地否，風地觀，山地剥，火地晋，火天大有'],
    ],
    note: 'Bát cung là phép của Kinh Phòng (Hán), dùng trong bói Lục hào; không phải thứ tự trong kinh văn.',
  },
  'hex.month': {
    cites: [
      ['yulei', 'lời Chu Hy', '漢儒將十二辟卦分十二月'],
      ['benyi1', 'quẻ Phục', '故十有一月，其卦為復'],
      ['benyi1', 'quẻ Phục', '自五月姤卦一隂始生'],
      ['benyi1', 'quẻ Thái', '故為泰，正月之卦也'],
    ],
  },
  'hex.wen': {
    cites: [['zhengyi', 'sớ của Khổng Dĩnh Đạt', '今驗六十四卦，二二相耦，非覆即變']],
    note: 'Quy luật “từng cặp, không lật thì đổi” là nhận xét của Khổng Dĩnh Đạt (Đường) về thứ tự hiện hành; kinh văn không nói.',
  },
  'hex.thacTong': {
    cites: [['lai0', 'phàm lệ', '錯者，陰與陽相對也'], ['lai0', 'phàm lệ', '綜字之義，即織布帛之綜，或上或下，顛之倒之']],
    note: 'Tên “thác”, “tổng” theo nghĩa này là cách gọi của Lai Tri Đức (Minh).',
  },
  'hex.ho': { cites: [['lai0', 'phàm lệ', '中爻者，二三四五所合之卦也']] },

  // ---------- Biến đổi, vị trí hào ----------
  'change.verse': { cites: [['xici1', 'ch. 2', '剛柔相推而生變化'], ['xici2', 'ch. 2', '易窮則變，變則通，通則久']] },
  'line.positions': {
    cites: [
      ['xici2', 'ch. 9', '其初難知，其上易知'],
      ['xici2', 'ch. 9', '二與四同功而異位，其善不同：二多譽，四多懼，近也'],
      ['xici2', 'ch. 9', '三與五同功而異位'],
      ['xici2', 'ch. 9', '三多凶，五多功，貴賤之等也'],
    ],
    note: 'Cột “Thường ứng với” (vd dân – sĩ – quan – vua) là cách ví của người sau, ứng dụng soạn lại; Hệ từ chỉ nói như các câu trên.',
  },
  'line.cuuluc': { cites: [['benyi1', 'quẻ Càn, hào sơ', '陽數九為老，七為少；老變而少不變，故謂陽爻為九']] },
  'line.chinhvi': {
    cites: [['benyi2', 'quẻ Đại Tráng, hào 2', '以陽居隂，已不得其正矣'], ['wbBian', 'toàn thiên', '初上無陰陽定位']],
    note: 'Dị thuyết: Vương Bật cho hào 1 và hào 6 không có ngôi âm dương cố định. Ứng dụng tính đủ sáu ngôi như cách thông dụng.',
  },
  'line.trung': { cites: [['benyi2', 'quẻ Đại Tráng, hào 2', '然所處得中，則猶可']] },
  'line.ung': {
    cites: [['qzd', 'quyển thượng', '初以四，二以五，三以上，此之謂應'], ['wbGua', 'phần đầu', '夫應者，同誌之象也']],
  },
  'line.tythua': { cites: [['wbGua', 'phần đầu', '承乘者，逆順之象也'], ['wbMing', 'phần cuối', '近不必比，遠不必乖']] },
  'op.bien': { cites: [['benyi1', 'quẻ Càn, hào sơ', '老變而少不變']] },
  'op.giao': { note: '“Giao” (đổi chỗ quẻ trên – dưới) là phép phụ ứng dụng đặt tên để so hai quẻ; chưa dẫn được sách nào.' },

  // ---------- Gieo quẻ, đọc quẻ ----------
  'coin.values': {
    cites: [
      ['shuogua', 'ch. 1', '參天兩地而倚數'],
      ['yili', 'sớ thiên Sĩ quán lễ', '但古用木畫地，今則用錢。以三少為重錢，重錢則九也。三多為交錢，交錢則六也'],
      ['zengshan', 'phép gieo', '三个背'],
    ],
    note: 'Sớ Nghi lễ chứng rằng đời Đường đã gieo tiền thay cỏ thi và chia 6·7·8·9, nhưng không nói mặt nào là 3. “Ngửa 3, sấp 2” là quy ước của ứng dụng: nhiều nơi tính mặt lưng là 3; hãy tự định một lần rồi giữ nguyên. Đoạn gieo tiền trong bản Tăng san bốc dịch trên Wikisource có thể do người chép thêm.',
  },
  'chuhi.rules': {
    cites: [
      ['qimeng2', 'Khảo biến chiêm (phép xem hào biến)', '一爻變，則以本卦變爻辭占'],
      ['qimeng2', 'Khảo biến chiêm (phép xem hào biến)', '二爻變，則以本卦二變爻辭占，仍以上爻為主'],
      ['qimeng2', 'Khảo biến chiêm (phép xem hào biến)', '今以例推之當如此'],
      ['qimeng2', 'Khảo biến chiêm (phép xem hào biến)', '三爻變，則占本卦及之卦之彖辭'],
      ['qimeng2', 'Khảo biến chiêm (phép xem hào biến)', '四爻變，則以之卦二不變爻占，仍以下爻為主'],
      ['qimeng2', 'Khảo biến chiêm (phép xem hào biến)', '五爻變，則以之卦不變爻占'],
      ['qimeng2', 'Khảo biến chiêm (phép xem hào biến)', '六爻變，則乾坤占二用，餘卦占之卦彖辭'],
    ],
    note: 'Đây là quy tắc Chu Hy đề xuất trong Dịch học khải mông. Riêng trường hợp 2 và 4 hào động, sách tự nhận kinh truyện không nói, phải suy theo lệ (“nay theo lệ mà suy thì nên như vậy”).',
  },
  'tudoan.terms': {
    cites: [
      ['xici1', 'ch. 2', '吉凶者，失得之象也。悔吝者，憂虞之象也'],
      ['xici1', 'ch. 3', '悔吝者，言乎其小疵也。无咎者，善補過也'],
      ['wenyan', 'quẻ Càn', '貞者，事之幹也'],
    ],
    note: 'Hệ từ định nghĩa cát, hung, hối, lận, vô cữu; Văn ngôn giải chữ trinh. Lời giải chữ lệ, “hối vong” và cách đọc “trinh hung”, “trinh lệ” là của ứng dụng theo các chú giải thông dụng.',
  },

  // ---------- Can Chi ----------
  'ganzhi.sixty': { cites: [['sanming1', 'mục Luận nạp âm', '以十干十二支衍而成六十']] },
  'ganzhi.wuhu': { cites: [['sanming2', 'bài ca cổ (khởi tháng)', '甲巳之年丙作首，乙庚之嵗戊為頭']], note: 'Chữ 巳 (Tỵ) trong câu trên là lỗi chép của chữ 己 (Kỷ) ở bản điện tử.' },
  'ganzhi.wushu': { cites: [['sanming2', 'bài ca cổ (khởi giờ)', '甲巳還加甲，乙庚丙作初']] },
  'ganzhi.animals': {
    cites: [['sanming2', 'dẫn Luận hành của Vương Sung', '寅木也，其禽虎'], ['sanming2', 'cùng đoạn', '卯兔也']],
    note: 'Sách Trung Hoa ghi Mão là thỏ; Việt Nam đổi thành mèo.',
  },

  // ---------- Quan hệ ----------
  'rel.hop': {
    cites: [['xieji1', 'Lục hợp', '子與丑合，寅與亥合，卯與戌合，辰與酉合，巳與申合，午與未合']],
    note: 'Hành “hóa” của mỗi cặp không nằm trong câu trên.',
  },
  'rel.tamhop': {
    cites: [['xieji1', 'Tam hợp, dẫn Khảo nguyên', '水生於申，旺於子，墓於辰，故申子辰合水局也'], ['xieji1', 'Tam hợp', '申子辰合水局，亥卯未合木局，寅午戌合火局，己酉丑合金局']],
    note: '“Kỷ Dậu Sửu” (己酉丑) trong câu nguyên văn trên là lỗi chép của “Tỵ Dậu Sửu” (巳酉丑).',
  },
  'rel.tamhoi': {
    cites: [['sanming3', 'mục Cô thần, Quả tú', '寅卯辰屬東方木位'], ['sanming3', 'cùng đoạn', '巳午未南方火位'], ['sanming3', 'cùng đoạn', '申酉戌屬西方金位'], ['sanming3', 'cùng đoạn', '亥子丑屬北方水位']],
  },
  'rel.xung': { cites: [['wuxingdayi2', 'thiên 13: Luận xung phá', '子午衝破。丑未衝破。寅申衝破。卯酉衝破。辰戌衝破。巳亥衝破']] },
  'rel.hinh': {
    cites: [['sanming2', 'Luận tam hình', '寅逆至巳，巳逆至申，極十數而為無恩之刑'], ['sanming2', 'Luận tam hình', '丑順至戍，戍順至未，極十數而為恃勢之刑'], ['sanming2', 'Luận tam hình', '故數自卯順至子，子逆至卯，極十數而為無禮之刑']],
    note: 'Cùng mục, sách Tam xa nhất lãm gán ngược (Dần–Tỵ–Thân là “thị thế”, Sửu–Tuất–Mùi là “vô ân”). Chữ 戍 (thú) trong nguyên văn là lỗi chép của chữ 戌 (Tuất).',
  },
  'rel.tuhinh': { cites: [['sanming2', 'Luận tam hình', '寅午戍加巳午未，則寅刑巳，午見午自刑']], note: 'Bốn chi tự hình: Thìn, Ngọ, Dậu, Hợi.' },
  'rel.hai': {
    cites: [['sanming2', 'Luận lục hại', '子未相害'], ['sanming2', 'Luận lục hại', '丑午相害'], ['xieji6', 'Nguyệt hại', '衝其所合，是以害也']],
  },
  'rel.pha': { cites: [['xieji4', 'dẫn Động nguyên kinh', '對七為衝，隔三為破'], ['xieji4', 'cùng đoạn', '辰破丑而丑衝未，亥破寅而寅衝申']] },
  'rel.canhop': { cites: [['xieji1', 'Ngũ hợp hóa khí', '甲己化土，乙庚化金，丙辛化水，丁壬化木，戊癸化火']] },
  'rel.canxung': {
    cites: [['wuxingdayi2', 'thiên 13: Luận xung phá', '甲庚衝破。乙辛衝破。丙壬衝破。丁癸衝破']],
    note: 'Cùng đoạn, Ngũ hành đại nghĩa còn kể Mậu–Nhâm, Giáp–Mậu, Ất–Kỷ; ứng dụng theo cách thông dụng, chỉ lấy bốn cặp.',
  },

  // ---------- Kiến Trừ, lịch ----------
  'truc.rule': {
    cites: [
      ['huainan', 'phần Thái âm', '寅爲建，卯爲除，辰爲滿，巳爲平'],
      ['xieji4', 'dẫn Lịch thư', '其法從月建上起建，與斗杓所指相應，如正月建寅，則寅日起建，順行十二辰是也'],
      ['xieji4', 'dẫn Lịch thư', '每月交節則疊兩值日'],
    ],
  },
  'truc.scope': {
    note: 'Danh mục “nên / kỵ” lấy từ mục “Dụng sự” của Hiệp kỷ biện phương thư quyển 11 (lịch quan đời Thanh), chỉ giữ phần nhắc đến Trực (và tên khác của Trực). Sách còn xét hàng chục thần sát khác có thể đảo kết quả, nên đây không phải ngày tốt xấu đầy đủ; cũng không phải kết luận khoa học.',
  },
  'than.ngay': {
    cites: [
      ['xieji7', 'Hoàng đạo, hắc đạo', '寅申青龍起子，卯酉起寅，辰戌起辰，巳亥起午，子午起申，丑未起戌，順行十二辰'],
      ['xieji7', 'Hoàng đạo, hắc đạo', '月起日，則建寅之月子日為青龍，丑日為明堂；日起時，則子日申時起青龍'],
      ['xieji7', 'Thần khu kinh', '青龍、明堂、金匱、天德、玉堂、司命，皆月内天黄道之神也'],
    ],
    note: 'Chính Hiệp kỷ biện phương thư cũng ghi là không rõ vì sao 12 thần này tốt hay xấu.',
  },
  'tu28': {
    cites: [['xieji36', 'Ngày phục đoạn', '二十八宿選擇之法來自西域']],
    note: 'Phân loại “tú tốt / tú xấu” là bảng lịch Việt thông dụng, chưa dẫn được sách cổ. Vòng 28 ngày được đối chiếu với lịch Việt và hoàng lịch hiện hành.',
  },
  'napam': { cites: [['sanming1', 'Luận nạp âm', '取納音聲而定之為納音，即甲子乙丑海中金之類是也']] },
  'ky.nguyet': {
    cites: [
      ['xieji6', 'Ngày nguyệt kỵ, dẫn Tề Đông dã ngữ', '俗以每月初五、十四、二十三日為月忌，凡事必避之，其說不經'],
      ['xieji35', 'mục cưới gả', '凡月忌日不忌嫁娶'],
    ],
  },
  'ky.duongcong': {
    cites: [
      ['xieji36', 'Dương công kỵ', '故正月十三，二月十一，以至七月初一、二十九，而終于十二月十九，凡十三日'],
      ['xieji36', 'Dương công kỵ', '邪説誣民，莫此為甚'],
    ],
    note: 'Hiệp kỷ biện phương thư (quan lịch đời Thanh) bác bỏ ngày kỵ này. Nhiều lịch Việt ghi mùng 8 tháng 7; ứng dụng theo mùng 1 của nguyên văn, đúng với phép đếm 28 tú sinh ra danh sách.',
  },
  'ky.tamnuong': { note: 'Tam nương (3, 7, 13, 18, 22, 27): tục kiêng dân gian; chưa dẫn được sách cổ nào.' },
  'hy.than': { cites: [['xieji7', 'Hỷ thần, dẫn Khảo nguyên', '喜神者，見丙也。假令甲巳之干，用五虎元起丙寅，寅為艮，故在艮也']] },
  'tai.than': { note: 'Hướng Tài thần theo lịch Việt phổ thông; chưa dẫn được sách cổ nào.' },
  'age.xung': { note: 'Danh sách “tuổi xung” là quy tắc suy ra từ các trang lịch Việt (đối chiếu 10 ngày), không thấy sách nào ghi thành lời.' },
  'holiday': {
    cites: [['nq28', 'Điều 2', 'Ngày 24 tháng 11 hằng năm là Ngày Văn hóa Việt Nam; người lao động được nghỉ làm việc và hưởng nguyên lương']],
    note: 'Ngày nghỉ lễ theo Điều 112 Bộ luật Lao động 2019 và Nghị quyết trên. Tết Âm lịch nghỉ 5 ngày và Quốc khánh 2 ngày: ngày cụ thể ngoài mùng 1–3, Giao thừa và 2/9 do Chính phủ công bố hằng năm, lịch này không đánh dấu.',
  },

  // ---------- Tiết khí ----------
  'terms.zhongqi': { cites: [['hanshu', 'phép nhuận', '朔不得中，是謂閏月']] },
  'terms.climate': { note: 'Tên và nghĩa tiết khí phản ánh khí hậu lưu vực Hoàng Hà, nơi đặt ra lịch; không mô tả đúng thời tiết Việt Nam.' },

  // ---------- Tâm pháp (đối đọc) ----------
  'tam.votam': { cites: [['xici1', 'ch. 10', '易，无思也，无為也，寂然不動，感而遂通天下之故']], note: 'Nguyên văn nói về bản thân Dịch, không phải về người hỏi.' },
  'tam.vonga': { cites: [['lunyu', '9.4', '子絕四：「毋意，毋必，毋固，毋我。」']], note: 'Lời nói về Khổng Tử, không riêng việc xem quẻ.' },
  'tam.khonggiu': { cites: [['xici2', 'ch. 8', '變動不居，周流六虛，上下无常，剛柔相易，不可為典要，唯變所適'], ['meng', 'lời quẻ', '初筮告，再三瀆，瀆則不告']] },
  'tam.amduong': { cites: [['xici2', 'ch. 5', '君子安而不忘危，存而不忘亡，治而不忘亂']] },
  'tam.hanh': { cites: [['xici2', 'ch. 5', '君子藏器於身，待時而動'], ['xunzi', 'đại lược', '善為易者不占']] },
  'tam.thanh': { cites: [['wenyan', 'Càn, hào 3', '修辭立其誠']] },
} satisfies Record<string, Claim>;

export type ClaimId = keyof typeof claims;
export const CLAIMS: Record<ClaimId, Claim> = claims;

/** Lời giải nghĩa tiết khí trong 《月令七十二候集解》, theo thứ tự TERMS (Lập xuân → Đại hàn). */
export const TERM_QUOTES: readonly string[] = [
  '立，建始也。五行之氣往者過來者續于此', '天一生水，春始屬木，然生木者必水也', '萬物出乎震，震為雷，故曰驚蟄', '分者，半也。此當九十日之半，故謂之分',
  '物至此時皆以潔齊而清明矣', '今又雨其穀于水也', '夏，假也。物至此時皆假大也', '小滿者，物至于此小得盈滿',
  '謂有芒之種穀可稼種矣', '萬物于此皆假大而至極也', '就熱之中，分為大小，月初為小，月中為大', '暑，熱也',
  '秋，揫也。物于此而揫斂也', '暑氣至此而止矣', '秋屬金，金色白，陰氣漸重，露凝而白也', '分者，半也。此當九十日之半，故謂之分',
  '露氣寒冷，將凝結也', '氣肅而凝露結為霜矣', '冬，終也，萬物收藏也', '雨下而為寒氣所薄，故凝而為雪',
  '大者，盛也。至此而雪盛矣', '終藏之氣至此而極也', '月初寒尚小，故云。月半則大矣', '月初寒尚小，故云。月半則大矣',
];
