import * as THREE from 'three';
import { basis } from '../cite';
import { Chapter, type App } from './chapter';
import type { Stage } from '../core/stage';
import { GlyphField } from '../core/glyphfield';
import { elColor, glowSprite, makeLabel, polar, type Label, type Vec3 } from '../core/util';
import { ELEMENTS, TRIGRAMS, type ElementId } from '../data';
import { KHAC, SINH, relationText } from '../logic';
import { chip, el, field, miniHex, seg } from '../ui';

const IDS: ElementId[] = ['moc', 'hoa', 'tho', 'kim', 'thuy'];
const RAD = 7.2;
type Layout = 'vong' | 'phuong';
type Show = 'sinh' | 'khac' | 'both';

const RING_ANGLE: Record<ElementId, number> = { hoa: 90, tho: 18, kim: -54, thuy: -126, moc: 162 };
const posOf = (id: ElementId, l: Layout): Vec3 => {
  if (l === 'vong') return [...polar(RING_ANGLE[id], RAD), 0];
  const m: Record<ElementId, Vec3> = { moc: [-RAD, 0, 0], hoa: [0, RAD, 0], kim: [RAD, 0, 0], thuy: [0, -RAD, 0], tho: [0, 0, 0] };
  return m[id];
};

interface Edge {
  type: 'sinh' | 'khac';
  a: ElementId;
  b: ElementId;
  curve: THREE.Curve<THREE.Vector3>;
  tube: THREE.Mesh;
  cone: THREE.Mesh;
}

interface Orb {
  mesh: THREE.Mesh;
  halo: THREE.Sprite;
  pos: THREE.Vector3;
  tpos: THREE.Vector3;
  label: Label;
}

export class WuXing extends Chapter {
  orbs = new Map<ElementId, Orb>();
  tri = new GlyphField(8, { pitch: 0.28, barH: 0.14 });
  edgesGroup = new THREE.Group();
  edges: Edge[] = [];
  parts: THREE.InstancedMesh;
  layout: Layout = 'vong';
  show: Show = 'both';
  selected: ElementId = 'moc';
  hover: ElementId | null = null;
  pair: [ElementId, ElementId] | null = null;
  info = el('div');
  table = el('table', 't');
  toolOut = el('div', 'card');
  dummy = new THREE.Object3D();
  private camPos(): Vec3 { return this.layout === 'vong' ? [0, -3, 31] : [0, -3, 30]; }

  constructor(stage: Stage, app: App) {
    super(stage, app, { id: 'wuxing', heading: 'Ngũ hành', cam: { pos: [0, -4, 26] } });
    this.root.add(this.edgesGroup, this.tri);

    IDS.forEach((id) => {
      const e = ELEMENTS[id];
      const mesh = new THREE.Mesh(new THREE.SphereGeometry(1.05, 40, 28), new THREE.MeshBasicMaterial({ color: e.color, toneMapped: false }));
      mesh.userData.id = id;
      const halo = glowSprite(e.color, 6.2, 0.75);
      const label = makeLabel(`<span class="hz" style="color:${e.color}">${e.han}</span><b>${e.name}</b><span class="s">${e.mua} · ${e.phuong}</span>`, 'el');
      const pos = new THREE.Vector3(...posOf(id, 'vong'));
      mesh.position.copy(pos);
      halo.position.copy(pos);
      this.root.add(mesh, halo, label);
      this.orbs.set(id, { mesh, halo, pos, tpos: pos.clone(), label });
    });

    // hạt chảy dọc các cạnh
    this.parts = new THREE.InstancedMesh(new THREE.SphereGeometry(0.11, 8, 6), new THREE.MeshBasicMaterial({ toneMapped: false }), 10 * 6);
    this.parts.frustumCulled = false;
    for (let i = 0; i < 60; i++) this.parts.setColorAt(i, new THREE.Color(0xffffff));
    this.root.add(this.parts);

    // quẻ đơn gắn với từng hành
    TRIGRAMS.forEach((t) => this.tri.set(t.idx, { lines: t.lines, color: elColor(t.hanh), scale: 0.7, show: 1, data: t.idx }, true));

    this.buildPanel();
    this.setLayout('vong', true);
    this.selectEl('moc');
  }

