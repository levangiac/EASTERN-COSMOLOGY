import * as THREE from 'three';
import { basis, citeBlock } from '../cite';
import { CLAIMS, TERM_QUOTES } from '../sources';
import { Chapter, type App } from './chapter';
import type { Stage } from '../core/stage';
import { glowSprite, makeLabel, type Label } from '../core/util';
import { sunLongitude, norm360 } from '../calendar/astronomy';
import { addDays, dateKey, jdnOf, parseCivil } from '../calendar/jdn';
import { TERMS, termsInYear, minutesFromMidnight, type TermInstant } from '../calendar/terms';
import { BRANCHES } from '../calendar/sexagenary';
import { btn, dateBar, el, fmtDate, fmtTime, type DateBar } from '../ui';

const R = 11, EPS = (23.44 * Math.PI) / 180;
const SEASON_COLOR = { Xuân: 0x5fe3b0, Hạ: 0xff6a4d, Thu: 0xe3bd62, Đông: 0x7fb0ff } as const;
const rad = (d: number): number => (d * Math.PI) / 180;
const helio = (lambda: number): number => rad(norm360(lambda + 180));
const orbitPos = (lambda: number, r = R): THREE.Vector3 => new THREE.Vector3(Math.cos(helio(lambda)) * r, Math.sin(helio(lambda)) * r, 0);

function earthTexture(): THREE.CanvasTexture {
  // Lưới kinh–vĩ tuyến có đánh dấu xích đạo, chí tuyến (±23,44°) và vòng cực (±66,56°): chỉ vẽ hình học, không vẽ lục địa.
  const c = document.createElement('canvas');
  c.width = 1024; c.height = 512;
  const g = c.getContext('2d')!;
  const grd = g.createLinearGradient(0, 0, 0, 512);
  grd.addColorStop(0, '#1b4f9a'); grd.addColorStop(0.5, '#2f7fc8'); grd.addColorStop(1, '#1b4f9a');
  g.fillStyle = grd; g.fillRect(0, 0, 1024, 512);
  const lat = (d: number) => 256 - (d / 90) * 256;
  g.lineWidth = 1.2; g.strokeStyle = 'rgba(255,255,255,0.28)';
  for (let d = -60; d <= 60; d += 30) { g.beginPath(); g.moveTo(0, lat(d)); g.lineTo(1024, lat(d)); g.stroke(); }
  for (let x = 0; x < 1024; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 512); g.stroke(); }
  const mark = (d: number, col: string, w: number) => { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.moveTo(0, lat(d)); g.lineTo(1024, lat(d)); g.stroke(); };
  mark(0, 'rgba(255,226,160,0.95)', 4); mark(23.44, 'rgba(255,120,90,0.95)', 3); mark(-23.44, 'rgba(255,120,90,0.95)', 3);
  mark(66.56, 'rgba(160,230,255,0.9)', 3); mark(-66.56, 'rgba(160,230,255,0.9)', 3);
  g.fillStyle = 'rgba(255,255,255,0.9)'; g.fillRect(0, 252, 1024, 0);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

export class SolarTerms extends Chapter {
  earthRoot = new THREE.Group();
  spin = new THREE.Group();
  markers: { mesh: THREE.Mesh; label: Label }[] = [];
  sunLine: THREE.Line;
  tip: Label;
  lambda = 0;
  sel = 0;
  hover = -1;
  playing = false;
  playAcc = 0;
  bar: DateBar;
  info = el('div');
  table = el('div');
  status = el('div');
  playBtn: HTMLButtonElement;

