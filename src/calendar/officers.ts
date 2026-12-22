// Thập nhị Kiến Trừ (十二建除): phép tính và dữ liệu truyền thống.
import type { Cite } from '../sources';
import { mod } from './sexagenary';

export type Activity = 'khaiTruong' | 'cuoiHoi' | 'dongTho' | 'xuatHanh' | 'nhapTrach' | 'kyKet' | 'anTang' | 'nhamChuc' | 'cauTai' | 'chuaBenh' | 'suaChua' | 'phaDo';

/**
 * Nguyên văn mục 「宜」 và 「忌」 của từng việc trong 《欽定協紀辨方書》 quyển 11 「用事」 (bản Tứ khố trên Wikisource).
 * Danh mục “nên / kỵ” của 12 Trực KHÔNG gõ tay: nó được rút ra từ chính các câu này (xem OFFICER_NAMES).
 */
export const ACTIVITY_RULES: Record<Activity, { vi: string; han: string; yi: string; ji: string }> = {
  khaiTruong: { vi: 'Khai trương', han: '開市', yi: '宜天願民日滿日成日開日五富', ji: '忌月破大耗平日收日閉日劫煞災煞月煞月刑月害月厭大時天吏小耗四耗四廢四窮五墓九空' },
  cuoiHoi: { vi: 'Cưới gả', han: '嫁娶', yi: '宜天徳月徳天徳合月徳合天赦天願三合天喜六合不將', ji: '忌月破平日收日閉日劫煞災煞月煞月刑月害月厭厭對大時天吏四廢四忌四窮五墓往亡八專亥日' },
  dongTho: { vi: 'Động thổ, xây dựng', han: '興造動土', yi: '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳三合開日', ji: '忌月建土府月破平日收日閉日劫煞災煞月煞月刑月厭大時天吏四廢五墓土符地囊土王用事後' },
  xuatHanh: { vi: 'Xuất hành', han: '行幸遣使（出行同）', yi: '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳王日驛馬天馬建日吉期天喜開日', ji: '忌月破平日收日閉日劫煞災煞月煞月刑月厭大時天吏天賊四廢五墓往亡巳日' },
  nhapTrach: { vi: 'Nhập trạch', han: '般移（移徙同）', yi: '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳民日驛馬天馬成日開日', ji: '忌月破平日收日閉日劫煞災煞月煞月刑月厭大時天吏四廢五墓歸忌往亡' },
  kyKet: { vi: 'Ký kết', han: '立券交易', yi: '宜天願民日三合滿日六合五富五合', ji: '忌月破大耗平日收日劫煞災煞月煞月刑月害月厭大時天吏小耗四耗四廢四窮五墓九空五離' },
  anTang: { vi: 'An táng', han: '安葬', yi: '宜天徳月徳天徳合月徳合天赦天願六合鳴吠', ji: '忌月建月破平日收日劫煞災煞月煞月刑月害月厭四廢四忌四窮五墓復日重日' },
  nhamChuc: { vi: 'Nhậm chức', han: '上官赴任', yi: '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳王日官日守日相日臨日建日吉期天喜開日', ji: '忌月破平日收日滿日閉日劫煞災煞月煞月刑月厭大時天吏四廢五墓往亡' },
  cauTai: { vi: 'Nhập tiền, thu nợ', han: '納財', yi: '宜母倉天願月恩四相時徳民日三合滿日收日六合五富天倉', ji: '忌月破大耗平日劫煞災煞月煞月刑月害月厭大時天吏小耗四耗四廢四窮九空' },
  chuaBenh: { vi: 'Chữa bệnh', han: '求醫療病', yi: '宜天徳月徳天徳合月徳合天赦月恩四相時徳天后除日破日天醫開日解神除神', ji: '忌月建平日死神收日滿日閉日劫煞災煞月煞月刑月害月厭大時遊禍天吏死氣四廢五墓往亡未日' },
  suaChua: { vi: 'Sửa chữa nhà', han: '修宮室', yi: '宜月恩四相時徳三合福徳開日', ji: '忌月建土府月破平日收日閉日劫煞災煞月煞月刑月厭大時天吏四廢五墓土符地囊土王用事後' },
  phaDo: { vi: 'Phá dỡ', han: '破屋壞垣', yi: '宜月破', ji: '忌月建土府劫煞災煞月煞月刑月厭土符地囊土王用事後' },
};

export const ACTIVITIES = Object.fromEntries(Object.entries(ACTIVITY_RULES).map(([id, r]) => [id, r.vi])) as Record<Activity, string>;
/** Các việc người dùng có thể chọn trong bộ chọn ngày. */
export const PICKABLE: Activity[] = ['khaiTruong', 'cuoiHoi', 'dongTho', 'xuatHanh', 'nhapTrach', 'kyKet', 'anTang', 'nhamChuc'];

/**
 * Các tên mà quyển 11 dùng để chỉ ngày của mỗi Trực, theo 「建除同位異名」 ở quyển 4: 建(兵福 小時 土府) 除(吉期 兵寶)
 * 滿(福徳 天巫 天狗) 平(死神) 定(時隂 官符 死氣) 執(枝徳 小耗) 破(大耗) 成(天醫 天喜) 開(時陽 生氣) 閉(血支).
 * Thêm: 月建/月破 = ngày Kiến/Phá; 三合 = ngày Định và Thành (「三合即成定日」, quyển 10).
 */