  private buildPanel(): void {
    const p = this.panel;
    p.insertAdjacentHTML('beforeend', `<p class="lead">Mỗi quẻ đơn thuộc một trong <b>ngũ hành</b>, năm trạng thái vận động. Nhờ đó hai quẻ có thể nâng nhau hoặc kìm nhau: <b>sinh</b> là giúp, <b>khắc</b> là chế ngự.</p>${basis('wuxing.def')}`);
    const row = el('div', 'row');
    row.append(
      seg([{ id: 'both', label: 'Cả hai' }, { id: 'sinh', label: 'Tương sinh' }, { id: 'khac', label: 'Tương khắc' }], 'both', (v) => { this.show = v as Show; this.applyEdgeStyle(); }).root,
      seg([{ id: 'vong', label: 'Vòng ngũ hành' }, { id: 'phuong', label: 'Phương vị' }], 'vong', (v) => this.setLayout(v as Layout)).root,
    );
    p.append(row);
    p.insertAdjacentHTML('beforeend', `<p><span class="good">●</span> <b>Tương sinh</b>: Mộc sinh Hỏa, Hỏa sinh Thổ, Thổ sinh Kim, Kim sinh Thủy, Thủy sinh Mộc.<br>
      <span class="bad">●</span> <b>Tương khắc</b>: Mộc khắc Thổ, Thổ khắc Thủy, Thủy khắc Hỏa, Hỏa khắc Kim, Kim khắc Mộc.<br>
      <b>Tỷ hòa</b>: cùng một hành.</p>${basis('wuxing.sheng', 'wuxing.ke', 'wuxing.tyhoa')}`);
    p.append(this.info);
    p.insertAdjacentHTML('beforeend', '<h3>Bảng đối chiếu</h3>');
    p.append(this.table);
    this.renderTable();
    p.insertAdjacentHTML('beforeend', basis('wuxing.season', 'bagua.hanh'));

    p.insertAdjacentHTML('beforeend', '<h3>Xét hai quẻ</h3><p class="hint">Đặt hai quẻ A và B cạnh nhau, giữa chúng là một trong năm quan hệ: A sinh B, B sinh A, A khắc B, B khắc A, hoặc hai bên tỷ hòa.</p>');
    const mk = (init: number) => {
      const s = el('select');
      TRIGRAMS.forEach((t) => s.append(new Option(`${t.sym} ${t.name} (${ELEMENTS[t.hanh].name})`, String(t.idx))));
      s.value = String(init);
      return s;
    };
    const a = mk(0), b = mk(3);
    a.addEventListener('change', () => this.runTool(a, b));
    b.addEventListener('change', () => this.runTool(a, b));
    const g = el('div', 'grid2');
    g.append(field('Quẻ A', a), field('Quẻ B', b));
    p.append(g, this.toolOut);
    this.runTool(a, b);
  }

  private runTool(a: HTMLSelectElement, b: HTMLSelectElement): void {
    const A = TRIGRAMS[Number(a.value)], B = TRIGRAMS[Number(b.value)];
    this.toolOut.innerHTML = `<div class="hexhead" style="gap:10px">${miniHex(A.lines)}<span>${chip(A.name, ELEMENTS[A.hanh].color)}</span>
      <span class="sub">↔</span>${miniHex(B.lines)}<span>${chip(B.name, ELEMENTS[B.hanh].color)}</span></div>
      <p style="margin:10px 0 0"><b>${relationText(A.name, A.hanh, B.name, B.hanh)}</b></p>`;
    this.pair = A.hanh === B.hanh ? null : [A.hanh, B.hanh];
    this.applyEdgeStyle();
  }

  private renderTable(): void {
    this.table.innerHTML = '<thead><tr><th>Hành</th><th>Quẻ</th><th>Mùa</th><th>Phương</th></tr></thead>';
    const tb = el('tbody');
    IDS.forEach((id) => {
      const e = ELEMENTS[id];
      const qs = TRIGRAMS.filter((t) => t.hanh === id).map((t) => `${t.sym} ${t.name}`).join(', ');
      const tr = el('tr', 'click', `<td style="color:${e.color}"><b>${e.han} ${e.name}</b></td><td>${qs}</td><td>${e.mua}</td><td>${e.phuong}</td>`);
      tr.addEventListener('click', () => this.selectEl(id));
      tb.append(tr);
    });
    this.table.append(tb);
  }

