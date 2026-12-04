import * as THREE from 'three';
import { Chapter, type App } from './chapter';
import type { Stage } from '../core/stage';
import { glowSprite, glowTube, makeLabel, polar, ringLine, type Label } from '../core/util';
import { ELEMENTS } from '../data';
import {
  ENTITIES, RELATION_TYPES, ELEMENT_NAMES, entity, findRelations, instancesOf, chiId, canId,
  type Found, type RelKind, type RelationInstance,
} from '../calendar/relations';
import { btn, el, seg } from '../ui';

type Mode = 'chi' | 'can' | 'hanh';
const R = 9.2;
const COLORS: Record<RelKind, number> = {
  sinh: 0x6dffb0, khac: 0xff5a5a, tyhoa: 0xffffff, hop: 0xffd36b, tamhop: 0xffd36b, tamhoi: 0x7fe7ff, xung: 0xff8a3d,
  hinh: 0xb58cff, tuhinh: 0xb58cff, hai: 0x5fe3d0, pha: 0xff6ad9, canhop: 0xffd36b, canxung: 0xff8a3d,
};
const SHAPE: Record<RelKind, string> = {
  sinh: 'mũi tên có hướng', khac: 'mũi tên thẳng + dấu ✕', tyhoa: 'vòng bao quanh', hop: 'hai cung cùng hội tụ', tamhop: 'tam giác hội tụ', tamhoi: 'tam giác nối liền',
  xung: 'hai mũi tên đối đầu', hinh: 'nét chấm ràng buộc', tuhinh: 'vòng tự khép', hai: 'đường chấm vòng gián tiếp', pha: 'nét đứt đoạn', canhop: 'hai cung hội tụ', canxung: 'hai mũi tên đối đầu',
};
const KINDS_BY_MODE: Record<Mode, RelKind[]> = {
  chi: ['hop', 'tamhop', 'tamhoi', 'xung', 'hinh', 'tuhinh', 'hai', 'pha'], can: ['canhop', 'canxung'], hanh: ['sinh', 'khac'],
};
const HANH_ORDER = ['moc', 'hoa', 'tho', 'kim', 'thuy'] as const;
const SINH = { moc: 'hoa', hoa: 'tho', tho: 'kim', kim: 'thuy', thuy: 'moc' } as const;
const KHAC = { moc: 'tho', tho: 'thuy', thuy: 'hoa', hoa: 'kim', kim: 'moc' } as const;

const _o = new THREE.Object3D();

export class Relations extends Chapter {
  mode: Mode = 'chi';
  ids: string[] = [];
  nodes = new THREE.InstancedMesh(new THREE.SphereGeometry(0.62, 24, 16), new THREE.MeshBasicMaterial({ toneMapped: false }), 12);
  pos: THREE.Vector3[] = Array.from({ length: 12 }, () => new THREE.Vector3());
  tpos: THREE.Vector3[] = Array.from({ length: 12 }, () => new THREE.Vector3());
  scale: number[] = new Array(12).fill(0);
  nodeIds: (string | null)[] = new Array(12).fill(null);
  labels: Label[] = [];
  edges = new THREE.Group();
  hover = -1;
  previewKind: RelKind | null = null;
  tip: Label;
  modeSeg;
  selBox = el('div');
  results = el('div');
  legend = el('div');
  previewRow = el('div', 'row');

