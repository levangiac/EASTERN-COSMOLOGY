import { parseCivil } from '../calendar/jdn';
import { basis } from '../cite';
import * as THREE from 'three';
import { Chapter, type App } from './chapter';
import type { Stage } from '../core/stage';
import { glowSprite, makeLabel, ringLine, taijituMesh, damp, type Label } from '../core/util';
import { ELEMENTS } from '../data';
import { almanac } from '../calendar/almanac';
import { findRelations, canId, chiId } from '../calendar/relations';
import { BRANCHES, STEMS, pillarFromIdx, pillarFromStemBranch, pillarHan, pillarName, type Pillar } from '../calendar/sexagenary';
import { fmtDate, fmtTime, btn, chip, dateBar, el, type DateBar } from '../ui';

const R_STEM = 6.4, R_BR = 9.6, R_60 = 13.0;
const TAU = Math.PI * 2;
const ang = (i: number, n: number): number => Math.PI / 2 - (i * TAU) / n; // nút 0 ở đỉnh, xếp theo chiều kim đồng hồ

type Kind = 'stem' | 'branch' | 'cycle';
const _o = new THREE.Object3D();
const _c = new THREE.Color();

export class GanZhi extends Chapter {
  rig = new THREE.Group();
  rings: Record<Kind, THREE.Group> = { stem: new THREE.Group(), branch: new THREE.Group(), cycle: new THREE.Group() };
  meshes = {} as Record<Kind, THREE.InstancedMesh>;
  base = {} as Record<Kind, THREE.Color[]>;
  rot: Record<Kind, number> = { stem: 0, branch: 0, cycle: 0 };
  selStem: number | null = 0;
  selBr: number | null = 0;
  hover: { kind: Kind; i: number } | null = null;
  tip: Label;
  link: THREE.Line;
  date = almanac({ y: 2000, m: 1, d: 1 });
  bar: DateBar;
  pillarBox = el('div');
  detail = el('div');
  calc = el('div');