  selectEl(id: ElementId): void {
    this.selected = id;
    const e = ELEMENTS[id];
    const rev = (m: Record<ElementId, ElementId>) => IDS.find((k) => m[k] === id)!;
    const nm = (x: ElementId) => chip(ELEMENTS[x].name, ELEMENTS[x].color);
    const qs = TRIGRAMS.filter((t) => t.hanh === id);
    this.info.innerHTML = `<div class="card glow">
      <div class="big"><span style="font-family:var(--han);color:${e.color}">${e.han}</span> ${e.name}</div>
      <div class="sub">${e.mua} · phương ${e.phuong}</div>
      <div class="row" style="margin:10px 0 4px">${qs.map((t) => `<span class="hexhead" style="gap:6px">${miniHex(t.lines)}<b>${t.name}</b></span>`).join('')}</div>
      <dl class="kv">
        <dt>Sinh</dt><dd>${e.name} sinh ${nm(SINH[id])}</dd>
        <dt>Được sinh</dt><dd>${nm(rev(SINH))} sinh ${e.name}</dd>
        <dt>Khắc</dt><dd>${e.name} khắc ${nm(KHAC[id])}</dd>
        <dt>Bị khắc</dt><dd>${nm(rev(KHAC))} khắc ${e.name}</dd>
      </dl></div>`;
    this.table.querySelectorAll('tr.click').forEach((tr, i) => tr.classList.toggle('sel', IDS[i] === id));
    this.applyEdgeStyle();
  }

  setLayout(l: Layout, instant = false): void {
    this.layout = l;
    IDS.forEach((id) => {
      const o = this.orbs.get(id)!;
      o.tpos.set(...posOf(id, l));
      if (instant) { o.pos.copy(o.tpos); o.mesh.position.copy(o.pos); o.halo.position.copy(o.pos); }
    });
    this.layoutTrigrams(instant);
    this.rebuildEdges();
    if (this.active) this.stage.flyTo(this.camPos(), [0, 0, 0], 1.2);
  }

  private layoutTrigrams(instant: boolean): void {
    IDS.forEach((id) => {
      const o = this.orbs.get(id)!;
      const own = TRIGRAMS.filter((t) => t.hanh === id);
      const c = o.tpos;
      const out = c.length() > 0.1 ? c.clone().normalize() : new THREE.Vector3(0, -1, 0);
      const perp = new THREE.Vector3(-out.y, out.x, 0);
      const dist = c.length() > 0.1 ? 3.4 : 4.9;
      own.forEach((t, j) => {
        const p = out.clone().multiplyScalar(dist).add(c).add(perp.clone().multiplyScalar((j - (own.length - 1) / 2) * 1.6));
        this.tri.set(t.idx, { pos: [p.x, p.y, 0] }, instant);
      });
    });
  }

