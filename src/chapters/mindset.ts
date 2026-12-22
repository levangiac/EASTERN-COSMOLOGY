import * as THREE from 'three';
import { APP_PILL, basis } from '../cite';
import { Chapter, type App } from './chapter';
import type { Stage } from '../core/stage';
import { GlyphField } from '../core/glyphfield';
import { elColor, glowSprite, makeLabel, taijituMesh, type Label } from '../core/util';
import { BOOKS, TAM_PHAP } from '../data';
import { allHexByFuxi } from '../logic';
import { btn, el } from '../ui';

interface Dust { r: number; a: number; w: number; z: number }

export class Mindset extends Chapter {
  field = new GlyphField(64, { pitch: 0.25, barH: 0.12, speed: 3 });
  dust: Dust[] = [];
  disc = taijituMesh(3);
  ripples: { m: THREE.Mesh; age: number }[] = [];
  hero: Label;
  idx = 0;
  spread = 1;
  releasing = 0;
  flipTimer = 0;
  card = el('div', 'card glow');
  dots = el('div', 'row');
  rippleTimer = 0;

  constructor(stage: Stage, app: App) {
    super(stage, app, { id: 'mindset', heading: 'Tâm pháp', cam: { pos: [0, -9, 27] } });
    this.root.add(this.field, this.disc, glowSprite(0xe3bd62, 14, 0.35));

    allHexByFuxi().forEach((h, i) => {
      const colors = h.lines.map((_, j) => elColor(j < 3 ? h.lower.hanh : h.upper.hanh));
      this.field.set(i, { lines: h.lines, colors, scale: 0.55, show: 1, bright: 0.45, pos: [0, 0, 0] }, true);
      this.dust.push({ r: 7.5 + Math.random() * 10, a: Math.random() * Math.PI * 2, w: (0.02 + Math.random() * 0.05) * (Math.random() < 0.5 ? 1 : -1), z: (Math.random() - 0.5) * 7 });
    });

    this.hero = makeLabel('', 'hero');
    this.hero.position.set(0, 8.6, 0);
    this.hero.element.style.fontSize = '46px';
    this.hero.element.style.transition = 'opacity .35s';
    this.root.add(this.hero);

    const p = this.panel;
    p.insertAdjacentHTML('beforeend', `<p class="lead">Gieo được quẻ, tra được lời, còn lại là người đọc. Tâm pháp là <b>đưa cái tôi ra khỏi quẻ</b>: không mong, không sợ, không giữ, để thấy sự việc đúng như nó đang biến.</p>`);
    p.append(this.card, this.dots);
    const nav = el('div', 'row');
    nav.append(btn('‹ Trước', () => this.pick(this.idx - 1), 'sm'), btn('Tiếp ›', () => this.pick(this.idx + 1), 'sm'), btn('Buông quẻ', () => this.release(), 'sm primary'));
    p.append(nav);
    p.insertAdjacentHTML('beforeend', `<p class="hint">${APP_PILL} Sáu điều này do ứng dụng soạn; câu cổ kèm mỗi điều để đối đọc, không phải nguyên văn của điều ấy.</p>`);
    p.insertAdjacentHTML('beforeend', `<div class="verse" style="font-family:var(--serif);font-size:15px">Khi không còn người hỏi đứng riêng và câu trả lời đứng riêng, chỉ còn sự biến đang diễn ra, thì người và quẻ là một.<small>Lời của ứng dụng</small></div>
      <h3>Sách nên đọc</h3>`);
    const ul = el('ul');
    ul.style.cssText = 'padding-left:18px;margin:6px 0;font-size:13.5px;line-height:1.65;color:#d8d3c4';
    BOOKS.forEach(([t, a, n]) => ul.append(el('li', '', `<i>${t}</i>, ${a}: ${n}.`)));
    p.append(ul);
    const end = el('div', 'row');
    end.style.marginTop = '18px';
    end.append(btn('Gieo một quẻ →', () => this.app.goto('divination'), 'primary'), btn('Về Thái cực', () => this.app.goto('taiji')));
    p.append(end);
    this.pick(0);
  }

  private pick(i: number): void {
    this.idx = (i + TAM_PHAP.length) % TAM_PHAP.length;
    const t = TAM_PHAP[this.idx];
    this.card.innerHTML = `<div class="sub">${this.idx + 1} / ${TAM_PHAP.length}</div><div class="big" style="margin:2px 0 8px"><span style="font-family:var(--han);color:var(--gold)">${t.han}</span> &nbsp;${t.tieu}</div><p style="margin:0">${t.noi}</p>${basis(t.claim)}`;
    this.dots.innerHTML = '';
    TAM_PHAP.forEach((x, k) => {
      const b = btn(String(k + 1), () => this.pick(k), `sm${k === this.idx ? ' primary' : ''}`);
      b.title = x.tieu;
      this.dots.append(b);
    });
    this.hero.element.style.opacity = '0';
    window.setTimeout(() => { this.hero.setHtml(t.han); this.hero.element.style.opacity = '0.92'; }, 260);
    this.spawnRipple();
  }

  private release(): void { this.releasing = 4.5; }

  private spawnRipple(): void {
    const m = new THREE.Mesh(
      new THREE.RingGeometry(0.97, 1, 128),
      new THREE.MeshBasicMaterial({ color: 0xffe2a0, transparent: true, opacity: 0.35, side: THREE.DoubleSide, toneMapped: false, depthWrite: false, blending: THREE.AdditiveBlending }),
    );
    this.root.add(m);
    this.ripples.push({ m, age: 0 });
  }

  protected override onEnter(): void { this.pick(this.idx); }

  update(dt: number, t: number): void {
    this.age += dt;
    this.disc.rotation.z -= dt * 0.12;
    const sc = 1 + Math.sin(t * 0.8) * 0.02;
    this.disc.scale.setScalar(sc);

    if (this.releasing > 0) this.releasing -= dt;
    const target = this.releasing > 0 ? 3.4 : 1;
    this.spread = THREE.MathUtils.damp(this.spread, target, this.releasing > 0 ? 1.2 : 0.8, dt);
    this.field.items.forEach((it, i) => {
      const d = this.dust[i];
      d.a += d.w * dt;
      const r = d.r * this.spread;
      it.tpos.set(Math.cos(d.a) * r, Math.sin(d.a) * r * 0.8, d.z * this.spread);
      it.pos.copy(it.tpos);
      it.tshow = this.releasing > 0 ? 0 : 1;
    });
    this.field.update(dt);

    // "biến": thỉnh thoảng một vạch trong một quẻ đổi chiều
    this.flipTimer -= dt;
    if (this.flipTimer <= 0 && this.releasing <= 0) {
      this.flipTimer = 0.28;
      const it = this.field.items[Math.floor(Math.random() * 64)];
      const l = it.lines.slice(0, 6);
      const k = Math.floor(Math.random() * 6);
      l[k] = l[k] ? 0 : 1;
      this.field.set(it.i, { lines: l });
      it.lb[k] = 3; it.tlb[k] = 1;
    }

    this.rippleTimer -= dt;
    if (this.rippleTimer <= 0) { this.rippleTimer = 3.2; this.spawnRipple(); }
    this.ripples = this.ripples.filter((r) => {
      r.age += dt;
      const k = r.age / 4;
      r.m.scale.setScalar(3.2 + k * 20);
      (r.m.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 0.4 * (1 - k));
      if (k >= 1) { this.root.remove(r.m); r.m.geometry.dispose(); (r.m.material as THREE.Material).dispose(); return false; }
      return true;
    });
  }
}
