import * as THREE from 'three';
import { APP_PILL, basis } from '../cite';
import { Chapter, type App } from './chapter';
import type { Stage } from '../core/stage';
import { GlyphField } from '../core/glyphfield';
import { easeOutCubic, elColor, glowSprite, makeLabel, ringLine, type Label, type Vec3 } from '../core/util';
import { LINE_VALUE, buildReading, readingFromValues, sumCoins, tossCoins, type Hex, type Reading } from '../logic';
import { KINH_NGUON, TU_DOAN, kinhOf, linePassage, passageOf, songHtml, type Kinh } from '../kinh';
import { luanMuc } from '../kinh/luan-muc';
import { DOMAINS, guessDomain, splitGiang, toneOf, type Domain } from '../kinh/plain';
import { btn, chip, el, field, miniHex, seg } from '../ui';

const PITCH = 0.26;
const CHU_S = 2.8;
const KID_S = 1.3;
const KIDS: { key: 'bienHex' | 'hoHex' | 'thacHex' | 'tongHex'; name: string; hint: string }[] = [
  { key: 'bienHex', name: 'Quẻ biến', hint: 'xu hướng' },
  { key: 'hoHex', name: 'Hỗ quái', hint: 'điều đang ngầm diễn ra' },
  { key: 'thacHex', name: 'Quẻ thác', hint: 'mặt ngược' },
  { key: 'tongHex', name: 'Quẻ tổng', hint: 'góc nhìn người kia' },
];

/**
 * Hai bố cục cảnh. "wide": vùng gieo bên trái, quẻ chủ giữa, 4 quẻ phụ 2×2 bên phải (màn ngang).
 * "narrow": xếp dọc — vùng gieo trên, quẻ chủ giữa, 4 quẻ phụ thành một hàng dưới, camera lại gần
 * (màn dọc: bố cục ngang 24 đơn vị bề rộng sẽ bị thu quá nhỏ và nhãn đè lên đồng xu).
 */
interface Layout {
  cam: { pos: Vec3; target: Vec3 };
  tray: [number, number]; trayScale: number; coinX: number[]; jump: number; jumpZ: number;
  zoneLbl: [number, number];
  chu: [number, number]; chuLblY: number;
  kids: [number, number][]; kidLblDy: number;
  /** true: nhãn quẻ chủ / quẻ phụ neo MÉP TRÊN vào điểm đặt (mọc xuống dưới), không đè lên quẻ dù nhãn nhiều dòng */
  topAnchor: boolean;
  hint: [number, number]; hintW: string;
}
const WIDE: Layout = {
  cam: { pos: [0, -1, 27], target: [0, 0, 0] },
  tray: [-9, -0.4], trayScale: 1, coinX: [-11.2, -9.0, -6.8], jump: 3.4, jumpZ: 3.2,
  zoneLbl: [-9, -5.3],
  chu: [-2.6, 0], chuLblY: -4.6,
  kids: [[5.4, 3.5], [10.0, 3.5], [5.4, -3.6], [10.0, -3.6]], kidLblDy: -1.55, topAnchor: false,
  hint: [-0.1, 0], hintW: '',
};
const NARROW: Layout = {
  // khối cao ~16 đơn vị (7,0 → −9,1), tâm ≈ −1,1: vừa khoảng trống giữa logo và mép bảng kể cả màn 360×740
  cam: { pos: [0, -1.7, 20], target: [0, -1.1, 0] },
  tray: [0, 5.0], trayScale: 0.5, coinX: [-1.9, 0, 1.9], jump: 0.35, jumpZ: 2.4, // tung chủ yếu về phía người xem: không bay lên đè logo
  zoneLbl: [0, 2.6],
  chu: [-1.6, -0.4], chuLblY: -2.85,
  kids: [[-5.4, -5.6], [-1.8, -5.6], [1.8, -5.6], [5.4, -5.6]], kidLblDy: -1.15, topAnchor: true,
  hint: [0, -0.4], hintW: '170px',
};
/** Cùng điều kiện với dạng "sheet" của bảng thông tin (main.ts / style.css). */
const NARROW_Q = '(orientation: portrait), (max-width: 860px) and (min-height: 521px)';
const MOVE = new THREE.Color(0xff6a4d);
const GOLD = new THREE.Color(0xe3bd62);

