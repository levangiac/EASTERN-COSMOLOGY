// Cơ sở tri thức quan hệ Sinh – Khắc – Hợp – Xung – Hình – Hại – Phá.
// Mỗi quy tắc là dữ liệu có cấu trúc (không suy diễn từ hình ảnh). Quan hệ không có trong cơ sở dữ liệu thì KHÔNG được báo là có.
import type { ClaimId } from '../sources';
import { BRANCHES, STEMS, type ElementKey } from './sexagenary';

export type RelKind = 'sinh' | 'khac' | 'tyhoa' | 'hop' | 'tamhop' | 'tamhoi' | 'xung' | 'hinh' | 'tuhinh' | 'hai' | 'pha' | 'canhop' | 'canxung';
/** cited: có trích nguyên văn (xem `claim` trong sources.ts); unverified: chưa dẫn được sách. */
export type SourceStatus = 'cited' | 'unverified';
export type Evidence = 'definitional' | 'convention' | 'variant';

export interface Entity { id: string; kind: 'can' | 'chi' | 'hanh'; name: string; han: string; element: ElementKey; idx: number }

export interface RelationType {
  kind: RelKind;
  name: string; han: string;
  scope: 'chi' | 'can' | 'hanh' | 'any';
  definition: string;
  calculation: string;
  interpretation: string;
  source: { text: string; status: SourceStatus; claim: ClaimId };
  evidence: Evidence;
  school: string;
}

export interface RelationInstance {
  kind: RelKind;
  members: string[]; // id thực thể
  ordered?: boolean;
  label?: string;
  result?: string;
  note?: string;
}

export const ELEMENT_NAMES: Record<ElementKey, { name: string; han: string }> = {
  moc: { name: 'Mộc', han: '木' }, hoa: { name: 'Hỏa', han: '火' }, tho: { name: 'Thổ', han: '土' }, kim: { name: 'Kim', han: '金' }, thuy: { name: 'Thủy', han: '水' },
};

export const ENTITIES: Entity[] = [
  ...(['moc', 'hoa', 'tho', 'kim', 'thuy'] as ElementKey[]).map((e, idx) => ({ id: `hanh:${e}`, kind: 'hanh' as const, name: ELEMENT_NAMES[e].name, han: ELEMENT_NAMES[e].han, element: e, idx })),
  ...STEMS.map((s) => ({ id: `can:${s.idx}`, kind: 'can' as const, name: s.name, han: s.han, element: s.element, idx: s.idx })),
  ...BRANCHES.map((b) => ({ id: `chi:${b.idx}`, kind: 'chi' as const, name: b.name, han: b.han, element: b.element, idx: b.idx })),
];
const BY_ID = new Map(ENTITIES.map((e) => [e.id, e]));
export const entity = (id: string): Entity => BY_ID.get(id)!;
export const chiId = (i: number): string => `chi:${i}`;
export const canId = (i: number): string => `can:${i}`;

const from = (claim: ClaimId, text: string) => ({ claim, text, status: 'cited' as const });

