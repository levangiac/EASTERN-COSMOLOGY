import * as THREE from 'three';
import { basis } from '../cite';
import type { ClaimId } from '../sources';
import { Chapter, type App } from './chapter';
import type { Stage } from '../core/stage';
import { GlyphField } from '../core/glyphfield';
import { elColor, glowSprite, glowTube, makeLabel, polar, ringLine, segLines, taijituMesh, type Label, type Vec3 } from '../core/util';
import { DIR_ANGLE, ELEMENTS, TRIGRAMS } from '../data';
import { btn, chip, el, miniHex, seg } from '../ui';

type Mode = 'tien' | 'hau' | 'lac';
const R = 8.2;
const HAU_CYCLE = [3, 4, 2, 7, 1, 0, 5, 6]; // Chấn → Tốn → Ly → Khôn → Đoài → Càn → Khảm → Cấn
const CELL: Record<number, [number, number]> = { 4: [0, 0], 9: [1, 0], 2: [2, 0], 3: [0, 1], 5: [1, 1], 7: [2, 1], 8: [0, 2], 1: [1, 2], 6: [2, 2] };
const LAC_LINES: { n: number[]; name: string }[] = [
  { n: [4, 9, 2], name: 'hàng trên' }, { n: [3, 5, 7], name: 'hàng giữa' }, { n: [8, 1, 6], name: 'hàng dưới' },
  { n: [4, 3, 8], name: 'cột trái' }, { n: [9, 5, 1], name: 'cột giữa' }, { n: [2, 7, 6], name: 'cột phải' },
  { n: [4, 5, 6], name: 'chéo \\' }, { n: [2, 5, 8], name: 'chéo /' },
];
const cellPos = (n: number): Vec3 => { const [c, r] = CELL[n]; return [(c - 1) * 5.6, (1 - r) * 5.6, 0]; };

const MODE_TEXT: Record<Mode, { title: string; body: string; verse: string; verseVi: string; note: string; claim: ClaimId }> = {
  tien: {
    claim: 'bagua.xiantian',
    title: 'Tiên thiên — chủ đối đãi',
    body: 'Tám quẻ đứng đối nhau từng cặp qua tâm, dương bên này đúng bằng âm bên kia ở cả ba vạch: một thế cân bằng trọn vẹn, chưa chuyển động.',
    verse: '天地定位，山澤通氣，雷風相薄，水火不相射',
    verseVi: 'Trời và đất định vị trí, núi và đầm thông hơi, sấm và gió xô đẩy nhau, nước và lửa không diệt nhau.',
    note: 'Càn–Khôn · Đoài–Cấn · Ly–Khảm · Chấn–Tốn',
  },
  hau: {
    claim: 'bagua.houtian',
    title: 'Hậu thiên — chủ lưu hành',
    body: 'Cũng tám quẻ ấy xếp lại theo phương và mùa, thế cân bằng chuyển thành vận hành: khởi từ Chấn ở phương Đông, đi một vòng là hết một năm. Điểm sáng chạy theo đúng thứ tự trong câu Thuyết quái.',
    verse: '帝出乎震，齊乎巽，相見乎離，致役乎坤，說言乎兌，戰乎乾，勞乎坎，成言乎艮',
    verseVi: 'Đế (chủ tể muôn vật) ra ở Chấn, ngay ngắn ở Tốn, thấy nhau ở Ly, ra sức ở Khôn, vui ở Đoài, giao tranh ở Càn, khó nhọc ở Khảm, hoàn thành ở Cấn.',
    note: 'Cổ đồ vẽ phương Nam ở trên, Bắc ở dưới, Đông bên trái, Tây bên phải.',
  },
  lac: {
    claim: 'bagua.luoshu',
    title: 'Lạc thư — nền số của Hậu thiên',
    body: 'Đằng sau phương vị Hậu thiên là một ma phương 3×3: hàng, cột, đường chéo đều cộng bằng 15, hai ô đối nhau qua tâm cộng bằng 10, số lẻ giữ bốn phương chính, số chẵn giữ bốn góc.',
    verse: '戴九履一，左三右七，二四為肩，六八為足',
    verseVi: 'Đội 9, đạp 1; trái 3, phải 7; 2 và 4 làm vai, 6 và 8 làm chân.',
    note: 'Phương Nam ở trên. Bấm vào một hàng để thấy tổng 15.',
  },
};

