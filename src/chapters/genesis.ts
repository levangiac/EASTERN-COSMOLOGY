import * as THREE from 'three';
import { basis } from '../cite';
import { Chapter, type App } from './chapter';
import type { Stage } from '../core/stage';
import { GlyphField } from '../core/glyphfield';
import { makeLabel, polar, taijituMesh, ringLine, type Label } from '../core/util';
import { fuxiAngle, hexOf, trigramOf } from '../logic';
import { btn, el, seg, miniHex } from '../ui';

const LEVEL_R = [0, 3.8, 6.4, 9.2, 12.0, 14.8, 17.6];
const LEVEL_S = [0, 1.8, 1.6, 1.4, 1.15, 0.95, 0.8];
const off = (k: number) => (1 << k) - 2; // chỉ số đầu của bậc k trong GlyphField
const YANG = new THREE.Color(0xe9c46a);
const YIN = new THREE.Color(0x8ea8ff);

const STEPS: { id: string; label: string; title: string; text: string }[] = [
  { id: '0', label: 'Thái cực', title: 'Thái cực', text: 'Cái toàn thể chưa phân, sẽ sinh ra cả âm lẫn dương.' },
  { id: '1', label: 'Lưỡng nghi', title: 'Lưỡng nghi — 2', text: 'Một chia làm hai. Vạch liền ▬▬ là dương, vạch đứt ▬ ▬ là âm; dương đứng trước, âm đứng sau.' },
  { id: '2', label: 'Tứ tượng', title: 'Tứ tượng — 4', text: 'Chồng thêm một vạch lên mỗi nghi, hai thành bốn: thái dương, thiếu âm, thiếu dương, thái âm.' },
  { id: '3', label: 'Bát quái', title: 'Bát quái — 8', text: 'Thêm vạch thứ ba, bốn thành tám quẻ đơn: Càn, Đoài, Ly, Chấn, Tốn, Khảm, Cấn, Khôn, đúng thứ tự Tiên thiên 1 đến 8.' },
  { id: '4', label: '16', title: 'Thêm vạch thứ tư — 16', text: 'Phép chia không dừng ở tám: thêm một vạch nữa phía trên, tám thành mười sáu.' },
  { id: '5', label: '32', title: 'Thêm vạch thứ năm — 32', text: 'Lại thêm một vạch, thành ba mươi hai. Quẻ luôn lớn lên từ dưới, dương trước âm sau.' },
  { id: '6', label: '64', title: 'Lục thập tứ quái — 64', text: 'Đến vạch thứ sáu thì đủ 2⁶ = 64 quẻ, tất cả từ phép 「一分為二」, một chia làm hai. Bấm vào một quẻ để xem hào và biến của nó.' },
];
const TIER_NAMES: Record<number, string[]> = {
  1: ['Dương', 'Âm'],
  2: ['Thái dương', 'Thiếu âm', 'Thiếu dương', 'Thái âm'],
};

export class Genesis extends Chapter {
  field = new GlyphField(126, { pitch: 0.25, barH: 0.13 });
  disc: THREE.Mesh;
  edges: THREE.LineSegments;
  edgePos: Float32Array;
  labels: Label[] = [];
  tip: Label;
  level = 0;
  hover = -1;
  seg;
  descTitle = el('div', 'big');
  descText = el('p');
  playBtn: HTMLButtonElement;
  timer: number | undefined;
  extraBtn = el('div', 'row');

