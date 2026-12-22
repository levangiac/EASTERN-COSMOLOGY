import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { CSS2DObject, CSS2DRenderer } from 'three/addons/renderers/CSS2DRenderer.js';
import { damp, easeInOut, type Vec3 } from './util';
import { FinishShader, makeStarField, nebulaTexture, type StarField } from './atmosphere';

/** Người dùng yêu cầu giảm chuyển động (cài đặt hệ điều hành). */
export const reducedMotion = (): boolean => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

interface Fly {
  t: number; dur: number;
  p0: THREE.Vector3; p1: THREE.Vector3; t0: THREE.Vector3; t1: THREE.Vector3;
}

export class Stage {
  host: HTMLElement;
  renderer: THREE.WebGLRenderer;
  scene = new THREE.Scene();
  camera: THREE.PerspectiveCamera;
  controls: OrbitControls;
  composer: EffectComposer;
  bloom: UnrealBloomPass;
  labels: CSS2DRenderer;
  raycaster = new THREE.Raycaster();
  pointer = new THREE.Vector2(9, 9);
  pointerIn = false;
  stars: StarField;
  finish: ShaderPass;
  /** Gọi một lần khi khung hình đầu tiên đã vẽ xong (để tắt màn chờ). */
  onReady: (() => void) | null = null;
  private frames = 0;
  // chất lượng thích ứng: hạ / nâng tỉ lệ điểm ảnh theo FPS đo được
  private maxPR = Math.min(window.devicePixelRatio, 2);
  private pr = this.maxPR;
  private perf = { t: 0, n: 0, good: 0, bad: 0 };
  // thị sai theo con trỏ: lệch camera rất nhẹ quanh tâm nhìn, chỉ áp lúc vẽ rồi trả lại (không làm bẩn trạng thái OrbitControls)
  private par = new THREE.Vector2();
  private parApplied = new THREE.Vector3();
  private dragging = false;
  private finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  private calm = reducedMotion();
  /** Dịch khung nhìn (px) để cảnh nằm ở phần không bị panel che. */
  panelOffset = 0;
  panelOffsetY = 0;
  private curOffset = 0;
  private curOffsetY = 0;
  /** Hệ số lùi camera cho màn hình hẹp (1 = màn hình rộng). */
  fit = 1;
  private fly: Fly | null = null;
  private down = { x: 0, y: 0 };
  onClick: (() => void) | null = null;
  onFrame: ((dt: number, t: number) => void) | null = null;
  private last = performance.now();
  time = 0;
  /** Giới hạn bước thời gian mỗi khung hình (có thể nâng qua ?dt= để chụp ảnh kiểm thử). */
  private maxDt = Number(new URLSearchParams(location.search).get('dt')) || 0.05;

  constructor(host: HTMLElement) {
    this.host = host;
    this.scene.background = new THREE.Color(0x04050c);
    const w = host.clientWidth, h = host.clientHeight;

    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(this.pr);
    this.renderer.setSize(w, h);
    this.renderer.domElement.className = 'gl';
    host.appendChild(this.renderer.domElement);

    this.camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 600);
    this.camera.position.set(0, -8, 22);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.07;
    this.controls.minDistance = 4;
    this.controls.maxDistance = 90;
    this.controls.rotateSpeed = 0.6;
    this.controls.addEventListener('start', () => { this.fly = null; this.dragging = true; });
    this.controls.addEventListener('end', () => { this.dragging = false; });

    this.composer = new EffectComposer(this.renderer);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloom = new UnrealBloomPass(new THREE.Vector2(w, h), 0.38, 0.6, 0.3);
    this.composer.addPass(this.bloom);
    this.composer.addPass(new OutputPass());
    this.finish = new ShaderPass(FinishShader);
    this.finish.uniforms.uRes.value.set(w * this.pr, h * this.pr);
    if (this.calm) this.finish.uniforms.uGrain.value = 0.02;
    this.composer.addPass(this.finish);

    this.labels = new CSS2DRenderer();
    this.labels.setSize(w, h);
    this.labels.domElement.className = 'labels';
    host.appendChild(this.labels.domElement);