export class Bagua extends Chapter {
  field = new GlyphField(8, { pitch: 0.28, barH: 0.15, barD: 0.14 });
  mode: Mode = 'tien';
  sel = 0;
  hover = -1;
  disc = taijituMesh(1);
  discRing = ringLine(1, 0xe3bd62, 0.4);
  tienGroup = new THREE.Group();
  hauGroup = new THREE.Group();
  lacGroup = new THREE.Group();
  dirLabels: Label[] = [];
  nameLabels: Label[] = [];
  numLabels: Label[] = [];
  pulse: THREE.Sprite;
  hauCurve: THREE.CatmullRomCurve3;
  centerOrb: THREE.Group;
  lacTubes: THREE.Mesh[] = [];
  lacSel = 0;
  lacLabel: Label;
  segCtl;
  info = el('div');
  modeCard = el('div', 'card');
  table = el('table', 't');

  constructor(stage: Stage, app: App) {
    super(stage, app, { id: 'bagua', heading: 'Tám quẻ đơn', cam: { pos: [0, -5, 34] } });
    this.root.add(this.field);

    TRIGRAMS.forEach((t) => {
      this.field.set(t.idx, {
        lines: t.lines, color: elColor(t.hanh), scale: 1.9, show: 1, pos: this.posOf(t.idx, 'tien'), delay: t.idx * 0.06, data: t.idx,
      }, true);
      this.field.items[t.idx].show = 0;
      const nl = makeLabel(`<b>${t.name}</b><span class="s">${t.tuong}</span>`, 'tri');
      const nb = makeLabel('', 'num');
      this.nameLabels.push(nl); this.numLabels.push(nb);
      this.root.add(nl, nb);
    });

    this.disc.scale.setScalar(2.3);
    this.discRing.scale.setScalar(2.5);
    this.root.add(this.disc, this.discRing, ringLine(R, 0xe3bd62, 0.14), ringLine(R + 3.1, 0xe3bd62, 0.07));

    // la bàn
    const dirs: [string, number][] = Object.entries(DIR_ANGLE);
    dirs.forEach(([name, a]) => {
      const l = makeLabel(name, 'dir');
      const [x, y] = polar(a, R + 4.5);
      l.position.set(x, y, 0);
      this.dirLabels.push(l);
      this.root.add(l);
    });

    // Tiên thiên: bốn đường đối đãi qua tâm
    const pairs: [number, number][] = [[0, 7], [1, 6], [2, 5], [3, 4]];
    this.tienGroup.add(segLines(pairs.map(([a, b]) => [
      [...polar(DIR_ANGLE[TRIGRAMS[a].preDir], R - 2.2), 0] as Vec3, [...polar(DIR_ANGLE[TRIGRAMS[b].preDir], R - 2.2), 0] as Vec3,
    ]), 0xe3bd62, 0.4));
    this.root.add(this.tienGroup);

    // Hậu thiên: đường tuần hoàn và điểm sáng
    const pts = HAU_CYCLE.map((i) => new THREE.Vector3(...this.posOf(i, 'hau')));
    this.hauCurve = new THREE.CatmullRomCurve3(pts, true, 'centripetal', 0.5);
    this.hauGroup.add(glowTube(this.hauCurve, 0xe3bd62, 0.035, 220, 0.5));
    this.pulse = glowSprite(0xfff1c0, 2.4, 1);
    this.hauGroup.add(this.pulse);
    this.root.add(this.hauGroup);

    // Lạc thư: lưới 3×3, trung cung và các đường cộng 15
    const gridSeg: [Vec3, Vec3][] = [];
    for (let i = 0; i < 4; i++) {
      const o = (i - 1.5) * 5.6;
      gridSeg.push([[o, -8.4, 0], [o, 8.4, 0]], [[-8.4, o, 0], [8.4, o, 0]]);
    }
    this.lacGroup.add(segLines(gridSeg, 0xe3bd62, 0.18));
    this.centerOrb = new THREE.Group();
    this.centerOrb.add(glowSprite(0xe3bd62, 5, 0.7));
    const c5 = makeLabel('<span class="hz">5</span>Trung cung', 'tri');
    c5.element.querySelector('.hz')!.setAttribute('style', 'font-size:34px');
    this.centerOrb.add(c5);
    this.lacGroup.add(this.centerOrb);
    LAC_LINES.forEach((l) => {
      const c = new THREE.CatmullRomCurve3(l.n.map((n) => new THREE.Vector3(...cellPos(n))));
      const tube = glowTube(c, 0xfff1c0, 0.07, 24, 0.0);
      tube.visible = false;
      this.lacTubes.push(tube);
      this.lacGroup.add(tube);
    });
    this.lacLabel = makeLabel('', 'big');
    this.lacLabel.position.set(0, -10.6, 0);
    this.lacGroup.add(this.lacLabel);
    this.root.add(this.lacGroup);

    // panel
    const p = this.panel;
    p.insertAdjacentHTML('beforeend', `<p class="lead">Chia ba lần thì được <b>tám quẻ đơn</b>. Mỗi quẻ mang một <b>tượng</b> trong trời đất, một <b>tính</b>, một <b>hành</b>, một <b>con số</b> và một <b>người trong nhà</b>; nắm được tám quẻ là có chìa để đọc mọi quẻ ghép về sau.</p>`);
    this.segCtl = seg([
      { id: 'tien', label: 'Tiên thiên' }, { id: 'hau', label: 'Hậu thiên' }, { id: 'lac', label: 'Lạc thư' },
    ], 'tien', (id) => this.setMode(id as Mode));
    p.append(this.segCtl.root, this.modeCard, this.info);
    p.insertAdjacentHTML('beforeend', '<h3>Tám quẻ</h3>');
    p.append(this.table);
    p.insertAdjacentHTML('beforeend', `<p class="hint"><b>Mẹo nhớ hình quẻ:</b> Càn ba liền, Khôn sáu đứt, Chấn ngửa chén, Cấn úp chén, Ly giữa rỗng, Khảm giữa đầy, Đoài khuyết trên, Tốn đứt dưới.</p>${basis('bagua.mnemonic')}`);
    this.setMode('tien', true);
    this.select(0);
  }

