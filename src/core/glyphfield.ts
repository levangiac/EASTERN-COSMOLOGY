import * as THREE from 'three';
import { damp } from './util';

const MAXL = 6;
const _o = new THREE.Object3D();
const _c = new THREE.Color();
const _v = new THREE.Vector3();

// Một "cánh đồng" ký tự quẻ vẽ bằng một InstancedMesh duy nhất: mỗi vạch gồm hai nửa,
// vạch dương hai nửa khép lại, vạch âm hai nửa tách ra — nên đổi dương↔âm là một chuyển động liền.
export interface GlyphItem {
  i: number;
  n: number;
  lines: number[];
  g: number[];
  colors: THREE.Color[];
  lb: number[];
  tlb: number[];
  pos: THREE.Vector3;
  tpos: THREE.Vector3;
  scale: number;
  tscale: number;
  show: number;
  tshow: number;
  bright: number;
  tbright: number;
  delay: number;
  picker: THREE.Mesh;
  data: any;
}

export interface GlyphSet {
  lines?: number[];
  colors?: THREE.Color[];
  color?: THREE.Color;
  pos?: [number, number, number];
  scale?: number;
  show?: number;
  bright?: number;
  lineBright?: number[];
  delay?: number;
  data?: any;
}

export interface GlyphFieldOptions {
  barH?: number;
  barD?: number;
  pitch?: number;
  gapW?: number;
  speed?: number;
}

export class GlyphField extends THREE.Group {
  cap: number;
  o: Required<GlyphFieldOptions>;
  mesh: THREE.InstancedMesh;
  pickers: THREE.Group;
  items: GlyphItem[];

  constructor(capacity: number, opts: GlyphFieldOptions = {}) {
    super();
    this.cap = capacity;
    this.o = { barH: 0.13, barD: 0.12, pitch: 0.24, gapW: 0.22, speed: 7, ...opts } as Required<GlyphFieldOptions>;
    this.mesh = new THREE.InstancedMesh(
      new THREE.BoxGeometry(1, 1, 1),
      new THREE.MeshBasicMaterial({ toneMapped: false }),
      capacity * MAXL * 2,
    );
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.frustumCulled = false;
    this.mesh.count = capacity * MAXL * 2;
    // khởi tạo instanceColor
    this.mesh.setColorAt(0, _c.set(0xffffff));
    this.add(this.mesh);

    this.pickers = new THREE.Group();
    this.add(this.pickers);
    const pg = new THREE.BoxGeometry(1, 1, 1);
    const pm = new THREE.MeshBasicMaterial({ visible: false });
    this.items = [];
    for (let i = 0; i < capacity; i++) {
      const picker = new THREE.Mesh(pg, pm);
      picker.userData.index = i;
      this.pickers.add(picker);
      this.items.push({
        i, n: 0, lines: new Array(MAXL).fill(1), g: new Array(MAXL).fill(0),
        colors: Array.from({ length: MAXL }, () => new THREE.Color(0xd9b45a)),
        lb: new Array(MAXL).fill(1), tlb: new Array(MAXL).fill(1),
        pos: new THREE.Vector3(), tpos: new THREE.Vector3(),
        scale: 1, tscale: 1, show: 0, tshow: 0, bright: 1, tbright: 1, delay: 0,
        picker, data: null,
      });
    }
  }

  // Đặt trạng thái mục tiêu của một ký tự. imm = true thì nhảy ngay tới đích.
  set(i: number, p: GlyphSet = {}, imm = false): GlyphItem {
    const it = this.items[i];
    if (p.lines) {
      it.n = p.lines.length;
      p.lines.forEach((v: number, k: number) => {
        it.lines[k] = v;
        if (imm) it.g[k] = v ? 0 : 1;
      });
    }
    if (p.colors) p.colors.forEach((c: THREE.Color, k: number) => it.colors[k].copy(c));
    if (p.color) for (let k = 0; k < MAXL; k++) it.colors[k].copy(p.color);
    if (p.pos) { it.tpos.set(...p.pos); if (imm) it.pos.copy(it.tpos); }
    if (p.scale !== undefined) { it.tscale = p.scale; if (imm) it.scale = p.scale; }
    if (p.show !== undefined) { it.tshow = p.show; if (imm) it.show = p.show; }
    if (p.bright !== undefined) { it.tbright = p.bright; if (imm) it.bright = p.bright; }
    if (p.lineBright) p.lineBright.forEach((b: number, k: number) => { it.tlb[k] = b; if (imm) it.lb[k] = b; });
    if (p.delay !== undefined) it.delay = p.delay;
    if (p.data !== undefined) it.data = p.data;
    return it;
  }

  hideAll(): void { this.items.forEach((it) => { it.tshow = 0; }); }

  update(dt: number): void {
    const k = this.o.speed;
    const { barH, barD, pitch, gapW } = this.o;
    const mesh = this.mesh;
    let idx = 0;
    for (const it of this.items) {
      if (it.delay > 0) it.delay -= dt;
      else it.show = damp(it.show, it.tshow, 6, dt);
      it.pos.x = damp(it.pos.x, it.tpos.x, k, dt);
      it.pos.y = damp(it.pos.y, it.tpos.y, k, dt);
      it.pos.z = damp(it.pos.z, it.tpos.z, k, dt);
      it.scale = damp(it.scale, it.tscale, k, dt);
      it.bright = damp(it.bright, it.tbright, 10, dt);
      const vis = it.show > 0.01 && it.n > 0;
      const sc = it.scale * it.show;
      for (let l = 0; l < MAXL; l++) {
        it.g[l] = damp(it.g[l], it.lines[l] ? 0 : 1, k * 1.2, dt);
        it.lb[l] = damp(it.lb[l], it.tlb[l], 10, dt);
        const live = vis && l < it.n;
        const gw = gapW * it.g[l];
        const halfW = (1 - gw) / 2;
        const y = (l - (it.n - 1) / 2) * pitch * sc;
        _c.copy(it.colors[l]).multiplyScalar(it.bright * it.lb[l]);
        for (let h = 0; h < 2; h++) {
          const sx = h ? 1 : -1;
          if (live) {
            _o.position.set(it.pos.x + sx * (halfW / 2 + gw / 2) * sc, it.pos.y + y, it.pos.z);
            _o.scale.set(halfW * sc, barH * sc, barD * sc);
          } else {
            _o.position.copy(it.pos);
            _o.scale.setScalar(0.00001);
          }
          _o.updateMatrix();
          mesh.setMatrixAt(idx, _o.matrix);
          mesh.setColorAt(idx, _c);
          idx++;
        }
      }
      // vùng bấm
      const pk = it.picker;
      pk.position.copy(it.pos);
      pk.scale.set(1.15 * sc, Math.max(0.5, it.n * pitch + 0.2) * sc, 0.5);
      pk.layers.set(vis && it.show > 0.5 ? 0 : 1);
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }

  // Trả về chỉ số ký tự bị trỏ tới, hoặc -1.
  pick(raycaster: THREE.Raycaster): number {
    const hit = raycaster.intersectObjects(this.pickers.children, false)[0];
    return hit ? hit.object.userData.index : -1;
  }

  worldPos(i: number, target: THREE.Vector3 = _v): THREE.Vector3 {
    return this.localToWorld(target.copy(this.items[i].pos));
  }
}