  private rebuildEdges(): void {
    this.edges.forEach((e) => {
      this.edgesGroup.remove(e.tube, e.cone);
      e.tube.geometry.dispose();
      e.cone.geometry.dispose();
      (e.tube.material as THREE.Material).dispose();
      (e.cone.material as THREE.Material).dispose();
    });
    this.edges = [];
    const mk = (type: 'sinh' | 'khac', a: ElementId, b: ElementId) => {
      const A = new THREE.Vector3(...posOf(a, this.layout)), B = new THREE.Vector3(...posOf(b, this.layout));
      const dir = B.clone().sub(A), len = dir.length();
      dir.normalize();
      const s = A.clone().add(dir.clone().multiplyScalar(1.5)), e = B.clone().sub(dir.clone().multiplyScalar(1.5));
      let curve: THREE.Curve<THREE.Vector3>;
      if (type === 'sinh') {
        const mid = s.clone().add(e).multiplyScalar(0.5);
        const left = new THREE.Vector3(-dir.y, dir.x, 0);
        curve = new THREE.QuadraticBezierCurve3(s, mid.add(left.multiplyScalar(len * 0.22)), e);
      } else curve = new THREE.LineCurve3(s, e);
      const color = type === 'sinh' ? 0x6dffb0 : 0xff5a5a;
      const mat = () => new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.8, toneMapped: false, depthWrite: false, blending: THREE.AdditiveBlending });
      const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 48, type === 'sinh' ? 0.05 : 0.035, 6, false), mat());
      const cone = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.6, 12), mat());
      const tip = curve.getPoint(1), tan = curve.getTangent(1).normalize();
      cone.position.copy(tip.clone().sub(tan.clone().multiplyScalar(0.25)));
      cone.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tan);
      this.edgesGroup.add(tube, cone);
      this.edges.push({ type, a, b, curve, tube, cone });
    };
    IDS.forEach((id) => mk('sinh', id, SINH[id]));
    IDS.forEach((id) => mk('khac', id, KHAC[id]));
    this.applyEdgeStyle();
  }

  private edgeOpacity(e: Edge): number {
    if ((this.show === 'sinh' && e.type !== 'sinh') || (this.show === 'khac' && e.type !== 'khac')) return 0;
    const focus = this.hover ?? this.selected;
    const touches = e.a === focus || e.b === focus;
    const isPair = this.pair && ((e.a === this.pair[0] && e.b === this.pair[1]) || (e.a === this.pair[1] && e.b === this.pair[0]));
    if (isPair) return 1;
    return touches ? 0.95 : this.pair ? 0.12 : 0.22;
  }

  private applyEdgeStyle(): void {
    this.edges.forEach((e) => {
      const o = this.edgeOpacity(e);
      (e.tube.material as THREE.MeshBasicMaterial).opacity = o;
      (e.cone.material as THREE.MeshBasicMaterial).opacity = o;
      e.tube.visible = e.cone.visible = o > 0.001;
    });
  }

  override query(q: URLSearchParams): void {
    if (q.get('l') === 'phuong') this.setLayout('phuong', true);
    if (q.get('e')) this.selectEl(q.get('e') as ElementId);
    this.stage.flyTo(this.camPos(), [0, 0, 0], 0);
  }

  override click(): void {
    if (this.hover) this.selectEl(this.hover);
  }

  update(dt: number, t: number): void {
    this.age += dt;
    this.tri.update(dt);

    IDS.forEach((id, n) => {
      const o = this.orbs.get(id)!;
      o.pos.x = THREE.MathUtils.damp(o.pos.x, o.tpos.x, 6, dt);
      o.pos.y = THREE.MathUtils.damp(o.pos.y, o.tpos.y, 6, dt);
      const focus = id === this.selected || id === this.hover;
      const pulse = 1 + Math.sin(t * 2 + n) * 0.04;
      const sc = (focus ? 1.22 : 1) * pulse * Math.min(1, this.age * 2);
      o.mesh.scale.setScalar(THREE.MathUtils.damp(o.mesh.scale.x, sc, 8, dt));
      o.mesh.position.copy(o.pos);
      o.halo.position.copy(o.pos);
      (o.halo.material as THREE.SpriteMaterial).opacity = focus ? 1 : 0.6;
      o.label.position.set(o.pos.x, o.pos.y - 1.05 - this.stage.pxToUnits(10 + (o.label.element.offsetHeight || 60) / 2), 0);
    });

    // hạt chảy dọc các cạnh
    let k = 0;
    const c = new THREE.Color();
    this.edges.forEach((e) => {
      const op = e.tube.visible ? (e.tube.material as THREE.MeshBasicMaterial).opacity : 0;
      for (let j = 0; j < 6; j++, k++) {
        const u = ((t * (e.type === 'sinh' ? 0.22 : 0.3) + j / 6) % 1) * 0.94 + 0.03;
        this.dummy.position.copy(e.curve.getPoint(u));
        this.dummy.scale.setScalar(op > 0.3 ? 1 : 0.0001);
        this.dummy.updateMatrix();
        this.parts.setMatrixAt(k, this.dummy.matrix);
        this.parts.setColorAt(k, c.set(e.type === 'sinh' ? 0xbfffd8 : 0xffb0a0));
      }
    });
    this.parts.instanceMatrix.needsUpdate = true;
    if (this.parts.instanceColor) this.parts.instanceColor.needsUpdate = true;

    // rê chuột
    let h: ElementId | null = null;
    if (this.stage.pointerIn) {
      const hit = this.stage.raycaster.intersectObjects([...this.orbs.values()].map((o) => o.mesh), false)[0];
      if (hit) h = hit.object.userData.id as ElementId;
    }
    if (h !== this.hover) { this.hover = h; this.stage.setCursor(!!h); this.applyEdgeStyle(); }
  }

  protected override onExit(): void { this.stage.setCursor(false); }
}