  private posOf(idx: number, mode: Mode): Vec3 {
    const t = TRIGRAMS[idx];
    if (mode === 'lac') return cellPos(t.postNum);
    const [x, y] = polar(DIR_ANGLE[mode === 'tien' ? t.preDir : t.postDir], R);
    return [x, y, 0];
  }

  setMode(m: Mode, instant = false): void {
    this.mode = m;
    this.segCtl.set(m);
    TRIGRAMS.forEach((t) => {
      this.field.set(t.idx, { pos: this.posOf(t.idx, m), scale: m === 'lac' ? 2.1 : 1.9 }, instant);
      this.numLabels[t.idx].setHtml(String(m === 'tien' ? t.preNum : t.postNum));
    });
    this.tienGroup.visible = m === 'tien';
    this.hauGroup.visible = m === 'hau';
    this.lacGroup.visible = m === 'lac';
    this.disc.visible = this.discRing.visible = m !== 'lac';
    this.dirLabels.forEach((l) => { l.visible = m !== 'lac'; });
    const T = MODE_TEXT[m];
    this.modeCard.className = 'card glow';
    this.modeCard.innerHTML = `<div class="big">${T.title}</div><p style="margin:6px 0">${T.body}</p><div class="verse" style="margin:8px 0 4px">${T.verse}<small>${T.verseVi}</small></div><div class="hint">${T.note}</div>${basis(T.claim)}`;
    if (m === 'lac') {
      const row = el('div', 'row');
      row.style.marginBottom = '0';
      LAC_LINES.forEach((l, i) => row.append(btn(l.n.join('·'), () => this.setLacLine(i), 'sm')));
      this.modeCard.append(row);
      this.setLacLine(this.lacSel);
    }
    this.renderTable();
    if (this.active) this.stage.flyTo(m === 'lac' ? [0, -1.5, 24] : [0, -5, 34], [0, 0, 0], 1.2);
  }

  private setLacLine(i: number): void {
    this.lacSel = i;
    this.lacTubes.forEach((t, k) => {
      t.visible = k === i;
    });
    const L = LAC_LINES[i];
    this.lacLabel.setHtml(`<b>${L.n.join(' + ')} = ${L.n.reduce((a, b) => a + b, 0)}</b><span class="s">${L.name}</span>`);
  }