  constructor(stage: Stage, app: App) {
    super(stage, app, { id: 'genesis', heading: 'Âm dương & sự sinh thành', cam: { pos: [0, -3, 14] } });

    this.root.add(this.field);
    this.disc = taijituMesh(1);
    this.disc.position.z = -0.2;
    this.root.add(this.disc);
    [LEVEL_R[1], LEVEL_R[3], LEVEL_R[6]].forEach((r) => this.root.add(ringLine(r, 0xe3bd62, 0.1)));

    this.edgePos = new Float32Array(126 * 6);
    const g = new THREE.BufferGeometry();
    const attr = new THREE.BufferAttribute(this.edgePos, 3);
    attr.setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('position', attr);
    this.edges = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0xe3bd62, transparent: true, opacity: 0.3, toneMapped: false }));
    this.edges.frustumCulled = false;
    this.root.add(this.edges);

    for (let i = 0; i < 14; i++) {
      const l = makeLabel('', 'tri');
      l.visible = false;
      this.labels.push(l);
      this.root.add(l);
    }
    this.tip = makeLabel('', 'tip');
    this.tip.visible = false;
    this.root.add(this.tip);

    // đặt sẵn đích của mọi nút
    for (let k = 1; k <= 6; k++) {
      for (let n = 0; n < 1 << k; n++) {
        const lines = Array.from({ length: k }, (_, j) => ((n >> (k - 1 - j)) & 1 ? 0 : 1));
        const [x, y] = polar(fuxiAngle(n, 1 << k), LEVEL_R[k]);
        this.field.set(off(k) + n, {
          lines, colors: lines.map((v) => (v ? YANG : YIN)), pos: [x, y, 0], scale: LEVEL_S[k], show: 0, data: { k, n },
        }, true);
      }
    }

    // panel
    const p = this.panel;
    p.insertAdjacentHTML('beforeend', `<p class="lead">Từ một khối chưa phân, mọi quẻ được dựng nên bằng <b>một phép làm lặp đi lặp lại</b>: chia đôi thành âm và dương, rồi chia đôi tiếp.</p>
      <div class="verse">易有太極，是生兩儀，兩儀生四象，四象生八卦<small>Thái cực → Lưỡng nghi → Tứ tượng → Bát quái</small></div>${basis('genesis.split')}`);
    this.seg = seg(STEPS.map((s) => ({ id: s.id, label: s.label })), '0', (id) => this.setLevel(Number(id)));
    p.append(this.seg.root);
    const prow = el('div', 'row');
    this.playBtn = btn('▶ Tự chạy', () => this.togglePlay(), 'sm');
    prow.append(btn('‹', () => this.setLevel(this.level - 1), 'sm'), this.playBtn, btn('›', () => this.setLevel(this.level + 1), 'sm'));
    p.append(prow);
    const card = el('div', 'card glow');
    card.append(this.descTitle, this.descText, this.extraBtn);
    p.append(card);
    p.insertAdjacentHTML('beforeend', `<h3>Các khái niệm</h3>
      <dl class="kv">
        <dt>Thái cực</dt><dd>cái toàn thể chưa phân</dd>
        <dt>Âm dương</dt><dd>hai mặt đối lập mà nương nhau. Dương: động, sáng, cứng, mở ra. Âm: tĩnh, tối, mềm, đóng lại${basis('genesis.yinyang')}</dd>
        <dt>Vạch</dt><dd>${miniHex([1], [], '')} dương &nbsp; ${miniHex([0], [], '')} âm</dd>
      </dl>
      <p class="hint" style="margin-top:12px">Quẻ luôn dựng từ <b>dưới lên</b>. Ở mỗi bậc, nhánh dương nằm trước nhánh âm — đọc vòng ngoài theo thứ tự này ra đúng thứ tự Tiên thiên.</p>${basis('genesis.bottomUp', 'bagua.xiantian')}`);
    this.setLevel(0, true);
  }

  setLevel(L: number, instant = false): void {
    L = Math.max(0, Math.min(6, L));
    this.level = L;
    this.seg.set(String(L));
    for (let k = 1; k <= 6; k++) {
      for (let n = 0; n < 1 << k; n++) {
        const idx = off(k) + n;
        const it = this.field.items[idx];
        const parent: [number, number, number] = k === 1 ? [0, 0, 0] : (() => {
          const pi = this.field.items[off(k - 1) + (n >> 1)];
          return [pi.tpos.x, pi.tpos.y, 0];
        })();
        if (k <= L) {
          if (it.tshow === 0 && !instant) this.field.set(idx, { pos: parent }, true);
          this.field.set(idx, {
            show: 1, delay: instant ? 0 : (n % 8) * 0.025,
            pos: (() => { const [x, y] = polar(fuxiAngle(n, 1 << k), LEVEL_R[k]); return [x, y, 0] as [number, number, number]; })(),
          }, instant);
        } else {
          this.field.set(idx, { show: 0, pos: parent, delay: 0 }, instant);
        }
      }
    }
    // nhãn
    this.labels.forEach((l) => { l.visible = false; });
    if (L >= 1 && L <= 3) {
      for (let n = 0; n < 1 << L; n++) {
        const l = this.labels[off(L) - off(1) + n];
        const lines = this.field.items[off(L) + n].lines.slice(0, L);
        l.setHtml(L === 3
          ? `<span class="hz">${trigramOf(lines).han}</span>${trigramOf(lines).name}<span class="s">${trigramOf(lines).tuong}</span>`
          : `<b>${TIER_NAMES[L][n]}</b>`);
        l.visible = true;
      }
    }
    const S = STEPS[L];
    this.descTitle.textContent = S.title;
    this.descText.textContent = S.text;
    this.extraBtn.innerHTML = '';
    if (L === 3) this.extraBtn.append(btn('Xem tám quẻ đơn →', () => this.app.goto('bagua'), 'sm primary'));
    if (L === 6) this.extraBtn.append(btn('Xem 64 quẻ →', () => this.app.goto('hexagrams'), 'sm primary'));
    const dist = 13 + LEVEL_R[L] * 2.85;
    if (this.active) this.stage.flyTo([0, -LEVEL_R[L] * 0.28, dist], [0, 0, 0], 1.3);
  }

  private togglePlay(): void {
    if (this.timer) { this.stopPlay(); return; }
    this.playBtn.textContent = '❚❚ Dừng';
    if (this.level >= 6) this.setLevel(0);
    this.timer = window.setInterval(() => {
      if (this.level >= 6) { this.stopPlay(); return; }
      this.setLevel(this.level + 1);
    }, 2200);
  }
  private stopPlay(): void {
    if (this.timer) clearInterval(this.timer);
    this.timer = undefined;
    this.playBtn.textContent = '▶ Tự chạy';
  }

  override query(q: URLSearchParams): void {
    const l = q.get('l');
    if (l !== null) {
      this.setLevel(Number(l), true);
      this.stage.flyTo([0, -LEVEL_R[this.level] * 0.28, 13 + LEVEL_R[this.level] * 2.85], [0, 0, 0], 0);
    }
  }

  protected override onEnter(): void {
    const dist = 13 + LEVEL_R[this.level] * 2.85;
    this.stage.flyTo([0, -LEVEL_R[this.level] * 0.28, dist], [0, 0, 0], 1.3);
  }
  protected override onExit(): void { this.stopPlay(); this.stage.setCursor(false); }

  override click(): void {
    if (this.hover < 0) return;
    const d = this.field.items[this.hover].data as { k: number; n: number } | null;
    if (d?.k === 6) {
      const lines = this.field.items[this.hover].lines.slice(0, 6);
      this.app.openHex(lines);
    } else if (d?.k === 3) this.app.goto('bagua');
  }

  update(dt: number, t: number): void {
    this.age += dt;
    this.field.update(dt);
    this.disc.rotation.z -= dt * 0.25;
    const target = this.level === 0 ? 2.6 : 1.05;
    this.disc.scale.setScalar(THREE.MathUtils.damp(this.disc.scale.x, target, 5, dt));

    // cạnh nối cha–con
    const a = this.edgePos;
    for (let k = 1; k <= 6; k++) {
      for (let n = 0; n < 1 << k; n++) {
        const i = off(k) + n, it = this.field.items[i];
        const par = k === 1 ? null : this.field.items[off(k - 1) + (n >> 1)];
        const px = par ? par.pos.x : 0, py = par ? par.pos.y : 0;
        const vis = it.show > 0.05;
        const o = i * 6;
        a[o] = px; a[o + 1] = py; a[o + 2] = 0;
        a[o + 3] = vis ? it.pos.x : px; a[o + 4] = vis ? it.pos.y : py; a[o + 5] = 0;
      }
    }
    this.edges.geometry.attributes.position.needsUpdate = true;

    // nhãn bám theo ký tự
    if (this.level >= 1 && this.level <= 3) {
      for (let n = 0; n < 1 << this.level; n++) {
        const it = this.field.items[off(this.level) + n];
        const l = this.labels[off(this.level) - off(1) + n];
        l.position.set(it.pos.x, it.pos.y - (it.n * 0.25 * it.scale) / 2 - 0.65, 0);
        l.element.style.opacity = String(Math.min(1, it.show));
      }
    }

    // rê chuột
    const h = this.stage.pointerIn ? this.field.pick(this.stage.raycaster) : -1;
    const hit = h >= 0 && this.field.items[h].show > 0.8 ? h : -1;
    if (hit !== this.hover) {
      if (this.hover >= 0) this.field.set(this.hover, { bright: 1 });
      this.hover = hit;
      if (hit >= 0) this.field.set(hit, { bright: 1.7 });
      this.stage.setCursor(hit >= 0 && ((this.field.items[hit].data as { k: number }).k >= 3));
    }
    if (hit >= 0) {
      const it = this.field.items[hit];
      const d = it.data as { k: number };
      const lines = it.lines.slice(0, d.k);
      let html = '';
      if (d.k === 6) { const hx = hexOf(lines); html = `<b>${hx.fullName}</b> · ${hx.num}`; }
      else if (d.k === 3) { const tr = trigramOf(lines); html = `<b>${tr.name}</b> ${tr.sym} · ${tr.tuong}`; }
      else html = `${d.k} vạch`;
      this.tip.setHtml(html);
      this.tip.position.set(it.pos.x, it.pos.y + (it.n * 0.25 * it.scale) / 2 + 0.5, 0);
      this.tip.visible = true;
    } else this.tip.visible = false;
    void t;
  }
}
