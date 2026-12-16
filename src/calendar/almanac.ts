// Bộ máy tra lịch: tách bạch phần TÍNH TOÁN LỊCH PHÁP (kiểm chứng được) và phần DIỄN GIẢI TRUYỀN THỐNG.
import { addDays, jdnOf, utcMsFromJd, vnLocal, weekdayOf, WEEKDAYS, type CivilDate } from './jdn';
import { ACTIVITIES, OFFICERS, officerOf, type Activity, type OfficerCalc } from './officers';
import { findRelations, chiId, type Found } from './relations';
import { BRANCHES, dayPillar, hourPillarAt, monthPillar, yearPillar, type Pillar } from './sexagenary';
import { dayGod, hourGods, lunarMonthBranch, type DayGod, type HourGod } from './hoangdao';
import { newMoonJD, solarToLunarVN, type VnLunar } from './lunar-vn';
import { huongXuatHanh, kyNgay, leOf, napAmOf, tuOf, xungNgay, type KyNgay, type Le, type Tu, type XungNgay } from './ngay';
import { baziYearOf, minutesFromMidnight, monthOfDate, termOnDate, type MonthInfo, type TermInstant } from './terms';

export interface AlmanacInput extends CivilDate { h?: number; birthYear?: number; activity?: Activity }

// ---------- ngày so với tuổi (chỉ xét Chi ngày ↔ Chi năm sinh) ----------
/** hop = hợp tuổi; ky = nên tránh; lan = vừa hợp vừa kỵ; binh = không hợp, không kỵ. */
export type AgeLevel = 'hop' | 'ky' | 'lan' | 'binh';
export type AgeTagKind = 'luchop' | 'tamhop' | 'xung' | 'hinh' | 'tuhinh' | 'hai' | 'pha';
export interface AgeTag {
  kind: AgeTagKind;
  /** chữ ngắn để đặt lên ô lịch / nút ngày */
  short: string;
  /** câu giải thích bằng lời thường */
  text: string;
}
export interface AgeVerdict { level: AgeLevel; tags: AgeTag[]; /** nhãn mức gọn, vd "Hợp tuổi" */ label: string; /** một câu tóm ý cho người dùng */ summary: string }

/** Thứ tự nặng → nhẹ của các quan hệ kỵ (xung nặng nhất, phá nhẹ nhất), theo ghi chú trong relations.ts. */
const KY_ORDER: AgeTagKind[] = ['xung', 'hinh', 'tuhinh', 'hai', 'pha'];

/**
 * Chấm một ngày theo tuổi: so Chi ngày với Chi năm sinh.
 * Tính là HỢP: Lục hợp, và hai Chi cùng một bộ Tam hợp (cách xem tuổi thông dụng ở Việt Nam).
 * Tính là KỴ: Lục xung, Tam hình (cả từng cặp trong bộ ba), Tự hình, Lục hại, Lục phá.
 * Không dùng: Tam hội, sinh/khắc ngũ hành (không làm ngày tốt hay xấu theo tuổi).
 */