    this.stars = makeStarField(3600, this.calm);
    this.stars.material.uniforms.uPixelRatio.value = this.pr;
    this.scene.add(this.stars);
    // Nướng nền tinh vân lúc rảnh để không chặn khung hình đầu tiên.
    const bake = () => {
      const tex = nebulaTexture(640, 320);
      this.scene.background = tex;
      this.scene.backgroundRotation.set(0.35, 0, 0.18);
    };
    const ric = (window as unknown as { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
    if (ric) ric(bake, { timeout: 1500 }); else setTimeout(bake, 300);

    const dom = this.renderer.domElement;
    dom.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') this.finePointer = false;
      const r = dom.getBoundingClientRect();
      this.pointer.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      this.pointerIn = true;
    });
    dom.addEventListener('pointerleave', () => { this.pointerIn = false; this.pointer.set(9, 9); });
    const aim = (e: PointerEvent) => {
      const r = dom.getBoundingClientRect();
      this.pointer.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      this.pointerIn = true;
    };
    dom.addEventListener('pointerdown', (e) => { this.down = { x: e.clientX, y: e.clientY }; aim(e); });
    dom.addEventListener('pointerup', (e) => {
      if (e.button !== 0 || Math.hypot(e.clientX - this.down.x, e.clientY - this.down.y) >= 8) return;
      // Với cảm ứng không có "rê chuột": nhắm lại và tính lại phần tử trúng trước khi xử lý chạm.
      aim(e);
      this.raycaster.setFromCamera(this.pointer, this.camera);
      this.onFrame?.(0, this.time);
      this.onClick?.();
    });
    // ResizeObserver bắt cả thay đổi kích thước không phát sự kiện resize (thanh địa chỉ di động, xoay màn hình)
    let rq = 0;
    new ResizeObserver(() => { cancelAnimationFrame(rq); rq = requestAnimationFrame(() => this.resize()); }).observe(host);
    // Tab ẩn: dừng vòng vẽ để tiết kiệm pin; khi quay lại thì đo FPS lại từ đầu.
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) this.renderer.setAnimationLoop(null);
      else { this.last = performance.now(); this.perf = { t: 0, n: 0, good: 0, bad: 0 }; this.renderer.setAnimationLoop(() => this.frame()); }
    });
    window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', (e) => {
      this.calm = e.matches;
      this.stars.material.uniforms.uTwinkle.value = e.matches ? 0 : 0.45;
    });
    this.renderer.setAnimationLoop(() => this.frame());
  }

  resize(): void {
    const w = this.host.clientWidth, h = this.host.clientHeight;
    if (!w || !h) return;
    this.renderer.setSize(w, h);
    this.composer.setSize(w, h);
    this.labels.setSize(w, h);
    this.finish.uniforms.uRes.value.set(w * this.pr, h * this.pr);
    this.camera.aspect = w / h;
    this.applyOffset();
  }

  /** Đổi tỉ lệ điểm ảnh (chất lượng thích ứng). */
  private setPR(pr: number): void {
    if (Math.abs(pr - this.pr) < 0.01) return;
    this.pr = pr;
    this.renderer.setPixelRatio(pr);
    this.composer.setPixelRatio(pr);
    this.stars.material.uniforms.uPixelRatio.value = pr;
    this.resize();
  }

  /** Đo FPS theo cửa sổ 1,5 s: tụt dưới ~45 thì hạ độ phân giải, ổn định trên ~58 nhiều lần liền thì nâng lại. */
  private adapt(rawDt: number): void {
    const p = this.perf;
    p.t += rawDt; p.n++;
    if (p.t < 1.5) return;
    const fps = p.n / p.t;
    p.t = 0; p.n = 0;
    if (this.frames < 90) return; // bỏ qua giai đoạn biên dịch shader lúc đầu
    if (fps < 45) { p.bad++; p.good = 0; } else if (fps > 57) { p.good++; p.bad = 0; } else { p.good = 0; p.bad = 0; }
    if (p.bad >= 1 && this.pr > 0.75) { this.setPR(Math.max(0.75, this.pr - 0.25)); p.bad = 0; }
    else if (p.good >= 4 && this.pr < this.maxPR) { this.setPR(Math.min(this.maxPR, this.pr + 0.25)); p.good = 0; }
  }

  /** Trả camera về vị trí thật (bỏ phần thị sai đã áp ở khung trước). */
  private unpar(): void {
    if (this.parApplied.lengthSq() === 0) return;
    this.camera.position.sub(this.parApplied);
    this.parApplied.set(0, 0, 0);
  }

  private _r = new THREE.Vector3();
  private _u = new THREE.Vector3();
  private applyPar(dt: number): void {
    const want = this.finePointer && this.pointerIn && !this.dragging && !this.fly && !this.calm;
    const tx = want ? THREE.MathUtils.clamp(this.pointer.x, -1, 1) : 0;
    const ty = want ? THREE.MathUtils.clamp(this.pointer.y, -1, 1) : 0;
    this.par.x = damp(this.par.x, tx, 2.2, dt);
    this.par.y = damp(this.par.y, ty, 2.2, dt);
    if (Math.abs(this.par.x) + Math.abs(this.par.y) < 1e-4) return;
    const dist = this.camera.position.distanceTo(this.controls.target);
    const k = dist * 0.018;
    this._r.setFromMatrixColumn(this.camera.matrixWorld, 0);
    this._u.setFromMatrixColumn(this.camera.matrixWorld, 1);
    this.parApplied.copy(this._r).multiplyScalar(this.par.x * k).addScaledVector(this._u, this.par.y * k * 0.6);
    this.camera.position.add(this.parApplied);
    this.camera.lookAt(this.controls.target);
    this.camera.updateMatrixWorld();
  }

  private applyOffset(): void {
    const w = this.host.clientWidth, h = this.host.clientHeight;
    if (Math.abs(this.curOffset) < 0.5 && Math.abs(this.curOffsetY) < 0.5) this.camera.clearViewOffset();
    else this.camera.setViewOffset(w, h, this.curOffset, this.curOffsetY, w, h);
    this.camera.updateProjectionMatrix();
  }

  /** Đổi hệ số lùi camera mà giữ nguyên hướng nhìn hiện tại. */
  setFit(f: number): void {
    this.unpar();
    const k = f / this.fit;
    this.fit = f;
    this.controls.maxDistance = 90 * Math.max(1, f); // màn hẹp phải lùi xa hơn: giới hạn cố định làm các vòng lớn bị cắt mép
    if (Math.abs(k - 1) < 1e-3) return;
    const t = this.controls.target;
    this.camera.position.sub(t).multiplyScalar(k).add(t);
    if (this.fly) {
      this.fly.p0.sub(this.fly.t0).multiplyScalar(k).add(this.fly.t0);
      this.fly.p1.sub(this.fly.t1).multiplyScalar(k).add(this.fly.t1);
    }
  }

  flyTo(pos: Vec3, target: Vec3 = [0, 0, 0], dur = 1.5): void {
    this.unpar();
    if (this.calm) dur = Math.min(dur, 0.35);
    const tg = new THREE.Vector3(...target);
    const p1 = new THREE.Vector3(...pos).sub(tg).multiplyScalar(this.fit).add(tg);
    if (dur <= 0) {
      this.fly = null;
      this.camera.position.copy(p1);
      this.controls.target.copy(tg);
      return;
    }
    this.fly = {
      t: 0, dur,
      p0: this.camera.position.clone(), p1,
      t0: this.controls.target.clone(), t1: tg,
    };
  }

  // Bay theo CUNG quanh tâm nhìn thay vì đường thẳng: hướng nhìn quay đều (slerp), bán kính nội suy,
  // giữa đường lùi ra một chút (nhiều hơn khi phải quay góc lớn) — camera không xuyên qua vật thể và chuyển động có "đà".
  private _o0 = new THREE.Vector3();
  private _o1 = new THREE.Vector3();
  private _q = new THREE.Quaternion();
  private _qi = new THREE.Quaternion();
  private flyStep(f: Fly, k: number): void {
    const tg = this.controls.target.lerpVectors(f.t0, f.t1, k);
    this._o0.subVectors(f.p0, f.t0);
    this._o1.subVectors(f.p1, f.t1);
    const r0 = this._o0.length(), r1 = this._o1.length();
    if (r0 < 1e-6 || r1 < 1e-6) { this.camera.position.lerpVectors(f.p0, f.p1, k); return; }
    this._o0.divideScalar(r0);
    this._o1.divideScalar(r1);
    const ang = Math.acos(THREE.MathUtils.clamp(this._o0.dot(this._o1), -1, 1));
    this._q.setFromUnitVectors(this._o0, this._o1);
    this._qi.identity().slerp(this._q, k);
    const dir = this._o0.applyQuaternion(this._qi);
    const shift = f.t0.distanceTo(f.t1) / Math.max(r0, r1);
    const lift = 1 + Math.sin(Math.PI * k) * Math.min(0.16, ang * 0.12 + shift * 0.1);
    const r = THREE.MathUtils.lerp(r0, r1, k) * lift;
    this.camera.position.copy(tg).addScaledVector(dir, r);
  }

  /** Biên dịch sẵn shader của một nhóm đang ẩn (gọi lúc rảnh) để lần hiện đầu tiên không bị giật. */
  warm(obj: THREE.Object3D): void {
    const v = obj.visible;
    obj.visible = true;
    try { this.renderer.compile(obj, this.camera, this.scene); } catch { /* không bắt buộc */ } finally { obj.visible = v; }
  }

  // Nhãn mờ theo chiều sâu: nhãn nằm sau mặt phẳng tâm nhìn (phía xa) mờ dần khi xoay cảnh,
  // giảm rối chữ. Chỉ áp cho nhóm có userData.depthFade (mặc định bật), tắt bằng depthFade = false.
  // Dùng CSS filter: opacity() để NHÂN với opacity mà chương tự đặt, không ghi đè.
  private _lp = new THREE.Vector3();
  private _cd = new THREE.Vector3();
  private fadeLabels(): void {
    const tg = this.controls.target;
    const dist = this.camera.position.distanceTo(tg);
    this._cd.subVectors(this.camera.position, tg).divideScalar(Math.max(dist, 1e-6));
    const span = dist * 0.32;
    const visit = (o: THREE.Object3D, on: boolean) => {
      if (!o.visible) return;
      if (o.userData.depthFade === false) on = false;
      if (o instanceof CSS2DObject) {
        let a = 1;
        if (on) {
          o.getWorldPosition(this._lp);
          const z = this._lp.sub(tg).dot(this._cd); // > 0: về phía camera
          const t = THREE.MathUtils.smoothstep(-z / span, 0.3, 1.0);
          a = 1 - 0.72 * t;
        }
        const el = o.element;
        const prev = Number(el.dataset.df ?? 1);
        if (Math.abs(prev - a) > 0.02 || (a === 1 && prev !== 1)) {
          el.dataset.df = a.toFixed(2);
          el.style.filter = a >= 0.999 ? '' : `opacity(${a.toFixed(2)})`;
        }
      }
      for (const c of o.children) visit(c, on);
    };
    for (const c of this.scene.children) visit(c, true);
  }

  private frame(): void {
    const now = performance.now();
    const raw = (now - this.last) / 1000;
    const dt = Math.min(this.maxDt, raw * (this.maxDt > 0.05 ? 10 : 1));
    this.last = now;
    this.time += dt;
    this.adapt(raw);
    this.unpar();

    if (this.fly) {
      const f = this.fly;
      f.t += dt / f.dur;
      this.flyStep(f, easeInOut(Math.min(1, f.t)));
      if (f.t >= 1) this.fly = null;
    }
    if (Math.abs(this.panelOffset - this.curOffset) > 0.3 || Math.abs(this.panelOffsetY - this.curOffsetY) > 0.3) {
      this.curOffset = damp(this.curOffset, this.panelOffset, 6, dt);
      this.curOffsetY = damp(this.curOffsetY, this.panelOffsetY, 6, dt);
      this.applyOffset();
    }

    const drift = this.calm ? 0.25 : 1;
    this.stars.rotation.y += dt * 0.004 * drift;
    this.stars.rotation.z += dt * 0.002 * drift;
    this.stars.material.uniforms.uTime.value = this.time;
    this.finish.uniforms.uTime.value = this.time;
    this.scene.backgroundRotation.y += dt * 0.0025 * drift;

    this.controls.update();
    this.applyPar(dt);
    this.raycaster.setFromCamera(this.pointer, this.camera);
    this.onFrame?.(dt, this.time);
    this.composer.render();
    this.fadeLabels();
    this.labels.render(this.scene, this.camera);
    if (++this.frames === 2) this.onReady?.();
  }

  /** Đổi số điểm ảnh màn hình sang đơn vị thế giới tại khoảng cách camera hiện tại (để đặt nhãn HTML không đè lên vật thể). */
  pxToUnits(px: number): number {
    const d = this.camera.position.distanceTo(this.controls.target);
    return (px * 2 * d * Math.tan((this.camera.fov * Math.PI) / 360)) / this.host.clientHeight;
  }

  setCursor(pointer: boolean): void {
    this.renderer.domElement.style.cursor = pointer ? 'pointer' : '';
  }
}
