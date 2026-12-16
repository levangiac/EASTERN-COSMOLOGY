import * as THREE from 'three';

/*
 * Khí quyển của cảnh: nền tinh vân và trường sao.
 * - Tinh vân được "nướng" một lần vào texture equirect (lấy mẫu nhiễu theo HƯỚNG 3D nên không có đường nối),
 *   nên mỗi khung hình không tốn thêm phép tính nào cho nền.
 * - Sao là một ShaderMaterial: chấm tròn mềm, kích thước theo luật luỹ thừa (nhiều sao nhỏ, ít sao lớn), lấp lánh theo pha riêng.
 */

// ---------- nhiễu giá trị 3D (đủ mượt cho mây mờ, rẻ hơn simplex) ----------
const hash = (x: number, y: number, z: number): number => {
  let h = (x * 374761393 + y * 668265263 + z * 2147483647) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
};
const fade = (t: number): number => t * t * (3 - 2 * t);
function noise3(x: number, y: number, z: number): number {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  const xf = fade(x - xi), yf = fade(y - yi), zf = fade(z - zi);
  const l = (a: number, b: number, t: number) => a + (b - a) * t;
  const c = (dx: number, dy: number, dz: number) => hash(xi + dx, yi + dy, zi + dz);
  return l(
    l(l(c(0, 0, 0), c(1, 0, 0), xf), l(c(0, 1, 0), c(1, 1, 0), xf), yf),
    l(l(c(0, 0, 1), c(1, 0, 1), xf), l(c(0, 1, 1), c(1, 1, 1), xf), yf),
    zf,
  );
}
function fbm(x: number, y: number, z: number, oct = 5): number {
  let a = 0.5, s = 0, f = 1;
  for (let i = 0; i < oct; i++) { s += a * noise3(x * f, y * f, z * f); f *= 2.03; a *= 0.5; }
  return s;
}

/** Texture nền tinh vân (equirect). Màu giữ rất tối để không lọt ngưỡng bloom và không tranh với nội dung. */
export function nebulaTexture(w = 768, h = 384): THREE.Texture {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const g = c.getContext('2d')!;
  const img = g.createImageData(w, h);
  const d = img.data;
  // bảng màu: nền mực tím than → mây chàm → bụi vàng ấm
  const base = [4, 5, 12], indigo = [26, 30, 78], violet = [46, 22, 62], gold = [70, 50, 18];
  for (let y = 0; y < h; y++) {
    const lat = (0.5 - y / h) * Math.PI;
    const cl = Math.cos(lat), sl = Math.sin(lat);
    for (let x = 0; x < w; x++) {
      const lon = (x / w) * Math.PI * 2;
      const dx = cl * Math.cos(lon), dy = sl, dz = cl * Math.sin(lon);
      // dải "ngân hà" nghiêng: đậm gần mặt phẳng nghiêng, mờ dần ra hai cực
      const band = Math.exp(-Math.pow((dy * 0.92 + dx * 0.38) * 2.4, 2));
      const n = fbm(dx * 2.2 + 3.1, dy * 2.2, dz * 2.2 - 1.7);
      const m = fbm(dx * 4.5 - 7.0, dy * 4.5 + 2.0, dz * 4.5, 4);
      const cloud = Math.max(0, n - 0.42) * 2.2 * (0.35 + band);
      const warm = Math.max(0, m - 0.55) * 2.0 * band;
      const vio = Math.max(0, 0.5 - n) * 0.5 * (1 - band);
      const i = (y * w + x) * 4;
      for (let k = 0; k < 3; k++) {
        const v = base[k] + indigo[k] * cloud * 0.7 + gold[k] * warm * 0.7 + violet[k] * vio * 0.4;
        d[i + k] = Math.min(255, v);
      }
      d[i + 3] = 255;
    }
  }
  g.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.generateMipmaps = false;
  tex.minFilter = THREE.LinearFilter;
  return tex;
}