  constructor(stage: Stage, app: App) {
    super(stage, app, { id: 'solar-terms', heading: 'Nhị thập tứ Tiết khí', cam: { pos: [0, -27, 29] } });
    this.root.add(new THREE.AmbientLight(0xffffff, 0.12));
    const sunLight = new THREE.PointLight(0xfff2d0, 5, 0, 0);
    this.root.add(sunLight);

    // Mặt Trời
    const sun = new THREE.Mesh(new THREE.SphereGeometry(1.9, 40, 28), new THREE.MeshBasicMaterial({ color: 0xffc660, toneMapped: false }));
    this.root.add(sun, glowSprite(0xffb347, 10, 0.9), glowSprite(0xff8a3d, 18, 0.25));

    // quỹ đạo và bốn mùa (theo mùa của tiết khí: Lập xuân → Lập hạ …)
    (['Xuân', 'Hạ', 'Thu', 'Đông'] as const).forEach((s, k) => {
      const l0 = 315 + k * 90;
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= 45; i++) pts.push(orbitPos(l0 + (i / 45) * 90));
      const tube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 90, 0.07, 8, false),
        new THREE.MeshBasicMaterial({ color: SEASON_COLOR[s], transparent: true, opacity: 0.55, toneMapped: false, blending: THREE.AdditiveBlending, depthWrite: false }));
      this.root.add(tube);
    });
    // 24 mốc kinh độ Mặt Trời
    TERMS.forEach((t) => {
      const geo = t.kind === 'tiet' ? new THREE.OctahedronGeometry(0.5) : new THREE.SphereGeometry(0.32, 14, 10);
      const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: SEASON_COLOR[t.season], toneMapped: false }));
      mesh.position.copy(orbitPos(t.lambda));
      mesh.userData.term = t.idx;
      const label = makeLabel(`<b>${t.vi}</b><span class="s">${t.lambda}°</span>`, t.lambda % 45 ? 'tri minor' : 'tri'); // điện thoại chỉ ghi tám tiết chính (bát tiết)
      const lp = orbitPos(t.lambda, R + 1.9);
      label.position.copy(lp);
      this.root.add(mesh, label);
      this.markers.push({ mesh, label });
    });

    // Trái Đất: trục nghiêng cố định trong không gian; hướng về Mặt Trời vào Hạ chí (bắc bán cầu)
    const tilt = new THREE.Group();
    tilt.rotation.x = -EPS;
    this.spin.rotation.x = 0;
    const earth = new THREE.Mesh(new THREE.SphereGeometry(1.5, 48, 32), new THREE.MeshStandardMaterial({ map: earthTexture(), roughness: 0.8, metalness: 0 }));
    earth.rotation.x = Math.PI / 2; // cực theo trục z
    this.spin.add(earth);
    const axis = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, -2.8), new THREE.Vector3(0, 0, 2.8)]), new THREE.LineBasicMaterial({ color: 0xffe2a0, toneMapped: false }));
    tilt.add(this.spin, axis);
    this.earthRoot.add(tilt);
    this.root.add(this.earthRoot);
    this.sunLine = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]), new THREE.LineBasicMaterial({ color: 0xffd36b, transparent: true, opacity: 0.35, toneMapped: false }));
    this.root.add(this.sunLine);
    this.tip = makeLabel('', 'tip'); this.tip.visible = false; this.root.add(this.tip);

    // panel
    const p = this.panel;
    p.insertAdjacentHTML('beforeend', `<p class="lead">Chi của tháng, thứ định ra Trực, lại do <b>tiết khí</b> quyết định. 24 tiết khí chia đường đi của Mặt Trời thành những phần <b>đều nhau 15°</b>; vì quỹ đạo Trái Đất là elip nên tính bằng ngày thì <b>không đều</b> (≈ 14,7–15,7 ngày), và phải lấy từ <b>tính toán thiên văn</b>.</p>${basis('terms.zhongqi', 'terms.climate')}`);
    this.bar = dateBar(app.date, () => this.refresh(), false);
    this.playBtn = btn('▶ Chạy một năm', () => this.togglePlay(), 'sm');
    const row = el('div', 'row');
    row.append(this.playBtn);
    p.append(this.bar.root, row, this.status, this.info, el('h3', '', 'Hai mươi bốn tiết khí'), this.table);
    p.insertAdjacentHTML('beforeend', `<h3>Độ chính xác</h3><div class="card"><p style="margin:0 0 6px"><span class="pill verified">đã kiểm chứng</span> Kinh độ Mặt Trời tính bằng chuỗi VSOP87 rút gọn + chương động + quang sai; ΔT theo Espenak–Meeus. Đối chiếu 12 mốc phân/chí 2024–2026 (USNO/NASA): sai lệch ≤ 0,6 phút; Lập xuân 2024 khớp lịch thiên văn trong < 2 phút.</p>
      <p class="hint" style="margin:0">Giờ hiển thị là giờ Việt Nam (UTC+7). Lịch Trung Quốc dùng UTC+8 nên ngày của một tiết có thể lệch 1 ngày so với Việt Nam khi tiết rơi gần nửa đêm. Phạm vi kiểm chứng: 1901–2099. ΔT trước 2005 là đa thức khớp số liệu đo; 2005–2050 là dự báo Espenak–Meeus (2006), hiện lệch thực đo cỡ 5 giây; sau 2050 là ngoại suy. Mùa của tiết khí bắt đầu ở Lập xuân/Lập hạ/Lập thu/Lập đông, khác với mùa thiên văn bắt đầu ở phân/chí.</p></div>`);
    this.refresh();
  }

  // ---------------- dữ liệu ----------------
  private noonJd(): number {
    const d = this.app.date;
    return jdnOf(d.y, d.m, d.d) - 0.5 + 5 / 24; // 12:00 giờ Việt Nam = 05:00 UT
  }

  private refresh(): void {
    const d = this.app.date;
    this.lambda = sunLongitude(this.noonJd());
    const list = termsInYear(d.y);
    const prevYear = termsInYear(d.y - 1).slice(-1)[0];
    const nextYear = termsInYear(d.y + 1)[0];
    const all = [prevYear, ...list, nextYear];
    const key = dateKey(d);
    let k = 0;
    all.forEach((t, i) => { if (dateKey(t.vn) <= key) k = i; });
    const prev = all[k], next = all[k + 1];
    this.sel = prev.def.idx;
    const dayDiff = (a: { y: number; m: number; d: number }, b: { y: number; m: number; d: number }) => jdnOf(b.y, b.m, b.d) - jdnOf(a.y, a.m, a.d);
    this.status.innerHTML = `<div class="card"><dl class="kv">
      <dt>Kinh độ Mặt Trời</dt><dd><b>${this.lambda.toFixed(3)}°</b> <span class="sub">lúc 12:00 giờ VN</span></dd>
      <dt>Trái Đất (nhật tâm)</dt><dd>${norm360(this.lambda + 180).toFixed(3)}°</dd>
      <dt>Tiết khí trước</dt><dd>${prev.def.vi} ${prev.def.han} — ${fmtDate(prev.vn)} ${fmtTime(prev.vn)} (${dayDiff(prev.vn, d)} ngày trước)</dd>
      <dt>Tiết khí sau</dt><dd>${next.def.vi} ${next.def.han} — ${fmtDate(next.vn)} ${fmtTime(next.vn)} (sau ${dayDiff(d, next.vn)} ngày)</dd></dl></div>`;
    this.renderTable(list);
    this.renderInfo(prev);
  }

  private renderTable(list: TermInstant[]): void {
    const sorted = list;
    let html = '<table class="t"><thead><tr><th>Tiết khí</th><th>λ</th><th>Ngày giờ (VN)</th><th>Cách</th></tr></thead><tbody>';
    sorted.forEach((t, i) => {
      const gap = i ? ((t.utcMs - sorted[i - 1].utcMs) / 86400000).toFixed(2) : '—';
      html += `<tr class="click${t.def.idx === this.sel ? ' sel' : ''}" data-i="${t.def.idx}"><td>${t.def.kind === 'tiet' ? '◆' : '●'} <b>${t.def.vi}</b> <span class="sub">${t.def.han}</span></td><td>${t.def.lambda}°</td><td>${fmtDate(t.vn)} ${fmtTime(t.vn)}</td><td>${gap}</td></tr>`;
    });
    this.table.innerHTML = html + '</tbody></table><p class="hint">◆ tiết (mở đầu một tháng) · ● trung khí · “Cách” = số ngày kể từ tiết khí trước.</p>';
    this.table.querySelectorAll<HTMLElement>('tr.click').forEach((tr) => tr.addEventListener('click', () => this.pickTerm(Number(tr.dataset.i))));
  }

  private pickTerm(idx: number): void {
    const t = termsInYear(this.app.date.y).find((x) => x.def.idx === idx);
    if (!t) return;
    Object.assign(this.app.date, { y: t.vn.y, m: t.vn.m, d: t.vn.d });
    this.bar.sync();
    this.refresh();
  }

  private renderInfo(t: TermInstant): void {
    const def = t.def;
    const near = minutesFromMidnight(t);
    const role = def.kind === 'tiet'
      ? `Là <b>tiết</b>: mở đầu tháng <b>${BRANCHES[def.branch!].name}</b> trong lịch tiết khí (nguyệt kiến). Dùng để xác định Can Chi tháng và Trực.${def.idx === 0 ? ' Đồng thời là mốc đổi năm trong Tử Bình/bát tự.' : ''}`
      : 'Là <b>trung khí</b>: nằm giữa tháng. Trong lịch âm dương, tháng không chứa trung khí được coi là tháng nhuận.';
    this.info.innerHTML = `<div class="card glow"><div class="hexhead"><span class="gl-char" style="font-family:var(--han);font-size:40px">${def.han}</span>
      <div><div class="big">${def.vi}</div><div class="sub">${def.season} · kinh độ ${def.lambda}° · ${def.kind === 'tiet' ? 'tiết' : 'trung khí'}</div></div></div>
      <p style="margin:8px 0">${def.meaning}</p>${citeBlock(`tiet-${def.idx}`, [['jijie', def.han, TERM_QUOTES[def.idx]]], [CLAIMS['terms.climate'].note!])}<p style="margin:6px 0">${role}</p>
      <dl class="kv"><dt>Thời điểm (VN)</dt><dd><b>${fmtDate(t.vn)} ${fmtTime(t.vn)}</b></dd><dt>Thời điểm (UTC)</dt><dd>${new Date(t.utcMs).toISOString().replace('T', ' ').slice(0, 16)}</dd></dl>
      ${near < 20 ? `<p class="hint" style="margin:6px 0 0">⚑ Tiết khí cách nửa đêm ${near} phút: nếu dùng múi giờ/phương pháp khác, ngày có thể thay đổi.</p>` : ''}</div>`;
    this.markers.forEach((m, i) => m.label.element.classList.toggle('sel', i === def.idx));
    this.table.querySelectorAll('tr.click').forEach((tr) => tr.classList.toggle('sel', Number((tr as HTMLElement).dataset.i) === def.idx));
  }

  private togglePlay(): void {
    this.playing = !this.playing;
    this.playBtn.textContent = this.playing ? '❚❚ Dừng' : '▶ Chạy một năm';
  }

  override query(q: URLSearchParams): void {
    const d = q.get('d');
    const pd = parseCivil(d); if (pd) { Object.assign(this.app.date, pd); this.bar.sync(); this.refresh(); }
    this.stage.flyTo([0, -27, 29], [0, 0, 0], 0);
  }

  protected override onEnter(): void { this.bar.sync(); this.refresh(); }
  protected override onExit(): void { this.playing = false; this.playBtn.textContent = '▶ Chạy một năm'; this.stage.setCursor(false); }

  override click(): void {
    if (this.hover >= 0) this.pickTerm(this.hover);
  }

  update(dt: number, t: number): void {
    this.age += dt;
    if (this.playing) {
      this.playAcc += dt;
      while (this.playAcc > 0.07) { this.playAcc -= 0.07; Object.assign(this.app.date, addDays(this.app.date, 1)); this.bar.sync(); this.refresh(); }
    }
    // vị trí Trái Đất theo kinh độ Mặt Trời thực
    const target = orbitPos(this.lambda);
    this.earthRoot.position.lerp(target, 1 - Math.exp(-8 * dt));
    this.spin.rotation.z += dt * 1.2;
    this.sunLine.geometry.setFromPoints([new THREE.Vector3(), this.earthRoot.position]);

    this.markers.forEach((m, i) => {
      const isSel = i === this.sel, isH = i === this.hover;
      m.mesh.scale.setScalar(THREE.MathUtils.damp(m.mesh.scale.x, isSel ? 1.9 : isH ? 1.5 : 1, 8, dt));
      m.mesh.rotation.y += dt * (TERMS[i].kind === 'tiet' ? 0.8 : 0);
      m.label.element.style.opacity = isSel || isH ? '1' : '0.62';
      m.label.element.style.fontWeight = isSel ? '700' : '400';
    });

    let h = -1;
    if (this.stage.pointerIn) { const hit = this.stage.raycaster.intersectObjects(this.markers.map((m) => m.mesh), false)[0]; if (hit) h = hit.object.userData.term as number; }
    if (h !== this.hover) { this.hover = h; this.stage.setCursor(h >= 0); }
    if (h >= 0) {
      const tm = TERMS[h];
      this.tip.setHtml(`<b>${tm.vi}</b> ${tm.han} · ${tm.lambda}° · ${tm.kind === 'tiet' ? 'tiết' : 'trung khí'}`);
      this.tip.position.copy(orbitPos(tm.lambda).add(new THREE.Vector3(0, 0, 1.6)));
      this.tip.visible = true;
    } else this.tip.visible = false;
    void t;
  }
}