export const RELATION_TYPES: Record<RelKind, RelationType> = {
  sinh: {
    kind: 'sinh', name: 'Tương sinh', han: '相生', scope: 'any',
    definition: 'Hành này làm nảy sinh, nuôi dưỡng hành kia.',
    calculation: 'Mộc → Hỏa → Thổ → Kim → Thủy → Mộc. Với Can/Chi, xét theo hành của chúng.',
    interpretation: 'Quan hệ có hướng (A sinh B). Không mặc nhiên là "tốt": bị sinh quá nhiều cũng có thể là gánh nặng, tùy ngữ cảnh luận giải.',
    source: from('wuxing.sheng', 'Hoài Nam Tử, Thiên văn huấn; Bạch Hổ thông, mục Ngũ hành'), evidence: 'definitional', school: 'Thống nhất ở mức định nghĩa.',
  },
  khac: {
    kind: 'khac', name: 'Tương khắc', han: '相克', scope: 'any',
    definition: 'Hành này chế ngự, kiềm chế hành kia.',
    calculation: 'Mộc → Thổ → Thủy → Hỏa → Kim → Mộc.',
    interpretation: 'Quan hệ có hướng (A khắc B). Không mặc nhiên là "xấu": kiềm chế cũng có thể là điều tiết, cân bằng.',
    source: from('wuxing.ke', 'Ngũ hành đại nghĩa, quyển 2; Bạch Hổ thông, mục Ngũ hành'), evidence: 'definitional', school: 'Thống nhất ở mức định nghĩa.',
  },
  tyhoa: {
    kind: 'tyhoa', name: 'Tỷ hòa', han: '比和', scope: 'any',
    definition: 'Hai bên cùng một hành.',
    calculation: 'hành(A) = hành(B).',
    interpretation: 'Đồng loại, cùng nhịp; không có chiều sinh hay khắc.',
    source: from('wuxing.tyhoa', 'Tam mệnh thông hội (thuật ngữ thuật số)'), evidence: 'definitional', school: 'Thống nhất ở mức định nghĩa.',
  },
  hop: {
    kind: 'hop', name: 'Lục hợp', han: '六合', scope: 'chi',
    definition: 'Sáu cặp Địa chi "hợp" nhau, kết hợp hoặc ràng buộc.',
    calculation: 'Tý–Sửu, Dần–Hợi, Mão–Tuất, Thìn–Dậu, Tỵ–Thân, Ngọ–Mùi.',
    interpretation: 'Truyền thống xem là gắn kết, hỗ trợ. "Hóa" thành hành khác (ghi kèm mỗi cặp) chỉ xảy ra khi đủ điều kiện (như nguyệt lệnh) tùy trường phái.',
    source: from('rel.hop', 'Hiệp kỷ biện phương thư, quyển 1'), evidence: 'convention', school: 'Danh sách sáu cặp có trong sách; hành "hóa" ghi kèm mỗi cặp là theo cách dùng Tử Bình, ứng dụng chưa dẫn được sách.',
  },
  tamhop: {
    kind: 'tamhop', name: 'Tam hợp', han: '三合', scope: 'chi',
    definition: 'Bộ ba Địa chi cách nhau 4 vị trí, hợp thành một cục hành.',
    calculation: 'Thân–Tý–Thìn (Thủy), Hợi–Mão–Mùi (Mộc), Dần–Ngọ–Tuất (Hỏa), Tỵ–Dậu–Sửu (Kim); thành viên giữa là "đế vượng" của cục.',
    interpretation: 'Truyền thống xem là cộng hưởng mạnh, cùng một hướng. Hai trong ba chi (bán hợp) được một số phái tính là hợp yếu.',
    source: from('rel.tamhop', 'Hiệp kỷ biện phương thư, quyển 1'), evidence: 'convention', school: 'Bán hợp (2 trong 3) được tính ở nhiều phái nhưng không phải tất cả.',
  },
  tamhoi: {
    kind: 'tamhoi', name: 'Tam hội', han: '三會', scope: 'chi',
    definition: 'Ba Địa chi liền nhau cùng một phương/mùa, hội thành một cục hành.',
    calculation: 'Dần–Mão–Thìn (Mộc, phương Đông), Tỵ–Ngọ–Mùi (Hỏa, Nam), Thân–Dậu–Tuất (Kim, Tây), Hợi–Tý–Sửu (Thủy, Bắc).',
    interpretation: 'Truyền thống xem là lực của một mùa/phương tập trung rất mạnh.',
    source: from('rel.tamhoi', 'Tam mệnh thông hội, quyển 3'), evidence: 'convention', school: 'Dùng nhiều trong Tử Bình; một số phái xếp mạnh hơn tam hợp, một số ngược lại.',
  },
  xung: {
    kind: 'xung', name: 'Lục xung', han: '六沖', scope: 'chi',
    definition: 'Hai Địa chi đối nhau qua tâm vòng 12 chi (cách 6 vị trí).',
    calculation: 'chi(B) = (chi(A) + 6) mod 12: Tý–Ngọ, Sửu–Mùi, Dần–Thân, Mão–Dậu, Thìn–Tuất, Tỵ–Hợi.',
    interpretation: 'Truyền thống xem là đối nghịch, va chạm, biến động, phá thế đứng yên. Không đồng nghĩa "xấu": biến động cũng có thể mở ra việc mới.',
    source: from('rel.xung', 'Ngũ hành đại nghĩa, quyển 2'), evidence: 'convention', school: 'Thống nhất khá cao về danh sách cặp.',
  },
  hinh: {
    kind: 'hinh', name: 'Tam hình', han: '三刑', scope: 'chi',
    definition: 'Các nhóm Địa chi "hình" nhau: ràng buộc, tổn thương, thị phi.',
    calculation: 'Dần–Tỵ–Thân (vô ân chi hình), Sửu–Tuất–Mùi (thị thế chi hình, “cậy thế”), Tý–Mão (vô lễ chi hình).',
    interpretation: 'Truyền thống xem là cản trở, ma sát, kéo nhau vào ràng buộc. Mỗi nhóm có tên riêng gắn với một kiểu ràng buộc.',
    source: from('rel.hinh', 'Tam mệnh thông hội, quyển 2'), evidence: 'variant', school: 'Nhiều phái chỉ tính khi đủ cả ba chi; nhiều phái tính cả từng cặp trong bộ ba (bán hình).',
  },
  tuhinh: {
    kind: 'tuhinh', name: 'Tự hình', han: '自刑', scope: 'chi',
    definition: 'Chi tự hình chính nó khi xuất hiện lặp lại.',
    calculation: 'Thìn–Thìn, Ngọ–Ngọ, Dậu–Dậu, Hợi–Hợi.',
    interpretation: 'Truyền thống xem là tự cản trở mình, mâu thuẫn nội tại.',
    source: from('rel.tuhinh', 'Tam mệnh thông hội, quyển 2'), evidence: 'variant', school: 'Một số phái không dùng tự hình hoặc giới hạn bộ chi áp dụng.',
  },
  hai: {
    kind: 'hai', name: 'Lục hại', han: '六害', scope: 'chi',
    definition: 'Sáu cặp Địa chi "hại" nhau: cản trở gián tiếp, bất hòa ngầm.',
    calculation: 'Tý–Mùi, Sửu–Ngọ, Dần–Tỵ, Mão–Thìn, Thân–Hợi, Dậu–Tuất (mỗi cặp là chi bị chi hợp của đối phương "xung" mất).',
    interpretation: 'Truyền thống xem là gây hại gián tiếp, thường nhẹ hơn xung.',
    source: from('rel.hai', 'Tam mệnh thông hội, quyển 2; Hiệp kỷ biện phương thư, quyển 6'), evidence: 'convention', school: 'Còn gọi là lục xuyên.',
  },
  pha: {
    kind: 'pha', name: 'Lục phá', han: '六破', scope: 'chi',
    definition: 'Sáu cặp Địa chi "phá" nhau: làm hao tổn, đổ vỡ điều đã có.',
    calculation: 'Tý–Dậu, Sửu–Thìn, Dần–Hợi, Mão–Ngọ, Tỵ–Thân, Mùi–Tuất.',
    interpretation: 'Truyền thống xem là làm tan vỡ kết nối. Có cặp vừa hợp vừa phá (Dần–Hợi, Tỵ–Thân) nên cần xét theo ngữ cảnh.',
    source: from('rel.pha', 'Hiệp kỷ biện phương thư, quyển 4'), evidence: 'convention', school: 'Mức quan trọng của "phá" thấp hơn xung/hình ở đa số phái.',
  },
  canhop: {
    kind: 'canhop', name: 'Thiên can ngũ hợp', han: '天干五合', scope: 'can',
    definition: 'Năm cặp Thiên can hợp nhau, có hành "hóa" kèm theo.',
    calculation: 'Giáp–Kỷ (Thổ), Ất–Canh (Kim), Bính–Tân (Thủy), Đinh–Nhâm (Mộc), Mậu–Quý (Hỏa).',
    interpretation: 'Truyền thống xem là gắn kết; "hóa" chỉ thành khi hội đủ điều kiện về tháng và các can chi xung quanh.',
    source: from('rel.canhop', 'Hiệp kỷ biện phương thư, quyển 1'), evidence: 'convention', school: 'Điều kiện "hóa thành" khác nhau giữa các phái.',
  },
  canxung: {
    kind: 'canxung', name: 'Thiên can tương xung', han: '天干相沖', scope: 'can',
    definition: 'Bốn cặp Thiên can đối nhau (cách 6 vị trí, cùng hành tương khắc).',
    calculation: 'Giáp–Canh, Ất–Tân, Bính–Nhâm, Đinh–Quý. Mậu, Kỷ không có can xung.',
    interpretation: 'Truyền thống xem là đối kháng giữa hai can.',
    source: from('rel.canxung', 'Ngũ hành đại nghĩa, quyển 2'), evidence: 'convention', school: 'Một số sách gọi các cặp này là "tương khắc" thay vì "xung".',
  },
};

