// Phông 3D cho chương Tra lịch: đế sơn mài viền vàng đỡ lưới ngày, bóng đổ và quầng sáng của từng ô, vòng sáng "hôm nay",
// vùng tối làm dịu nền sao, và vành 24 tiết khí phía sau với Mặt Trời ở đúng kinh độ của ngày đang chọn.
import * as THREE from 'three';
import { makeLabel, type Label } from '../core/util';
import { BRANCHES } from '../calendar/sexagenary';
import { TERMS, type TermInstant } from '../calendar/terms';

/** Bước lưới và kích thước ô — phải trùng với chương Tra lịch. */
export const SP = 2.05;
export const TILE = 1.75;
/** Toạ độ y của tâm hàng thứ `row` (0 = hàng đầu). */
export const rowY = (row: number): number => (2.4 - row) * SP;
const TITLE_Y = 3.85 * SP;

const PLATE_FRONT = -0.3;
/** Bề ngang đế; đế 6 hàng có nửa đường chéo ≈ 10,6 nên vành hoàng đạo (11) ôm trọn cả bốn góc. */
const PLATE_W = 7 * SP + 0.5;
// Các vòng đồng tâm với đế (tâm đặt trong layout), nằm ngay sau đế:
//   RING_R   vòng hoàng đạo: thước độ, 24 vạch tiết khí, Mặt Trời, Mặt Trăng, cung tháng
//   R_SEASON vòng mùa – ngũ hành
//   R_LABEL  nhãn 12 Chi và tên tiết khí trong tháng
const RING_Z = -0.95, RING_Y = 1.15, RING_R = 11, R_SEASON = 11.6, R_LABEL = 12.15;
const GOLD = 0xe3bd62;
type El = 'moc' | 'hoa' | 'tho' | 'kim' | 'thuy';
const ELEMENT_COLOR: Record<El, string> = { moc: '#4fe3a0', hoa: '#ff5b3d', tho: '#f0b83c', kim: '#c4d0ee', thuy: '#4c86ff' };
/** [λ đầu, λ cuối, hành]: mùa bắt đầu ở tiết Lập (315°, 45°, 135°, 225°); 18° (≈ 18 ngày) trước mỗi tiết Lập là Thổ vượng. */
const SEASONS: [number, number, El][] = [[315, 27, 'moc'], [27, 45, 'tho'], [45, 117, 'hoa'], [117, 135, 'tho'], [135, 207, 'kim'], [207, 225, 'tho'], [225, 297, 'thuy'], [297, 315, 'tho']];
/** Chi ở giữa mùa: Tý – Đông, Mão – Xuân, Ngọ – Hạ, Dậu – Thu. */
const CARDINAL: Partial<Record<number, [string, El]>> = { 0: ['Đông', 'thuy'], 3: ['Xuân', 'moc'], 6: ['Hạ', 'hoa'], 9: ['Thu', 'kim'] };

/** Góc trên vành của kinh độ Mặt Trời λ (độ): Tý / Đông chí ở dưới, Ngọ / Hạ chí ở trên, Mão bên trái, Dậu bên phải;
 *  Mặt Trời đi theo chiều kim đồng hồ — cách vẽ vòng 12 Chi truyền thống (phương Nam ở trên). */
export const ringAngle = (lambda: number): number => THREE.MathUtils.degToRad(180 - lambda);

