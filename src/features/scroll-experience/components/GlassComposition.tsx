"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

export type AnimationRef = { current: { progress: number } };
export const CAMERA = { fov: 36, z: 7.2 } as const;

const NET_RADIUS = 1.5;

/* ------------------------------------------------------------------ */
/* math helpers                                                        */
/* ------------------------------------------------------------------ */
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (a: number, b: number, v: number) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const damp = (a: number, b: number, lambda: number, dt: number) =>
  lerp(a, b, 1 - Math.exp(-lambda * dt));

/* ------------------------------------------------------------------ */
/* shaders                                                             */
/* ------------------------------------------------------------------ */
const BILLBOARD_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// Stage 01: a crisp spark — tiny hot core, anamorphic streak, precision reticle, and slow shock rings.
const SPARK_FRAG = /* glsl */ `
  uniform float uTime, uIntensity, uOpacity;
  varying vec2 vUv;
  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float d = length(p);

    float core = exp(-d * d * 1500.0) * 1.45;
    float glow = exp(-d * d * 170.0) * 0.52;
    float wide = exp(-d * d * 24.0) * 0.12;
    float streakH = exp(-abs(p.x) * 4.2) * exp(-p.y * p.y * 10000.0) * 0.85;
#ifdef LOW
    float streakV = 0.0;
    float reticle = 0.0;
#else
    float streakV = exp(-abs(p.y) * 12.0) * exp(-p.x * p.x * 10000.0) * 0.36;
    float ang = atan(p.y, p.x);
    float arcMask = smoothstep(0.15, 0.45, abs(sin(ang * 2.0 + uTime * 0.25)));
    float rq = (d - 0.21) * 125.0;
    float reticle = exp(-rq * rq) * arcMask * 0.28;
#endif

    float r = fract(uTime * 0.22);
    float q1 = (d - r * 0.64) * 68.0;
    float ring = exp(-q1 * q1) * (1.0 - r) * (1.0 - r) * 0.46;
#ifndef LOW
    float r2 = fract(uTime * 0.22 + 0.5);
    float q2 = (d - r2 * 0.64) * 68.0;
    ring += exp(-q2 * q2) * (1.0 - r2) * (1.0 - r2) * 0.30;
#endif

    vec3 ice = vec3(0.87, 0.97, 1.0);
    vec3 teal = vec3(0.20, 0.86, 0.90);
    vec3 col = ice * core
             + mix(teal, ice, 0.48) * glow
             + teal * (wide + ring + reticle)
             + mix(teal, ice, 0.65) * (streakH + streakV);

    vec3 outc = col * uIntensity * uOpacity;
    // premultiplied output: alpha follows brightness so the canvas never paints a dark rectangle
    gl_FragColor = vec4(outc, clamp(max(outc.r, max(outc.g, outc.b)), 0.0, 1.0));
  }
`;

// Ambient micro-particles for subtle atmospheric depth in 3D space.
const DUST_VERT = /* glsl */ `
  attribute float aScale;
  attribute float aPhase;
  uniform float uTime;
  uniform float uPixelRatio;
  varying float vAlpha;
  void main() {
    vec3 pos = position;
    pos.y += sin(uTime * 0.35 + aPhase) * 0.08;
    pos.x += cos(uTime * 0.25 + aPhase * 1.3) * 0.05;
    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;
    float twinkle = 0.55 + 0.45 * sin(uTime * 1.2 + aPhase * 4.0);
    vAlpha = twinkle;
    gl_PointSize = clamp(aScale * uPixelRatio * (18.0 / max(1.5, -mv.z)), 1.5, 9.0);
  }
`;

const DUST_FRAG = /* glsl */ `
  uniform float uOpacity;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5) * 2.0;
    float soft = exp(-d * d * 4.2) * smoothstep(1.0, 0.65, d);
    vec3 col = mix(vec3(0.20, 0.86, 0.90), vec3(0.88, 0.97, 1.0), soft);
    gl_FragColor = vec4(col, soft * vAlpha * uOpacity);
  }
`;

// Subtle orbital rings around the Stage 02 engineering network sphere.
const ORBIT_FRAG = /* glsl */ `
  uniform float uTime, uOpacity;
  varying vec2 vUv;
  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float d = length(p);
    float ang = atan(p.y, p.x);
    float r1 = exp(-pow((d - 0.86) * 85.0, 2.0));
    float dash1 = 0.45 + 0.55 * smoothstep(-0.2, 0.5, sin(ang * 10.0 - uTime * 0.45));
    float r2 = exp(-pow((d - 0.72) * 115.0, 2.0));
    float dash2 = 0.3 + 0.7 * smoothstep(0.1, 0.7, sin(ang * 3.0 + uTime * 0.25));
    float a = (r1 * dash1 * 0.38 + r2 * dash2 * 0.24) * uOpacity;
    vec3 col = mix(vec3(0.20, 0.86, 0.90), vec3(0.88, 0.97, 1.0), r1 * 0.5);
    gl_FragColor = vec4(col * a, a);
  }
`;

// Soft luminous back-glow behind the finished product window (Stage 03).
const BACK_GLOW_FRAG = /* glsl */ `
  uniform float uOpacity, uTime;
  varying vec2 vUv;
  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    p.y *= 1.35;
    float d = length(p);
    float breathe = 0.94 + 0.06 * sin(uTime * 0.9);
    float core = exp(-d * d * 2.8) * 0.26 * breathe;
    float halo = exp(-d * d * 1.1) * 0.10;
    vec3 col = mix(vec3(0.20, 0.86, 0.90), vec3(0.66, 0.85, 0.91), smoothstep(0.7, 0.0, d));
    float a = (core + halo) * uOpacity;
    gl_FragColor = vec4(col * a, a);
  }
`;

// Stage 01: the blueprint. Lines are drawn outward from the spark; pulses run along them afterwards.
const SKETCH_VERT = /* glsl */ `
  attribute float aT;
  attribute float aPh;
  attribute float aD;
  varying float vT;
  varying float vPh;
  varying float vD;
  void main() {
    vT = aT;
    vPh = aPh;
    vD = aD;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const SKETCH_FRAG = /* glsl */ `
  uniform float uTime, uDraw, uOpacity, uPulse;
  varying float vT;
  varying float vPh;
  varying float vD;
  void main() {
    bool always = vD < 0.0;
    float front = uDraw * 1.05 + 0.02;
    float vis = always ? 0.32 : smoothstep(front, front - 0.14, vD);
    float qt = (vD - front + 0.03) * 16.0;
    float tip = always ? 0.0 : exp(-qt * qt) * step(vD, front + 0.01);

    float x = fract(uTime * 0.3 + vPh);
    float dd = abs(vT - x);
    float pulse = always ? 0.0 : exp(-dd * dd * 80.0) * uPulse;

    vec3 ice = vec3(0.80, 0.95, 1.0);
    vec3 teal = vec3(0.20, 0.86, 0.90);
    vec3 c = mix(teal, ice, clamp(pulse + tip, 0.0, 1.0));
    float a = vis * 0.6 + tip * 1.0 + pulse * vis * 0.9;
    gl_FragColor = vec4(c, a * uOpacity);
  }
`;

// Network nodes: round, billboarded instances (the sketch's corner points light up, then fly out).
const NODE_VERT = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vColor;
  void main() {
    vUv = uv;
    #ifdef USE_INSTANCING_COLOR
      vColor = instanceColor;
    #else
      vColor = vec3(1.0);
    #endif
    vec4 mv = modelViewMatrix * (instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0));
    float s = length(instanceMatrix[0].xyz);
    mv.xy += position.xy * s;
    gl_Position = projectionMatrix * mv;
  }
`;

const NODE_FRAG = /* glsl */ `
  uniform float uOpacity;
  varying vec2 vUv;
  varying vec3 vColor;
  void main() {
    float d = length(vUv - 0.5) * 2.0;
    float core = smoothstep(0.42, 0.12, d);
    float glow = exp(-d * d * 4.0) * 0.55 * smoothstep(1.0, 0.8, d);
    vec3 c = mix(vColor, vec3(1.0), core);
    gl_FragColor = vec4(c, clamp(core + glow, 0.0, 1.0) * uOpacity);
  }
`;