  select(idx: number): void {
    this.sel = idx;
    this.field.items.forEach((it, i) => this.field.set(i, { bright: i === idx ? 1.9 : 1 }));
    const t = TRIGRAMS[idx], e = ELEMENTS[t.hanh];
    this.info.innerHTML = `<div class="card">
      <div class="hexhead">${miniHex(t.lines, [], 'lg')}
        <div><div class="big">${t.sym} ${t.name}</div>
        <div class="sub">${t.tuong} · ${t.tuongHV} — ${t.tinh.toLowerCase()}</div></div></div>
      <dl class="kv">
        <dt>Hành</dt><dd>${chip(e.name, e.color)} <span class="sub">${e.mua} · ${e.phuong}</span></dd>
        <dt>Người trong nhà</dt><dd>${t.nguoi}</dd>
        <dt>Thân thể</dt><dd>${t.than}</dd>
        <dt>Tiên thiên</dt><dd>số ${t.preNum} · phương ${t.preDir}</dd>
        <dt>Hậu thiên</dt><dd>số ${t.postNum} · phương ${t.postDir}</dd>
        <dt>Hình quẻ</dt><dd>${t.meo}</dd>
      </dl>${basis('bagua.qualities', 'bagua.hanh', 'bagua.mnemonic')}</div>`;
    this.table.querySelectorAll('tr.click').forEach((tr, i) => tr.classList.toggle('sel', i === idx));
  }

  private renderTable(): void {
    const m = this.mode;
    this.table.innerHTML = `<thead><tr><th>Quẻ</th><th>Tượng</th><th>Hành</th><th>Số</th><th>Phương</th></tr></thead>`;
    const tb = el('tbody');
    TRIGRAMS.forEach((t) => {
      const e = ELEMENTS[t.hanh];
      const tr = el('tr', 'click', `<td>${t.sym} <b>${t.name}</b></td><td>${t.tuong}</td><td style="color:${e.color}">${e.name}</td>
        <td>${m === 'tien' ? t.preNum : t.postNum}</td><td>${m === 'tien' ? t.preDir : t.postDir}</td>`);
      tr.addEventListener('click', () => this.select(t.idx));
      tb.append(tr);
    });
    this.table.append(tb);
  }

  override query(q: URLSearchParams): void {
    const m = q.get('m');
    if (m === 'tien' || m === 'hau' || m === 'lac') {
      this.setMode(m, true);
      this.stage.flyTo(m === 'lac' ? [0, -1.5, 24] : [0, -5, 34], [0, 0, 0], 0);
    }
    if (q.get('s')) this.select(Number(q.get('s')));
  }

  override click(): void {
    if (this.hover >= 0) this.select(this.hover);
  }

  update(dt: number, t: number): void {
    this.age += dt;
    this.field.update(dt);
    this.disc.rotation.z -= dt * 0.3;
    this.discRing.rotation.z += dt * 0.1;

    TRIGRAMS.forEach((tr) => {
      const it = this.field.items[tr.idx];
      const nl = this.nameLabels[tr.idx], nb = this.numLabels[tr.idx];
      nl.position.set(it.pos.x, it.pos.y - (it.n * 0.28 * it.scale) / 2 - 0.95, 0);
      nb.position.set(it.pos.x + 1.35 * it.scale * 0.6, it.pos.y + (it.n * 0.28 * it.scale) / 2 + 0.2, 0);
      nl.element.style.opacity = nb.element.style.opacity = String(Math.min(1, it.show));
    });

    if (this.mode === 'hau') {
      const u = (t * 0.045) % 1;
      this.pulse.position.copy(this.hauCurve.getPointAt(u));
      // sáng quẻ mà điểm sáng đi qua
      const near = HAU_CYCLE[Math.floor(u * 8 + 0.5) % 8];
      this.field.items.forEach((it, i) => { it.tbright = i === this.sel ? 1.9 : i === near ? 1.5 : i === this.hover ? 1.45 : 1; });
    } else {
      this.field.items.forEach((it, i) => { it.tbright = i === this.sel ? 1.9 : i === this.hover ? 1.45 : 1; });
    }
    if (this.mode === 'lac') {
      const tube = this.lacTubes[this.lacSel];
      (tube.material as THREE.MeshBasicMaterial).opacity = 0.55 + Math.sin(t * 4) * 0.25;
    }

    const h = this.stage.pointerIn ? this.field.pick(this.stage.raycaster) : -1;
    if (h !== this.hover) { this.hover = h; this.stage.setCursor(h >= 0); }
  }

  protected override onExit(): void { this.stage.setCursor(false); }
}