  constructor(stage: Stage, app: App) {
    super(stage, app, { id: 'relations', heading: 'Sinh · Khắc · Hợp · Xung · Hình · Hại · Phá', cam: { pos: [0, -2, 33] } });
    this.nodes.frustumCulled = false;
    this.root.add(this.nodes, this.edges, ringLine(R, 0xe3bd62, 0.12), glowSprite(0xe3bd62, 9, 0.18));
    for (let i = 0; i < 12; i++) {
      const l = makeLabel('', 'tri');
      this.labels.push(l);
      this.root.add(l);
    }
    this.tip = makeLabel('', 'tip');
    this.tip.visible = false;
    this.root.add(this.tip);

    const p = this.panel;
    p.insertAdjacentHTML('beforeend', `<p class="lead">Chọn <b>hai hoặc ba nút</b> để xem quan hệ giữa chúng. Mọi quan hệ lấy từ một <b>cơ sở dữ liệu có cấu trúc</b>: nếu không có trong đó thì ứng dụng nói là không có, chứ không suy từ khoảng cách trên hình.</p>`);
    this.modeSeg = seg([{ id: 'chi', label: 'Địa chi' }, { id: 'can', label: 'Thiên can' }, { id: 'hanh', label: 'Ngũ hành' }], 'chi', (v) => this.setMode(v as Mode));
    p.append(this.modeSeg.root, this.selBox, this.results, el('h3', '', 'Xem tất cả một loại'), this.previewRow, el('h3', '', 'Ngữ pháp hình ảnh'), this.legend);
    p.insertAdjacentHTML('beforeend', `<p class="hint" style="margin-top:12px">Đây là quy ước truyền thống, <b>không phải quy luật khoa học</b>. Nhãn nguồn “chưa xác minh” nghĩa là dự án chưa đối chiếu nguyên văn cổ thư — hãy kiểm tra trước khi dựa vào. Không trộn các trường phái: mỗi dị bản được ghi riêng.</p>`);
    this.setMode('chi', true);
  }

  // ----------- bố cục nút -----------
  private layout(m: Mode): { id: string; x: number; y: number }[] {
    if (m === 'chi') return ENTITIES.filter((e) => e.kind === 'chi').map((e) => ({ id: e.id, x: Math.cos(Math.PI / 2 - (e.idx * Math.PI * 2) / 12) * R, y: Math.sin(Math.PI / 2 - (e.idx * Math.PI * 2) / 12) * R }));
    if (m === 'can') return ENTITIES.filter((e) => e.kind === 'can').map((e) => ({ id: e.id, x: Math.cos(Math.PI / 2 - (e.idx * Math.PI * 2) / 10) * R, y: Math.sin(Math.PI / 2 - (e.idx * Math.PI * 2) / 10) * R }));
    return HANH_ORDER.map((h, i) => { const [x, y] = polar(90 - i * 72, R * 0.78); return { id: `hanh:${h}`, x, y }; });
  }

  setMode(m: Mode, instant = false): void {
    this.mode = m;
    this.modeSeg.set(m);
    this.ids = [];
    this.previewKind = null;
    const lay = this.layout(m);
    for (let i = 0; i < 12; i++) {
      const n = lay[i];
      this.nodeIds[i] = n ? n.id : null;
      if (n) this.tpos[i].set(n.x, n.y, 0);
      if (instant) { this.pos[i].copy(this.tpos[i]); this.scale[i] = n ? 1 : 0; }
      const lb = this.labels[i];
      lb.visible = !!n;
      if (n) {
        const e = entity(n.id);
        lb.setHtml(`<b>${e.name}</b><span class="s">${e.han}</span>`);
      }
    }
    this.previewRow.innerHTML = '';
    KINDS_BY_MODE[m].forEach((k) => {
      const b = btn(RELATION_TYPES[k].name, () => { this.previewKind = this.previewKind === k ? null : k; this.ids = []; this.rebuild(); }, 'sm');
      b.dataset.kind = k;
      this.previewRow.append(b);
    });
    this.rebuild();
  }

  private toggle(id: string): void {
    this.previewKind = null;
    const k = this.ids.indexOf(id);
    if (k >= 0) this.ids.splice(k, 1); else { this.ids.push(id); if (this.ids.length > 3) this.ids.shift(); }
    this.rebuild();
  }

  private p3(id: string): THREE.Vector3 {
    const i = this.nodeIds.indexOf(id);
    return i >= 0 ? this.tpos[i].clone() : new THREE.Vector3();
  }

  // ----------- vẽ quan hệ -----------
  private clearEdges(): void {
    this.edges.children.slice().forEach((c) => {
      this.edges.remove(c);
      c.traverse((o) => { const m = o as THREE.Mesh; if (m.geometry) m.geometry.dispose(); const mat = m.material as THREE.Material | undefined; if (mat && 'dispose' in mat) mat.dispose(); });
    });
  }