const LINE_VERT = /* glsl */ `
  attribute float aT;
  attribute float aPh;
  varying float vT;
  varying float vPh;
  void main() {
    vT = aT;
    vPh = aPh;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const LINE_FRAG = /* glsl */ `
  uniform float uTime, uOpacity;
  varying float vT;
  varying float vPh;
  void main() {
    float x = fract(uTime * 0.32 + vPh);
    float d = abs(vT - x);
    float pulse = exp(-d * d * 70.0);
    vec3 c = mix(vec3(0.30, 0.86, 0.92), vec3(1.0), pulse);
    gl_FragColor = vec4(c, (0.22 + pulse * 0.9) * uOpacity);
  }
`;

const PANEL_VERT = /* glsl */ `
  varying vec2 vP;
  void main() {
    vP = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const PANEL_FRAG = /* glsl */ `
  uniform vec2 uSize;
  uniform float uOpacity, uTime, uPh, uKind, uRadius, uBase;
  uniform vec3 uTint;
  varying vec2 vP;

  float sdBox(vec2 p, vec2 b, float r){
    vec2 q = abs(p) - b + r;
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  }

  void main() {
    float d = sdBox(vP, uSize * 0.5, uRadius);
    if (d > 0.0) discard;
    vec2 p = vP / uSize + 0.5;

    float edge = smoothstep(0.015, 0.0, abs(d));
    float inner = smoothstep(0.14, 0.0, -d) * 0.09;
    float diag = smoothstep(1.0, 0.0, length(p - vec2(0.12, 0.92)) * 1.25) * 0.14;
    float topRim = smoothstep(0.12, 0.0, 1.0 - p.y) * smoothstep(0.06, 0.0, abs(d)) * 0.35;
    float sweep = fract(uTime * 0.11 + uPh) * 2.4 - 0.7;
    float shine = smoothstep(0.085, 0.0, abs(p.x + p.y * 0.45 - sweep)) * 0.12;

    float detail = 0.0;
#ifndef LOW
    if (uKind < 0.5) {
      vec2 g = abs(fract(p * vec2(26.0, 15.0)) - 0.5);
      detail = smoothstep(0.485, 0.5, max(g.x, g.y)) * 0.07;
    }
#endif

    float a = uBase + diag + inner + detail + shine + edge * 0.62 + topRim;
    vec3 col = mix(uTint, vec3(0.92, 0.98, 1.0), clamp(edge * 0.58 + topRim + shine * 2.1 + detail, 0.0, 1.0));
    gl_FragColor = vec4(col, clamp(a, 0.0, 1.0) * uOpacity);
  }
`;

// Stage 03: the window's rounded frame is drawn around the perimeter, with a soft outer glow.
const FRAME_FRAG = /* glsl */ `
  uniform vec2 uSize;
  uniform float uR, uProgress, uTime, uOpacity;
  varying vec2 vP;

  float sdBox(vec2 p, vec2 b, float r){
    vec2 q = abs(p) - b + r;
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  }

  void main() {
    float d = sdBox(vP, uSize * 0.5, uR);
    float ang = atan(vP.x, vP.y);
    float t = fract(ang / 6.2831853 + 1.0);
    float P = uProgress * 1.05;
    float vis = smoothstep(P + 0.01, P - 0.03, t) * step(0.001, uProgress);

    float line = smoothstep(0.009, 0.0, abs(d + 0.005));
    float outer = exp(-max(d, 0.0) * 28.0) * step(0.0, d) * 0.22;
    float innerGlow = smoothstep(0.10, 0.0, -d) * step(d, 0.0) * 0.05;

    vec3 ice = vec3(0.88, 0.97, 1.0);
    vec3 teal = vec3(0.20, 0.86, 0.90);
    vec3 col = mix(teal, ice, smoothstep(-0.7, 0.7, vP.y * 0.8 - vP.x * 0.4));
    float shimmer = 0.82 + 0.18 * sin(ang * 3.0 - uTime * 1.4);

    float qt = (t - uProgress) * 40.0;
    float tip = exp(-qt * qt) * step(uProgress, 0.995) * step(0.001, uProgress);

    float a = (line * shimmer * 0.9 + outer + innerGlow) * vis + tip * line;
    gl_FragColor = vec4(col * a * uOpacity, a * uOpacity);
  }
`;

// Stage 03: the site page (painted on a 2D canvas) is revealed with a soft scan from the top-right.
const UI_FRAG = /* glsl */ `
  uniform sampler2D uMap;
  uniform float uReveal, uTime;
  varying vec2 vUv;
  void main() {
    vec4 t = texture2D(uMap, vUv);
    float coord = (1.0 - vUv.x) * 0.72 + (1.0 - vUv.y) * 0.28;
    float front = uReveal * 1.3;
    float vis = clamp((front - coord) / 0.16, 0.0, 1.0);
    float q = (front - coord - 0.02) * 26.0;
    float scan = exp(-q * q) * (1.0 - smoothstep(0.88, 1.0, uReveal));
    float sh = smoothstep(0.07, 0.0, abs(vUv.x + vUv.y * 0.5 - fract(uTime * 0.07) * 2.2 + 0.3)) * 0.05;
    vec3 col = t.rgb + vec3(0.35, 0.85, 0.95) * scan * 0.55 * t.a + vec3(0.6, 0.9, 1.0) * sh * t.a;
    gl_FragColor = vec4(col, t.a * vis);
  }
`;

/* ------------------------------------------------------------------ */
/* layout (world units; the window is 3.2 x 2.04, hero on the right)   */
/* ------------------------------------------------------------------ */
const NODE_COLORS = ["#dff4ff", "#8fd8ff", "#34dbe6", "#ffffff"];

const CARD_X = [0.985, 0, -0.985];
const CARD_Y = -0.62;
const SITE_URL = "pardel.dev"; // decorative address-bar text

/** The wireframe is the final site layout, so the glass layers later land exactly on it. */
function buildSketch() {
  type Seg = { x0: number; y0: number; x1: number; y1: number; always?: boolean };
  const segs: Seg[] = [];
  const points: THREE.Vector3[] = [];
  const line = (x0: number, y0: number, x1: number, y1: number, always = false) =>
    segs.push({ x0, y0, x1, y1, always });
  const rect = (cx: number, cy: number, w: number, h: number, corners = false) => {
    const x0 = cx - w / 2, x1 = cx + w / 2, y0 = cy - h / 2, y1 = cy + h / 2;
    line(x0, y0, x1, y0);
    line(x1, y0, x1, y1);
    line(x1, y1, x0, y1);
    line(x0, y1, x0, y0);
    if (corners) points.push(new THREE.Vector3(x0, y0, 0), new THREE.Vector3(x1, y1, 0), new THREE.Vector3(x1, y0, 0), new THREE.Vector3(x0, y1, 0));
  };
  const circle = (cx: number, cy: number, r: number, n = 28) => {
    for (let k = 0; k < n; k++) {
      const a0 = (k / n) * Math.PI * 2;
      const a1 = ((k + 1) / n) * Math.PI * 2;
      line(cx + Math.cos(a0) * r, cy + Math.sin(a0) * r, cx + Math.cos(a1) * r, cy + Math.sin(a1) * r);
    }
  };

  // window + browser chrome + nav
  rect(0, 0, 3.2, 2.04, true);
  rect(0, 0, 3.08, 1.92);
  line(-1.54, 0.78, 1.54, 0.78);
  line(-1.54, 0.57, 1.54, 0.57);
  [-1.45, -1.37, -1.29].forEach((x) => circle(x, 0.87, 0.02, 8));
  rect(0, 0.87, 1.1, 0.105);
  rect(1.4, 0.66, 0.1, 0.1);
  line(0.72, 0.66, 0.9, 0.66);
  line(0.45, 0.66, 0.6, 0.66);
  line(0.2, 0.66, 0.35, 0.66);
  rect(-1.3, 0.66, 0.36, 0.1);
  // hero (right, RTL)
  rect(0.74, 0.13, 1.5, 0.84, true);
  rect(1.07, 0.47, 0.62, 0.075);
  rect(1.0, 0.33, 0.8, 0.12);
  rect(0.85, 0.175, 1.1, 0.12);
  line(0.55, 0.045, 1.42, 0.045);
  line(0.62, -0.01, 1.42, -0.01);
  rect(1.18, -0.115, 0.48, 0.1);
  rect(0.69, -0.115, 0.4, 0.1);
  [0.2, 0.55, 0.95, 1.3].forEach((x) => line(x - 0.12, -0.235, x + 0.12, -0.235));
  // profile (left)
  rect(-0.81, 0.13, 1.34, 0.84, true);
  circle(-0.81, 0.32, 0.185);
  line(-1.1, 0.075, -0.52, 0.075);
  line(-1.05, 0.01, -0.57, 0.01);
  [0, 0.18, 0.35, 0.5, 0.72, 0.85, 1].forEach((t, i, arr) => {
    if (i < arr.length - 1) line(-1.34 + t * 1.06, -0.24 + [0.1, 0.05, 0.08, 0.03, 0.09, 0.12, 0.13][i] , -1.34 + arr[i + 1] * 1.06, -0.24 + [0.1, 0.05, 0.08, 0.03, 0.09, 0.12, 0.13][i + 1]);
  });
  // project cards
  CARD_X.forEach((cx) => {
    rect(cx, CARD_Y, 0.94, 0.52, true);
    rect(cx, -0.51, 0.86, 0.22);
    line(cx + 0.05, -0.7, cx + 0.41, -0.7);
    line(cx + 0.15, -0.775, cx + 0.41, -0.775);
  });
  // viewfinder brackets: always visible, they frame the empty stage before scrolling
  [-1, 1].forEach((sx) =>
    [-1, 1].forEach((sy) => {
      line(sx * 1.6, sy * 1.02, sx * 1.6, sy * (1.02 - 0.24), true);
      line(sx * 1.6, sy * 1.02, sx * (1.6 - 0.24), sy * 1.02, true);
    })
  );

  const pos: number[] = [];
  const aT: number[] = [];
  const aPh: number[] = [];
  const aD: number[] = [];
  const MAX = 2.1;
  segs.forEach((s, si) => {
    const len = Math.hypot(s.x1 - s.x0, s.y1 - s.y0);
    const n = Math.max(1, Math.ceil(len / 0.2));
    const ph = (si * 0.381) % 1;
    for (let k = 0; k < n; k++) {
      const t0 = k / n;
      const t1 = (k + 1) / n;
      const ax = lerp(s.x0, s.x1, t0), ay = lerp(s.y0, s.y1, t0);
      const bx = lerp(s.x0, s.x1, t1), by = lerp(s.y0, s.y1, t1);
      pos.push(ax, ay, 0, bx, by, 0);
      aT.push(t0, t1);
      aPh.push(ph, ph);
      aD.push(s.always ? -1 : Math.hypot(ax, ay) / MAX, s.always ? -1 : Math.hypot(bx, by) / MAX);
    }
  });

  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("aT", new THREE.Float32BufferAttribute(aT, 1));
  g.setAttribute("aPh", new THREE.Float32BufferAttribute(aPh, 1));
  g.setAttribute("aD", new THREE.Float32BufferAttribute(aD, 1));
  return { geometry: g, points };
}

function fibonacciSphere(n: number, radius: number) {
  const golden = Math.PI * (3 - Math.sqrt(5));
  return Array.from({ length: n }, (_, i) => {
    const y = 1 - (i / (n - 1)) * 2;
    const rr = Math.sqrt(1 - y * y);
    const t = i * golden;
    return new THREE.Vector3(Math.cos(t) * rr * radius, y * radius * 0.92, Math.sin(t) * rr * radius);
  });
}

function buildNetwork(points: THREE.Vector3[]) {
  const pairs = new Set<string>();
  const pos: number[] = [];
  const t: number[] = [];
  const ph: number[] = [];
  points.forEach((p, i) => {
    points
      .map((q, j) => ({ j, d: p.distanceTo(q) }))
      .filter((e) => e.j !== i)
      .sort((a, b) => a.d - b.d)
      .slice(0, 3)
      .forEach(({ j }) => {
        const key = i < j ? `${i}-${j}` : `${j}-${i}`;
        if (pairs.has(key)) return;
        pairs.add(key);
        const a = points[i];
        const b = points[j];
        pos.push(a.x, a.y, a.z, b.x, b.y, b.z);
        t.push(0, 1);
        const phase = (pairs.size * 0.37) % 1;
        ph.push(phase, phase);
      });
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("aT", new THREE.Float32BufferAttribute(t, 1));
  g.setAttribute("aPh", new THREE.Float32BufferAttribute(ph, 1));
  return g;
}

type Layer = {
  x: number; y: number; w: number; h: number; z: number; // assembled (final) transform
  ex: number; ey: number; ez: number; ry: number; rx: number; // exploded transform
  tint: string; kind: number; r: number; base: number;
};

// Glass layers that assemble into the site. Each matches a real region of the painted page.
const LAYERS: Layer[] = [
  { x: 0, y: 0, w: 3.08, h: 1.92, z: 0, ex: 0, ey: 0, ez: -1.15, ry: 0, rx: 0, tint: "#14222b", kind: 0, r: 0.06, base: 0.55 },
  { x: 0, y: 0.765, w: 3.08, h: 0.39, z: 0.004, ex: 0.55, ey: 1.0, ez: -0.45, ry: -0.5, rx: -0.25, tint: "#9fdcf0", kind: 1, r: 0.06, base: 0.1 },
  { x: 0.74, y: 0.13, w: 1.5, h: 0.84, z: 0.006, ex: 1.2, ey: 0.15, ez: 0.25, ry: -0.65, rx: 0.1, tint: "#8fd8ff", kind: 2, r: 0.05, base: 0.1 },
  { x: -0.81, y: 0.13, w: 1.34, h: 0.84, z: 0.008, ex: -1.2, ey: 0.3, ez: 0.7, ry: 0.6, rx: 0.12, tint: "#74e4f0", kind: 2, r: 0.05, base: 0.1 },
  { x: CARD_X[0], y: CARD_Y, w: 0.94, h: 0.52, z: 0.005, ex: 0.8, ey: -1.0, ez: 0.95, ry: -0.3, rx: -0.3, tint: "#bcd9e6", kind: 4, r: 0.045, base: 0.1 },
  { x: CARD_X[1], y: CARD_Y, w: 0.94, h: 0.52, z: 0.006, ex: 0, ey: -1.15, ez: 1.2, ry: 0, rx: -0.35, tint: "#8fd8ff", kind: 4, r: 0.045, base: 0.1 },
  { x: CARD_X[2], y: CARD_Y, w: 0.94, h: 0.52, z: 0.005, ex: -0.8, ey: -1.0, ez: 0.95, ry: 0.3, rx: -0.3, tint: "#74e4f0", kind: 4, r: 0.045, base: 0.1 },
];

/* ------------------------------------------------------------------ */
/* the site page, painted once on a 2D canvas (crisp type, clean clip) */
/* ------------------------------------------------------------------ */
const FONT = '"Dana",system-ui,sans-serif';
const MONO = '"JetBrains Mono","SFMono-Regular",Menlo,Consolas,monospace';

function paintSite(ctx: CanvasRenderingContext2D, W: number, H: number, photo: HTMLImageElement | null) {
  const s = W / 3.2;
  const X = (x: number) => (x + 1.6) * s;
  const Y = (y: number) => (1.02 - y) * s;

  const path = (cx: number, cy: number, w: number, h: number, r: number) => {
    const x = X(cx - w / 2);
    const y = Y(cy + h / 2);
    const ww = w * s;
    const hh = h * s;
    const rr = Math.max(0, Math.min(r * s, ww / 2, hh / 2));
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + ww, y, x + ww, y + hh, rr);
    ctx.arcTo(x + ww, y + hh, x, y + hh, rr);
    ctx.arcTo(x, y + hh, x, y, rr);
    ctx.arcTo(x, y, x + ww, y, rr);
    ctx.closePath();
  };
  const fillRR = (cx: number, cy: number, w: number, h: number, r: number, fill: string | CanvasGradient) => {
    path(cx, cy, w, h, r);
    ctx.fillStyle = fill;
    ctx.fill();
  };
  const strokeRR = (cx: number, cy: number, w: number, h: number, r: number, stroke: string | CanvasGradient, lw = 0.004) => {
    path(cx, cy, w, h, r);
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw * s;
    ctx.stroke();
  };
  const circle = (cx: number, cy: number, r: number) => {
    ctx.beginPath();
    ctx.arc(X(cx), Y(cy), r * s, 0, Math.PI * 2);
  };
  const lg = (x0: number, y0: number, x1: number, y1: number, stops: [number, string][]) => {
    const g = ctx.createLinearGradient(X(x0), Y(y0), X(x1), Y(y1));
    stops.forEach(([o, c]) => g.addColorStop(o, c));
    return g;
  };
  const fontStr = (size: number, weight: number | string, fam: string) => `${weight} ${size * s}px ${fam}`;
  const measure = (str: string, size: number, weight: number | string = 500, fam = FONT) => {
    ctx.font = fontStr(size, weight, fam);
    return ctx.measureText(str).width / s;
  };
  const text = (
    str: string,
    x: number,
    y: number,
    size: number,
    color: string | CanvasGradient,
    o: { align?: CanvasTextAlign; weight?: number | string; fam?: string; dir?: CanvasDirection } = {}
  ) => {
    ctx.font = fontStr(size, o.weight ?? 500, o.fam ?? FONT);
    ctx.textAlign = o.align ?? "right";
    ctx.textBaseline = "middle";
    ctx.direction = o.dir ?? "rtl";
    ctx.fillStyle = color;
    ctx.fillText(str, X(x), Y(y));
    return ctx.measureText(str).width / s;
  };
  const hline = (x0: number, x1: number, y: number, color: string) => {
    ctx.fillStyle = color;
    ctx.fillRect(X(x0), Y(y), (x1 - x0) * s, Math.max(1, 0.003 * s));
  };

  ctx.clearRect(0, 0, W, H);
  ctx.lineJoin = "round";
  ctx.lineCap = "round";

  /* window body */
  path(0, 0, 3.08, 1.92, 0.06);
  ctx.fillStyle = lg(0, 0.96, 0, -0.96, [
    [0, "rgba(15,28,37,0.96)"],
    [1, "rgba(9,15,21,0.96)"],
  ]);
  ctx.fill();
  ctx.save();
  ctx.clip();

  const glowA = ctx.createRadialGradient(X(1.1), Y(0.9), 0, X(1.1), Y(0.9), 1.6 * s);
  glowA.addColorStop(0, "rgba(70,150,190,0.20)");
  glowA.addColorStop(1, "rgba(70,150,190,0)");
  ctx.fillStyle = glowA;
  ctx.fillRect(0, 0, W, H);
  const glowB = ctx.createRadialGradient(X(-1.2), Y(-0.8), 0, X(-1.2), Y(-0.8), 1.4 * s);
  glowB.addColorStop(0, "rgba(52,219,230,0.09)");
  glowB.addColorStop(1, "rgba(52,219,230,0)");
  ctx.fillStyle = glowB;
  ctx.fillRect(0, 0, W, H);

  /* browser chrome */
  fillRR(0, 0.87, 3.08, 0.18, 0, "rgba(255,255,255,0.03)");
  hline(-1.54, 1.54, 0.78, "rgba(255,255,255,0.07)");
  ["#ff6b6b", "#ffd166", "#06d6a0"].forEach((c, i) => {
    circle(-1.45 + i * 0.08, 0.87, 0.019);
    ctx.fillStyle = c;
    ctx.globalAlpha = 0.9;
    ctx.fill();
    ctx.globalAlpha = 1;
  });
  fillRR(0, 0.87, 1.1, 0.105, 0.0525, "rgba(255,255,255,0.06)");
  // lock
  fillRR(-0.2, 0.866, 0.026, 0.02, 0.005, "#8fa6b2");
  ctx.strokeStyle = "#8fa6b2";
  ctx.lineWidth = 0.004 * s;
  ctx.beginPath();
  ctx.arc(X(-0.2), Y(0.88), 0.01 * s, Math.PI, 0);
  ctx.stroke();
  text(SITE_URL, -0.15, 0.87, 0.04, "#91aab5", { align: "left", dir: "ltr", fam: MONO });
  [0, 1, 2].forEach((i) => {
    circle(1.43, 0.9 - i * 0.03, 0.007);
    ctx.fillStyle = "rgba(145,170,181,0.6)";
    ctx.fill();
  });

  /* nav */
  hline(-1.54, 1.54, 0.57, "rgba(255,255,255,0.07)");
  fillRR(1.4, 0.66, 0.1, 0.1, 0.03, lg(1.35, 0.71, 1.45, 0.61, [[0, "#dff4ff"], [1, "#34dbe6"]]));
  text("م", 1.4, 0.66, 0.065, "#0b151b", { align: "center", weight: 800 });
  text("محمد پردل", 1.33, 0.66, 0.05, "#eef8fb", { weight: 700 } );
  let xr = 0.78;
  [
    ["خانه", true],
    ["پروژه‌ها", false],
    ["رزومه", false],
    ["تماس", false],
  ].forEach(([label, active]) => {
    const w = text(label as string, xr, 0.66, 0.042, active ? "#eef8fb" : "#8fa6b2", { weight: active ? 700 : 500 });
    if (active) fillRR(xr - w / 2, 0.66 - 0.045, w, 0.008, 0.004, "#34dbe6");
    xr -= w + 0.14;
  });
  fillRR(-1.3, 0.66, 0.36, 0.1, 0.05, lg(-1.48, 0.66, -1.12, 0.66, [[0, "#c5e7ef"], [1, "#a8e4f4"]]));
  text("تماس با من", -1.3, 0.66, 0.038, "#0b151b", { align: "center", weight: 700 });

  /* hero */
  const hx = 1.42;
  const badgeText = "آماده بررسی ایده و پروژه";
  const bw = measure(badgeText, 0.034, 600);
  fillRR(hx - (bw + 0.13) / 2, 0.47, bw + 0.13, 0.075, 0.0375, "rgba(52,219,230,0.10)");
  strokeRR(hx - (bw + 0.13) / 2, 0.47, bw + 0.13, 0.075, 0.0375, "rgba(52,219,230,0.35)", 0.003);
  circle(hx - 0.04, 0.47, 0.011);
  ctx.fillStyle = "#34e0a1";
  ctx.fill();
  text(badgeText, hx - 0.075, 0.47, 0.034, "#a8e4f4", { weight: 600 });

  text("از ایده", hx, 0.33, 0.15, "#eef8fb", { weight: 800 });
  const h2 = "تا محصول واقعی.";
  const w2 = measure(h2, 0.15, 800);
  text(h2, hx, 0.175, 0.15, lg(hx - w2, 0, hx, 0, [[0, "#34dbe6"], [1, "#dff4ff"]]), { weight: 800 });

  text("هر محصول دیجیتال از یک جرقه شروع می‌شود؛", hx, 0.045, 0.038, "#91aab5");
  text("من آن را به تجربه‌ای واقعی و سریع تبدیل می‌کنم.", hx, -0.01, 0.038, "#91aab5");

  fillRR(hx - 0.24, -0.115, 0.48, 0.1, 0.05, lg(hx - 0.48, 0, hx, 0, [[0, "#a8e4f4"], [1, "#c5e7ef"]]));
  text("مشاهده رزومه ↗", hx - 0.24, -0.115, 0.04, "#0b151b", { align: "center", weight: 700 });
  fillRR(hx - 0.53 - 0.2, -0.115, 0.4, 0.1, 0.05, "rgba(255,255,255,0.04)");
  strokeRR(hx - 0.53 - 0.2, -0.115, 0.4, 0.1, 0.05, "rgba(255,255,255,0.28)", 0.004);
  text("ثبت درخواست", hx - 0.53 - 0.2, -0.115, 0.038, "#eef8fb", { align: "center", weight: 600 });

  let cxr = hx;
  ["React", "Next.js", "TypeScript", "Supabase"].forEach((chip) => {
    const w = measure(chip, 0.03, 500, MONO) + 0.07;
    fillRR(cxr - w / 2, -0.235, w, 0.062, 0.031, "rgba(255,255,255,0.05)");
    strokeRR(cxr - w / 2, -0.235, w, 0.062, 0.031, "rgba(255,255,255,0.12)", 0.003);
    text(chip, cxr - w / 2, -0.235, 0.03, "#a8e4f4", { align: "center", dir: "ltr", fam: MONO });
    cxr -= w + 0.035;
  });

  /* profile card */
  fillRR(-0.81, 0.13, 1.34, 0.84, 0.05, "rgba(255,255,255,0.04)");
  strokeRR(-0.81, 0.13, 1.34, 0.84, 0.05, "rgba(255,255,255,0.10)", 0.004);
  const ax = -0.81;
  const ay = 0.32;
  const ar = 0.185;
  ctx.save();
  circle(ax, ay, ar);
  ctx.strokeStyle = lg(ax - ar, ay + ar, ax + ar, ay - ar, [[0, "#dff4ff"], [1, "#34dbe6"]]);
  ctx.lineWidth = 0.011 * s;
  ctx.stroke();
  const pr = ar - 0.022;
  circle(ax, ay, pr);
  ctx.clip();
  if (photo) {
    const ratio = photo.width / photo.height;
    let sw = photo.width;
    let sh = photo.height;
    let sx = 0;
    let sy = 0;
    if (ratio > 1) {
      sw = sh;
      sx = (photo.width - sw) / 2;
    } else {
      sh = sw;
      sy = (photo.height - sh) * 0.25; // bias toward the top so faces stay in frame
    }
    ctx.drawImage(photo, sx, sy, sw, sh, X(ax - pr), Y(ay + pr), pr * 2 * s, pr * 2 * s);
  } else {
    ctx.fillStyle = lg(ax - pr, ay + pr, ax + pr, ay - pr, [[0, "#1d6577"], [1, "#12303c"]]);
    ctx.fillRect(X(ax - pr), Y(ay + pr), pr * 2 * s, pr * 2 * s);
    text("م", ax, ay, 0.13, "#dff4ff", { align: "center", weight: 800 });
  }
  ctx.restore();
  circle(ax + ar * 0.72, ay - ar * 0.72, 0.024);
  ctx.fillStyle = "#34e0a1";
  ctx.fill();
  ctx.strokeStyle = "#0c161d";
  ctx.lineWidth = 0.011 * s;
  ctx.stroke();

  text("محمد پردل", ax, 0.075, 0.07, "#eef8fb", { align: "center", weight: 800 });
  text("توسعه‌دهنده محصولات دیجیتال", ax, 0.01, 0.034, "#91aab5", { align: "center" });
  hline(-1.38, -0.24, -0.045, "rgba(255,255,255,0.08)");
  text("مسیر رشد", -0.26, -0.07, 0.03, "#8fa6b2");

  // sparkline
  const pts = [0.1, 0.05, 0.08, 0.03, 0.09, 0.12, 0.13];
  const sx0 = -1.34;
  const sx1 = -0.28;
  const base = -0.24;
  [0, 1, 2].forEach((i) => hline(sx0, sx1, base + i * 0.05, "rgba(255,255,255,0.05)"));
  const px = (i: number) => sx0 + (i / (pts.length - 1)) * (sx1 - sx0);
  const py = (i: number) => base + pts[i];
  ctx.beginPath();
  ctx.moveTo(X(px(0)), Y(py(0)));
  for (let i = 1; i < pts.length; i++) {
    const cx1 = (px(i - 1) + px(i)) / 2;
    ctx.bezierCurveTo(X(cx1), Y(py(i - 1)), X(cx1), Y(py(i)), X(px(i)), Y(py(i)));
  }
  ctx.strokeStyle = lg(sx0, 0, sx1, 0, [[0, "#34dbe6"], [1, "#dff4ff"]]);
  ctx.lineWidth = 0.008 * s;
  ctx.stroke();
  ctx.lineTo(X(px(pts.length - 1)), Y(base));
  ctx.lineTo(X(px(0)), Y(base));
  ctx.closePath();
  ctx.fillStyle = lg(0, base + 0.14, 0, base, [[0, "rgba(52,219,230,0.28)"], [1, "rgba(52,219,230,0)"]]);
  ctx.fill();
  circle(px(pts.length - 1), py(pts.length - 1), 0.016);
  ctx.fillStyle = "rgba(223,244,255,0.25)";
  ctx.fill();
  circle(px(pts.length - 1), py(pts.length - 1), 0.009);
  ctx.fillStyle = "#eef8fb";
  ctx.fill();

  /* project cards */
  const cards = [
    { title: "فروشگاه آنلاین", sub: "React · Supabase", a: "#34dbe6", b: "#12405a" },
    { title: "نقشه تعاملی", sub: "Next.js · Map", a: "#8fd8ff", b: "#1d3f7a" },
    { title: "پلتفرم رزرو", sub: "Next.js · AI", a: "#a8e4f4", b: "#16556a" },
  ];
  cards.forEach((c, i) => {
    const cx = CARD_X[i];
    fillRR(cx, CARD_Y, 0.94, 0.52, 0.045, "rgba(255,255,255,0.04)");
    strokeRR(cx, CARD_Y, 0.94, 0.52, 0.045, "rgba(255,255,255,0.10)", 0.004);

    // thumbnail
    path(cx, -0.51, 0.86, 0.22, 0.03);
    ctx.fillStyle = lg(cx - 0.43, -0.4, cx + 0.43, -0.62, [[0, c.a], [1, c.b]]);
    ctx.globalAlpha = 0.9;
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.save();
    path(cx, -0.51, 0.86, 0.22, 0.03);
    ctx.clip();
    if (i === 0) {
      [-0.28, 0, 0.28].forEach((dx) => {
        fillRR(cx + dx, -0.5, 0.23, 0.13, 0.02, "rgba(255,255,255,0.20)");
        fillRR(cx + dx, -0.555, 0.12, 0.012, 0.006, "rgba(255,255,255,0.45)");
      });
    } else if (i === 1) {
      ctx.strokeStyle = "rgba(255,255,255,0.14)";
      ctx.lineWidth = 0.003 * s;
      for (let k = -4; k <= 4; k++) {
        ctx.beginPath();
        ctx.moveTo(X(cx + k * 0.11 - 0.12), Y(-0.4));
        ctx.lineTo(X(cx + k * 0.11 + 0.12), Y(-0.62));
        ctx.stroke();
      }
      ctx.strokeStyle = "rgba(255,255,255,0.75)";
      ctx.lineWidth = 0.006 * s;
      ctx.beginPath();
      ctx.moveTo(X(cx - 0.34), Y(-0.57));
      ctx.bezierCurveTo(X(cx - 0.15), Y(-0.42), X(cx + 0.05), Y(-0.6), X(cx + 0.24), Y(-0.46));
      ctx.stroke();
      circle(cx + 0.24, -0.46, 0.018);
      ctx.fillStyle = "#ffffff";
      ctx.fill();
    } else {
      for (let r = 0; r < 2; r++) {
        for (let k = 0; k < 7; k++) {
          const on = r === 0 && k === 3;
          circle(cx - 0.3 + k * 0.1, -0.47 - r * 0.07, on ? 0.026 : 0.017);
          ctx.fillStyle = on ? "#ffffff" : "rgba(255,255,255,0.28)";
          ctx.fill();
        }
      }
    }
    ctx.restore();
    strokeRR(cx, -0.51, 0.86, 0.22, 0.03, "rgba(255,255,255,0.14)", 0.003);

    text(c.title, cx + 0.41, -0.7, 0.042, "#eef8fb", { weight: 700 });
    text(c.sub, cx + 0.41, -0.775, 0.028, "#8fa6b2", { dir: "ltr", fam: MONO });
    circle(cx - 0.37, -0.74, 0.036);
    ctx.strokeStyle = "rgba(255,255,255,0.25)";
    ctx.lineWidth = 0.004 * s;
    ctx.stroke();
    text("↗", cx - 0.37, -0.74, 0.036, "#eef8fb", { align: "center", dir: "ltr" });
  });

  /* scrollbar */
  fillRR(1.52, -0.18, 0.012, 1.3, 0.006, "rgba(255,255,255,0.05)");
  fillRR(1.52, 0.3, 0.012, 0.34, 0.006, "rgba(52,219,230,0.55)");

  ctx.restore();

  path(0, 0, 3.08, 1.92, 0.06);
  ctx.strokeStyle = "rgba(255,255,255,0.09)";
  ctx.lineWidth = 0.004 * s;
  ctx.stroke();
}

function buildDust(count: number) {
  const pos = new Float32Array(count * 3);
  const scale = new Float32Array(count);
  const phase = new Float32Array(count);
  // Deterministic pseudo-random distribution so SSR/CSR & re-renders stay consistent.
  const rnd = (n: number) => {
    const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
    return x - Math.floor(x);
  };
  for (let i = 0; i < count; i++) {
    const a = rnd(i * 3 + 1) * Math.PI * 2;
    const r = 1.4 + rnd(i * 3 + 2) * 2.4;
    pos[i * 3] = Math.cos(a) * r;
    pos[i * 3 + 1] = (rnd(i * 3 + 3) - 0.5) * 3.6;
    pos[i * 3 + 2] = (rnd(i * 3 + 4) - 0.5) * 2.6 - 0.4;
    scale[i] = 0.65 + rnd(i * 3 + 5) * 1.1;
    phase[i] = rnd(i * 3 + 6) * Math.PI * 2;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.setAttribute("aScale", new THREE.BufferAttribute(scale, 1));
  g.setAttribute("aPhase", new THREE.BufferAttribute(phase, 1));
  return g;
}

/* ------------------------------------------------------------------ */
/* component                                                           */
/* ------------------------------------------------------------------ */
export default function GlassComposition({
  animationRef,
  portraitSrc,
  reduceMotion = false,
  lowSpec = false,
}: {
  animationRef: AnimationRef;
  /** Your face photo (WebP), shown only as the avatar inside the final site window. */
  portraitSrc?: string;
  /** Freezes idle motion (rings, pulses, floating); scroll-driven changes still play. */
  reduceMotion?: boolean;
  /** Enables lighter shader/particle budgets for lower-powered devices. */
  lowSpec?: boolean;
}) {
  const { size, pointer, gl } = useThree();
  const mobile = size.width < 768; // matches Tailwind `md`, so 3D layout and text layout switch together
  const light = mobile || lowSpec;
  const aspect = size.width / Math.max(size.height, 1);
  const halfTan = Math.tan(THREE.MathUtils.degToRad(CAMERA.fov / 2));
  const N = light ? 16 : 22;
  const dustCount = light ? 28 : 68;

  const rootRef = useRef<THREE.Group>(null);
  const sparkRef = useRef<THREE.Mesh>(null);
  const sparkGroup = useRef<THREE.Group>(null);
  const netGroup = useRef<THREE.Group>(null);
  const orbitRef = useRef<THREE.Mesh>(null);
  const backGlowRef = useRef<THREE.Mesh>(null);
  const sketchRef = useRef<THREE.LineSegments>(null);
  const linesRef = useRef<THREE.LineSegments>(null);
  const nodeMesh = useRef<THREE.InstancedMesh>(null);
  const uiPlane = useRef<THREE.Mesh>(null);
  const framePlane = useRef<THREE.Mesh>(null);
  const layerRefs = useRef<(THREE.Group | null)[]>([]);
  const photoRef = useRef<HTMLImageElement | null>(null);

  const sketch = useMemo(() => buildSketch(), []);
  const startPoints = useMemo(() => sketch.points.slice(0, N), [sketch, N]);
  const endPoints = useMemo(() => fibonacciSphere(N, NET_RADIUS), [N]);
  const netGeometry = useMemo(() => buildNetwork(endPoints), [endPoints]);
  const dustGeometry = useMemo(() => buildDust(dustCount), [dustCount]);

  const sparkMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: BILLBOARD_VERT,
        fragmentShader: SPARK_FRAG,
        defines: light ? { LOW: 1 } : {},
        uniforms: { uTime: { value: 0 }, uIntensity: { value: 1 }, uOpacity: { value: 1 } },
        transparent: true,
        blending: THREE.AdditiveBlending,
        premultipliedAlpha: true,
        depthWrite: false,
      }),
    [light]
  );
  useEffect(() => () => sparkMat.dispose(), [sparkMat]);

  const dustMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: DUST_VERT,
        fragmentShader: DUST_FRAG,
        uniforms: {
          uTime: { value: 0 },
          uOpacity: { value: 0.55 },
          uPixelRatio: { value: Math.min(gl.getPixelRatio(), 1.75) },
        },
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    [gl]
  );
  useEffect(
    () => () => {
      dustMat.dispose();
      dustGeometry.dispose();
    },
    [dustMat, dustGeometry]
  );

  // The painted site page: one texture, sized for the device.
  const site = useMemo(() => {
    const W = mobile ? 1024 : 1536;
    const H = Math.round((W * 2.04) / 3.2);
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d")!;
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.NoColorSpace; // the shader works in display space
    tex.anisotropy = 4;
    tex.generateMipmaps = true;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    return { ctx, tex, W, H };
  }, [mobile]);

  const uiMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: BILLBOARD_VERT,
        fragmentShader: UI_FRAG,
        uniforms: { uMap: { value: site.tex }, uReveal: { value: 0 }, uTime: { value: 0 } },
        transparent: true,
        depthWrite: false,
      }),
    [site]
  );

  const repaint = useCallback(() => {
    paintSite(site.ctx, site.W, site.H, photoRef.current);
    site.tex.needsUpdate = true;
  }, [site]);

  useEffect(() => {
    repaint();
    let dead = false;
    if (typeof document !== "undefined" && document.fonts) {
      Promise.all([
        document.fonts.load('700 24px "Dana"'),
        document.fonts.load('600 24px "Dana"'),
        document.fonts.load('500 24px "Dana"'),
      ])
        .catch(() => undefined)
        .then(() => document.fonts.ready)
        .then(() => {
          if (!dead) repaint();
        });
    }
    return () => {
      dead = true;
    };
  }, [repaint]);

  useEffect(() => {
    if (!portraitSrc) return;
    let dead = false;
    const img = new Image();
    img.decoding = "async";
    img.onload = () => {
      if (dead) return;
      photoRef.current = img;
      repaint();
    };
    img.onerror = () => console.warn(`[hero] avatar image not found at ${portraitSrc}`);
    img.src = portraitSrc;
    return () => {
      dead = true;
    };
  }, [portraitSrc, repaint]);

  useEffect(
    () => () => {
      uiMat.dispose();
      site.tex.dispose();
    },
    [uiMat, site]
  );

  const mats = useMemo(() => {
    const sketchMat = new THREE.ShaderMaterial({
      vertexShader: SKETCH_VERT,
      fragmentShader: SKETCH_FRAG,
      uniforms: { uTime: { value: 0 }, uDraw: { value: 0 }, uOpacity: { value: 1 }, uPulse: { value: 0 } },
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const node = new THREE.ShaderMaterial({
      vertexShader: NODE_VERT,
      fragmentShader: NODE_FRAG,
      uniforms: { uOpacity: { value: 1 } },
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const lines = new THREE.ShaderMaterial({
      vertexShader: LINE_VERT,
      fragmentShader: LINE_FRAG,
      uniforms: { uTime: { value: 0 }, uOpacity: { value: 0 } },
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const layers = LAYERS.map(
      (l, i) =>
        new THREE.ShaderMaterial({
          vertexShader: PANEL_VERT,
          fragmentShader: PANEL_FRAG,
          defines: light ? { LOW: 1 } : {},
          uniforms: {
            uSize: { value: new THREE.Vector2(l.w, l.h) },
            uOpacity: { value: 0 },
            uTime: { value: 0 },
            uPh: { value: i * 0.23 },
            uKind: { value: l.kind },
            uRadius: { value: l.r },
            uBase: { value: l.base },
            uTint: { value: new THREE.Color(l.tint) },
          },
          transparent: true,
          depthWrite: false,
        })
    );
    const orbit = new THREE.ShaderMaterial({
      vertexShader: BILLBOARD_VERT,
      fragmentShader: ORBIT_FRAG,
      uniforms: { uTime: { value: 0 }, uOpacity: { value: 0 } },
      transparent: true,
      blending: THREE.AdditiveBlending,
      premultipliedAlpha: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const backGlow = new THREE.ShaderMaterial({
      vertexShader: BILLBOARD_VERT,
      fragmentShader: BACK_GLOW_FRAG,
      uniforms: { uTime: { value: 0 }, uOpacity: { value: 0 } },
      transparent: true,
      blending: THREE.AdditiveBlending,
      premultipliedAlpha: true,
      depthWrite: false,
    });
    const frame = new THREE.ShaderMaterial({
      vertexShader: PANEL_VERT,
      fragmentShader: FRAME_FRAG,
      uniforms: {
        uSize: { value: new THREE.Vector2(3.2, 2.04) },
        uR: { value: 0.08 },
        uProgress: { value: 0 },
        uTime: { value: 0 },
        uOpacity: { value: 1 },
      },
      transparent: true,
      blending: THREE.AdditiveBlending,
      premultipliedAlpha: true,
      depthWrite: false,
    });
    return { sketchMat, node, lines, layers, orbit, backGlow, frame };
  }, [light]);

  useEffect(
    () => () => {
      [mats.sketchMat, mats.node, mats.lines, mats.orbit, mats.backGlow, mats.frame, ...mats.layers].forEach((m) =>
        m.dispose()
      );
      netGeometry.dispose();
      sketch.geometry.dispose();
    },
    [mats, netGeometry, sketch]
  );

  useLayoutEffect(() => {
    const mesh = nodeMesh.current;
    if (!mesh) return;
    const c = new THREE.Color();
    for (let i = 0; i < N; i++) mesh.setColorAt(i, c.set(NODE_COLORS[i % NODE_COLORS.length]));
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [N]);

  const tmp = useMemo(
    () => ({
      m: new THREE.Matrix4(),
      v: new THREE.Vector3(),
      q: new THREE.Quaternion(),
    }),
    []
  );

  const state = useRef({ clock: 0, az: -0.16, cy: 0.25, cd: CAMERA.z as number });

  useFrame((frame, rawDt) => {
    const dt = Math.min(rawDt, 0.05);
    const st = state.current;
    if (!reduceMotion) st.clock += dt;
    const time = st.clock;
    const p = clamp01(animationRef.current.progress);

    /* timeline: starts clean at scroll 0 so the PersonalIntroduction portrait shines, then ignites into 3D */
    const ignite = smooth(0.03, 0.16, p);
    const sketchFadeIn = smooth(0.05, 0.17, p);
    const draw = smooth(0.07, 0.28, p);
    const nodeAppear = smooth(0.18, 0.30, p);
    const netIn = smooth(0.24, 0.50, p);
    const netOut = smooth(0.62, 0.84, p);
    const product = smooth(0.72, 0.92, p);
    const reveal = smooth(0.80, 0.99, p);

    /* root placement: smoothly glides from the portrait focal area into the 3D showcase slot */
    const root = rootRef.current;
    if (root) {
      const visH = 2 * st.cd * halfTan;
      const visW = visH * aspect;
      let s: number;
      let tx: number;
      let ty: number;
      if (mobile) {
        // phone / narrow: ignites near the portrait, then centers in the upper half above the copy
        const fit = lerp((visW * 0.86) / 3.6, (visW * 0.93) / 3.3, product);
        s = Math.min(fit, (visH * 0.46) / 2.04, 1);
        tx = lerp(-visW * 0.08, 0, smooth(0.06, 0.32, p));
        ty = lerp(visH * 0.08, visH * 0.17, smooth(0.05, 0.34, p));
      } else {
        // desktop / tablet: originates on the portrait (left side) and glides into the showcase column
        s = Math.min(lerp(0.88, 1.02, product), visW * 0.158);
        tx = lerp(-visW * 0.19, -visW * 0.23, smooth(0.08, 0.65, p));
        ty = lerp(0.09, 0.02, smooth(0.06, 0.45, p));
      }
      root.scale.setScalar(Math.max(s, 0.35));
      root.position.x = damp(root.position.x, tx, 6, dt);
      root.position.y = damp(root.position.y, ty, 6, dt) + Math.sin(time * 0.65) * 0.018 * product;
      const par = reduceMotion || mobile ? 0 : 1;
      const tiltWeight = lerp(1, 0.35, product);
      root.rotation.y = damp(root.rotation.y, pointer.x * 0.065 * tiltWeight * par, 3, dt);
      root.rotation.x = damp(root.rotation.x, -pointer.y * 0.038 * tiltWeight * par, 3, dt);
    }

    /* hybrid camera: cinematic orbital sweep during portrait→network morph, settles on the product */
    const cam = frame.camera;
    const azT = lerp(-0.22, 0.22, smooth(0.04, 0.58, p));
    const azFinal = lerp(azT, 0.025, smooth(0.7, 0.96, p));
    const cyT = lerp(0.28, 0.04, smooth(0.04, 0.62, p)) + product * 0.08;
    const cdT = lerp(lerp(7.55, 6.35, smooth(0.12, 0.48, p)), 7.6, smooth(0.7, 0.96, p));
    st.az = damp(st.az, azFinal, 3.6, dt);
    st.cy = damp(st.cy, cyT, 3.6, dt);
    st.cd = damp(st.cd, cdT, 3.6, dt);
    // Look at the world origin (not at the root) so the scene stays pushed to the side, clear of the text.
    cam.position.set(Math.sin(st.az) * st.cd, st.cy, Math.cos(st.az) * st.cd);
    cam.lookAt(0, 0, 0);

    /* ambient dust & stage 1: the spark ignites as the portrait blends in */
    dustMat.uniforms.uTime.value = time;
    dustMat.uniforms.uOpacity.value = lerp(
      lerp(0.14, 0.62, ignite),
      0.28,
      product
    );

    const spark = sparkRef.current;
    if (sparkGroup.current) {
      const s =
        lerp(0.25, 1.05, ignite) *
        lerp(1, 0.5, smooth(0.24, 0.50, p)) *
        (1 + draw * 0.14) *
        (1 - smooth(0.66, 0.84, p));
      const vis = ignite > 0.01 && s > 0.02;
      sparkGroup.current.visible = vis;
      if (vis) {
        sparkGroup.current.scale.setScalar(Math.max(0.001, s));
        if (spark?.parent) {
          spark.parent.getWorldQuaternion(tmp.q).invert().multiply(cam.quaternion);
          spark.quaternion.copy(tmp.q);
        }
        sparkMat.uniforms.uTime.value = time;
        sparkMat.uniforms.uOpacity.value = ignite;
        sparkMat.uniforms.uIntensity.value =
          (0.94 + 0.08 * Math.sin(time * 2.2)) * (0.9 + draw * 0.34);
      }
    }

    /* stage 1: the blueprint draws outward from the spark, then pulses run along it */
    const sketchVis = p > 0.04 && p < 0.48;
    if (sketchRef.current) sketchRef.current.visible = sketchVis;
    if (sketchVis) {
      const su = mats.sketchMat.uniforms;
      su.uTime.value = time;
      su.uDraw.value = draw;
      su.uPulse.value = smooth(0.18, 0.34, p);
      su.uOpacity.value = sketchFadeIn * (1 - smooth(0.26, 0.46, p) * 0.97);
    }

    /* stage 1 -> 2: the sketch's corner points light up, then arc out into network nodes */
    const netVis = nodeAppear > 0.001 && netOut < 0.999;
    const net = netGroup.current;
    if (net && netVis) {
      const ry = netIn * (time * 0.12 + p * 0.95);
      net.rotation.y = ry;
      net.rotation.x = Math.sin(time * 0.22) * 0.05 * netIn;
    }
    const nodes = nodeMesh.current;
    if (nodes) {
      nodes.visible = netVis;
      if (netVis) {
        const fade = 1 - netOut;
        const arc = Math.sin(netIn * Math.PI) * 0.26;
        for (let i = 0; i < N; i++) {
          const a = startPoints[i];
          const b = endPoints[i];
          const swell = 1 + arc * (0.5 + 0.5 * Math.sin(i * 1.7));
          tmp.v.set(
            lerp(a.x, b.x, netIn) * swell,
            lerp(a.y, b.y, netIn) * swell,
            lerp(a.z, b.z, netIn) * swell
          );
          const twinkle = 1 + 0.15 * Math.sin(time * 2 + i);
          const s = Math.max(0.0001, 0.18 * nodeAppear * fade * twinkle);
          tmp.m.makeScale(s, s, s);
          tmp.m.setPosition(tmp.v);
          nodes.setMatrixAt(i, tmp.m);
        }
        nodes.instanceMatrix.needsUpdate = true;
      }
    }
    const linesVis = netIn > 0.001 && netOut < 0.999;
    if (linesRef.current) linesRef.current.visible = linesVis;
    if (linesVis) {
      mats.lines.uniforms.uTime.value = time;
      mats.lines.uniforms.uOpacity.value = netIn * netIn * (1 - netOut);
    }
    if (orbitRef.current) {
      orbitRef.current.visible = linesVis;
      if (linesVis) {
        mats.orbit.uniforms.uTime.value = time;
        mats.orbit.uniforms.uOpacity.value = netIn * (1 - netOut) * 0.9;
        orbitRef.current.rotation.z = time * 0.09;
      }
    }

    /* stage 2 -> 3: glass layers explode, then assemble into the site */
    LAYERS.forEach((l, i) => {
      const g = layerRefs.current[i];
      if (!g) return;
      const appear = smooth(0.32 + i * 0.012, 0.52 + i * 0.012, p);
      const vis = appear > 0.002;
      g.visible = vis;
      if (!vis) return;
      const asm = smooth(0.55 + i * 0.016, 0.75 + i * 0.016, p);
      const fx = lerp(lerp(0, l.ex, appear), l.x, asm);
      const fy = lerp(lerp(0, l.ey, appear), l.y, asm) + Math.sin(time * 0.7 + i) * 0.03 * (1 - asm);
      const fz = lerp(lerp(0, l.ez, appear), l.z, asm);
      g.position.set(fx, fy, fz);
      g.rotation.set(
        lerp(l.rx, 0, asm) * appear + Math.sin(time * 0.5 + i) * 0.03 * (1 - asm),
        lerp(l.ry, 0, asm) * appear,
        0
      );
      g.scale.setScalar(Math.max(0.001, lerp(0.35, 1, appear)));
      const mu = mats.layers[i].uniforms;
      mu.uTime.value = time;
      // once the page is painted over them, the glass layers recede to a faint backing
      mu.uOpacity.value = appear * (i === 0 ? lerp(0.5, 1, asm) : 1 - 0.8 * reveal);
    });

    /* stage 3: ambient back-glow, rounded frame draws around the window, then the page is revealed */
    const bg = backGlowRef.current;
    if (bg) {
      bg.visible = product > 0.001;
      if (bg.visible) {
        mats.backGlow.uniforms.uOpacity.value = product * 1.1;
        mats.backGlow.uniforms.uTime.value = time;
      }
    }
    const fp = framePlane.current;
    if (fp) {
      fp.visible = product > 0.001;
      if (fp.visible) {
        const fu = mats.frame.uniforms;
        fu.uProgress.value = product;
        fu.uTime.value = time;
      }
    }
    const up = uiPlane.current;
    if (up) {
      up.visible = reveal > 0.001;
      if (up.visible) {
        uiMat.uniforms.uReveal.value = reveal;
        uiMat.uniforms.uTime.value = time;
      }
    }
  });

  return (
    <group ref={rootRef}>
      {/* Ambient floating micro-particles for subtle spatial depth */}
      <points geometry={dustGeometry} material={dustMat} frustumCulled={false} renderOrder={0} />

      {/* Stage 01 — the spark; later the core of the network */}
      <group ref={sparkGroup}>
        <mesh ref={sparkRef} renderOrder={5}>
          <planeGeometry args={mobile ? [4.8, 4.8] : [7, 7]} />
          <primitive object={sparkMat} attach="material" />
        </mesh>
      </group>

      {/* Stage 01 — the blueprint of the final site, drawn out of the spark */}
      <lineSegments ref={sketchRef} geometry={sketch.geometry} material={mats.sketchMat} frustumCulled={false} renderOrder={1} />

      {/* Stage 02 — the sketch's corners become nodes of a living network */}
      <group ref={netGroup}>
        <instancedMesh key={N} ref={nodeMesh} args={[undefined, undefined, N]} frustumCulled={false} renderOrder={4}>
          <planeGeometry args={[1, 1]} />
          <primitive object={mats.node} attach="material" />
        </instancedMesh>
        <lineSegments ref={linesRef} geometry={netGeometry} material={mats.lines} frustumCulled={false} renderOrder={2} />
        <mesh ref={orbitRef} rotation={[Math.PI * 0.44, 0.18, 0]} visible={false} renderOrder={3}>
          <planeGeometry args={[4.2, 4.2]} />
          <primitive object={mats.orbit} attach="material" />
        </mesh>
      </group>

      {/* Stage 02/03 — glass layers that assemble into the site window */}
      {LAYERS.map((l, i) => (
        <group
          key={i}
          ref={(el) => {
            layerRefs.current[i] = el;
          }}
          scale={0.001}
        >
          <mesh renderOrder={6 + i}>
            <planeGeometry args={[l.w, l.h]} />
            <primitive object={mats.layers[i]} attach="material" />
          </mesh>
        </group>
      ))}

      {/* Stage 03 — soft luminous aura behind the finished product window */}
      <mesh ref={backGlowRef} position={[0, 0, -0.05]} renderOrder={1} visible={false}>
        <planeGeometry args={[5.4, 3.8]} />
        <primitive object={mats.backGlow} attach="material" />
      </mesh>

      {/* Stage 03 — the painted page and its rounded, drawn-in frame */}
      <mesh ref={uiPlane} position={[0, 0, 0.02]} renderOrder={20} visible={false}>
        <planeGeometry args={[3.2, 2.04]} />
        <primitive object={uiMat} attach="material" />
      </mesh>
      <mesh ref={framePlane} position={[0, 0, 0.03]} renderOrder={21} visible={false}>
        <planeGeometry args={[3.6, 2.44]} />
        <primitive object={mats.frame} attach="material" />
      </mesh>
    </group>
  );
}
