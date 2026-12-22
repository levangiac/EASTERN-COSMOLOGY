// CĂN CỨ của mọi lời diễn giải và bước tính trong chương Tử Vi: [sách, vị trí, nguyên văn].
// Trích nguyên văn, kể cả lỗi chép và chữ giản–phồn lẫn lộn của bản điện tử. Sửa lời ở tuvi-text.ts thì phải kiểm lại trích dẫn ở đây.
import type { PalaceId } from './tuvi';

export type BookId = 'toanthu' | 'tonghop' | 'tanbien';
export type Cite = readonly [book: BookId, at: string, quote: string];

export const BOOKS: Record<BookId, { short: string; full: string; url?: string }> = {
  toanthu: { short: 'Toàn Thư', full: 'Tử Vi Đẩu Số Toàn Thư, quyển 1–2 (tương truyền của Trần Đoàn; bài tựa đề tên La Hồng Tiên, niên hiệu Gia Tĩnh Canh Tuất, 1550). Đọc theo bản gõ trên Wikisource tiếng Trung, có lỗi chép.', url: 'https://zh.wikisource.org/wiki/紫微斗數全書' },
  tonghop: { short: 'Tổng Hợp', full: 'Nguyễn Phát Lộc, Tử Vi Tổng Hợp (1974). Số trang theo bản điện tử dantocking.com, không phải bản in gốc.' },
  tanbien: { short: 'Tân Biên', full: 'Vân Đằng Thái Thứ Lang, Tử Vi Đẩu Số Tân Biên, Sài Gòn, Tín Đức Thư Xã (bản quét).' },
};