export function ageVerdict(dayBranch: number, ageBranch: number): AgeVerdict {
  const D = BRANCHES[dayBranch].name, A = BRANCHES[ageBranch].name;
  const found = findRelations(dayBranch === ageBranch ? [chiId(ageBranch)] : [chiId(dayBranch), chiId(ageBranch)]);
  const set = (f: Found) => f.instance.members.map((m) => BRANCHES[Number(m.split(':')[1])].name).join(' – ');
  const tags: AgeTag[] = [];
  for (const f of found) {
    switch (f.type.kind) {
      case 'hop': tags.push({ kind: 'luchop', short: 'Hợp', text: `Ngày ${D} và tuổi ${A} là một cặp Lục hợp.` }); break;
      case 'tamhop': tags.push({ kind: 'tamhop', short: 'Hợp', text: `Ngày ${D} và tuổi ${A} cùng bộ Tam hợp ${set(f)} (cục ${f.instance.result}).` }); break;
      case 'xung': tags.push({ kind: 'xung', short: 'Xung', text: `Ngày ${D} đối xung với tuổi ${A} (Lục xung): mức kỵ nặng nhất.` }); break;
      case 'hinh': tags.push({ kind: 'hinh', short: 'Hình', text: `Ngày ${D} và tuổi ${A} thuộc bộ Tam hình ${set(f)} (${f.instance.label?.toLowerCase()}).` }); break;
      case 'tuhinh': tags.push({ kind: 'tuhinh', short: 'Hình', text: `Ngày ${D} trùng Chi tuổi, mà ${A} là Chi "tự hình".` }); break;
      case 'hai': tags.push({ kind: 'hai', short: 'Hại', text: `Ngày ${D} và tuổi ${A} là một cặp Lục hại: thường coi nhẹ hơn xung.` }); break;
      case 'pha': tags.push({ kind: 'pha', short: 'Phá', text: `Ngày ${D} và tuổi ${A} là một cặp Lục phá: thường coi là mức kỵ nhẹ nhất.` }); break;
      default: break;
    }
  }
  const good = tags.filter((t) => t.kind === 'luchop' || t.kind === 'tamhop');
  const bad = tags.filter((t) => KY_ORDER.includes(t.kind)).sort((a, b) => KY_ORDER.indexOf(a.kind) - KY_ORDER.indexOf(b.kind));
  const ordered = [...good, ...bad];
  if (good.length && bad.length) return { level: 'lan', tags: ordered, label: `Vừa hợp vừa ${bad[0].short.toLowerCase()}`, summary: `Ngày này vừa hợp vừa kỵ với tuổi ${A}. Các sách cân nhắc khác nhau; nếu chọn được ngày khác thì nên chọn ngày khác.` };
  if (good.length) return { level: 'hop', tags: ordered, label: 'Hợp tuổi', summary: `Truyền thống xem là ngày thuận với người tuổi ${A}.` };
  if (bad.length) return { level: 'ky', tags: ordered, label: `Kỵ tuổi (${bad[0].short.toLowerCase()})`, summary: `Truyền thống xem là ngày không hợp với người tuổi ${A}; nên tránh làm việc lớn.` };
  return { level: 'binh', tags: [], label: 'Bình thường', summary: `Ngày ${D} không hợp cũng không kỵ với tuổi ${A}.` };
}

export interface AlmanacResult {
  input: AlmanacInput;
  verified: {
    jdn: number; weekday: string;
    lunar: VnLunar;
    baziYear: number;
    year: Pillar; month: Pillar; day: Pillar; hour: Pillar | null;
    month_: MonthInfo;
    termToday: TermInstant | undefined;
    officer: OfficerCalc;
    warnings: string[];
  };
  traditional: {
    officerNote: string;
    activity: { id: Activity; label: string; verdict: 'nen' | 'ky' | 'neutral' } | null;
    nen: string[]; ky: string[];
    birth: { branch: string; relations: Found[]; verdict: AgeVerdict } | null;
    dayVsMonth: Found[];
    /** Thần trực ngày (Hoàng đạo/Hắc đạo), mốc là Chi tháng ÂM LỊCH (bảng dân gian VN). */
    hoangDao: DayGod & {
      lunarMonth: number; leap: boolean;
      /** Cùng phép tính nhưng mốc là Chi tháng tiết khí (月建, 協紀辨方書); chỉ khác khi tháng âm và tháng tiết lệch nhau. */
      byTerm: DayGod;
    };
    hours: HourGod[];
    xung: XungNgay;
    /** Tuổi người xem so với ngày (cần năm sinh): có trong danh sách tuổi xung, có Chi đối xung, có bị thiên khắc địa xung. */
    birthXung: { list: boolean; chi: boolean; heavy: boolean } | null;
    tu: Tu;
    napAm: { name: string; el: string };
    kyDays: KyNgay[];
    huong: { hyThan: string; taiThan: string };
    le: Le[];
  };
}