  private mat(color: number, opacity = 0.9): THREE.MeshBasicMaterial {
    return new THREE.MeshBasicMaterial({ color, transparent: true, opacity, toneMapped: false, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
  }
  private tube(curve: THREE.Curve<THREE.Vector3>, color: number, r = 0.05, op = 0.9): THREE.Mesh {
    return glowTube(curve, color, r, 48, op);
  }
  private cone(at: THREE.Vector3, dir: THREE.Vector3, color: number, s = 1): THREE.Mesh {
    const c = new THREE.Mesh(new THREE.ConeGeometry(0.26 * s, 0.7 * s, 14), this.mat(color));
    c.position.copy(at);
    c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
    return c;
  }
  private dots(curve: THREE.Curve<THREE.Vector3>, color: number, count = 26, r = 0.09): THREE.InstancedMesh {
    const m = new THREE.InstancedMesh(new THREE.SphereGeometry(r, 8, 6), this.mat(color), count);
    for (let i = 0; i < count; i++) { _o.position.copy(curve.getPoint(i / (count - 1))); _o.scale.setScalar(1); _o.updateMatrix(); m.setMatrixAt(i, _o.matrix); }
    return m;
  }
  private trimmed(a: THREE.Vector3, b: THREE.Vector3, k = 0.95): [THREE.Vector3, THREE.Vector3] {
    const d = b.clone().sub(a).normalize();
    return [a.clone().add(d.clone().multiplyScalar(k)), b.clone().sub(d.clone().multiplyScalar(k))];
  }
  private quad(a: THREE.Vector3, b: THREE.Vector3, bend: number, toCenter = false): THREE.QuadraticBezierCurve3 {
    const mid = a.clone().add(b).multiplyScalar(0.5);
    const d = b.clone().sub(a);
    const perp = new THREE.Vector3(-d.y, d.x, 0).normalize().multiplyScalar(bend * d.length());
    const ctrl = toCenter ? mid.clone().multiplyScalar(1 - bend) : mid.add(perp);
    return new THREE.QuadraticBezierCurve3(a, ctrl, b);
  }

  private draw(kind: RelKind, ids: string[], op = 0.9, ordered = false): void {
    const col = COLORS[kind], g = this.edges;
    const P = ids.map((i) => this.p3(i));
    if (ids.length === 1) { // tự hình
      const t = new THREE.Mesh(new THREE.TorusGeometry(1.0, 0.04, 8, 60), this.mat(col, op));
      t.position.copy(P[0]);
      g.add(t);
      return;
    }
    const pair = (a: THREE.Vector3, b: THREE.Vector3) => {
      switch (kind) {
        case 'sinh': { const [s, e] = this.trimmed(a, b); const c = this.quad(s, e, 0.2); g.add(this.tube(c, col, 0.05, op)); g.add(this.cone(e.clone().sub(c.getTangent(1).multiplyScalar(0.25)), c.getTangent(1), col)); break; }
        case 'khac': {
          const [s, e] = this.trimmed(a, b); const c = new THREE.LineCurve3(s, e);
          g.add(this.tube(c, col, 0.06, op)); g.add(this.cone(e.clone().sub(e.clone().sub(s).normalize().multiplyScalar(0.25)), e.clone().sub(s), col));
          const m = s.clone().add(e).multiplyScalar(0.5), d = e.clone().sub(s).normalize();
          [1, -1].forEach((sg) => { const bar = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.07, 0.07), this.mat(col)); bar.position.copy(m); bar.rotation.z = Math.atan2(d.y, d.x) + (sg * Math.PI) / 4; g.add(bar); });
          break;
        }
        case 'hop': case 'canhop': {
          const [s, e] = this.trimmed(a, b);
          [0.2, -0.2].forEach((bd) => g.add(this.tube(this.quad(s, e, bd), col, 0.045, op)));
          const m = s.clone().add(e).multiplyScalar(0.5); const sp = glowSprite(col, 2.2, 0.9); sp.position.copy(m); g.add(sp);
          break;
        }
        case 'xung': case 'canxung': {
          const m = a.clone().add(b).multiplyScalar(0.5);
          const [s, e] = this.trimmed(a, b);
          const s2 = s.clone().lerp(m, 0.72), e2 = e.clone().lerp(m, 0.72);
          g.add(this.tube(new THREE.LineCurve3(s, s2), col, 0.06, op)); g.add(this.cone(s2.clone().add(m.clone().sub(s2).normalize().multiplyScalar(0.2)), m.clone().sub(s), col));
          g.add(this.tube(new THREE.LineCurve3(e, e2), col, 0.06, op)); g.add(this.cone(e2.clone().add(m.clone().sub(e2).normalize().multiplyScalar(0.2)), m.clone().sub(e), col));
          const sp = glowSprite(col, 2.6, 0.9); sp.position.copy(m); g.add(sp);
          break;
        }
        case 'hinh': { const [s, e] = this.trimmed(a, b); g.add(this.dots(new THREE.LineCurve3(s, e), col, 24, 0.1)); break; }
        case 'hai': { const [s, e] = this.trimmed(a, b); g.add(this.dots(this.quad(s, e, 0.75, true), col, 30, 0.085)); break; }
        case 'pha': {
          const [s, e] = this.trimmed(a, b);
          [[0, 0.3], [0.38, 0.5], [0.58, 1]].forEach(([u0, u1]) => g.add(this.tube(new THREE.LineCurve3(s.clone().lerp(e, u0), s.clone().lerp(e, u1)), col, 0.05, op)));
          break;
        }
        case 'tyhoa': [a, b].forEach((q) => { const t = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.035, 8, 48), this.mat(col, 0.7)); t.position.copy(q); g.add(t); }); break;
        default: { const [s, e] = this.trimmed(a, b); g.add(this.tube(new THREE.LineCurve3(s, e), col, 0.045, op)); }
      }
    };
    if (ids.length === 2) { pair(P[0], P[1]); return; }
    // bộ ba: tam giác
    const tri = new THREE.BufferGeometry().setFromPoints(P);
    tri.setIndex([0, 1, 2]);
    if (kind === 'tamhop' || kind === 'tamhoi') {
      g.add(new THREE.Mesh(tri, this.mat(col, kind === 'tamhop' ? 0.16 : 0.1)));
      for (let i = 0; i < 3; i++) { const [s, e] = this.trimmed(P[i], P[(i + 1) % 3], 0.8); g.add(kind === 'tamhop' ? this.tube(this.quad(s, e, 0.1), col, 0.045, op) : this.tube(new THREE.LineCurve3(s, e), col, 0.045, op)); }
    } else for (let i = 0; i < 3; i++) { const [s, e] = this.trimmed(P[i], P[(i + 1) % 3], 0.8); g.add(this.dots(new THREE.LineCurve3(s, e), col, 22, 0.1)); }
    void ordered;
  }

  private drawInstance(inst: RelationInstance, op: number): void {
    const present = inst.members.every((m) => this.nodeIds.includes(m));
    if (!present) return;
    this.draw(inst.kind, inst.kind === 'tuhinh' ? [inst.members[0]] : inst.members, op);
  }

  private rebuild(): void {
    this.clearEdges();
    let found: Found[] = [];
    if (this.previewKind) {
      const k = this.previewKind;
      if (k === 'sinh' || k === 'khac') HANH_ORDER.forEach((h) => this.draw(k, [`hanh:${h}`, `hanh:${(k === 'sinh' ? SINH : KHAC)[h]}`], 0.8));
      else instancesOf(k).forEach((i) => this.drawInstance(i, 0.75));
    } else {
      found = findRelations(this.ids);
      found.forEach((f) => {
        const members = f.partial ? this.ids.filter((x) => f.instance.members.includes(x)) : f.viaPair ? [...f.viaPair] : f.instance.members.slice();
        if (f.type.kind === 'tuhinh') this.draw('tuhinh', [f.instance.members[0]]);
        else this.draw(f.type.kind, f.type.kind === 'sinh' || f.type.kind === 'khac' ? [f.instance.members[0], f.instance.members[1]] : members, f.partial ? 0.55 : 0.95);
      });
    }
    this.previewRow.querySelectorAll('button').forEach((b) => b.classList.toggle('primary', (b as HTMLElement).dataset.kind === this.previewKind));
    this.renderSelection(found);
    this.renderLegend();
  }

  // ----------- panel -----------
  private renderSelection(found: Found[]): void {
    this.selBox.innerHTML = '';
    const row = el('div', 'row');
    if (this.previewKind) {
      const t = RELATION_TYPES[this.previewKind];
      row.append(el('span', '', `Đang xem tất cả: <b>${t.name}</b> ${t.han}`), btn('Bỏ', () => { this.previewKind = null; this.rebuild(); }, 'sm'));
    } else if (!this.ids.length) row.append(el('span', 'hint', 'Chưa chọn nút nào — bấm vào các nút trên cảnh 3D.'));
    else {
      this.ids.forEach((id) => { const e = entity(id); row.append(btn(`${e.name} ${e.han} ✕`, () => this.toggle(id), 'sm')); });
      row.append(btn('Xóa chọn', () => { this.ids = []; this.rebuild(); }, 'sm'));
    }
    this.selBox.append(row);

    this.results.innerHTML = '';
    if (this.previewKind) { this.results.append(this.typeCard(this.previewKind)); return; }
    if (this.ids.length < 1) return;
    const names = this.ids.map((i) => entity(i).name).join(', ');
    const structural = found.filter((f) => !['sinh', 'khac', 'tyhoa'].includes(f.type.kind));
    if (this.ids.length >= 2 && !structural.length)
      this.results.append(el('p', 'hint', `Không có quan hệ hợp / xung / hình / hại / phá nào được ghi trong cơ sở dữ liệu giữa <b>${names}</b>. (Không suy diễn từ vị trí trên hình.)`));
    if (this.ids.length === 1 && !found.length) this.results.append(el('p', 'hint', `<b>${names}</b>: không có quan hệ một thành viên (như tự hình) trong cơ sở dữ liệu.`));
    found.forEach((f) => this.results.append(this.foundCard(f)));
  }

  private typeCard(kind: RelKind): HTMLElement {
    const t = RELATION_TYPES[kind];
    const card = el('div', 'card glow');
    card.innerHTML = `<div class="big"><span class="swatch" style="background:#${COLORS[kind].toString(16).padStart(6, '0')}"></span>${t.name} <span style="font-family:var(--han);color:var(--gold)">${t.han}</span></div>
      <p style="margin:6px 0">${t.definition}</p><p class="hint" style="margin:0"><b>Quy tắc:</b> ${t.calculation}</p>${this.detailsHtml(kind)}`;
    return card;
  }

  private detailsHtml(kind: RelKind): string {
    const t = RELATION_TYPES[kind];
    const st = { dataset: 'nguồn: tài liệu đã nạp', cited: 'đã nêu nguồn — chưa đối chiếu bản gốc', unverified: 'chưa xác minh nguồn' }[t.source.status];
    const ev = { definitional: 'Định nghĩa', convention: 'Quy ước truyền thống', variant: 'Có dị bản giữa các trường phái' }[t.evidence];
    return `<details><summary>Quy tắc, nguồn &amp; dị bản</summary><dl class="kv">
      <dt>Định nghĩa</dt><dd>${t.definition}</dd><dt>Quy tắc</dt><dd>${t.calculation}</dd>
      <dt>Diễn giải truyền thống</dt><dd>${t.interpretation}</dd>
      <dt>Nguồn</dt><dd>${t.source.text} <span class="pill ${t.source.status === 'dataset' ? 'verified' : t.source.status}">${st}</span></dd>
      <dt>Trường phái</dt><dd>${t.school}</dd><dt>Loại chứng cứ</dt><dd>${ev}</dd></dl></details>`;
  }

  private foundCard(f: Found): HTMLElement {
    const t = f.type;
    const card = el('div', 'card');
    const extra = [f.partial ? '<span class="pill unverified">một phần của bộ — tùy phái</span>' : '', f.viaPair ? `<span class="pill">cặp ${f.viaPair.map((i) => entity(i).name).join('–')}</span>` : '',
      f.instance.note ? `<span class="pill">${f.instance.note}</span>` : ''].join(' ');
    card.innerHTML = `<div><span class="swatch" style="background:#${COLORS[t.kind].toString(16).padStart(6, '0')}"></span><b>${t.name}</b> <span style="font-family:var(--han);color:var(--gold)">${t.han}</span> ${extra}</div>
      <p style="margin:6px 0 4px"><b>${f.text}</b></p><p class="hint" style="margin:0">${t.interpretation}</p>${this.detailsHtml(t.kind)}`;
    return card;
  }

  private renderLegend(): void {
    this.legend.innerHTML = KINDS_BY_MODE[this.mode].map((k) => `<div style="font-size:13px;margin:4px 0"><span class="swatch" style="background:#${COLORS[k].toString(16).padStart(6, '0')}"></span><b>${RELATION_TYPES[k].name}</b> — ${SHAPE[k]}</div>`).join('')
      + (this.mode === 'chi' ? `<div style="font-size:12.5px;margin-top:6px" class="hint">Sinh/Khắc giữa các chi được suy theo hành của chúng (xem chế độ Ngũ hành), kèm trong kết quả khi có.</div>` : '');
  }

  override query(q: URLSearchParams): void {
    const m = q.get('m') as Mode | null;
    if (m && m in KINDS_BY_MODE) this.setMode(m, true);
    const s = q.get('s');
    if (s) { this.ids = s.split(',').map((x) => (m === 'can' ? canId(Number(x)) : m === 'hanh' ? `hanh:${x}` : chiId(Number(x)))); this.rebuild(); }
    if (q.get('k') && (q.get('k') as string) in RELATION_TYPES) { this.previewKind = q.get('k') as RelKind; this.ids = []; this.rebuild(); }
    this.stage.flyTo([0, -2, 33], [0, 0, 0], 0);
  }

  override click(): void {
    if (this.hover >= 0 && this.nodeIds[this.hover]) this.toggle(this.nodeIds[this.hover]!);
  }

  update(dt: number, t: number): void {
    this.age += dt;
    const m = this.nodes;
    for (let i = 0; i < 12; i++) {
      const id = this.nodeIds[i];
      this.pos[i].x = THREE.MathUtils.damp(this.pos[i].x, this.tpos[i].x, 6, dt);
      this.pos[i].y = THREE.MathUtils.damp(this.pos[i].y, this.tpos[i].y, 6, dt);
      const sel = id !== null && this.ids.includes(id);
      const want = id === null ? 0 : sel ? 1.45 : i === this.hover ? 1.25 : 1;
      this.scale[i] = THREE.MathUtils.damp(this.scale[i], want, 9, dt);
      _o.position.copy(this.pos[i]);
      _o.scale.setScalar(Math.max(0.0001, this.scale[i]));
      _o.updateMatrix();
      m.setMatrixAt(i, _o.matrix);
      const e = id ? entity(id) : null;
      const c = new THREE.Color(e ? ELEMENTS[e.element].color : 0x000000).multiplyScalar(sel ? 2.2 : 1);
      m.setColorAt(i, c);
      const lb = this.labels[i];
      lb.position.set(this.pos[i].x * 1.0, this.pos[i].y - 1.35 - (sel ? 0.2 : 0), 0);
      lb.element.style.opacity = id ? '1' : '0';
    }
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
    this.edges.rotation.z = 0;

    let h = -1;
    if (this.stage.pointerIn) { const hit = this.stage.raycaster.intersectObject(m, false)[0]; if (hit && hit.instanceId !== undefined && this.nodeIds[hit.instanceId]) h = hit.instanceId; }
    if (h !== this.hover) { this.hover = h; this.stage.setCursor(h >= 0); }
    if (h >= 0) {
      const e = entity(this.nodeIds[h]!);
      this.tip.setHtml(`<b>${e.name}</b> ${e.han} · ${ELEMENT_NAMES[e.element].name}${e.kind === 'chi' ? ` · ${(e.idx % 2 === 0) ? 'dương' : 'âm'}` : ''}`);
      this.tip.position.set(this.pos[h].x, this.pos[h].y + 1.4, 0);
      this.tip.visible = true;
    } else this.tip.visible = false;
    void t;
  }

  protected override onExit(): void { this.stage.setCursor(false); }
}