export const OFFICER_NAMES: readonly (readonly string[])[] = [
  ['建日', '月建', '土府'], ['除日', '吉期'], ['滿日', '福徳'], ['平日', '死神'], ['定日', '時隂', '死氣', '三合'], ['執日', '小耗'],
  ['破日', '月破', '大耗'], ['危日'], ['成日', '天喜', '天醫', '三合'], ['收日'], ['開日', '生氣'], ['閉日'],
];

export interface Officer {
  idx: number; vi: string; han: string;
  nen: Activity[]; ky: Activity[];
  summary: string;
  /** Câu trong 《協紀辨方書》 quyển 4 mà `summary` diễn lại. */
  quote: string;
  /** Việc ngoài danh sách chọn mà quyển 10 ghi là nên làm ở Trực này (nếu cần để Trực không trống). */
  also?: { vi: string; quote: string };
}

/** Quyển 10 ghi thêm mà bảng 用事 ở quyển 11 không lặp lại: ngày Khai kỵ chôn cất. */
const EXTRA_KY: Partial<Record<number, { a: Activity; quote: string }>> = {
  10: { a: 'anTang', quote: '忌伐木畋獵取魚破土安葬啓攢' },
};
const ALSO: Partial<Record<number, { vi: string; quote: string }>> = {
  3: { vi: 'sửa tường, san đường', quote: '宜修飾垣墻平治道塗' },
  4: { vi: 'làm lễ đội mũ (quán lễ)', quote: '宜冠帶' },
  5: { vi: 'bắt giữ, săn bắt', quote: '宜捕捉' },
  7: { vi: 'kê giường; vỗ yên biên giới, luyện binh', quote: '宜安撫邊境選將訓兵安牀' },
  11: { vi: 'đắp đê, vá tường, lấp hố', quote: '宜築隄防補垣塞穴' },
};

const BASE: [string, string, string, string][] = [
  ['Kiến', '建', 'Đứng đầu, làm chủ khí của cả tháng.', '建者一月之主'],
  ['Trừ', '除', 'Trừ cái cũ, bày cái mới.', '建次為除，除舊布新'],
  ['Mãn', '滿', 'Đến ba là số đã cùng cực, nên đầy.', '三者數之極，故曰滿'],
  ['Bình', '平', 'Đầy quá thì gạt cho bằng.', '概滿則平，繼滿故必以平也'],
  ['Định', '定', 'Đã bằng thì định; ngày này cũng tam hợp với tháng.', '建前四位則三合，合亦定也'],
  ['Chấp', '執', 'Giữ lấy điều đã định.', '執者，守其成也'],
  ['Phá', '破', 'Không gì thành mà không hỏng; đây là ngày xung với tháng.', '物無成而不毁，故繼之以破'],
  ['Nguy', '危', 'Đã phá thì lòng biết sợ nguy.', '既破而心知危'],
  ['Thành', '成', 'Đủ ba chỗ tam hợp nên thành.', '繼危者成，何以成？建三合備也'],
  ['Thu', '收', 'Đã thành thì phải thu về.', '既成必收'],
  ['Khai', '開', 'Thu rồi lại mở: sinh khí mới.', '故開為生氣也'],
  ['Bế', '閉', 'Mở rồi phải đóng: có đóng kín thì vật mới sinh được.', '不閉則所謂發天地之房而物不能以生，故受之以閉'],
];

const named = (text: string, officer: number): boolean => OFFICER_NAMES[officer].some((n) => text.includes(n));
const IDS = Object.keys(ACTIVITY_RULES) as Activity[];

export const OFFICERS: Officer[] = BASE.map(([vi, han, summary, quote], idx) => ({
  idx, vi, han, summary, quote, also: ALSO[idx],
  nen: IDS.filter((a) => named(ACTIVITY_RULES[a].yi, idx)),
  ky: IDS.filter((a) => named(ACTIVITY_RULES[a].ji, idx) || EXTRA_KY[idx]?.a === a),
}));

/** Trích dẫn cho một Trực: câu giải tên Trực rồi từng câu 宜 / 忌 có nhắc Trực đó. */
export function officerCites(o: Officer): Cite[] {
  const extra = EXTRA_KY[o.idx];
  return [
    ['xieji4', `${o.vi}, lời án`, o.quote],
    ...o.nen.map((a): Cite => ['xieji11', `${ACTIVITY_RULES[a].vi}, phần nên`, ACTIVITY_RULES[a].yi]),
    ...o.ky.filter((a) => a !== extra?.a).map((a): Cite => ['xieji11', `${ACTIVITY_RULES[a].vi}, phần kỵ`, ACTIVITY_RULES[a].ji]),
    ...(extra ? [['xieji10', `ngày ${o.vi}`, extra.quote] as Cite] : []),
    ...(o.also ? [['xieji10', `ngày ${o.vi}`, o.also.quote] as Cite] : []),
  ];
}

export interface OfficerCalc {
  index: number;
  officer: Officer;
  dayBranch: number;
  monthBranch: number;
  raw: number;
  formula: string;
}

/** officerIndex = (dayBranchIndex − monthBranchIndex + 12) mod 12, chi tháng lấy theo tiết khí. */
export function officerOf(dayBranch: number, monthBranch: number): OfficerCalc {
  const raw = dayBranch - monthBranch + 12;
  const index = mod(raw, 12);
  return { index, officer: OFFICERS[index], dayBranch, monthBranch, raw, formula: `(${dayBranch} − ${monthBranch} + 12) mod 12 = ${raw} mod 12 = ${index}` };
}