export function almanac(inp: AlmanacInput): AlmanacResult {
  const jdn = jdnOf(inp.y, inp.m, inp.d);
  const month_ = monthOfDate(inp);
  const baziYear = baziYearOf(inp);
  const year = yearPillar(baziYear);
  const month = monthPillar(year.stem.idx, month_.branch);
  const day = dayPillar(inp.y, inp.m, inp.d);
  const hour = inp.h === undefined ? null : hourPillarAt(day.stem.idx, inp.h);
  const officer = officerOf(day.branch.idx, month_.branch);
  const termToday = termOnDate(inp);

  const warnings: string[] = [];
  if (termToday) {
    const mins = minutesFromMidnight(termToday);
    warnings.push(`Hôm nay có tiết khí ${termToday.def.vi} lúc ${String(termToday.vn.hh).padStart(2, '0')}:${String(termToday.vn.mm).padStart(2, '0')} (giờ VN).`
      + (termToday.def.kind === 'tiet' ? ` Tháng tiết khí đổi sang tháng ${BRANCHES[month_.branch].name} ngay từ đầu ngày này (quy ước lịch thông dụng); vì vậy Trực của hôm nay lặp lại Trực của hôm trước.` : ''));
    if (mins < 5) warnings.push(`Tiết khí rơi sát nửa đêm (cách ${mins} phút): kết quả phụ thuộc độ chính xác thiên văn (sai số ước tính < 1 phút nhưng chưa kiểm chứng độc lập cho mọi năm).`);
  }
  const lun = solarToLunarVN(inp.y, inp.m, inp.d);
  const nmWarn = newMoonNearMidnight(jdn);
  if (nmWarn) warnings.push(nmWarn);
  if (inp.h === 23) warnings.push('Giờ Tý 23h–24h ("Tý muộn", 夜子時): trụ ngày giữ ngày dương hiện tại, Can giờ lấy theo ngày hôm sau (nối tiếp vòng 60). Phái đổi ngày từ 23h thì chuyển cả trụ ngày sang hôm sau.');

  const o = OFFICERS[officer.index];
  const verdict = (a: Activity): 'nen' | 'ky' | 'neutral' => (o.nen.includes(a) ? 'nen' : o.ky.includes(a) ? 'ky' : 'neutral');
  const birth = inp.birthYear
    ? (() => { const b = ((inp.birthYear - 4) % 12 + 12) % 12; return { branch: BRANCHES[b].name, relations: findRelations([chiId(day.branch.idx), chiId(b)]), verdict: ageVerdict(day.branch.idx, b) }; })()
    : null;

  const hoangDao = { ...dayGod(lunarMonthBranch(lun.month), day.branch.idx), lunarMonth: lun.month, leap: lun.leap, byTerm: dayGod(month_.branch, day.branch.idx) };
  const xung = xungNgay(day);
  const birthXung = inp.birthYear === undefined ? null
    : (() => {
      const s = ((inp.birthYear - 4) % 10 + 10) % 10, b = ((inp.birthYear - 4) % 12 + 12) % 12;
      const hit = (p: Pillar) => p.stem.idx === s && p.branch.idx === b;
      return { list: xung.list.some(hit), chi: xung.chi.some(hit), heavy: xung.heavy.some(hit) };
    })();
  const nx = addDays(inp, 1);

  return {
    input: inp,
    verified: { jdn, weekday: WEEKDAYS[weekdayOf(jdn)], lunar: lun, baziYear, year, month, day, hour, month_, termToday, officer, warnings },
    traditional: {
      officerNote: o.summary,
      activity: inp.activity ? { id: inp.activity, label: ACTIVITIES[inp.activity], verdict: verdict(inp.activity) } : null,
      nen: o.nen.map((a) => ACTIVITIES[a]), ky: o.ky.map((a) => ACTIVITIES[a]),
      birth,
      dayVsMonth: findRelations([chiId(day.branch.idx), chiId(month_.branch)]),
      hoangDao, hours: hourGods(day.branch.idx), xung, birthXung,
      tu: tuOf(inp), napAm: napAmOf(day), kyDays: kyNgay(lun), huong: huongXuatHanh(day),
      le: leOf(inp, lun, solarToLunarVN(nx.y, nx.m, nx.d)),
    },
  };
}

/**
 * Cảnh báo khi kỳ sóc (trăng mới) rơi sát nửa đêm đầu hoặc cuối ngày này (giờ VN): ngày mùng 1 phụ thuộc vài phút sai số,
 * các lịch dùng công thức gần đúng (vd thuật toán Hồ Ngọc Đức) có thể lệch một ngày. Trong 1901–2099 có 6 lần lệch như vậy.
 */
function newMoonNearMidnight(jdn: number): string | null {
  const k0 = Math.round((jdn - 2415021.077) / 29.530588853);
  for (let k = k0 - 1; k <= k0 + 1; k++) {
    const t = vnLocal(utcMsFromJd(newMoonJD(k))), tj = jdnOf(t.y, t.m, t.d), mins = t.hh * 60 + t.mm;
    // phút tính tới nửa đêm đầu ngày `jdn` và nửa đêm cuối ngày `jdn`
    const toStart = Math.abs((tj - jdn) * 1440 + mins), toEnd = Math.abs((tj - jdn - 1) * 1440 + mins);
    const gap = Math.min(toStart, toEnd);
    if (gap >= 20) continue;
    return `Kỳ sóc lúc ${String(t.hh).padStart(2, '0')}:${String(t.mm).padStart(2, '0')} ngày ${t.d}/${t.m}/${t.y} (giờ VN), chỉ cách nửa đêm ${gap} phút: ngày mùng 1 phụ thuộc vài phút sai số, lịch dùng công thức gần đúng có thể ghi lệch một ngày quanh đây. Ứng dụng dùng chuỗi Meeus đầy đủ (sai số dưới 20 giây).`;
  }
  return null;
}