function roundedRect(w: number, h: number, r: number): THREE.Shape {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

/** Khung chữ nhật bo góc (rỗng giữa) dày `t`. */
function frameGeometry(w: number, h: number, r: number, t: number): THREE.ShapeGeometry {
  const s = roundedRect(w, h, r);
  s.holes.push(roundedRect(w - 2 * t, h - 2 * t, Math.max(0.01, r - t)) as unknown as THREE.Path);
  return new THREE.ShapeGeometry(s, 12);
}

/** Kết cấu alpha: hình vuông bo góc mờ dần ra mép. `inner` = nửa cạnh phần đặc (theo tỉ lệ nửa tấm), `soft` = độ nhoè. */
function softSquare(inner: number, soft: number, size = 128): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = c.height = size;
  const ctx = c.getContext('2d')!, img = ctx.createImageData(size, size), rr = 0.14;
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const u = ((x + 0.5) / size) * 2 - 1, v = ((y + 0.5) / size) * 2 - 1;
    const qx = Math.abs(u) - inner + rr, qy = Math.abs(v) - inner + rr;
    const d = Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - rr;
    let a = THREE.MathUtils.clamp(1 - d / soft, 0, 1); a = a * a * (3 - 2 * a);
    const i = (y * size + x) * 4; img.data[i] = img.data[i + 1] = img.data[i + 2] = 255; img.data[i + 3] = Math.round(a * 255);
  }
  ctx.putImageData(img, 0, 0);
  return new THREE.CanvasTexture(c);
}

/** Kết cấu alpha tròn: đậm ở tâm, trong dần ra mép. */
function radial(size = 256): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = c.height = size;
  const ctx = c.getContext('2d')!, g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.45, 'rgba(255,255,255,0.85)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(c);
}