/** Theo id sao. Cặp sao được sách luận chung thì dùng chung trích dẫn. */
export const STAR_SOURCE: Record<string, readonly Cite[]> = {
  tuvi: [['toanthu', 'q.1, Chư tinh vấn đáp luận', '乃中天之尊星為帝座'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '諸宮降福能消百惡'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '無輔弼同行則為孤君'], ['toanthu', 'q.2, mục cung Mệnh', '紫微土，南北斗化帝座，为官禄主']],
  thienco: [['toanthu', 'q.1, Chư tinh vấn đáp luận', '天機屬木，南斗第三益算之善星也。後化氣曰善'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '有靈機應變之志。淵魚察見，作事有方'], ['toanthu', 'q.2, mục cung Mệnh', '为兄弟主'], ['toanthu', 'q.2, mục cung Mệnh', '性急心慈，机谋多变']],
  thaiduong: [['toanthu', 'q.1, Chư tinh vấn đáp luận', '太陽星屬火，日之精也'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '在數主人有貴氣'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '男作父星，女為夫主'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '主人忠鯁，不較是非'], ['toanthu', 'q.2, mục cung Mệnh', '心慈面紫色，好济施'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '諸吉集則降禎祥，處黑星則勞心費力']],
  vukhuc: [['toanthu', 'q.1, Chư tinh vấn đáp luận', '屬金，乃財帛宮主'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '性剛果決，有喜有怒，可福可災']],
  thiendong: [['toanthu', 'q.1, Chư tinh vấn đáp luận', '天同星屬水'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '為福德宮之主宰'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '主為人謙遜，稟性溫和。必慈鯁直，文墨精通'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '不忌七殺相侵，不畏諸凶同度']],
  liemtrinh: [['toanthu', 'q.1, Chư tinh vấn đáp luận', '廉貞屬火'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '在數司權令'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '故曰化囚為殺'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '在身命為次桃花'], ['toanthu', 'q.1, Hình tính phú', '為人性暴，好忿好爭'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '逢帝座執威權'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '限逢巨門於陷地，則是非起於官司'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '遇白虎則刑杖難逃']],
  thienphu: [['toanthu', 'q.1, Chư tinh vấn đáp luận', '天府屬土，南斗主令第一星也'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '天府為祿庫'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '天府乃南斗延壽解厄之星'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '在數則職掌財帛、田宅、衣祿之神。為帝之佐貳'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '主人相貌清奇，稟性溫良端雅']],
  thaiam: [['toanthu', 'q.1, Chư tinh vấn đáp luận', '太陰乃水之精，為田宅主，化富'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '其為人也聰明俊秀，其稟性也端雅純祥'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '男為妻宿，又作母星'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '有輝為福，失陷必凶']],
  thamlang: [['toanthu', 'q.1, Chư tinh vấn đáp luận', '屬水，化氣為桃花'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '乃主禍福之神'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '其氣屬木，體屬水'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '在數則樂為放蕩之事。遇吉則主富貴，遇凶則主虛浮'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '性剛猛威，機深謀遠'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '作巧成拙']],
  cumon: [['toanthu', 'q.1, Chư tinh vấn đáp luận', '巨門屬水、金'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '化氣為暗'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '在數則掌執是非，主於暗昧，疑是多非'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '逢祿存則解其厄'], ['toanthu', 'q.1, Hình tính phú', '巨門乃是非之曜，在廟敦厚溫良']],
  thientuong: [['toanthu', 'q.1, Chư tinh vấn đáp luận', '天相屬水，南斗第五星也。為司爵之宿，為福善，化氣曰印'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '佐帝之位'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '言語誠實，事不虛偽。見人難，有惻隱之心；見人惡，抱不平之氣'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '不隨惡而變志，不因殺而改移']],
  thienluong: [['toanthu', 'q.1, Chư tinh vấn đáp luận', '天梁屬土，南斗第二星也。司壽化氣為蔭為福壽'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '乃父母之主命化暴戾為祥和'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '性情磊落'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '厚重溫謙，循直無私。臨事果決']],
  thatsat: [['toanthu', 'q.1, Chư tinh vấn đáp luận', '屬火、金。乃斗中之上將，實成敗之孤辰'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '在斗司斗柄，主於風憲'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '主於身定歷艱辛'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '遇紫微則化權降福，遇火鈴則長其殺威'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '守身命作事進退，喜怒不常']],
  phaquan: [['toanthu', 'q.1, Chư tinh vấn đáp luận', '破軍屬水，北斗第七星也'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '在數為耗星，故化氣曰耗'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '主人暴凶狡詐，其性奸猾，與人寡合'], ['toanthu', 'q.1, Hình tính phú', '好行驚險'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '惟天梁可制其惡，天祿可解其狂']],
  taphu: [['toanthu', 'q.1, Chư tinh vấn đáp luận', '左辅帝极主宰之星，守身命诸宫降福。主人形貌敦厚慷慨风流'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '紫府禄权若得三合冲照，主文武大贵。火忌冲破，虽富贵不久'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '左辅原属土']],
  huubat: [['toanthu', 'q.1, Chư tinh vấn đáp luận', '右弼帝极主宰之星，守身命文墨精通'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '右弼水为根'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '女人贤良有志'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '羊陀火忌冲破，下局断之']],
  vanxuong: [['toanthu', 'q.1, Chư tinh vấn đáp luận', '文昌主科甲，守身命主人幽閑儒雅，清秀魁梧，博文廣記，機變異常']],
  vankhuc: [['toanthu', 'q.1, Chư tinh vấn đáp luận', '文曲属水，北斗第四星也，主科甲文车之宿'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '聪明博学'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '单居身命，吏逢凶曜，亦作无名舌辩之徒'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '诈伪莫逃']],
  thienkhoi: [['toanthu', 'q.1, Chư tinh vấn đáp luận', '魁钺斗中司科之星，入命坐贵向贵'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '二星又为上界和合之神'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '若遇大难，必得贵人成就扶助'], ['toanthu', 'q.1, Hình tính phú', '天魁天鉞具足威儀']],
  thienviet: [['toanthu', 'q.1, Chư tinh vấn đáp luận', '魁钺斗中司科之星，入命坐贵向贵'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '二星又为上界和合之神'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '若遇大难，必得贵人成就扶助'], ['toanthu', 'q.1, Hình tính phú', '天魁天鉞具足威儀']],
  kinhduong: [['toanthu', 'q.1, Chư tinh vấn đáp luận', '擎羊北斗之助星。守身命性粗行暴，孤单，视亲为疏，翻恩为怨'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '入庙性刚果决，机谋好勇，主权贵'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '羊化气曰刑，陀化气曰忌']],
  dala: [['toanthu', 'q.1, Chư tinh vấn đáp luận', '陀罗北斗之助星。守身命心行不正，暗泪长流，性刚威猛，作事进退。横成横破，飘荡不定'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '居疾厄，暗疾缠绵'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '羊化气曰刑，陀化气曰忌']],
  hoatinh: [['toanthu', 'q.1, Chư tinh vấn đáp luận', '火星乃南斗浮星也'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '火星大杀将，南斗号杀神'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '性气亦沉毒，刚强出众人'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '若得贪狼会，旺地贵无伦']],
  linhtinh: [['toanthu', 'q.1, Chư tinh vấn đáp luận', '大杀铃星将，南斗为从神'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '性格亦沉吟，形貌多异类，威势有声名'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '若与贪狼会，指日立边庭，庙地财官贵，陷地主孤贫']],
  diakhong: [['toanthu', 'q.1, Chư tinh vấn đáp luận', '大抵二星俱不宜见，定主破财'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '劫空为害最愁人，才智英雄误一身'], ['toanthu', 'q.2, khẩu quyết Thiên Không, Địa Kiếp', '亥上起子顺安劫，逆向便是天空乡']],
  diakiep: [['toanthu', 'q.1, Chư tinh vấn đáp luận', '大抵二星俱不宜见，定主破财'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '劫空为害最愁人，才智英雄误一身'], ['toanthu', 'q.2, khẩu quyết Thiên Không, Địa Kiếp', '亥上起子顺安劫，逆向便是天空乡']],
  thienhinh: [['toanthu', 'q.1, Chư tinh vấn đáp luận', '天刑守命身，不为僧道定主孤刑'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '官事牢狱失财，入庙则吉'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '昌曲吉星来凑合，定然献策到王庭'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '刑居寅上并酉戌，更临卯位自光明，必遇文星成大业，掌握边疆百万兵']],
  thienrieu: [['toanthu', 'q.1, Chư tinh vấn đáp luận', '天姚守身命，心性阴毒，多疑恐、善颜色、风流多婢、主淫。入庙旺主富贵多奴，居亥有学识。会恶星破家败产，因色犯刑']],
  thieny: [['tonghop', 'tr. 234', 'Người có Thiên Y có tính sạch sẽ, vệ sinh và có năng khiếu về thuốc men'], ['tonghop', 'tr. 234', 'Thiên y chỉ thuốc men']],
  thienkhoc: [['toanthu', 'q.1, Chư tinh vấn đáp luận', '哭虚为恶曜，临命最非常'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '六亲多不足，烦恼过时光。东谋西不就，心事匆忙忙。丑卯申宫吉，遇禄名显扬']],
  thienhu: [['toanthu', 'q.1, Chư tinh vấn đáp luận', '哭虚为恶曜，临命最非常'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '六亲多不足，烦恼过时光。东谋西不就，心事匆忙忙。丑卯申宫吉，遇禄名显扬']],
  longtri: [['tonghop', 'tr. 250', 'Long Phượng là hai sao tốt một cách tổng quát (đẹp về nhan sắc, hay về văn học nghệ thuật'], ['tonghop', 'tr. 178', 'Bằng cấp của hai sao này rất cao']],
  phuongcac: [['tonghop', 'tr. 250', 'Long Phượng là hai sao tốt một cách tổng quát (đẹp về nhan sắc, hay về văn học nghệ thuật'], ['tonghop', 'tr. 178', 'Bằng cấp của hai sao này rất cao']],
  cothan: [['tonghop', 'tr. 172', '3 sao này hướng nội. Chỉ sự tự ái ngầm'], ['tonghop', 'tr. 173', 'không dung hợp được với bạn bè, nặng về mình, ít chiều chuộng, ít giao thiệp'], ['tonghop', 'tr. 173', '3 sao này hà tiện, tiêu xài kỹ lưỡng']],
  quatu: [['tonghop', 'tr. 172', '3 sao này hướng nội. Chỉ sự tự ái ngầm'], ['tonghop', 'tr. 173', 'không dung hợp được với bạn bè, nặng về mình, ít chiều chuộng, ít giao thiệp'], ['tonghop', 'tr. 173', '3 sao này hà tiện, tiêu xài kỹ lưỡng']],
  tamthai: [['tonghop', 'tr. 250', 'thường chỉ sự hanh thông về tiền bạc, sự may mắn trong việc tạo sản'], ['tonghop', 'tr. 250', 'Thai Tọa thiếu óc đầu tư, đầu cơ, trục lợi của con buôn']],
  battoa: [['tonghop', 'tr. 250', 'thường chỉ sự hanh thông về tiền bạc, sự may mắn trong việc tạo sản'], ['tonghop', 'tr. 250', 'Thai Tọa thiếu óc đầu tư, đầu cơ, trục lợi của con buôn']],
  anquang: [['tonghop', 'tr. 179', 'đều có nghĩa hên may, được giúp đỡ, được phù hộ'], ['tonghop', 'tr. 235', 'Ân Quang, Thiên Quý chỉ cái phúc do Trời an cho']],
  thienquy: [['tonghop', 'tr. 179', 'đều có nghĩa hên may, được giúp đỡ, được phù hộ'], ['tonghop', 'tr. 235', 'Ân Quang, Thiên Quý chỉ cái phúc do Trời an cho']],
  locton: [['toanthu', 'q.1, Chư tinh vấn đáp luận', '禄存北斗第三星，真人之宿，主人贵爵，掌人寿基'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '十二宫中惟身命、田宅、财帛为要，主富'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '守身命主人慈厚信直，通文济楚'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '大抵此星诸宫降福消灾'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '若独守命而无吉化，乃看财奴耳'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '最嫌落于陷空不能为福']],
  thienma: [['toanthu', 'q.1, Chư tinh vấn đáp luận', '如身命临之谓之驿马'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '诸宫各有制化'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '如与禄存同宫，谓之禄马交驰'], ['toanthu', 'q.1, Chư tinh vấn đáp luận', '逢空亡谓之死马、亡马'], ['toanthu', 'q.1, Thái Vi phú', '祿馬最喜交馳']],
  hongloan: [['tonghop', 'tr. 357', 'Những sao tình duyên'], ['tonghop', 'tr. 368', 'có khi có nghĩa là có nhan sắc và có duyên'], ['tonghop', 'tr. 187', 'nhất là Hồng Loan có nghĩa hoa tay']],
  thienhi: [['tonghop', 'tr. 357', 'Thiên hỷ, Hỷ thần'], ['tonghop', 'tr. 357', 'đều có nghĩa hỷ tín khi đi chung với sao tình duyên hay sao cưới hỏi']],
};

