// Bộ máy tra lịch: tách bạch phần TÍNH TOÁN LỊCH PHÁP (kiểm chứng được) và phần DIỄN GIẢI TRUYỀN THỐNG.
import { jdnOf, weekdayOf, WEEKDAYS, type CivilDate } from './jdn';
import { ACTIVITIES, OFFICERS, officerOf, type Activity, type OfficerCalc } from './officers';
import { findRelations, chiId, type Found } from './relations';
import { BRANCHES, dayPillar, hourPillarAt, monthPillar, yearPillar, type Pillar } from './sexagenary';
import { baziYearOf, minutesFromMidnight, monthOfDate, termOnDate, type MonthInfo, type TermInstant } from './terms';

export interface AlmanacInput extends CivilDate { h?: number; birthYear?: number; activity?: Activity }

export interface AlmanacResult {
  input: AlmanacInput;
  verified: {
    jdn: number; weekday: string;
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
    birth: { branch: string; relations: Found[] } | null;
    dayVsMonth: Found[];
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
  if (inp.h === 23) warnings.push('Giờ Tý 23h–24h ("Tý muộn", 夜子時): trụ ngày giữ ngày dương hiện tại, Can giờ lấy theo ngày hôm sau (nối tiếp vòng 60). Phái đổi ngày từ 23h thì chuyển cả trụ ngày sang hôm sau.');

  const o = OFFICERS[officer.index];
  const verdict = (a: Activity): 'nen' | 'ky' | 'neutral' => (o.nen.includes(a) ? 'nen' : o.ky.includes(a) ? 'ky' : 'neutral');
  const birth = inp.birthYear
    ? (() => { const b = ((inp.birthYear - 4) % 12 + 12) % 12; return { branch: BRANCHES[b].name, relations: findRelations([chiId(day.branch.idx), chiId(b)]) }; })()
    : null;

  return {
    input: inp,
    verified: { jdn, weekday: WEEKDAYS[weekdayOf(jdn)], baziYear, year, month, day, hour, month_, termToday, officer, warnings },
    traditional: {
      officerNote: o.summary,
      activity: inp.activity ? { id: inp.activity, label: ACTIVITIES[inp.activity], verdict: verdict(inp.activity) } : null,
      nen: o.nen.map((a) => ACTIVITIES[a]), ky: o.ky.map((a) => ACTIVITIES[a]),
      birth,
      dayVsMonth: findRelations([chiId(day.branch.idx), chiId(month_.branch)]),
    },
  };
}