/** Kết cấu pha trăng: đĩa tối + phần sáng theo góc cách Mặt Trời `e` (rad, 0 = sóc, π = vọng); trăng non sáng bên phải. */
function phaseTexture(size = 128): { tex: THREE.CanvasTexture; draw(e: number): void } {
  const c = document.createElement('canvas'); c.width = c.height = size;
  const ctx = c.getContext('2d')!, tex = new THREE.CanvasTexture(c), m = size / 2, r = size * 0.42;
  tex.colorSpace = THREE.SRGBColorSpace;
  let last = -1;
  return {
    tex,
    draw(e: number) {
      const q = Math.round(((e % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI) / (2 * Math.PI) * 120) % 120;
      if (q === last) return;
      last = q;
      const a = (q / 120) * 2 * Math.PI, waxing = a <= Math.PI, lit = (1 - Math.cos(a)) / 2;
      ctx.clearRect(0, 0, size, size);
      const glow = ctx.createRadialGradient(m, m, r * 0.9, m, m, m);
      glow.addColorStop(0, `rgba(200,215,255,${0.25 * lit + 0.05})`); glow.addColorStop(1, 'rgba(200,215,255,0)');
      ctx.fillStyle = glow; ctx.fillRect(0, 0, size, size);
      ctx.fillStyle = '#20243a'; ctx.beginPath(); ctx.arc(m, m, r, 0, 2 * Math.PI); ctx.fill();
      ctx.fillStyle = '#eef0ff'; ctx.beginPath(); ctx.arc(m, m, r, -Math.PI / 2, Math.PI / 2, !waxing); ctx.fill();
      ctx.fillStyle = lit > 0.5 ? '#eef0ff' : '#20243a';
      ctx.beginPath(); ctx.ellipse(m, m, Math.max(0.01, r * Math.abs(Math.cos(a))), r, 0, 0, 2 * Math.PI); ctx.fill();
      ctx.strokeStyle = 'rgba(238,240,255,0.35)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(m, m, r, 0, 2 * Math.PI); ctx.stroke();
      tex.needsUpdate = true;
    },
  };
}

export interface TileState { x: number; y: number; z: number; glow: THREE.Color | null; visible: boolean }

export class AlmanacBackdrop {
  group = new THREE.Group();
  private plate: THREE.Mesh;
  private rim: THREE.Mesh;
  private plateGeo = new Map<number, [THREE.BufferGeometry, THREE.BufferGeometry]>();
  private shadows: THREE.InstancedMesh;
  private glows: THREE.InstancedMesh;
  private today: THREE.Mesh;
  private ring = new THREE.Group();
  private band: THREE.Mesh;
  private ticks: THREE.InstancedMesh;
  private sun: THREE.Mesh;
  private halo: THREE.Mesh;
  private chiLabels: Label[] = [];
  private termLabels: Label[] = [];
  private sunAngle = NaN;
  private sunTarget = 0;
  private elong = 0;
  private elongTarget = 0;
  private moon!: THREE.Mesh;
  private moonTex!: ReturnType<typeof phaseTexture>;
  private elongArc!: THREE.Mesh;
  private o = new THREE.Object3D();
  private c = new THREE.Color();

  constructor() {
    // vùng tối sau lưng: dìm nền sao ở giữa màn hình, để sao chỉ còn lấp lánh quanh rìa
    const vig = new THREE.Mesh(new THREE.PlaneGeometry(110, 110), new THREE.MeshBasicMaterial({ color: 0x010208, map: radial(), transparent: true, opacity: 0.82, depthWrite: false }));
    vig.position.set(0, 2, -14); vig.renderOrder = -5;

    // đế sơn mài + chỉ vàng
    // đế hơi trong (như sơn mài phủ kính) để đoạn vành và Mặt Trời nằm sau đế vẫn ánh lên mờ mờ, không mất hẳn
    this.plate = new THREE.Mesh(undefined, new THREE.MeshStandardMaterial({ color: 0x0c0e1b, roughness: 0.3, metalness: 0.65, transparent: true, opacity: 0.8 }));
    this.rim = new THREE.Mesh(undefined, new THREE.MeshBasicMaterial({ color: new THREE.Color(GOLD).multiplyScalar(0.8), toneMapped: false, transparent: true, opacity: 0.9 }));

    // bóng đổ mềm của ô lên đế, và quầng sáng phía sau các ô "tốt"
    this.shadows = new THREE.InstancedMesh(new THREE.PlaneGeometry(2.5, 2.5), new THREE.MeshBasicMaterial({ color: 0x000000, map: softSquare(0.7, 0.3), transparent: true, opacity: 0.85, depthWrite: false }), 42);
    this.glows = new THREE.InstancedMesh(new THREE.PlaneGeometry(2.6, 2.6), new THREE.MeshBasicMaterial({ map: softSquare(0.64, 0.36), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }), 42);
    for (const m of [this.shadows, this.glows]) { m.frustumCulled = false; for (let i = 0; i < 42; i++) m.setColorAt(i, this.c.set(0)); }

    // khung sáng quanh ô hôm nay, nhịp thở chậm
    this.today = new THREE.Mesh(frameGeometry(TILE + 0.02, TILE + 0.02, 0.16, 0.08), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffd98a).multiplyScalar(1.6), toneMapped: false, transparent: true }));
    this.today.visible = false;

    this.group.add(vig, this.plate, this.rim, this.shadows, this.glows, this.today, this.buildRing());
    this.band = this.ring.getObjectByName('band') as THREE.Mesh;
    this.ticks = this.ring.getObjectByName('ticks') as THREE.InstancedMesh;
    this.sun = this.ring.getObjectByName('sun') as THREE.Mesh;
    this.halo = this.ring.getObjectByName('halo') as THREE.Mesh;
  }

  private buildRing(): THREE.Group {
    const R = RING_R, g = this.ring;
    g.position.set(0, RING_Y, RING_Z);
    const line = (r: number, w: number, op: number, color = 0xc9a75a) => new THREE.Mesh(new THREE.RingGeometry(r - w, r + w, 360), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: op, depthWrite: false }));
    g.add(line(R, 0.03, 0.6), line(R - 0.32, 0.01, 0.25), line(R_SEASON + 0.32, 0.012, 0.2));
    // thước độ: vạch nhỏ mỗi 5°, như mặt la bàn / bàn thiên văn
    const minor = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: 0x8a7a50, transparent: true, opacity: 0.55, depthWrite: false }), 72);
    minor.frustumCulled = false;
    for (let i = 0; i < 72; i++) {
      const a = THREE.MathUtils.degToRad(i * 5), len = i % 2 ? 0.14 : 0.22;
      this.o.position.set(Math.cos(a) * (R - 0.03 - len / 2), Math.sin(a) * (R - 0.03 - len / 2), 0);
      this.o.rotation.set(0, 0, a); this.o.scale.set(len, 0.025, 1); this.o.updateMatrix(); minor.setMatrixAt(i, this.o.matrix);
    }
    // vòng mùa – ngũ hành: Mộc/Xuân, Hỏa/Hạ, Kim/Thu, Thủy/Đông bắt đầu ở bốn tiết Lập; Thổ vượng 18 ngày cuối mỗi mùa (tứ quý)
    for (const [l1, l2, el] of SEASONS) {
      const span = ((l2 - l1) % 360 + 360) % 360 - 0.8;
      const arc = new THREE.Mesh(new THREE.RingGeometry(R_SEASON - 0.07, R_SEASON + 0.07, 32, 1, ringAngle(l1 + 0.4 + span), THREE.MathUtils.degToRad(span)),
        new THREE.MeshBasicMaterial({ color: ELEMENT_COLOR[el], transparent: true, opacity: 0.6, depthWrite: false }));
      g.add(arc);
    }
    // cung của tháng dương lịch đang xem trên hoàng đạo
    const band = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ color: new THREE.Color(GOLD).multiplyScalar(0.9), transparent: true, opacity: 0.5, depthWrite: false, toneMapped: false }));
    band.name = 'band';
    // 24 vạch: tiết (mở đầu tháng) dài, trung khí ngắn
    const ticks = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ toneMapped: false, transparent: true, depthWrite: false }), 24);
    ticks.name = 'ticks'; ticks.frustumCulled = false;
    TERMS.forEach((t, i) => {
      const len = t.kind === 'tiet' ? 0.8 : 0.45, a = ringAngle(t.lambda);
      this.o.position.set(Math.cos(a) * (R + len / 2 - 0.1), Math.sin(a) * (R + len / 2 - 0.1), 0);
      this.o.rotation.set(0, 0, a); this.o.scale.set(len, t.kind === 'tiet' ? 0.06 : 0.04, 1); this.o.updateMatrix();
      ticks.setMatrixAt(i, this.o.matrix); ticks.setColorAt(i, this.c.set(0x7a6a40));
    });
    // Mặt Trời
    const sun = new THREE.Mesh(new THREE.SphereGeometry(0.34, 24, 16), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffd27a).multiplyScalar(2.2), toneMapped: false }));
    sun.name = 'sun';
    const halo = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 2.4), new THREE.MeshBasicMaterial({ color: 0xffc860, map: radial(), transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
    halo.name = 'halo';
    // Mặt Trăng (vẽ pha theo góc cách Mặt Trời) và cung bạc nối hai vầng: độ dài cung = tuổi trăng ≈ ngày âm × 12,2°
    this.moonTex = phaseTexture();
    this.moon = new THREE.Mesh(new THREE.PlaneGeometry(0.85, 0.85), new THREE.MeshBasicMaterial({ map: this.moonTex.tex, transparent: true, depthWrite: false, toneMapped: false, color: new THREE.Color(1.25, 1.25, 1.3) }));
    this.elongArc = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xdfe6ff).multiplyScalar(0.95), transparent: true, opacity: 0.6, depthWrite: false, toneMapped: false }));
    g.add(minor, band, ticks, this.elongArc, sun, halo, this.moon);
    // 12 Chi ở giữa mỗi tháng tiết khí (trung khí): Tý ở 270° … ; nhãn đặt ngoài cùng để không đè lên lưới ngày.
    // Bốn Chi chính giữa mùa (Tý, Mão, Ngọ, Dậu) ghi thêm tên mùa theo màu hành.
    BRANCHES.forEach((b, i) => {
      const a = ringAngle(270 + 30 * i), l = makeLabel('', 'ringchi');
      l.position.set(Math.cos(a) * R_LABEL, Math.sin(a) * R_LABEL, 0);
      this.chiLabels.push(l); g.add(l);
    });
    for (let i = 0; i < 3; i++) { const l = makeLabel('', 'ringterm'); l.visible = false; this.termLabels.push(l); g.add(l); }
    return g;
  }

  /** Màn hẹp thì ẩn vành tiết khí / Can Chi (kèm nhãn), chỉ giữ đế và lưới ngày. */
  showRing(on: boolean): void { this.ring.visible = on; }

  /** Đặt đế theo số hàng của tháng (4–6); vành là đường tròn thật, đồng tâm với đế và ôm trọn cả bốn góc đế. */
  layout(rows: number): void {
    const top = TITLE_Y + 0.75, bottom = rowY(rows - 1) - TILE / 2 - 0.4, w = PLATE_W, h = top - bottom;
    let geo = this.plateGeo.get(rows);
    if (!geo) {
      const plate = new THREE.ExtrudeGeometry(roundedRect(w, h, 0.7), { depth: 0.25, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.06, bevelSegments: 3, curveSegments: 12 });
      plate.translate(0, (top + bottom) / 2, PLATE_FRONT - 0.31);
      const rim = frameGeometry(w + 0.1, h + 0.1, 0.75, 0.035);
      rim.translate(0, (top + bottom) / 2, PLATE_FRONT + 0.005);
      geo = [plate, rim];
      this.plateGeo.set(rows, geo);
    }
    this.plate.geometry = geo[0];
    this.rim.geometry = geo[1];
    this.ring.position.y = (top + bottom) / 2;
  }

  /** Vành tiết khí cho tháng dương lịch đang xem: cung [λ đầu tháng, λ cuối tháng], các tiết khí rơi trong tháng, tháng tiết khí hiện hành. */
  setMonth(lambdaStart: number, lambdaEnd: number, terms: TermInstant[], monthBranch: number): void {
    const span = ((lambdaEnd - lambdaStart) % 360 + 360) % 360;
    this.band.geometry.dispose();
    this.band.geometry = new THREE.RingGeometry(RING_R - 0.16, RING_R + 0.16, 48, 1, ringAngle(lambdaStart + span), THREE.MathUtils.degToRad(span));
    const inMonth = new Set(terms.map((t) => t.def.idx));
    TERMS.forEach((t, i) => this.ticks.setColorAt(i, this.c.set(inMonth.has(t.idx) ? 0xffd27a : 0x7a6a40).multiplyScalar(inMonth.has(t.idx) ? 1.6 : 1)));
    this.ticks.instanceColor!.needsUpdate = true;
    // tên tiết khí trong tháng: trung khí trùng chỗ nhãn Chi nên ghi gộp vào nhãn Chi; tiết đặt nhãn riêng
    this.chiLabels.forEach((l, i) => {
      l.element.classList.toggle('on', i === monthBranch);
      const khi = terms.find((t) => t.def.kind === 'khi' && Math.round(((t.def.lambda - 270 + 360) % 360) / 30) % 12 === i);
      const season = CARDINAL[i];
      l.setHtml(`<span class="hz">${BRANCHES[i].han}</span>${BRANCHES[i].name}${season ? `<i style="color:${ELEMENT_COLOR[season[1]]}">${season[0]}</i>` : ''}${khi ? `<small>${khi.def.vi} ${khi.vn.d}/${khi.vn.m}</small>` : ''}`);
    });
    const tiet = terms.filter((t) => t.def.kind === 'tiet');
    this.termLabels.forEach((l, i) => {
      const t = tiet[i];
      l.visible = !!t;
      if (!t) return;
      const a = ringAngle(t.def.lambda);
      l.position.set(Math.cos(a) * R_LABEL, Math.sin(a) * R_LABEL, 0);
      l.setHtml(`<b>${t.def.vi}</b><small>${t.vn.d}/${t.vn.m}</small>`);
    });
  }

  /** Kinh độ Mặt Trời và Mặt Trăng của ngày đang chọn (độ). */
  setSky(sunLambda: number, moonLambda: number): void {
    this.sunTarget = ringAngle(sunLambda);
    this.elongTarget = THREE.MathUtils.degToRad(((moonLambda - sunLambda) % 360 + 360) % 360);
    if (Number.isNaN(this.sunAngle)) { this.sunAngle = this.sunTarget; this.elong = this.elongTarget; this.drawElong(); }
  }

  /** Vẽ lại cung Mặt Trời → Mặt Trăng và pha trăng theo góc cách hiện tại. */
  private drawElong(): void {
    this.elongArc.geometry.dispose();
    this.elongArc.geometry = new THREE.RingGeometry(RING_R - 0.5, RING_R - 0.42, 96, 1, 0, Math.max(0.001, this.elong));
    this.moonTex.draw(this.elong);
  }

  update(dt: number, t: number, tiles: TileState[], todayIdx: number, calm: boolean): void {
    for (let i = 0; i < 42; i++) {
      const s = tiles[i];
      // bóng: ô càng nổi cao, bóng càng lệch và loang rộng
      this.o.rotation.set(0, 0, 0);
      this.o.position.set(s.x + 0.14 + s.z * 0.18, s.y - 0.2 - s.z * 0.28, PLATE_FRONT + 0.01);
      this.o.scale.setScalar(s.visible ? 1 + s.z * 0.22 : 0.0001);
      this.o.updateMatrix(); this.shadows.setMatrixAt(i, this.o.matrix);
      this.o.position.set(s.x, s.y, s.z - 0.17);
      this.o.scale.setScalar(s.visible && s.glow ? 1 : 0.0001);
      this.o.updateMatrix(); this.glows.setMatrixAt(i, this.o.matrix);
      this.glows.setColorAt(i, s.glow ? this.c.copy(s.glow).multiplyScalar(calm ? 0.26 : 0.24 + 0.05 * Math.sin(t * 1.3 + i * 0.7)) : this.c.set(0));
    }
    this.shadows.instanceMatrix.needsUpdate = true;
    this.glows.instanceMatrix.needsUpdate = true;
    if (this.glows.instanceColor) this.glows.instanceColor.needsUpdate = true;

    this.today.visible = todayIdx >= 0 && tiles[todayIdx].visible;
    if (this.today.visible) {
      const s = tiles[todayIdx];
      this.today.position.set(s.x, s.y, s.z + 0.16);
      (this.today.material as THREE.MeshBasicMaterial).opacity = calm ? 0.9 : 0.6 + 0.4 * (0.5 + 0.5 * Math.sin(t * 2.2));
    }

    // Mặt Trời trượt theo cung ngắn nhất tới vị trí mới
    let d = this.sunTarget - this.sunAngle;
    d = Math.atan2(Math.sin(d), Math.cos(d));
    this.sunAngle += calm ? d : d * (1 - Math.exp(-6 * dt));
    const p = new THREE.Vector3(Math.cos(this.sunAngle) * RING_R, Math.sin(this.sunAngle) * RING_R, 0.02);
    this.sun.position.copy(p); this.halo.position.copy(p).setZ(0.01);
    // Mặt Trăng đi trước Mặt Trời một góc = tuổi trăng (theo chiều λ tăng, tức chiều kim đồng hồ trên vành)
    let de = this.elongTarget - this.elong;
    de = Math.atan2(Math.sin(de), Math.cos(de));
    if (Math.abs(de) > 1e-4) {
      this.elong += calm ? de : de * (1 - Math.exp(-6 * dt));
      this.elong = ((this.elong % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
      this.drawElong();
    }
    const ma = this.sunAngle - this.elong;
    this.moon.position.set(Math.cos(ma) * RING_R, Math.sin(ma) * RING_R, 0.04);
    this.elongArc.rotation.z = ma;
    this.halo.scale.setScalar(calm ? 1 : 1 + 0.06 * Math.sin(t * 1.7));
  }
}
