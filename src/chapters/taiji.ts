import * as THREE from 'three';
import { basis } from '../cite';
import type { ClaimId } from '../sources';
import { Chapter, type App, type ChapterId } from './chapter';
import type { Stage } from '../core/stage';
import { glowSprite, glowTexture, makeLabel, ringLine, taijituMesh, type Label } from '../core/util';
import { btn, el, seg, type Seg } from '../ui';

interface Ripple { mesh: THREE.Mesh; age: number }

export class TaiJi extends Chapter {
  disc: THREE.Mesh;
  galaxy: THREE.Points;
  rings: THREE.Mesh[] = [];
  ripples: Ripple[] = [];
  hovered = false;
  launching = 0;
  /** 0 Vô cực · 1 Thái cực (toàn thể chưa phân) · 2 Lưỡng nghi (âm dương đã phân) */
  phase = 1;
  orb: THREE.Group;
  orbMesh: THREE.Mesh;
  voidRing: THREE.Line;
  heroLbl: Label;
  k = { orb: 1, disc: 0, rings: 0, gal: 0, ring: 0 };
  phaseSeg!: Seg;
  phaseCard = el('div', 'card glow');

  constructor(stage: Stage, app: App) {
    super(stage, app, {
      id: 'taiji', heading: 'Thái cực',
      cam: { pos: [0, -3, 28], target: [0, -2.2, 0] },
    });

    this.disc = taijituMesh(3.4);
    (this.disc.material as THREE.MeshBasicMaterial).opacity = 0;
    this.root.add(this.disc);
    const halo = glowSprite(0xe3bd62, 11, 0.28);
    halo.position.z = -0.4;
    this.root.add(halo);

    // Thái cực chưa phân: một khối sáng thuần nhất, chưa có âm dương
    this.orb = new THREE.Group();
    this.orbMesh = new THREE.Mesh(new THREE.SphereGeometry(3.0, 64, 40), new THREE.MeshBasicMaterial({ color: 0xfff1cf, toneMapped: false, transparent: true }));
    const core = glowSprite(0xffe9b0, 9, 0.7);
    const aura = glowSprite(0xe3bd62, 22, 0.35);
    this.orb.add(aura, this.orbMesh, core);
    this.root.add(this.orb);
    this.voidRing = ringLine(3.0, 0xe3bd62, 0.25);
    this.root.add(this.voidRing);

    // các vòng quay: ba lớp của Dịch
    [3.8, 5.0, 6.6].forEach((r, i) => {
      const m = new THREE.Mesh(
        new THREE.TorusGeometry(r, i === 0 ? 0.035 : 0.018, 8, 160),
        new THREE.MeshBasicMaterial({ color: i === 0 ? 0xe3bd62 : 0x8fa0ff, transparent: true, opacity: 0, toneMapped: false }),
      );
      m.userData.max = i === 0 ? 0.9 : 0.4;
      m.rotation.x = 0.12 * (i + 1);
      this.rings.push(m);
      this.root.add(m);
    });
    this.root.add(ringLine(9.5, 0xe3bd62, 0.12));

    // thiên hà hai nhánh: một nhánh dương (vàng), một nhánh âm (lam) — toàn thể chưa phân
    const N = 9000;
    const pos = new Float32Array(N * 3), col = new Float32Array(N * 3);
    const gold = new THREE.Color(0xffd98a), blue = new THREE.Color(0x6f8cff), c = new THREE.Color();
    for (let i = 0; i < N; i++) {
      const arm = i % 2;
      const u = Math.random();
      const r = 4.2 + Math.pow(u, 0.75) * 24;
      const a = r * 0.3 + arm * Math.PI + (Math.random() - 0.5) * (0.5 + u * 0.9);
      const z = (Math.random() - 0.5) * (2.2 - u * 1.6) * (Math.random() < 0.15 ? 2.4 : 1);
      pos.set([Math.cos(a) * r, Math.sin(a) * r, z], i * 3);
      c.copy(arm ? blue : gold).lerp(new THREE.Color(0xffffff), Math.random() * 0.25).multiplyScalar(0.35 + (1 - u) * 0.9);
      col.set([c.r, c.g, c.b], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    this.galaxy = new THREE.Points(g, new THREE.PointsMaterial({
      size: 0.22, map: glowTexture(), vertexColors: true, transparent: true, depthWrite: false,
      blending: THREE.AdditiveBlending, toneMapped: false,
    }));
    (this.galaxy.material as THREE.PointsMaterial).opacity = 0;
    this.root.add(this.galaxy);

    this.heroLbl = makeLabel('<b>太極</b><span class="s">Thái cực · toàn thể chưa phân</span>', 'hero');
    this.heroLbl.position.set(0, -8.0, 0);
    this.heroLbl.element.style.transition = 'opacity .4s';
    this.root.add(this.heroLbl);

    this.buildPanel();
  }

  private buildPanel(): void {
    const p = this.panel;
    p.insertAdjacentHTML('beforeend', `
      <p class="lead">Có thể đọc Dịch theo ba lớp chồng lên nhau: một <b>cấu trúc không đổi</b>, những <b>quy tắc biến đổi</b> trên cấu trúc ấy, và <b>phép diễn giải</b> dựa vào cả hai. Hành trình này đi lần lượt qua ba lớp, từ lúc âm dương chưa phân đến khi lập và giải được một quẻ.</p>
      <div class="verse">易有太極，是生兩儀，兩儀生四象，四象生八卦<small>Hệ từ — “Dịch có Thái cực, sinh ra Lưỡng nghi, Lưỡng nghi sinh Tứ tượng, Tứ tượng sinh Bát quái.”</small></div>${basis('taiji.sequence')}
      <h3>Từ một gốc đến hai mặt</h3>`);
    this.phaseSeg = seg([{ id: '0', label: 'Vô cực' }, { id: '1', label: 'Thái cực' }, { id: '2', label: 'Lưỡng nghi' }], '1', (v) => this.setPhase(Number(v)));
    const prow = el('div', 'row');
    prow.append(btn('Khai sinh ▶', () => this.setPhase(Math.min(2, this.phase + 1)), 'sm primary'));
    p.append(this.phaseSeg.root, prow, this.phaseCard);
    p.insertAdjacentHTML('beforeend', `<h3>Ba lớp của Dịch</h3>`);
    this.setPhase(1);
    const layers: [string, string, ChapterId[]][] = [
      ['Cấu trúc không đổi', 'Âm dương, bát quái, ngũ hành, 64 quẻ', ['genesis', 'bagua', 'wuxing', 'hexagrams']],
      ['Quy tắc biến đổi', 'Hào, vị trí, các phép biến: ai làm cũng ra cùng kết quả', ['transformations']],
      ['Phép diễn giải', 'Lập quẻ, giải quẻ theo quy trình cố định, và tâm pháp', ['divination', 'mindset']],
    ];
    const names: Record<string, string> = { genesis: 'Sinh thành', bagua: 'Bát quái', wuxing: 'Ngũ hành', hexagrams: '64 quẻ', transformations: 'Biến đổi', divination: 'Lập & giải quẻ', mindset: 'Tâm pháp', ganzhi: 'Can Chi', relations: 'Quan hệ', officers: 'Kiến Trừ', 'solar-terms': 'Tiết khí', almanac: 'Tra lịch' };
    layers.forEach(([t, d, ids], i) => {
      const card = el('div', 'card', `<div class="sub">Lớp ${i + 1}</div><div class="big">${t}</div><div class="sub" style="margin:4px 0 8px">${d}</div>`);
      const row = el('div', 'row');
      row.style.margin = '0';
      ids.forEach((id) => row.append(btn(names[id], () => this.app.goto(id), 'sm')));
      card.append(row);
      p.append(card);
    });
    const ext = el('div', 'card', '<div class="sub">Mở rộng</div><div class="big">Lịch pháp phương Đông</div><div class="sub" style="margin:4px 0 8px">Can Chi, quan hệ hợp–xung–hình–hại–phá, Thập nhị Kiến Trừ, 24 tiết khí và tra lịch — tính toán thật, kèm nguồn và dị bản</div>');
    const extRow = el('div', 'row');
    extRow.style.margin = '0';
    (['ganzhi', 'relations', 'officers', 'solar-terms', 'almanac'] as ChapterId[]).forEach((id) => extRow.append(btn(names[id], () => this.app.goto(id), 'sm')));
    ext.append(extRow);
    p.append(ext);
    const go = el('div', 'row');
    go.append(btn('Bắt đầu hành trình →', () => this.launch(), 'primary'));
    p.append(go);
    p.insertAdjacentHTML('beforeend', `<p class="hint">Kéo chuột để xoay, cuộn để phóng to/thu nhỏ, phím ← → để đổi chương. Bấm vào trung tâm để Thái cực sinh Lưỡng nghi.</p>
      <p class="hint">Khung chương dựng theo tài liệu học tập “Kinh Dịch từng phần”; nguyên văn cổ thư nằm ở mục “Căn cứ” dưới mỗi phần. Đây là mô phỏng cấu trúc và quy tắc của Dịch, không phải lời tiên đoán.</p>`);
  }

  private spawnRipple(): void {
    const m = new THREE.Mesh(
      new THREE.RingGeometry(0.992, 1, 160),
      new THREE.MeshBasicMaterial({ color: 0xffe2a0, transparent: true, opacity: 0.6, side: THREE.DoubleSide, toneMapped: false, depthWrite: false, blending: THREE.AdditiveBlending }),
    );
    this.root.add(m);
    this.ripples.push({ mesh: m, age: 0 });
  }

  private launch(): void {
    if (this.launching) return;
    this.spawnRipple();
    this.launching = 0.7;
  }

  private static readonly PHASES: { han: string; title: string; text: string; claim: ClaimId }[] = [
    { han: '無極', title: 'Vô cực — không hình tướng', claim: 'taiji.wuji', text: 'Khởi điểm chưa có hình, chưa có phương, chưa chia trên dưới, nên gọi là vô cực. Đó không phải một thứ đứng trước Thái cực, mà là một cách nói về chính Thái cực. Vòng mờ ở đây chỉ để gợi hình.' },
    { han: '太極', title: 'Thái cực — toàn thể chưa phân', claim: 'taiji.sequence', text: 'Cái toàn thể còn nguyên một khối, chưa phân âm dương nhưng sẽ sinh ra cả hai. Vì thế nó hiện ra là một khối sáng thuần nhất; đĩa âm dương quen thuộc đến ở bước sau.' },
    { han: '兩儀', title: 'Lưỡng nghi — âm dương đã phân', claim: 'taiji.liangyi', text: 'Một khối tách làm hai: dương sáng, âm tối, bên này mang sẵn mầm của bên kia. Mỗi nửa lại chia đôi, rồi chia đôi nữa, thành Tứ tượng, Bát quái và 64 quẻ.' },
  ];

  setPhase(n: number): void {
    this.phase = Math.max(0, Math.min(2, n));
    this.phaseSeg.set(String(this.phase));
    const P = TaiJi.PHASES[this.phase];
    this.phaseCard.innerHTML = `<div class="sub">${this.phase + 1} / 3</div><div class="big"><span style="font-family:var(--han);color:var(--gold)">${P.han}</span> ${P.title.split(' — ')[0]}</div><div class="sub" style="margin:2px 0 6px">${P.title.split(' — ')[1]}</div><p style="margin:0">${P.text}</p>${basis(P.claim)}`;
    this.heroLbl.element.style.opacity = '0';
    window.setTimeout(() => { this.heroLbl.setHtml(`<b>${P.han}</b><span class="s">${P.title.replace(' — ', ' · ')}</span>`); this.heroLbl.element.style.opacity = '0.9'; }, 280);
    this.spawnRipple();
  }

  override click(): void {
    if (this.hovered) this.setPhase(this.phase + 1);
  }

  update(dt: number, t: number): void {
    this.age += dt;
    const want = { orb: this.phase === 1 ? 1 : 0, disc: this.phase === 2 ? 1 : 0, rings: this.phase === 2 ? 1 : 0, gal: this.phase === 2 ? 1 : 0, ring: this.phase === 0 ? 1 : 0 };
    (Object.keys(want) as (keyof typeof want)[]).forEach((key) => { this.k[key] = THREE.MathUtils.damp(this.k[key], want[key], key === 'gal' ? 1.2 : 2.6, dt); });
    this.orb.visible = this.k.orb > 0.01;
    const breathe = 1 + Math.sin(t * 1.4) * 0.025;
    this.orb.scale.setScalar((0.85 + 0.15 * this.k.orb) * breathe);
    (this.orbMesh.material as THREE.MeshBasicMaterial).opacity = this.k.orb;
    this.orb.children.forEach((c) => { if (c instanceof THREE.Sprite) c.material.opacity = (c === this.orb.children[0] ? 0.3 : 0.7) * this.k.orb; });
    (this.disc.material as THREE.MeshBasicMaterial).opacity = this.k.disc;
    this.disc.visible = this.k.disc > 0.01;
    (this.voidRing.material as THREE.LineBasicMaterial).opacity = 0.12 + 0.2 * this.k.ring + 0.1 * Math.sin(t * 1.2) * this.k.ring;
    (this.galaxy.material as THREE.PointsMaterial).opacity = this.k.gal;
    this.galaxy.visible = this.k.gal > 0.01;
    this.disc.rotation.z -= dt * 0.22 * this.k.disc;
    this.galaxy.rotation.z += dt * 0.045;
    this.rings.forEach((r, i) => { (r.material as THREE.MeshBasicMaterial).opacity = (r.userData.max as number) * this.k.rings; r.visible = this.k.rings > 0.01; r.rotation.z += dt * (0.1 + i * 0.07) * (i % 2 ? -1 : 1); r.rotation.y = Math.sin(t * 0.2 + i) * 0.18; });
    const s = 1 + Math.sin(t * 1.1) * 0.012;
    this.root.scale.setScalar(Math.min(1, this.age * 1.4) * s);

    const hitTarget = this.phase === 2 ? this.disc : this.phase === 1 ? this.orbMesh : null;
    const hit = !!hitTarget && this.stage.pointerIn && this.stage.raycaster.intersectObject(hitTarget, false).length > 0 && this.phase < 2;
    if (hit !== this.hovered) { this.hovered = hit; this.stage.setCursor(hit); }

    if (this.phase === 2 && Math.random() < dt * 0.35) this.spawnRipple();
    this.ripples = this.ripples.filter((r) => {
      r.age += dt;
      const k = r.age / 3.2;
      r.mesh.scale.setScalar(3.6 + k * 14);
      (r.mesh.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 0.45 * (1 - k));
      if (k >= 1) { this.root.remove(r.mesh); r.mesh.geometry.dispose(); (r.mesh.material as THREE.Material).dispose(); return false; }
      return true;
    });

    if (this.launching > 0) {
      this.launching -= dt;
      if (this.launching <= 0) { this.launching = 0; this.app.goto('genesis'); }
    }
  }

  override query(q: URLSearchParams): void {
    const ph = q.get('p');
    if (ph !== null) { this.setPhase(Number(ph)); Object.assign(this.k, { orb: this.phase === 1 ? 1 : 0, disc: this.phase === 2 ? 1 : 0, rings: this.phase === 2 ? 1 : 0, gal: this.phase === 2 ? 1 : 0, ring: this.phase === 0 ? 1 : 0 }); }
  }

  protected override onExit(): void {
    this.stage.setCursor(false);
    this.hovered = false;
    this.launching = 0;
  }
}