interface Coin { pivot: THREE.Group; tails: boolean; t: number; dur: number; from: number; to: number; x: number }
interface Journal {
  id: number; at: string; method?: string; question: string; lines: number[]; moving: number[];
  notes: Record<string, string>; domain?: Domain;
}
const KEY = 'dich.nhatky.v1';
const HAN_KEY = 'dich.hienhan';
const showHan = (): boolean => { try { return localStorage.getItem(HAN_KEY) !== '0'; } catch { return true; } };
const htmlEsc = (s: string): string => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
/** Lời dịch (dịch sát) + lời giảng tách riêng, để người đọc thấy ngay "nghĩa là gì". */
const yaoViet = (viet: string): string => {
  const { dich, giang } = splitGiang(viet);
  return giang ? `${dich}<span class="giang">${giang}</span>` : dich;
};
const vietHtml = (viet: string): string => {
  const { dich, giang } = splitGiang(viet);
  return `<p>${dich}</p>${giang ? `<p class="giang"><b>Nghĩa là:</b> ${giang}</p>` : ''}`;
};
const loadJournal = (): Journal[] => { try { return JSON.parse(localStorage.getItem(KEY) ?? '[]') as Journal[]; } catch { return []; } };
const saveJournal = (j: Journal[]): void => { try { localStorage.setItem(KEY, JSON.stringify(j)); } catch { /* bộ nhớ bị chặn */ } };

function coinTexture(face: string, sub: string, rot: number): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d')!;
  const grd = g.createRadialGradient(100, 90, 10, 128, 128, 128);
  grd.addColorStop(0, '#fbe6a4'); grd.addColorStop(1, '#b8892f');
  g.fillStyle = grd; g.beginPath(); g.arc(128, 128, 126, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#7a5518'; g.lineWidth = 8; g.beginPath(); g.arc(128, 128, 112, 0, Math.PI * 2); g.stroke();
  g.fillStyle = '#4a3208'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '700 68px "Noto Serif", serif';
  g.fillText(face, 128, 118);
  g.font = '600 38px "Be Vietnam Pro", sans-serif';
  g.fillText(sub, 128, 202);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  t.center.set(0.5, 0.5);
  t.rotation = rot;
  return t;
}

export class Divination extends Chapter {
  field = new GlyphField(5, { pitch: PITCH, barH: 0.15, barD: 0.14 });
  values: number[] = [];
  reading: Reading | null = null;
  shown = 0; // số vạch đang hiện ở quẻ chủ
  busy = false;
  queue = 0;

  // 3D
  coinGroup = new THREE.Group();
  coins: Coin[] = [];
  lineLabels: Label[] = [];
  kidLabels: Label[] = [];
  chuLabel: Label;
  zoneLabel: Label;
  hint: Label;
  tray = new THREE.Group();
  L: Layout = WIDE;
  private mq = window.matchMedia(NARROW_Q);

  // panel
  question = el('textarea');
  progress = el('p', 'hint');
  result = el('div');
  journalBox = el('div');
  notes: Record<string, HTMLTextAreaElement> = {};
  btnsCoin: HTMLButtonElement[] = [];
  throws: { faces: number[] | null; sum: number }[] = [];
  pendingFaces: number[] | null = null;
  logBox = el('div');
  /** Lĩnh vực câu hỏi để chọn lời ứng dụng ở thẻ "Đọc nhanh"; null = đoán theo câu hỏi. */
  domain: Domain | null = null;

