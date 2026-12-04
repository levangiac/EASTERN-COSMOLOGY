import * as THREE from 'three';
import { CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js';
import { ELEMENTS, type ElementId } from '../data';

export type Vec3 = [number, number, number];

export const damp = (a: number, b: number, k: number, dt: number): number => a + (b - a) * (1 - Math.exp(-k * dt));
export const clamp = (x: number, a: number, b: number): number => Math.min(b, Math.max(a, x));
export const easeOutCubic = (t: number): number => 1 - Math.pow(1 - t, 3);
export const easeInOut = (t: number): number => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const deg = (d: number): number => (d * Math.PI) / 180;
export const polar = (angleDeg: number, r: number): [number, number] => [Math.cos(deg(angleDeg)) * r, Math.sin(deg(angleDeg)) * r];

export const elColor = (id: ElementId): THREE.Color => new THREE.Color(ELEMENTS[id].color);

export interface Label extends CSS2DObject {
  setHtml(h: string): void;
}

// Nhãn HTML gắn vào không gian 3D.
export function makeLabel(html: string, cls = ''): Label {
  const el = document.createElement('div');
  el.className = `lbl ${cls}`;
  el.innerHTML = html;
  const o = new CSS2DObject(el) as Label;
  o.setHtml = (h: string) => { el.innerHTML = h; };
  return o;
}

// Ống mảnh phát sáng đi qua một đường cong.
export function glowTube(curve: THREE.Curve<THREE.Vector3>, color: THREE.ColorRepresentation, radius = 0.03, segs = 64, opacity = 0.9): THREE.Mesh {
  const geo = new THREE.TubeGeometry(curve, segs, radius, 6, false);
  const mat = new THREE.MeshBasicMaterial({
    color, transparent: true, opacity, toneMapped: false, depthWrite: false, blending: THREE.AdditiveBlending,
  });
  return new THREE.Mesh(geo, mat);
}

export function ringLine(radius: number, color: THREE.ColorRepresentation = 0xd9b45a, opacity = 0.25, segs = 128): THREE.Line {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= segs; i++) {
    const a = (i / segs) * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.cos(a) * radius, Math.sin(a) * radius, 0));
  }
  const g = new THREE.BufferGeometry().setFromPoints(pts);
  return new THREE.Line(g, new THREE.LineBasicMaterial({ color, transparent: true, opacity, toneMapped: false }));
}

export function segLines(pairs: [Vec3, Vec3][], color: THREE.ColorRepresentation = 0xd9b45a, opacity = 0.25): THREE.LineSegments {
  const pts: THREE.Vector3[] = [];
  pairs.forEach(([a, b]) => pts.push(new THREE.Vector3(...a), new THREE.Vector3(...b)));
  const g = new THREE.BufferGeometry().setFromPoints(pts);
  return new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color, transparent: true, opacity, toneMapped: false }));
}

// Thái cực đồ vẽ bằng canvas để có biên mịn.
export function taijituTexture(size = 1024): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d')!;
  const R = size / 2 - 6, cx = size / 2, cy = size / 2;
  const light = '#f3ead2', dark = '#0b0d1c';
  const arc = (x: number, y: number, r: number, a0: number, a1: number, ccw: boolean, fill: string) => {
    g.beginPath(); g.arc(x, y, r, a0, a1, ccw); g.fillStyle = fill; g.fill();
  };
  g.clearRect(0, 0, size, size);
  // nửa sáng bên phải, nửa tối bên trái
  arc(cx, cy, R, -Math.PI / 2, Math.PI / 2, false, light);
  arc(cx, cy, R, Math.PI / 2, -Math.PI / 2, false, dark);
  // hai chấm lớn: trên sáng, dưới tối
  arc(cx, cy - R / 2, R / 2, 0, Math.PI * 2, false, light);
  arc(cx, cy + R / 2, R / 2, 0, Math.PI * 2, false, dark);
  // hai chấm nhỏ
  arc(cx, cy - R / 2, R / 7, 0, Math.PI * 2, false, dark);
  arc(cx, cy + R / 2, R / 7, 0, Math.PI * 2, false, light);
  g.lineWidth = 5; g.strokeStyle = '#d9b45a';
  g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.stroke();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

export function taijituMesh(radius: number): THREE.Mesh {
  return new THREE.Mesh(
    new THREE.CircleGeometry(radius, 96),
    new THREE.MeshBasicMaterial({ map: taijituTexture(), transparent: true, side: THREE.DoubleSide, toneMapped: false }),
  );
}

// Chấm sáng mềm dùng cho hạt và quầng sáng.
let _glow: THREE.CanvasTexture | null = null;
export function glowTexture(): THREE.CanvasTexture {
  if (_glow) return _glow;
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d')!;
  const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grd.addColorStop(0, 'rgba(255,255,255,1)');
  grd.addColorStop(0.25, 'rgba(255,255,255,0.55)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 128, 128);
  _glow = new THREE.CanvasTexture(c);
  _glow.colorSpace = THREE.SRGBColorSpace;
  return _glow;
}

export function glowSprite(color: THREE.ColorRepresentation, size: number, opacity = 0.8): THREE.Sprite {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({
    map: glowTexture(), color, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false,
  }));
  s.scale.setScalar(size);
  return s;
}