const STAR_VS = /* glsl */ `
  attribute float aSize;
  attribute float aPhase;
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uTwinkle;
  uniform float uBright;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vColor = color;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    float tw = 1.0 - uTwinkle * (0.5 + 0.5 * sin(uTime * (0.6 + aPhase * 1.7) + aPhase * 40.0));
    vAlpha = tw * uBright;
    // kích thước theo khoảng cách, chặn dưới 1.25px để sao nhỏ không nhấp nháy răng cưa
    gl_PointSize = max(1.25, aSize * uPixelRatio * (260.0 / -mv.z));
  }
`;
const STAR_FS = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec2 p = gl_PointCoord - 0.5;
    float r = length(p);
    if (r > 0.5) discard;
    // lõi sáng + quầng mềm
    float a = smoothstep(0.5, 0.0, r);
    a = a * a * 0.85 + smoothstep(0.12, 0.0, r) * 0.6;
    gl_FragColor = vec4(vColor * a * vAlpha, 1.0);
  }
`;

export interface StarField extends THREE.Points {
  material: THREE.ShaderMaterial;
}

export function makeStarField(count = 3600, reducedMotion = false): StarField {
  const pos = new Float32Array(count * 3), col = new Float32Array(count * 3);
  const size = new Float32Array(count), phase = new Float32Array(count);
  const c = new THREE.Color();
  for (let i = 0; i < count; i++) {
    const r = 110 + Math.random() * 200;
    const th = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1);
    pos.set([r * Math.sin(ph) * Math.cos(th), r * Math.sin(ph) * Math.sin(th), r * Math.cos(ph)], i * 3);
    // nhiệt độ màu: phần lớn trắng ngà, một ít lam và cam
    const t = Math.random();
    const hue = t < 0.18 ? 0.6 : t < 0.3 ? 0.08 : 0.12;
    c.setHSL(hue, t < 0.3 ? 0.55 : 0.15, 0.62 + Math.random() * 0.3);
    const u = Math.random();
    const s = 0.8 + Math.pow(u, 8) * 3.4; // luật luỹ thừa: rất ít sao lớn
    c.multiplyScalar(0.7 + Math.pow(u, 3) * 0.6);
    col.set([c.r, c.g, c.b], i * 3);
    size[i] = s;
    phase[i] = Math.random();
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
  g.setAttribute('aPhase', new THREE.BufferAttribute(phase, 1));
  const m = new THREE.ShaderMaterial({
    vertexShader: STAR_VS,
    fragmentShader: STAR_FS,
    uniforms: {
      uTime: { value: 0 },
      uPixelRatio: { value: 1 },
      uTwinkle: { value: reducedMotion ? 0 : 0.45 },
      uBright: { value: 1 }, // chương nào cần nền dịu (vd Tra lịch) thì hạ xuống
    },
    vertexColors: true,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    toneMapped: false,
  });
  const pts = new THREE.Points(g, m) as StarField;
  pts.frustumCulled = false;
  pts.renderOrder = -10;
  return pts;
}

/** Lớp hoàn thiện điện ảnh (chạy sau OutputPass, trong không gian màu hiển thị): quang sai màu nhẹ ở mép, vignette, hạt phim (cũng là dithering chống dải màu). */
export const FinishShader = {
  name: 'FinishShader',
  uniforms: {
    tDiffuse: { value: null as THREE.Texture | null },
    uTime: { value: 0 },
    uRes: { value: new THREE.Vector2(1, 1) },
    uGrain: { value: 0.032 },
    uVignette: { value: 0.42 },
    uCA: { value: 0.0016 },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float uTime, uGrain, uVignette, uCA;
    uniform vec2 uRes;
    varying vec2 vUv;
    float hash12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
    void main() {
      vec2 d = vUv - 0.5;
      float r2 = dot(d, d);
      vec2 off = d * r2 * uCA * 4.0;
      vec4 base = texture2D(tDiffuse, vUv);
      vec3 col = vec3(texture2D(tDiffuse, vUv + off).r, base.g, texture2D(tDiffuse, vUv - off).b);
      float aspect = uRes.x / max(1.0, uRes.y);
      float v = smoothstep(0.95, 0.25, length(d * vec2(aspect * 0.72, 1.0)));
      col *= mix(1.0 - uVignette, 1.0, v);
      float n = hash12(vUv * uRes + fract(uTime * 7.13) * 917.0) - 0.5;
      col += n * uGrain * (1.0 - 0.6 * dot(col, vec3(0.299, 0.587, 0.114)));
      gl_FragColor = vec4(col, base.a);
    }
  `,
};