const ch = (...a: number[]) => a.map(chiId);
const cn = (...a: number[]) => a.map(canId);

export const INSTANCES: RelationInstance[] = [
  { kind: 'hop', members: ch(0, 1), result: 'Thổ' }, { kind: 'hop', members: ch(2, 11), result: 'Mộc' }, { kind: 'hop', members: ch(3, 10), result: 'Hỏa' },
  { kind: 'hop', members: ch(4, 9), result: 'Kim' }, { kind: 'hop', members: ch(5, 8), result: 'Thủy' },
  { kind: 'hop', members: ch(6, 7), result: 'Hỏa hoặc Thổ (tùy phái)', note: 'Có nơi gọi là "Nhật–Nguyệt hợp".' },
  { kind: 'tamhop', members: ch(8, 0, 4), result: 'Thủy' }, { kind: 'tamhop', members: ch(11, 3, 7), result: 'Mộc' },
  { kind: 'tamhop', members: ch(2, 6, 10), result: 'Hỏa' }, { kind: 'tamhop', members: ch(5, 9, 1), result: 'Kim' },
  { kind: 'tamhoi', members: ch(2, 3, 4), result: 'Mộc (phương Đông, mùa Xuân)' }, { kind: 'tamhoi', members: ch(5, 6, 7), result: 'Hỏa (phương Nam, mùa Hạ)' },
  { kind: 'tamhoi', members: ch(8, 9, 10), result: 'Kim (phương Tây, mùa Thu)' }, { kind: 'tamhoi', members: ch(11, 0, 1), result: 'Thủy (phương Bắc, mùa Đông)' },
  ...[0, 1, 2, 3, 4, 5].map((i) => ({ kind: 'xung' as const, members: ch(i, i + 6) })),
  { kind: 'hinh', members: ch(2, 5, 8), label: 'Vô ân chi hình' }, { kind: 'hinh', members: ch(1, 10, 7), label: 'Thị thế chi hình' },
  { kind: 'hinh', members: ch(0, 3), label: 'Vô lễ chi hình' },
  ...[4, 6, 9, 11].map((i) => ({ kind: 'tuhinh' as const, members: ch(i, i) })),
  ...[[0, 7], [1, 6], [2, 5], [3, 4], [8, 11], [9, 10]].map(([a, b]) => ({ kind: 'hai' as const, members: ch(a, b) })),
  ...[[0, 9], [1, 4], [2, 11], [3, 6], [5, 8], [7, 10]].map(([a, b]) => ({ kind: 'pha' as const, members: ch(a, b) })),
  { kind: 'canhop', members: cn(0, 5), result: 'Thổ' }, { kind: 'canhop', members: cn(1, 6), result: 'Kim' }, { kind: 'canhop', members: cn(2, 7), result: 'Thủy' },
  { kind: 'canhop', members: cn(3, 8), result: 'Mộc' }, { kind: 'canhop', members: cn(4, 9), result: 'Hỏa' },
  ...[[0, 6], [1, 7], [2, 8], [3, 9]].map(([a, b]) => ({ kind: 'canxung' as const, members: cn(a, b) })),
];