  constructor(stage: Stage, app: App) {
    super(stage, app, { id: 'ganzhi', heading: 'Can Chi & Lục thập Hoa giáp', cam: { pos: [0, -9, 36] } });
    this.rig.rotation.x = -0.42;
    this.root.add(this.rig);

    const defs: [Kind, number, number, THREE.BufferGeometry, number][] = [
      ['stem', 10, R_STEM, new THREE.SphereGeometry(0.5, 20, 14), 0],
      ['branch', 12, R_BR, new THREE.IcosahedronGeometry(0.6, 0), 0],
      ['cycle', 60, R_60, new THREE.BoxGeometry(0.34, 0.34, 0.34), 0],
    ];
    defs.forEach(([kind, n, R, geo]) => {
      const g = this.rings[kind];
      g.add(ringLine(R, 0xe3bd62, kind === 'cycle' ? 0.3 : 0.2));
      const mesh = new THREE.InstancedMesh(geo, new THREE.MeshBasicMaterial({ toneMapped: false }), n);
      mesh.frustumCulled = false;
      this.base[kind] = [];
      for (let i = 0; i < n; i++) {
        const el_ = kind === 'stem' ? STEMS[i % 10].element : kind === 'branch' ? BRANCHES[i].element : STEMS[i % 10].element;
        const col = new THREE.Color(ELEMENTS[el_].color);
        if (kind === 'cycle' && i % 12 >= 0) col.multiplyScalar(0.8);
        this.base[kind].push(col);
        mesh.setColorAt(i, col);
        const a = ang(i, n);
        _o.position.set(Math.cos(a) * R, Math.sin(a) * R, 0);
        _o.scale.setScalar(1);
        _o.updateMatrix();
        mesh.setMatrixAt(i, _o.matrix);
        // nhãn
        if (kind !== 'cycle' || i % 5 === 0) {
          const html = kind === 'stem' ? `<b>${STEMS[i].name}</b><span class="s">${STEMS[i].han}</span>`
            : kind === 'branch' ? `<b>${BRANCHES[i].name}</b><span class="s">${BRANCHES[i].han}</span>` : `<span class="s">${i + 1}</span>`;
          const l = makeLabel(html, 'tri');
          const r2 = R + (kind === 'cycle' ? 1.0 : 1.25);
          l.position.set(Math.cos(a) * r2, Math.sin(a) * r2, 0);
          g.add(l);
        }
      }
      mesh.userData.kind = kind;
      this.meshes[kind] = mesh;
      g.add(mesh);
      this.rig.add(g);
    });

    // kim chỉ ở đỉnh và đường nối Can – Chi – vị trí 60
    const tri = new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.8, 3), new THREE.MeshBasicMaterial({ color: 0xff6a4d, toneMapped: false }));
    tri.position.set(0, R_60 + 2.4, 0);
    tri.rotation.z = Math.PI;
    this.rig.add(tri);
    this.link = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, R_STEM, 0), new THREE.Vector3(0, R_60, 0)]),
      new THREE.LineBasicMaterial({ color: 0xffe2a0, transparent: true, opacity: 0.7, toneMapped: false }),
    );
    this.rig.add(this.link);
    const core = taijituMesh(2.6);
    this.rig.add(core, glowSprite(0xe3bd62, 8, 0.4));
    this.tip = makeLabel('', 'tip');
    this.tip.visible = false;
    this.rig.add(this.tip);

    // panel
    const p = this.panel;
    p.insertAdjacentHTML('beforeend', `<p class="lead">Dịch xem sự biến qua quẻ; lịch pháp đếm sự biến qua thời gian. Mười <b>Thiên can</b> và mười hai <b>Địa chi</b> ghép từng cặp cùng âm dương, quay vòng thành <b>Lục thập Hoa giáp</b>: 60 tổ hợp, vì 60 là bội chung nhỏ nhất của 10 và 12.</p>${basis('ganzhi.sixty')}`);
    this.bar = dateBar(app.date, () => this.refresh());
    p.append(this.bar.root, this.pillarBox, this.detail);
    p.insertAdjacentHTML('beforeend', '<h3>Tự chọn Can và Chi</h3><p class="hint">Bấm một Can (vòng trong), một Chi (vòng giữa) hoặc một ô của vòng 60 trên cảnh 3D. Can và Chi khác âm dương thì không tạo thành tổ hợp hợp lệ.</p>');
    const nav = el('div', 'row');
    nav.append(btn('‹ Cặp trước', () => this.step(-1), 'sm'), btn('Cặp sau ›', () => this.step(1), 'sm'));
    p.append(nav, el('h3', '', 'Cách tính'), this.calc);
    this.refresh();
    this.selectPillar(this.date.verified.day);
  }

  // ---------------- dữ liệu ----------------
  private refresh(): void {
    this.date = almanac({ ...this.app.date });
    const v = this.date.verified;
    const labels: [string, Pillar | null, string][] = [
      ['Năm', v.year, `Lập xuân ${v.baziYear}`], ['Tháng', v.month, `tháng ${BRANCHES[v.month_.branch].name}`], ['Ngày', v.day, fmtDate(this.app.date)],
      ['Giờ', v.hour, `${String(this.app.date.h).padStart(2, '0')}h`],
    ];
    this.pillarBox.innerHTML = '';
    const row = el('div', 'pillars');
    labels.forEach(([t, pl, sub]) => {
      if (!pl) return;
      const b = el('button', '', `<small>${t}</small><span class="hz">${pillarHan(pl)}</span>${pillarName(pl)}<small>${sub}</small>`);
      b.addEventListener('click', () => this.selectPillar(pl));
      row.append(b);
    });
    this.pillarBox.append(row);
    const d = this.app.date, lx = v.month_.jie;
    this.calc.innerHTML = `<ol class="steps">
      <li><b>Ngày</b>: JDN = ${v.jdn} → idx = (JDN + 49) mod 60 = ${v.day.idx60} → Can ${v.day.idx60} mod 10 = ${v.day.stem.idx} (${v.day.stem.name}), Chi ${v.day.idx60} mod 12 = ${v.day.branch.idx} (${v.day.branch.name}).</li>
      <li><b>Năm</b> (đổi tại Lập xuân, ${v.baziYear}): idx = (${v.baziYear} − 4) mod 60 = ${v.year.idx60} → ${pillarName(v.year)}.</li>
      <li><b>Tháng</b>: tiết khí đang hiệu lực là <i>${lx.def.vi}</i> (${fmtDate(lx.vn)} ${fmtTime(lx.vn)}) → Chi ${BRANCHES[v.month_.branch].name}. Can = ((Can năm mod 5) × 2 + 2 + (Chi tháng − 2)) mod 10 = ${v.month.stem.idx} → ${pillarName(v.month)}.</li>
      ${v.hour ? `<li><b>Giờ</b>: Chi giờ = ${v.hour.branch.idx} (${v.hour.branch.name}). Can = ((Can ngày${this.app.date.h === 23 ? ' + 1' : ''} mod 5) × 2 + Chi giờ) mod 10 = ${v.hour.stem.idx} → ${pillarName(v.hour)}.${this.app.date.h === 23 ? ' (23h là giờ Tý đầu của ngày hôm sau theo vòng 60 nên Can tính theo ngày kế.)' : ''}</li>` : ''}</ol>
      <p class="hint">Ngày dân sự đổi lúc nửa đêm giờ Việt Nam (${d.d}/${d.m}/${d.y}). Năm đổi theo Lập xuân (tính thiên văn), không theo Tết âm lịch. Các dị bản (giờ Tý 23h, năm âm lịch) xem ở chương Lịch.</p>${basis('ganzhi.wuhu', 'ganzhi.wushu')}`;
  }

  private step(dir: number): void {
    const cur = this.curIdx60();
    this.selectPillar(pillarFromIdx((cur ?? 0) + dir));
  }
  private curIdx60(): number | null {
    return this.selStem !== null && this.selBr !== null ? pillarFromStemBranch(this.selStem, this.selBr)?.idx60 ?? null : null;
  }

  selectPillar(p: Pillar): void {
    this.selStem = p.stem.idx;
    this.selBr = p.branch.idx;
    this.render();
  }

  private pick(kind: Kind, i: number): void {
    if (kind === 'cycle') { this.selectPillar(pillarFromIdx(i)); return; }
    if (kind === 'stem') this.selStem = i; else this.selBr = i;
    this.render();
  }

  private render(): void {
    const s = this.selStem !== null ? STEMS[this.selStem] : null, b = this.selBr !== null ? BRANCHES[this.selBr] : null;
    const pil = s && b ? pillarFromStemBranch(s.idx, b.idx) : null;
    const chipEl = (x: { element: keyof typeof ELEMENTS }) => chip(`${ELEMENTS[x.element].han} ${ELEMENTS[x.element].name}`, ELEMENTS[x.element].color);
    let html = '<div class="card glow">';
    if (pil) {
      html += `<div class="hexhead"><span class="gl-char" style="font-family:var(--han);font-size:40px">${pillarHan(pil)}</span>
        <div><div class="big">${pillarName(pil)}</div><div class="sub">Vị trí thứ <b>${pil.idx60 + 1}</b> / 60 · idx ${pil.idx60}</div></div></div>`;
    } else {
      html += `<div class="big">${s && b ? `${s.name} ${b.name} — không tồn tại` : 'Chưa đủ Can và Chi'}</div>
        <p class="bad" style="margin:6px 0 0">${s && b ? `Can ${s.name} (${s.yang ? 'dương' : 'âm'}) và Chi ${b.name} (${b.yang ? 'dương' : 'âm'}) khác âm dương nên không nằm trong 60 Hoa giáp.` : ''}</p>`;
    }
    html += '<dl class="kv">';
    if (s) html += `<dt>Thiên can</dt><dd><b>${s.name}</b> ${s.han} · ${s.yang ? 'dương' : 'âm'} · ${chipEl(s)} · thứ ${s.idx + 1}/10</dd>`;
    if (b) html += `<dt>Địa chi</dt><dd><b>${b.name}</b> ${b.han} · ${b.yang ? 'dương' : 'âm'} · ${chipEl(b)} · thứ ${b.idx + 1}/12<br><span class="sub">${b.animal} · giờ ${b.hours}</span></dd>`;
    if (pil) {
      const rel = findRelations([canId(pil.stem.idx), chiId(pil.branch.idx)]).filter((f) => ['sinh', 'khac', 'tyhoa'].includes(f.type.kind));
      html += `<dt>Can – Chi</dt><dd>${rel.map((f) => f.text).join('; ') || '—'}</dd>`;
      const rem10 = pil.idx60 % 10, rem12 = pil.idx60 % 12;
      html += `<dt>Số học</dt><dd>${pil.idx60} ≡ ${rem10} (mod 10), ≡ ${rem12} (mod 12)</dd>`;
    }
    html += `</dl>${b ? basis('ganzhi.animals') : ''}</div>`;
    this.detail.innerHTML = html;
  }

  override query(q: URLSearchParams): void {
    const d = q.get('d');
    const pd = parseCivil(d); if (pd) { Object.assign(this.app.date, pd); this.bar.sync(); this.refresh(); }
    const p = q.get('p');
    if (p !== null) this.selectPillar(pillarFromIdx(Number(p)));
    this.stage.flyTo([0, -9, 36], [0, 0, 0], 0);
  }

  protected override onEnter(): void { this.bar.sync(); this.refresh(); }

  override click(): void {
    if (this.hover) this.pick(this.hover.kind, this.hover.i);
  }

  update(dt: number, t: number): void {
    this.age += dt;
    // các vòng quay để Can/Chi/ô đang chọn nằm dưới kim chỉ
    const pil = this.curIdx60();
    const target: Record<Kind, number> = {
      stem: ((this.selStem ?? 0) * TAU) / 10, branch: ((this.selBr ?? 0) * TAU) / 12, cycle: ((pil ?? 0) * TAU) / 60,
    };
    (Object.keys(target) as Kind[]).forEach((k) => {
      // quay theo đường ngắn nhất
      let d = target[k] - this.rot[k];
      d = Math.atan2(Math.sin(d), Math.cos(d));
      this.rot[k] += d * (1 - Math.exp(-5 * dt));
      this.rings[k].rotation.z = this.rot[k];
    });
    this.rig.rotation.z = Math.sin(t * 0.1) * 0.02;
    this.link.visible = pil !== null;

    // rê chuột
    let h: { kind: Kind; i: number } | null = null;
    if (this.stage.pointerIn) {
      const hit = this.stage.raycaster.intersectObjects([this.meshes.stem, this.meshes.branch, this.meshes.cycle], false)[0];
      if (hit && hit.instanceId !== undefined) h = { kind: hit.object.userData.kind as Kind, i: hit.instanceId };
    }
    this.hover = h;
    this.stage.setCursor(!!h);

    (Object.keys(this.meshes) as Kind[]).forEach((k) => {
      const mesh = this.meshes[k], n = mesh.count;
      const selIdx = k === 'stem' ? this.selStem : k === 'branch' ? this.selBr : pil;
      for (let i = 0; i < n; i++) {
        const sel = i === selIdx;
        // ô của vòng 60 sáng lên khi trùng Can/Chi đang chọn để thấy "mẫu" lặp
        const ghost = k === 'cycle' && ((this.selStem !== null && i % 10 === this.selStem) || (this.selBr !== null && i % 12 === this.selBr));
        const hov = h && h.kind === k && h.i === i;
        const sc = sel ? 2.0 : hov ? 1.7 : ghost ? 1.25 : 1;
        const a = ang(i, n), R = k === 'stem' ? R_STEM : k === 'branch' ? R_BR : R_60;
        _o.position.set(Math.cos(a) * R, Math.sin(a) * R, 0);
        _o.scale.setScalar(sc);
        _o.rotation.set(k === 'cycle' ? t * 0.5 * (sel ? 1 : 0) : 0, 0, 0);
        _o.updateMatrix();
        mesh.setMatrixAt(i, _o.matrix);
        _c.copy(this.base[k][i]).multiplyScalar(sel ? 2.4 : hov ? 2.0 : ghost ? 1.35 : k === 'cycle' ? 0.55 : 0.9);
        mesh.setColorAt(i, _c);
      }
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    });

    if (h) {
      const k = h.kind;
      const a = ang(h.i, k === 'stem' ? 10 : k === 'branch' ? 12 : 60), R = k === 'stem' ? R_STEM : k === 'branch' ? R_BR : R_60;
      const v = new THREE.Vector3(Math.cos(a) * R, Math.sin(a) * R, 0).applyAxisAngle(new THREE.Vector3(0, 0, 1), this.rings[k].rotation.z);
      this.tip.position.set(v.x, v.y + 1.2, 0);
      this.tip.setHtml(k === 'stem' ? `<b>${STEMS[h.i].name}</b> ${STEMS[h.i].han}` : k === 'branch' ? `<b>${BRANCHES[h.i].name}</b> ${BRANCHES[h.i].han}` : `<b>${pillarName(pillarFromIdx(h.i))}</b> ${pillarHan(pillarFromIdx(h.i))} · ${h.i + 1}/60`);
      this.tip.visible = true;
    } else this.tip.visible = false;
    void damp;
  }

  protected override onExit(): void { this.stage.setCursor(false); }
}