  constructor(stage: Stage, app: App) {
    super(stage, app, { id: 'divination', heading: 'Lập quẻ & giải quẻ', cam: { pos: [0, -1, 27] } });
    this.root.add(this.field, this.coinGroup);

    // ----- vùng gieo bên trái -----
    const tray = this.tray;
    const rl = ringLine(3.9, 0xe3bd62, 0.35);
    tray.add(rl, ringLine(4.3, 0xe3bd62, 0.12), glowSprite(0xe3bd62, 11, 0.25));
    this.root.add(tray);

    const faceH = coinTexture('Dương', 'ngửa · 3', Math.PI / 2), faceT = coinTexture('Âm', 'sấp · 2', -Math.PI / 2);
    const side = new THREE.MeshBasicMaterial({ color: 0x9a7326, toneMapped: false });
    WIDE.coinX.forEach((x) => {
      const pivot = new THREE.Group();
      const mesh = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 0.16, 56), [
        side,
        new THREE.MeshBasicMaterial({ map: faceH, toneMapped: false }),
        new THREE.MeshBasicMaterial({ map: faceT, toneMapped: false }),
      ]);
      mesh.rotation.x = Math.PI / 2;
      pivot.add(mesh);
      this.coinGroup.add(pivot);
      this.coins.push({ pivot, tails: false, t: 1, dur: 1, from: 0, to: 0, x });
    });

    this.zoneLabel = makeLabel('', 'big');
    this.hint = makeLabel('', 'faint');
    this.root.add(this.zoneLabel, this.hint);

    // ----- chòm sao quẻ -----
    this.field.set(0, { scale: CHU_S, show: 0 }, true);
    KIDS.forEach((_, i) => {
      this.field.set(i + 1, { scale: KID_S, show: 0 }, true);
      const l = makeLabel('', 'big kid');
      this.kidLabels.push(l);
      this.root.add(l);
    });
    for (let i = 0; i < 6; i++) {
      const l = makeLabel('', 'line');
      l.element.style.textAlign = 'left';
      l.element.style.width = 'auto';
      this.lineLabels.push(l);
      this.root.add(l);
    }
    this.chuLabel = makeLabel('', 'big');
    this.root.add(this.chuLabel);
    this.applyLayout(true);
    this.mq.addEventListener('change', () => {
      if (!this.applyLayout(false) || !this.active) return;
      this.stage.flyTo(this.L.cam.pos, this.L.cam.target, 0.9);
    });

    this.zoneLabel.setHtml('<b>Gieo 3 đồng xu</b><span class="s">ngửa 3 · sấp 2</span>');
    this.buildPanel();
    this.reset();
    this.renderJournal();
  }

  /** Đặt vị trí mọi thứ theo bố cục hiện hợp (ngang/dọc). Trả về true nếu bố cục vừa đổi. */
  private applyLayout(force: boolean): boolean {
    const L = this.mq.matches ? NARROW : WIDE;
    if (L === this.L && !force) return false;
    this.L = L;
    this.meta.cam = L.cam;
    this.tray.position.set(L.tray[0], L.tray[1], -0.5);
    this.tray.scale.setScalar(L.trayScale);
    this.coins.forEach((c, i) => {
      c.x = L.coinX[i];
      if (c.t >= 1) c.pivot.position.set(c.x, L.tray[1], 0);
      else c.pivot.position.x = c.x;
    });
    this.zoneLabel.position.set(L.zoneLbl[0], L.zoneLbl[1], 0);
    this.field.set(0, { pos: [L.chu[0], L.chu[1], 0] }, force);
    const cy = L.topAnchor ? 0 : 0.5; // CSS2DObject.center: (0.5, 0) = neo giữa mép trên
    this.chuLabel.position.set(L.chu[0], L.chuLblY, 0);
    this.chuLabel.center.set(0.5, cy);
    L.kids.forEach(([x, y], i) => {
      this.field.set(i + 1, { pos: [x, y, 0] }, force);
      this.kidLabels[i].position.set(x, y + L.kidLblDy, 0);
      this.kidLabels[i].center.set(0.5, cy);
    });
    this.hint.position.set(L.hint[0], L.hint[1], 0);
    const hs = this.hint.element.style;
    hs.width = L.hintW;
    hs.whiteSpace = L.hintW ? 'normal' : '';
    return true;
  }

  override enter(): void {
    this.applyLayout(false); // trước super.enter() để camera bay tới đúng góc của bố cục
    super.enter();
  }

  // ===================== panel =====================
  private buildPanel(): void {
    const p = this.panel;
    p.insertAdjacentHTML('beforeend', `<p class="lead">Đã có quẻ và phép biến, giờ mới đến diễn giải: đặt những quan hệ ấy vào đúng hoàn cảnh của câu hỏi. Để không đọc tùy hứng, ta đi lần lượt <b>năm bước</b>.</p>
      <h3>1 · Đặt câu hỏi</h3>
      <p class="hint" style="margin:0 0 6px">Rõ một việc, một khung thời gian — và đừng đặt sẵn câu trả lời mình muốn nghe.</p>`);
    this.question.placeholder = 'Ví dụ: Trong ba tháng tới, việc hợp tác với A có nên tiếp tục không?';
    p.append(this.question);

    p.insertAdjacentHTML('beforeend', '<h3>2 · Gieo quẻ bằng 3 đồng xu</h3>');
    const coin = el('div');
    coin.innerHTML = `<p>Gieo ba đồng xu sáu lần, lần đầu được hào 1 ở dưới cùng. Mỗi lần, mặt ngửa tính <b>3</b>, mặt sấp tính <b>2</b>; tổng ba đồng cho biết loại hào:</p>
      <table class="t"><thead><tr><th>Tổng</th><th>Tên</th><th>Vẽ</th><th>Ghi chú</th></tr></thead><tbody>${[6, 7, 8, 9].map((v) => `<tr><td><b>${v}</b></td><td>${LINE_VALUE[v].name}</td><td style="letter-spacing:1px;white-space:nowrap">${LINE_VALUE[v].draw}</td><td class="sub">${LINE_VALUE[v].note}</td></tr>`).join('')}</tbody></table>`;
    const cr = el('div', 'row');
    this.btnsCoin = [btn('Tung 1 lần', () => this.tossOnce(), 'primary'), btn('Tung đủ 6 lần', () => this.tossAll()), btn('Làm lại', () => this.reset())];
    cr.append(...this.btnsCoin);
    coin.append(cr);
    coin.insertAdjacentHTML('beforeend', basis('coin.values'));
    p.append(coin);
    this.result.style.scrollMarginTop = '64px'; // tiêu đề chương dính ở đầu bảng không che mất phần đầu kết quả
    p.append(this.logBox, this.progress, this.result);
    p.insertAdjacentHTML('beforeend', '<h3>Nhật ký</h3>');
    p.append(this.journalBox);
    p.insertAdjacentHTML('beforeend', `<p class="hint" style="margin-top:14px">Công cụ này mô phỏng cấu trúc và quy tắc lập quẻ theo tài liệu, không phải lời tiên đoán. Một quẻ chỉ ứng với câu hỏi và lúc nó được lập. Trình tự năm bước là do ứng dụng sắp xếp.</p>
      <p class="hint">${KINH_NGUON} Xem mục Tâm pháp — sách nên đọc.</p>`);
  }

  // ===================== lập quẻ =====================
  reset(): void {
    this.values = [];
    this.reading = null;
    this.domain = null;
    this.shown = 0;
    this.busy = false;
    this.queue = 0;
    this.throws = [];
    this.renderLog();
    this.coins.forEach((c) => { c.t = 1; c.pivot.rotation.x = 0; c.pivot.position.set(c.x, this.L.tray[1], 0); });
    this.syncScene(false);
    this.result.innerHTML = '';
    this.progress.textContent = 'Chưa có hào nào. Hào đầu tiên là hào 1, ở dưới cùng.';
    this.setBusy(false);
  }

  /** Nhật ký từng lần gieo: ba đồng xu (ngửa 3 / sấp 2) → tổng → loại hào. */
  private renderLog(): void {
    if (!this.logBox) return;
    if (!this.throws.length) { this.logBox.innerHTML = ''; return; }
    const rows = this.throws.map((t, i) => {
      const lv = LINE_VALUE[t.sum];
      const coins = t.faces ? t.faces.map((f) => (f === 3 ? 'Ngửa' : 'Sấp')).join(' · ') : '—';
      const calc = t.faces ? `${t.faces.join(' + ')} = <b>${t.sum}</b>` : `<b>${t.sum}</b>`;
      return `<tr><td>${i + 1}</td><td>${coins}</td><td>${calc}</td><td>${lv.name}</td><td style="white-space:nowrap">${lv.draw}</td></tr>`;
    }).join('');
    this.logBox.innerHTML = `<table class="t"><thead><tr><th>Hào</th><th>3 đồng xu</th><th>Tổng</th><th>Tên</th><th>Vẽ</th></tr></thead><tbody>${rows}</tbody></table>`;
  }

  private setBusy(b: boolean): void {
    this.busy = b;
    const done = this.values.length >= 6;
    this.btnsCoin.slice(0, 2).forEach((x) => { x.disabled = b || done; });
  }

  private tossOnce(): void {
    if (this.busy || this.values.length >= 6) return;
    this.setBusy(true);
    const faces = tossCoins();
    this.coins.forEach((c, i) => {
      c.tails = faces[i] === 2;
      c.from = c.pivot.rotation.x % (Math.PI * 2);
      c.to = Math.ceil(c.from / (Math.PI * 2)) * Math.PI * 2 + (3 + i) * Math.PI * 2 + (c.tails ? Math.PI : 0);
      c.t = 0;
      c.dur = 1.3 + i * 0.12;
    });
    this.pendingValue = sumCoins(faces);
    this.pendingFaces = faces;
  }
  private pendingValue = 0;

  private tossAll(): void {
    if (this.busy) return;
    this.queue = 6 - this.values.length;
    this.tossOnce();
  }

  private pushValue(v: number): void {
    this.values.push(v);
    this.throws.push({ faces: this.pendingFaces, sum: v });
    this.renderLog();
    this.shown = this.values.length;
    const done = this.values.length === 6;
    if (done) this.finish(readingFromValues(this.values));
    else this.progress.textContent = `Đã có ${this.values.length}/6 hào. Hào vừa rồi: ${v} — ${LINE_VALUE[v].name} ${LINE_VALUE[v].draw}`;
    this.syncScene(done);
    this.flashLast();
    if (done) this.setBusy(false);
    else if (this.queue > 1) {
      this.queue--;
      this.busy = false;
      window.setTimeout(() => {
        if (this.active) this.tossOnce();
        else { this.queue = 0; this.setBusy(false); }
      }, 380);
    } else { this.queue = 0; this.setBusy(false); }
  }

  private finish(r: Reading): void {
    this.reading = r;
    this.app.lines = r.lines.slice();
    this.app.moving = r.moving.slice();
    this.progress.textContent = '';
    this.renderResult(r);
  }

  // ===================== hiển thị 3D =====================
  private currentLines(): { lines: number[]; moving: number[] } {
    if (this.reading) return { lines: this.reading.lines, moving: this.reading.moving };
    return { lines: this.values.map((v) => LINE_VALUE[v].yang), moving: this.values.map((v, i) => (LINE_VALUE[v].moving ? i : -1)).filter((i) => i >= 0) };
  }

  private syncScene(complete: boolean): void {
    const { lines: all, moving } = this.currentLines();
    const n = Math.min(this.shown, all.length);
    const lines = all.slice(0, n);
    if (n > 0) {
      const hx = complete && this.reading ? this.reading.chu : null;
      const colors = lines.map((_, i) => (moving.includes(i) ? MOVE : hx ? elColor(i < 3 ? hx.lower.hanh : hx.upper.hanh) : GOLD));
      this.field.set(0, { lines, colors, show: 1 });
    } else this.field.set(0, { show: 0 });

    this.chuLabel.setHtml(complete && this.reading ? `<b>${this.reading.chu.fullName}</b><span class="s">Quẻ chủ · số ${this.reading.chu.num}</span>` : n ? `<b>Đang dựng quẻ…</b><span class="s">${n}/6 hào</span>` : '');
    this.lineLabels.forEach((l, i) => {
      l.visible = i < n;
      if (i >= n) return;
      const yang = all[i], mv = moving.includes(i);
      const val = this.values[i] ?? (yang ? (mv ? 9 : 7) : mv ? 6 : 8);
      l.setHtml(`<b>Hào ${i + 1}</b><span class="lg"> · ${LINE_VALUE[val].name}</span> (${val}) <span style="color:#ff6a4d">${mv ? '●' : ''}<span class="lg"> ${mv ? 'động' : ''}</span></span>`);
    });

    KIDS.forEach((k, i) => {
      if (complete && this.reading) {
        const h = this.reading[k.key];
        this.field.set(i + 1, {
          lines: h.lines,
          colors: h.lines.map((_, j) => elColor(j < 3 ? h.lower.hanh : h.upper.hanh)),
          show: 1, delay: 0.25 + i * 0.12,
        });
        this.kidLabels[i].setHtml(`<span class="s">${k.name} · ${k.hint}</span><b>${h.fullName}</b><small class="kn">${k.name}</small>`);
      } else { this.field.set(i + 1, { show: 0 }); this.kidLabels[i].setHtml(''); }
    });
    this.hint.setHtml(n === 0 ? 'Quẻ sẽ hiện ở đây, dựng từ dưới lên' : '');
  }

  private flashLast(): void {
    const it = this.field.items[0];
    const i = this.shown - 1;
    if (i >= 0) { it.lb[i] = 3.2; it.tlb[i] = 1; }
  }

  // ===================== giải quẻ =====================
  private renderResult(r: Reading): void {
    const box = this.result;
    box.innerHTML = '';
    const kc = kinhOf(r.chu.num), kb = kinhOf(r.bienHex.num);
    const moved = r.moving.length > 0;
    const reads = r.chuHi.reads.map((x) => ({ x, p: passageOf(x) }));
    const main = reads.find((e) => e.x.main) ?? reads[0];

    // ---- 3 · Đọc nhanh: trả lời bằng lời thường trước, lời Kinh và quy tắc để ở phần chi tiết bên dưới ----
    const keyReads = reads.filter((e) => e.x.main);
    const tone = toneOf(keyReads.map((e) => e.p.han));
    const keyHtml = keyReads.map(({ x, p }) => {
      const { dich, giang } = splitGiang(p.viet);
      const lead = keyReads.length > 1 ? `<span class="sub">${x.source === 'chu' ? 'Quẻ chủ' : 'Quẻ biến'}: </span>` : '';
      return `<div class="kq">${lead}${giang ? `${giang} <span class="sub">(lời Kinh: “${dich}”)</span>` : dich}</div>`;
    }).join('');
    const q = this.question.value.trim();
    const dom = this.domain ?? guessDomain(q);
    const quick = el('div', 'card glow quick');
    quick.innerHTML = `<div class="sub">Đọc nhanh${q ? ` · <i>${htmlEsc(q.length > 90 ? q.slice(0, 88) + '…' : q)}</i>` : ''}</div>
      <div class="qhead">${miniHex(r.lines, r.moving)}<div><b>${r.chu.fullName}</b>${moved ? ` <span class="sub">→</span> <b>${r.bienHex.fullName}</b>` : ' <span class="sub">(không biến)</span>'}</div></div>
      <div class="tone">${chip(tone.label, tone.color)}<span class="sub">${tone.note}</span></div>
      ${tone.words.length ? `<div class="sub tw">Từ đoán trong lời chính: ${tone.words.map(([, v]) => v).join(' · ')}</div>` : ''}
      <dl class="kv tight qdl">
        <dt>Bây giờ</dt><dd>${kc.y}</dd>
        <dt>Mấu chốt</dt><dd>${keyHtml}</dd>
        <dt>Sắp tới</dt><dd>${moved ? kb.y : 'Không có hào động: tình thế hiện tại còn giữ, chưa có chuyển hướng rõ.'}</dd>
      </dl>`;
    const apply = el('div', 'qapply');
    const paint = (d: Domain) => {
      apply.innerHTML = `<p>${kc.song[d]}</p><dl class="kv tight"><dt>Nên làm</dt><dd class="good">${kc.song.nen}</dd><dt>Nên tránh</dt><dd class="bad">${kc.song.tranh}</dd></dl>`;
    };
    const pick = seg(DOMAINS, dom, (d) => { this.domain = d as Domain; paint(d as Domain); });
    const pr = el('div', 'qpick');
    pr.append(el('span', 'sub', 'Áp vào việc của bạn:'), pick.root);
    paint(dom);
    quick.append(pr, apply);
    quick.insertAdjacentHTML('beforeend', `<p class="hint qlegend"><b>Quẻ chủ</b> = tình hình bây giờ · <b>hào động</b> (vạch đỏ) = chỗ đang thay đổi · <b>quẻ biến</b> = hướng việc đi tới. Sắc thái lấy từ chữ tốt/xấu trong lời Kinh — là gợi ý để suy nghĩ, không phải phán quyết.</p>`);
    box.insertAdjacentHTML('beforeend', '<h3>3 · Đọc nhanh</h3>');
    box.append(quick);

    // ---- 4 · Giải chi tiết ----
    box.insertAdjacentHTML('beforeend', '<h3>4 · Giải chi tiết</h3>');
    const hanToggle = el('label', 'hantoggle');
    hanToggle.innerHTML = `<input type="checkbox"${showHan() ? ' checked' : ''}> Hiện nguyên văn chữ Hán`;
    const cb = hanToggle.querySelector('input')!;
    box.classList.toggle('hide-han', !cb.checked);
    cb.addEventListener('change', () => {
      box.classList.toggle('hide-han', !cb.checked);
      try { localStorage.setItem(HAN_KEY, cb.checked ? '1' : '0'); } catch { /* bộ nhớ bị chặn */ }
    });
    box.append(hanToggle);
    box.insertAdjacentHTML('beforeend', `<p class="hint" style="margin:0 0 4px"><b>Lời nào được đọc:</b> ${r.chuHi.text}</p>${basis('chuhi.rules')}`);

    // lời Kinh cần đọc theo quy tắc Chu Hi — mục ★ là lời lấy làm chính
    box.insertAdjacentHTML('beforeend', reads.map(({ x, p }) => `<div class="card kinh${x.main ? ' glow' : ''}">
        <div class="sub">${x.main ? '★ Lấy làm chính · ' : ''}${x.source === 'chu' ? 'Quẻ chủ' : 'Quẻ biến'}</div>
        <div class="big" style="font-size:16px">${p.title}</div>
        <div class="verse han">${p.han}</div>${vietHtml(p.viet)}</div>`).join('')
      + `<p class="hint" style="margin-top:0">${r.chuHi.n} hào động → quy tắc Chu Hi cho ${r.chuHi.n} hào. ★ = lời lấy làm chính${r.chuHi.n === 3 ? '; với ba hào động vẫn đọc cả hai lời quẻ, lời không có ★ là phần bổ sung' : ''}.</p>
      <details class="card"><summary>Từ đoán trong lời Kinh: cát, hung, hối, lận…</summary>
        <table class="t" style="margin-bottom:0"><tbody>${TU_DOAN.map(([, n, y]) => `<tr><td style="color:var(--gold);white-space:nowrap">${n}</td><td class="sub">${y}</td></tr>`).join('')}</tbody></table>${basis('tudoan.terms')}</details>`);

    // luận sâu cho đúng những lời vừa đọc
    box.append(luanMuc('card kinh', (m) => m.luanGieoHtml(r)));

    // hai quẻ: ý chính, lời quẻ (nếu chưa hiện ở trên), Đại tượng
    const shown = new Set(reads.filter(({ x }) => x.kind === 'thoan').map(({ x }) => x.source));
    const mkHex = (label: string, h: Hex, k: Kinh, src: 'chu' | 'bien', mv: number[] = []) =>
      `<div class="card kinh"><div style="display:flex;gap:12px;align-items:center">${miniHex(h.lines, mv, 'lg')}<div><div class="sub">${label}</div><div class="big" style="font-size:17px">${h.fullName}</div><div class="sub">số ${h.num} · ${h.lower.name} dưới, ${h.upper.name} trên</div></div></div>
        <p class="yi" style="margin-top:8px">${k.y}</p>
        ${shown.has(src) ? '' : `<div class="verse han">${k.han}：${k.judg}</div><p>${k.que}</p>`}
        <div class="tuong"><b class="han">象曰：${k.xiang}<br></b>Đại tượng: ${k.tuong}</div></div>`;
    box.insertAdjacentHTML('beforeend', mkHex('Quẻ chủ — hiện trạng', r.chu, kc, 'chu', r.moving) + (moved ? mkHex('Quẻ biến — xu hướng', r.bienHex, kb, 'bien') : ''));

    // sáu hào của quẻ chủ, hào động tô đỏ
    const yao = r.chu.lines.map((_, i) => {
      const p = linePassage(r.chu, i);
      return `<li${r.moving.includes(i) ? ' class="mv"' : ''}><span class="h han">${p.han}</span><span class="v">${r.moving.includes(i) ? '<b class="bad">● động</b> · ' : ''}${yaoViet(p.viet)}</span></li>`;
    }).join('');
    const yong = r.chuHi.n === 6 && kc.yong && kc.dung ? `<li class="mv"><span class="h han">${kc.yong[0]}：${kc.yong[1]}</span><span class="v">${yaoViet(kc.dung)}</span></li>` : '';
    box.insertAdjacentHTML('beforeend', `<details class="card kinh"${moved ? '' : ' open'}><summary>Sáu hào của quẻ ${r.chu.name} (từ hào 1 lên)</summary><ol class="yao">${yao}${yong}</ol></details>`);

    box.insertAdjacentHTML('beforeend', `<details class="card"><summary>Ba góc nhìn phụ: quẻ thác, quẻ tổng, hỗ quái (cho người muốn xem sâu)</summary>
      <p class="hint">Nhìn quẻ chủ thêm từ ba phía: đổi hết âm dương, lật ngược, và lấy bốn hào ở giữa.</p>
      <ol class="steps">${([['Quẻ thác', 'mặt ngược', r.thacHex], ['Quẻ tổng', 'góc nhìn người kia', r.tongHex], ['Hỗ quái', 'điều đang ngầm diễn ra', r.hoHex]] as [string, string, Hex][])
        .map(([n, hint, h]) => `<li><b>${n}</b> (${hint}): ${h.fullName} — <span class="sub">${kinhOf(h.num).y}</span></li>`).join('')}</ol><p class="hint">${APP_PILL} Ba quẻ lập theo phép trong sách; lời gợi ý trong ngoặc là cách đọc của ứng dụng.</p>${basis('hex.thacTong', 'hex.ho')}</details>`);

    // ứng dụng vào đời sống: quẻ chủ (lúc này) và, nếu có hào động, quẻ biến (khi việc chuyển)
    box.insertAdjacentHTML('beforeend', `<h3>Ứng dụng vào đời sống</h3>
      <div class="card kinh"><div class="sub">Lúc này — quẻ chủ ${r.chu.name}</div>${songHtml(kc.song)}</div>
      ${moved ? `<details class="card kinh"><summary>Khi việc chuyển sang quẻ biến ${r.bienHex.name}</summary>${songHtml(kb.song)}</details>` : ''}
      <p class="hint" style="margin-top:0">Lời bàn rút từ tượng quẻ và lời Kinh, không phải lời đoán. Chỉ giữ điều thật sự hợp với câu hỏi của mình.</p>`);

    const row = el('div', 'row');
    row.append(btn('Xem hào & phép biến ở chương Biến đổi →', () => this.app.openHex(r.lines, r.moving), 'sm'));
    box.append(row);

    // kết luận + ghi sổ — chỗ trống gợi ý từ lời Kinh, người xem tự viết bằng lời của mình
    box.insertAdjacentHTML('beforeend', '<h3>5 · Kết luận bằng lời của mình</h3><p class="hint">Đặt các ý trên vào đúng hoàn cảnh câu hỏi. Viết điều mình thấy, không thêm, không bớt; rồi chọn một việc cụ thể để làm.</p>');
    const labels: [string, string, string][] = [
      ['hientai', 'Hiện tại', kc.y],
      ['thenchot', 'Then chốt', splitGiang(main.p.viet).giang || main.p.viet],
      ['xuhuong', 'Xu hướng', moved ? kb.y : 'Quẻ không biến: giữ thế hiện tại.'],
      ['luuy', 'Cần lưu ý', `Hỗ quái ${r.hoHex.name}: ${kinhOf(r.hoHex.num).y}`],
      ['nenlam', 'Nên làm (một việc cụ thể)', kc.song.nen],
    ];
    labels.forEach(([k, l, hint]) => {
      const t = el('textarea');
      t.rows = 2;
      t.placeholder = `Gợi ý: ${hint}`;
      this.notes[k] = t;
      box.append(field(l, t));
    });
    const sv = el('div', 'row');
    sv.append(btn('Ghi sổ', () => this.saveEntry(r), 'primary'));
    box.append(sv);
    box.scrollIntoView?.({ block: 'start', behavior: 'smooth' });
  }

  private saveEntry(r: Reading): void {
    const j = loadJournal();
    j.unshift({
      id: Date.now(), at: new Date().toLocaleString('vi-VN'), method: 'coin', question: this.question.value.trim(),
      lines: r.lines, moving: r.moving, notes: Object.fromEntries(Object.entries(this.notes).map(([k, t]) => [k, t.value])),
      ...(this.domain ? { domain: this.domain } : {}),
    });
    saveJournal(j.slice(0, 60));
    this.renderJournal();
  }

  private renderJournal(): void {
    const j = loadJournal();
    this.journalBox.innerHTML = '';
    if (!j.length) { this.journalBox.innerHTML = '<p class="hint">Chưa có quẻ nào được ghi. Ghi sổ để xem lại sau, nhìn lại kết quả mà không bào chữa.</p>'; return; }
    j.forEach((e) => {
      const r = buildReading(e.lines, e.moving);
      const c = el('div', 'card');
      c.innerHTML = `<div class="sub">${e.at}</div><div class="hexhead" style="gap:10px;margin:6px 0">${miniHex(e.lines, e.moving)}<div><b>${r.chu.name}</b> → <b>${r.bienHex.name}</b></div></div>
        <div style="font-size:13px;color:#d8d3c4">${e.question ? e.question.replace(/</g, '&lt;') : '<span class="sub">(không ghi câu hỏi)</span>'}</div>`;
      const row = el('div', 'row');
      row.style.marginBottom = '0';
      row.append(btn('Xem lại', () => this.restore(e), 'sm'), btn('Xóa', () => { saveJournal(loadJournal().filter((x) => x.id !== e.id)); this.renderJournal(); }, 'sm'));
      c.append(row);
      this.journalBox.append(c);
    });
  }

  private restore(e: Journal): void {
    this.reset();
    const r = buildReading(e.lines, e.moving);
    this.question.value = e.question;
    this.domain = e.domain ?? null;
    this.shown = 6;
    this.finish(r);
    this.syncScene(true);
    Object.entries(e.notes).forEach(([k, v]) => { if (this.notes[k]) this.notes[k].value = v; });
  }

  protected override onEnter(): void {
    if (!this.app.castRequest) return;
    this.app.castRequest = false;
    this.reset();
    const d = this.app.date;
    if (!this.question.value.trim()) this.question.value = `Gieo ngày ${String(d.d).padStart(2, '0')}/${String(d.m).padStart(2, '0')}/${d.y}, ${String(d.h).padStart(2, '0')}h (giờ Việt Nam). Câu hỏi: `;
    window.setTimeout(() => { if (this.active) this.tossAll(); }, 900);
  }

  override query(q: URLSearchParams): void {
    if (q.get('v')) {
      // ?v=9,7,8,6,7,8 — dựng sẵn một quẻ gieo
      this.reset();
      q.get('v')!.split(',').map(Number).forEach((v) => { this.values.push(v); });
      this.shown = this.values.length;
      if (this.values.length === 6) this.finish(readingFromValues(this.values));
      this.syncScene(this.values.length === 6);
      this.field.items.forEach((it) => { it.show = it.tshow; });
    }
    if (q.get('coins')) {
      [...q.get('coins')!].forEach((ch, i) => { this.coins[i].pivot.rotation.x = ch === 'T' ? Math.PI : 0; });
    }
    this.stage.flyTo(this.L.cam.pos, this.L.cam.target, 0);
  }

  // ===================== vòng lặp =====================
  update(dt: number, t: number): void {
    this.age += dt;
    this.field.update(dt);

    // nhãn bám theo quẻ chủ
    const it = this.field.items[0];
    this.lineLabels.forEach((l, i) => {
      const w = l.element.offsetWidth || 130;
      l.position.set(this.L.chu[0] + CHU_S / 2 + this.stage.pxToUnits(12 + w / 2), this.L.chu[1] + (i - (it.n - 1) / 2) * PITCH * it.scale, 0);
    });

    // đồng xu
    this.coins.forEach((c, k) => {
      if (c.t >= 1) return;
      c.t = Math.min(1, c.t + dt / c.dur);
      const u = c.t;
      c.pivot.rotation.x = c.from + (c.to - c.from) * easeOutCubic(u);
      c.pivot.position.y = this.L.tray[1] + Math.sin(Math.PI * Math.min(1, u * 1.05)) * (this.L.jump + k * 0.3 * this.L.trayScale);
      c.pivot.position.z = Math.sin(Math.PI * u) * this.L.jumpZ;
      c.pivot.rotation.z = Math.sin(u * 9 + k) * 0.18 * (1 - u);
      if (c.t >= 1) {
        c.pivot.rotation.x = c.tails ? Math.PI : 0;
        c.pivot.rotation.z = 0;
        c.pivot.position.set(c.x, this.L.tray[1], 0);
        if (k === this.coins.length - 1) this.pushValue(this.pendingValue);
      }
    });

    this.coinGroup.rotation.z = 0;
    void t;
  }
}