const SINH: Record<ElementKey, ElementKey> = { moc: 'hoa', hoa: 'tho', tho: 'kim', kim: 'thuy', thuy: 'moc' };
const KHAC: Record<ElementKey, ElementKey> = { moc: 'tho', tho: 'thuy', thuy: 'hoa', hoa: 'kim', kim: 'moc' };

export interface Found {
  type: RelationType;
  instance: RelationInstance;
  /** true: chỉ một phần của bộ (vd. 2 trong 3 chi của tam hợp) — luôn ghi rõ là biến thể của một số phái. */
  partial: boolean;
  /** quan hệ tìm thấy giữa một cặp con khi người dùng chọn 3 nút */
  viaPair?: [string, string];
  text: string;
}

const label = (id: string): string => { const e = entity(id); return `${e.name} (${ELEMENT_NAMES[e.element].name})`; };
const sameSet = (a: string[], b: string[]): boolean => a.length === b.length && a.every((x) => b.includes(x)) && b.every((x) => a.includes(x));

function derivedElementRelation(a: string, b: string): Found | null {
  const A = entity(a), B = entity(b);
  if (A.id === B.id) return null;
  let kind: RelKind | null = null, from = A, to = B;
  if (A.element === B.element) kind = 'tyhoa';
  else if (SINH[A.element] === B.element) kind = 'sinh';
  else if (SINH[B.element] === A.element) { kind = 'sinh'; from = B; to = A; }
  else if (KHAC[A.element] === B.element) kind = 'khac';
  else if (KHAC[B.element] === A.element) { kind = 'khac'; from = B; to = A; }
  if (!kind) return null;
  const verb = kind === 'sinh' ? 'sinh' : kind === 'khac' ? 'khắc' : 'tỷ hòa với';
  return {
    type: RELATION_TYPES[kind], instance: { kind, members: [from.id, to.id], ordered: true }, partial: false,
    text: kind === 'tyhoa' ? `${label(A.id)} và ${label(B.id)} cùng hành ${ELEMENT_NAMES[A.element].name}` : `${label(from.id)} ${verb} ${label(to.id)}`,
  };
}