/** Mười hai cung: định nghĩa tiếng Việt (Tổng Hợp tr. 23) và một câu trong mục cung tương ứng của 全書. */
export const PALACE_SOURCE: Record<PalaceId, readonly Cite[]> = {
  menh: [['tonghop', 'tr. 23', 'Cung Mệnh noí lên tâm tính, trí tuệ, tình cảm, sở thích, sở ố, tóm lại nội tâm con người'], ['toanthu', 'q.1, Trùng bổ Đẩu số cấu suất', '大概以身命為禍福之柄'], ['toanthu', 'q.2, mục cung Mệnh', '紫微面紫色或白青，腰背肥满']],
  huynhde: [['tonghop', 'tr. 23', 'Cung Bào nói lên tình trạng của anh chị em trong gia đình'], ['toanthu', 'q.2, mục 2: Huynh Đệ', '天机庙旺有二人，与巨门同二人，陷地，相背不一心']],
  phuthe: [['tonghop', 'tr. 23', 'Cung Phu hay Thê nói lên tình trạng gia đạo, hạnh phúc, vợ chồng, đặc tính và sự nghiệp của người hôn phối'], ['toanthu', 'q.2, mục 3: Thê Thiếp', '紫微晚聘谐老性刚']],
  tutuc: [['tonghop', 'tr. 23', 'Cung Tử Tức nói lên tình trạng con cái trong hay ngoài gia đình'], ['toanthu', 'q.2, mục 4: Tử Nữ', '凡看子女先看本宫星宿主有几子']],
  taibach: [['tonghop', 'tr. 23', 'Cung Tài Bạch nói lên tình trạng tài chánh của mình, sinh hoạt vật chất của gia đình'], ['toanthu', 'q.2, mục 5: Tài Bạch', '天机劳心费力生财，巨门同闹中求取']],
  tatach: [['tonghop', 'tr. 23', 'Cung Tật Ách nói lên tình trạng sức khỏe vật chất và tinh thần cùng những tai hoạ bệnh tật đi kèm theo'], ['toanthu', 'q.2, mục 6: Tật Ách', '先看命宫星曜落陷加羊陀火铃空劫化忌守照如何，又看疾厄宫星曜善恶庙旺落陷如何断之']],
  thiendi: [['tonghop', 'tr. 23', 'Cung Thiên Di noí lên hoàn cảnh, thời thế mà mình đang sống, liên hệ giữa con người và xã hội'], ['toanthu', 'q.2, mục 7: Thiên Di', '紫微同左右出外贵人扶持发福']],
  nobo: [['tonghop', 'tr. 23', 'một số người có liên hệ mật thiết như nhân tình, bạn bè, người thuộc quyền tôi tớ'], ['toanthu', 'q.2, mục 8: Nô Bộc', '天机入庙得力，陷空怨主']],
  quanloc: [['tonghop', 'tr. 23', 'Cung Quan Lộc noí lên nghề nghiệp, khả năng chuyên môn, sở thích, nguyện vọng con người'], ['toanthu', 'q.2, mục 9: Quan Lộc', '太阳入庙文武为良']],
  dientrach: [['tonghop', 'tr. 23', 'Cung Điền Trạch noí lên tình trạng nhà cửa, ruộng vườn, khung cảnh vật chất của sinh hoạt'], ['toanthu', 'q.2, mục 10: Điền Trạch', '武曲单居旺地，得祖父大业']],
  phucduc: [['tonghop', 'tr. 23', 'Cung Phúc Đức nói lên tình trạng của tiền kiếp, của dòng họ'], ['toanthu', 'q.2, mục 11: Phúc Đức', '紫微福厚享福安乐'], ['toanthu', 'q.2, mục 11: Phúc Đức', '天机先劳后逸']],
  phumau: [['tonghop', 'tr. 23', 'Cung Phụ Mẫu nói lên tình trạng của cha mẹ, tương quan giữa mình và cha mẹ'], ['toanthu', 'q.2, mục 12: Phụ Mẫu', '凡看父母以太阳星为父，太阴星为母']],
};