function structural(ids: string[]): Found[] {
  const out: Found[] = [];
  INSTANCES.forEach((inst) => {
    const type = RELATION_TYPES[inst.kind];
    const names = inst.members.map((m) => entity(m).name).join(' – ');
    const lbl = inst.label ? ` (${inst.label})` : '';
    if (inst.kind === 'tuhinh') {
      if (ids.length === 1 && ids[0] === inst.members[0]) out.push({ type, instance: inst, partial: false, text: `${names}${lbl}` });
      return;
    }
    const uniq = [...new Set(ids)];
    if (sameSet(uniq, inst.members)) out.push({ type, instance: inst, partial: false, text: `${names}${lbl}${inst.result ? ` → hóa ${inst.result}` : ''}` });
    else if (uniq.length === 2 && inst.members.length === 3 && uniq.every((x) => inst.members.includes(x)))
      out.push({ type, instance: inst, partial: true, text: `${uniq.map((u) => entity(u).name).join(' – ')} là 2 trong 3 chi của bộ ${names}${lbl}` });
  });
  return out;
}

/** Truy vấn 1–3 thực thể. Không suy diễn: chỉ trả về những gì có trong cơ sở dữ liệu. */
export function findRelations(ids: string[]): Found[] {
  const uniq = [...new Set(ids)];
  if (uniq.length === 0) return [];
  if (uniq.length === 1) return structural(uniq);
  const out = structural(uniq);
  const pairs: [string, string][] = [];
  for (let i = 0; i < uniq.length; i++) for (let j = i + 1; j < uniq.length; j++) pairs.push([uniq[i], uniq[j]]);
  pairs.forEach((p) => {
    const via = uniq.length === 3 ? p : undefined;
    if (uniq.length === 2) { const d = derivedElementRelation(p[0], p[1]); if (d) out.push(d); }
    else {
      structural([...p]).forEach((f) => out.push({ ...f, viaPair: via }));
      const d = derivedElementRelation(p[0], p[1]);
      if (d) out.push({ ...d, viaPair: via });
    }
  });
  return out;
}

/** Mọi cặp/bộ của một loại quan hệ (để minh họa "xem tất cả"). */
export const instancesOf = (kind: RelKind): RelationInstance[] => {
  if (kind === 'sinh' || kind === 'khac' || kind === 'tyhoa') return [];
  return INSTANCES.filter((i) => i.kind === kind);
};