/** Theo nhãn bước tính. Mảng rỗng: bước thiên văn, không dựa vào cổ thư. */
export const STEP_SOURCE: Record<string, readonly Cite[]> = {
  'Âm lịch': [],
  'Giờ sinh': [['tanbien', 'giờ Tý', 'từ 23 giờ (ngày hôm trước) đến 1 giờ']],
  'An Mệnh': [['toanthu', 'q.2, phép an Thân, Mệnh', '大抵人命俱从寅上起正月，顺数至本生月止，又自人生月起子时逆至本生时安命，顺至本生时安身']],
  'An Thân': [['toanthu', 'q.2, phép an Thân, Mệnh', '大抵人命俱从寅上起正月，顺数至本生月止，又自人生月起子时逆至本生时安命，顺至本生时安身']],
  'Can của cung Mệnh': [['toanthu', 'q.2, phép khởi từ Dần theo ngũ hành', '甲己之岁起丙寅，乙庚之岁起戊寅，丙辛之岁起庚寅，丁壬之岁起壬寅，戊癸之岁起甲寅']],
  'Cục': [['toanthu', 'q.2, phép an Thân, Mệnh', '起甲己之年丙为首，是丙寅丁卯炉中火，却去火局'], ['toanthu', 'q.2, bài ca nạp âm sáu mươi Giáp Tý', '甲子乙丑海中金，丙寅丁卯炉中火']],
  'An Tử Vi': [['toanthu', 'q.2, phép an Thân, Mệnh; công thức của ứng dụng khớp 148/148 ô đọc được trong năm bảng an Tử Vi', '却去火局寻某日生期起紫微帝王']],
  'An Thiên Phủ': [['toanthu', 'q.2, đồ an Thiên Phủ', '天府惟寅申二宫紫府同宫，余宫俱各填协作对如紫居丑则府居卯矣']],
};
