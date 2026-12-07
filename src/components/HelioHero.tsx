import { useEffect, useRef, useState, useCallback } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { Project } from "../types";
import { PROFILE, SECTIONS } from "../data";

export interface HeroFlavour {
  id: "rigforge" | "pillsync";
  projectId: string;
  word: string;
  bg: string;
  wordColor: string;
  copyColor: string;
  badgeBg: string;
  badgeText: string;
  badgeLabel: string;
  navColor: string;
  logoColor: string;
  pillBg: string;
  pillText: string;
  eyebrowColor: string;
  eyebrow: string;
  copyLine1: string;
  copyLine2: string;
  sauceColor: number;
  attenuationColor: number;
  emissiveColor: number;
  attenuationMultiplier: number;
  labelColor: string;
  labelBanner: string;
  ctaLabel: string;
}

const FLAVOURS: Record<"rigforge" | "pillsync", HeroFlavour> = {
  rigforge: {
    id: "rigforge",
    projectId: "rigforge-ai",
    word: "RIGFORGE",
    bg: "#14120b",
    wordColor: "#e6c254",
    copyColor: "#eeede8",
    badgeBg: "#606485",
    badgeText: "#e6c254",
    badgeLabel: "2026",
    navColor: "#626a8a",
    logoColor: "#e6c254",
    pillBg: "#e6c254",
    pillText: "#14120b",
    eyebrowColor: "#8790b0",
    eyebrow: "01 / FULL-STACK PC CONFIGURATOR · 105 PARTS",
    copyLine1: "Deterministic hardware rules. Built in TypeScript,",
    copyLine2: "checking 105 PC parts, sockets, and wattage live.",
    sauceColor: 0xf06414,
    attenuationColor: 0xb0400e,
    emissiveColor: 0xff3c00,
    attenuationMultiplier: 3.2,
    labelColor: "#e6c254",
    labelBanner: "RIGFORGE AI  ·  105 PARTS  ·  DETERMINISTIC  ·  ",
    ctaLabel: "CASE STUDY",
  },
  pillsync: {
    id: "pillsync",
    projectId: "pillsync",
    word: "PILLSYNC",
    bg: "#e6c254",
    wordColor: "#14120b",
    copyColor: "#14120b",
    badgeBg: "#14120b",
    badgeText: "#e6c254",
    badgeLabel: "v1.6",
    navColor: "#3a3420",
    logoColor: "#14120b",
    pillBg: "#14120b",
    pillText: "#e6c254",
    eyebrowColor: "#3a3420",
    eyebrow: "02 / ANDROID & WEB RX OCR · 7 LANGUAGES",
    copyLine1: "Handwritten prescription OCR. Built for Android,",
    copyLine2: "translating dosages offline across 7 Indian scripts.",
    sauceColor: 0xffb020,
    attenuationColor: 0xd98a12,
    emissiveColor: 0xff9a00,
    attenuationMultiplier: 3.8,
    labelColor: "#14120b",
    labelBanner: "PILLSYNC v1.6  ·  7 LANGUAGES  ·  ANDROID APK  ·  ",
    ctaLabel: "CASE STUDY",
  },
};

const PROFILE_POINTS: Array<[number, number]> = [
  [0, 0.1],
  [2, 30],
  [3, 58],
  [5, 74],
  [9, 84],
  [16, 89],
  [30, 90],
  [296, 90],
  [316, 87.5],
  [336, 83],
  [356, 78],
  [376, 71],
  [416, 59],
  [456, 47],
  [496, 40],
  [536, 34.6],
  [576, 33],
  [590, 33.3],
];

const BODY_R = 90;

function sampleBottleRadius(u: number): number {
  if (u <= PROFILE_POINTS[0][0]) return PROFILE_POINTS[0][1];
  for (let i = 0; i < PROFILE_POINTS.length - 1; i++) {
    const [u0, r0] = PROFILE_POINTS[i];
    const [u1, r1] = PROFILE_POINTS[i + 1];
    if (u <= u1) {
      const t = (u - u0) / (u1 - u0);
      return r0 + (r1 - r0) * t;
    }
  }
  return PROFILE_POINTS[PROFILE_POINTS.length - 1][1];
}

function buildSmoothedProfile(): Array<{ u: number; r: number }> {
  const raw: Array<{ u: number; r: number }> = [];
  for (let u = 0; u <= 590; u += 2) {
    raw.push({ u, r: sampleBottleRadius(u) });
  }
  const sigma = 9;
  const twoSigmaSq = 2 * sigma * sigma;
  return raw.map((pt, idx) => {
    if (pt.u < 20) return pt;
    let wSum = 0;
    let vSum = 0;
    for (let j = Math.max(0, idx - 15); j <= Math.min(raw.length - 1, idx + 15); j++) {
      const du = raw[j].u - pt.u;
      const w = Math.exp(-(du * du) / twoSigmaSq);
      wSum += w;
      vSum += w * raw[j].r;
    }
    return { u: pt.u, r: vSum / wSum };
  });
}

function buildGlassShellGeometry(smoothed: Array<{ u: number; r: number }>): THREE.LatheGeometry {
  const pts: THREE.Vector2[] = [];
  // Punt inward dome at u=0 over radius 58 (pushes 14 units inward)
  const puntSteps = 12;
  for (let i = 0; i <= puntSteps; i++) {
    const t = i / puntSteps;
    const r = t * 58;
    const u = 14 * (1 - t * t);
    pts.push(new THREE.Vector2(Math.max(0.05, r), u));
  }
  for (const pt of smoothed) {
    if (pt.r >= 58 || pt.u >= 9) {
      pts.push(new THREE.Vector2(pt.r, pt.u));
    }
  }
  return new THREE.LatheGeometry(pts, 128);
}

function buildSauceGeometry(smoothed: Array<{ u: number; r: number }>): THREE.LatheGeometry {
  const pts: THREE.Vector2[] = [new THREE.Vector2(0.05, 12)];
  for (const pt of smoothed) {
    if (pt.u >= 12 && pt.u <= 586) {
      pts.push(new THREE.Vector2(Math.max(0.5, pt.r - 2.2), pt.u));
    }
  }
  pts.push(new THREE.Vector2(0.05, 586));
  return new THREE.LatheGeometry(pts, 128);
}

function wrapAngleDiff(a: number, b: number): number {
  let d = a - b;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return d;
}

function buildWaxCapGeometry(): THREE.BufferGeometry {
  const angleSteps = 160;
  const uSteps = 60;
  const drips = [
    { c: 0.4, len: 22, w: 0.42 },
    { c: 1.9, len: 14, w: 0.36 },
    { c: 3.0, len: 26, w: 0.45 },
    { c: 4.5, len: 17, w: 0.40 },
    { c: 5.6, len: 11, w: 0.35 },
  ];

  const positions: number[] = [];
  const indices: number[] = [];

  for (let ia = 0; ia <= angleSteps; ia++) {
    const theta = (ia / angleSteps) * Math.PI * 2;
    let maxDrip = 6;
    for (const d of drips) {
      const da = wrapAngleDiff(theta, d.c);
      const val = d.len * Math.exp(-(da * da) / (2 * d.w * d.w));
      if (val > maxDrip) maxDrip = val;
    }
    const uStart = 590 - maxDrip;
    const uEnd = 686;

    for (let iu = 0; iu <= uSteps; iu++) {
      const frac = iu / uSteps;
      const u = uStart + (uEnd - uStart) * frac;
      let r: number;
      if (u < 592) {
        const neckR = sampleBottleRadius(u);
        r = neckR + 2.6 * Math.min(1, (u - uStart) / 7 + 0.25);
        const beadD = u - (uStart + 4);
        r += 0.9 * Math.exp(-(beadD * beadD) / 8);
      } else if (u < 600) {
        const t = (u - 592) / 8;
        r = 33.3 + (39.8 - 33.3) * t;
      } else if (u <= 668) {
        const p = (u - 600) / 68;
        r = 39.8 + 2.6 * Math.sin(p * Math.PI);
      } else {
        const e = Math.min(1, (u - 668) / 18);
        r = 39.8 * Math.sqrt(Math.max(0.001, 1 - 0.92 * e * e));
      }
      if (iu === uSteps) r = 0.05;

      const x = r * Math.cos(theta);
      const z = r * Math.sin(theta);
      positions.push(x, u, z);
    }
  }

  const stride = uSteps + 1;
  for (let ia = 0; ia < angleSteps; ia++) {
    for (let iu = 0; iu < uSteps; iu++) {
      const a = ia * stride + iu;
      const b = (ia + 1) * stride + iu;
      const c = (ia + 1) * stride + (iu + 1);
      const d = ia * stride + (iu + 1);
      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function buildLabelAlphaTexture(flavour: HeroFlavour): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 2048;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#000000";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle top/bottom printed bands
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 10;
  ctx.strokeRect(48, 86, canvas.width - 96, canvas.height - 172);
  ctx.lineWidth = 3;
  ctx.strokeRect(72, 110, canvas.width - 144, canvas.height - 220);

  // Top & bottom repeating technical banner
  ctx.fillStyle = "#ffffff";
  ctx.textBaseline = "middle";
  ctx.font = '600 44px "Archivo Narrow", sans-serif';
  const banner = flavour.labelBanner.repeat(3);
  ctx.fillText(banner, 96, 178);
  ctx.fillText(banner, 96, canvas.height - 178);

  // Center bold Anton title across cylinder
  ctx.font = '400 320px "Anton", Impact, sans-serif';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(flavour.word, canvas.width / 2, canvas.height / 2 + 12);

  // Side specification ticks
  ctx.font = '600 38px "Archivo Narrow", sans-serif';
  ctx.textAlign = "left";
  ctx.fillText("SYED AAFAQ ARIF // HYDERABAD", 110, canvas.height / 2 + 215);
  ctx.textAlign = "right";
  ctx.fillText(
    flavour.id === "rigforge" ? "NET 105 SKUS · VERIFIED" : "NET v1.6 · CAPACITOR 8",
    canvas.width - 110,
    canvas.height / 2 + 215
  );

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function buildShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;
  const grad = ctx.createRadialGradient(256, 128, 8, 256, 128, 240);
  grad.addColorStop(0, "rgba(0,0,0,0.85)");
  grad.addColorStop(0.55, "rgba(0,0,0,0.35)");
  grad.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 256);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

interface FontMetrics {
  capRatio: number;
  capTopRatio: number;
}

function measureAntonMetrics(): FontMetrics {
  const c = document.createElement("canvas");
  const ctx = c.getContext("2d")!;
  ctx.font = '400 100px "Anton", Impact, sans-serif';
  ctx.textBaseline = "top";
  const m = ctx.measureText("H");
  const ascent = m.actualBoundingBoxAscent || 73.5;
  // Estimate top offset vs cap top
  ctx.textBaseline = "alphabetic";
  const mAlpha = ctx.measureText("H");
  const capAscent = mAlpha.actualBoundingBoxAscent || 73.5;
  const capRatio = capAscent / 100;
  const capTopRatio = Math.max(0.04, (ascent - capAscent + 100 - capAscent) * 0.25 / 100);
  return { capRatio, capTopRatio };
}

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(" ");
  const lines: string[] = [];
  let current = "";
  for (const w of words) {
    const test = current ? `${current} ${w}` : w;
    if (ctx.measureText(test).width <= maxWidth) {
      current = test;
    } else {
      if (current) lines.push(current);
      current = w;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function drawStarburst(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  outerR: number,
  points: number,
  depthRatio: number,
  fill: string,
  label: string,
  textColor: string,
  capRatio: number
) {
  const innerR = outerR * (1 - depthRatio);
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const a = (i * Math.PI) / points - Math.PI / 2;
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();

  const fontSize = (0.52 * outerR) / capRatio;
  ctx.font = `400 ${fontSize}px "Anton", Impact, sans-serif`;
  ctx.fillStyle = textColor;
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ctx.fillText(label, cx, cy + 0.2 * outerR);
}

interface HeroTextures {
  t: THREE.CanvasTexture;
  w: THREE.CanvasTexture;
  o: THREE.CanvasTexture;
  wordBaselineUv: number;
  wordCapHeightUv: number;
}

function buildFlavourTextures(
  flavour: HeroFlavour,
  vw: number,
  vh: number,
  dpr: number,
  isMobile: boolean,
  scale: number,
  ox: number,
  oy: number,
  capRatio: number
): HeroTextures {
  const cw = Math.max(2, Math.round(vw * dpr));
  const ch = Math.max(2, Math.round(vh * dpr));

  const sx = (x: number) => (ox + x * scale) * dpr;
  const sy = (y: number) => (oy + y * scale) * dpr;

  // 1. Static background + Newsreader copy + subtle eyebrow
  const cStatic = document.createElement("canvas");
  cStatic.width = cw;
  cStatic.height = ch;
  const ctxS = cStatic.getContext("2d")!;
  ctxS.fillStyle = flavour.bg;
  ctxS.fillRect(0, 0, cw, ch);

  if (isMobile) {
    // Mobile eyebrow + Newsreader wrapped copy at x 20, baseline 650, 26px leading
    ctxS.fillStyle = flavour.eyebrowColor;
    ctxS.font = `600 ${12 * scale * dpr}px "Archivo Narrow", sans-serif`;
    ctxS.textAlign = "left";
    ctxS.textBaseline = "alphabetic";
    ctxS.fillText(flavour.eyebrow, sx(20), sy(616));

    ctxS.fillStyle = flavour.copyColor;
    ctxS.font = `400 ${17 * scale * dpr}px "Newsreader", Georgia, serif`;
    const lines = wrapLines(
      ctxS,
      `${flavour.copyLine1} ${flavour.copyLine2}`,
      350 * scale * dpr
    );
    lines.slice(0, 3).forEach((line, idx) => {
      ctxS.fillText(line, sx(20), sy(650 + idx * 26));
    });
  } else {
    // Desktop eyebrow above Newsreader 23px copy at x 55, baselines 770 and 803
    ctxS.fillStyle = flavour.eyebrowColor;
    ctxS.font = `600 ${13 * scale * dpr}px "Archivo Narrow", sans-serif`;
    ctxS.textAlign = "left";
    ctxS.textBaseline = "alphabetic";
    ctxS.fillText(flavour.eyebrow, sx(55), sy(736));

    ctxS.fillStyle = flavour.copyColor;
    ctxS.font = `400 ${23 * scale * dpr}px "Newsreader", Georgia, serif`;
    ctxS.fillText(flavour.copyLine1, sx(55), sy(770));
    ctxS.fillText(flavour.copyLine2, sx(55), sy(803));
  }

  // 2. Giant word mask (white on transparent)
  const cWord = document.createElement("canvas");
  cWord.width = cw;
  cWord.height = ch;
  const ctxW = cWord.getContext("2d")!;
  const targetWidth = (isMobile ? 350 : 1209) * scale * dpr;
  const wordCenterX = sx(isMobile ? 195 : 725);
  const wordCapCenterY = sy(isMobile ? 420 : 453);

  ctxW.font = `400 ${200 * dpr}px "Anton", Impact, sans-serif`;
  const testW = ctxW.measureText(flavour.word).width || 600;
  const fittedFontSize = 200 * dpr * (targetWidth / testW);
  ctxW.font = `400 ${fittedFontSize}px "Anton", Impact, sans-serif`;
  ctxW.fillStyle = "#ffffff";
  ctxW.textAlign = "center";
  ctxW.textBaseline = "alphabetic";
  const measuredWord = ctxW.measureText(flavour.word);
  const wordAscent = measuredWord.actualBoundingBoxAscent || fittedFontSize * capRatio;
  const baselineY = wordCapCenterY + wordAscent * 0.5;
  ctxW.fillText(flavour.word, wordCenterX, baselineY);

  // Convert pixel baseline & cap height to GL UV coordinates (flipY = true)
  const wordBaselineUv = 1 - baselineY / ch;
  const wordCapHeightUv = wordAscent / ch;

  // 3. Starburst overlay
  const cOver = document.createElement("canvas");
  cOver.width = cw;
  cOver.height = ch;
  const ctxO = cOver.getContext("2d")!;
  if (isMobile) {
    drawStarburst(
      ctxO,
      sx(308),
      sy(278),
      38 * scale * dpr,
      22,
      0.14,
      flavour.badgeBg,
      flavour.badgeLabel,
      flavour.badgeText,
      capRatio
    );
  } else {
    drawStarburst(
      ctxO,
      sx(137),
      sy(252),
      68 * scale * dpr,
      22,
      0.14,
      flavour.badgeBg,
      flavour.badgeLabel,
      flavour.badgeText,
      capRatio
    );
  }

  const t = new THREE.CanvasTexture(cStatic);
  t.colorSpace = THREE.SRGBColorSpace;
  const w = new THREE.CanvasTexture(cWord);
  const o = new THREE.CanvasTexture(cOver);
  o.colorSpace = THREE.SRGBColorSpace;

  return { t, w, o, wordBaselineUv, wordCapHeightUv };
}

const HERO_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const HERO_FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D tA;
  uniform sampler2D tB;
  uniform sampler2D wA;
  uniform sampler2D wB;
  uniform sampler2D oA;
  uniform sampler2D oB;
  uniform vec3 cwA;
  uniform vec3 cwB;
  uniform float pw;
  uniform float wordBaselineUv;
  uniform float wordCapHeightUv;

  varying vec2 vUv;

  void main() {
    vec2 uv = vUv;
    float wave = 0.045 * sin(uv.y * 7.0 + pw * 6.2831853) + 0.025 * sin(uv.y * 15.0 - pw * 9.0);
    float edge = mix(1.12, -0.12, pw) + wave * smoothstep(0.0, 0.15, pw) * smoothstep(1.0, 0.85, pw);
    float onNew = step(edge, uv.x);

    float near = exp(-pow((uv.x - edge) / 0.16, 2.0));
    float s = sin(((uv.y - wordBaselineUv) / max(0.05, wordCapHeightUv)) * 6.2831853 + 1.2);
    float bend = 0.07 * near * s * smoothstep(0.0, 0.12, pw) * smoothstep(1.0, 0.88, pw);

    vec4 base = mix(texture2D(tA, uv), texture2D(tB, uv), onNew);

    vec2 uvOld = uv + vec2(pw * 0.30 + bend, 0.0);
    float inOld = step(0.0, uvOld.x) * step(uvOld.x, 1.0);
    float maskOld = texture2D(wA, clamp(uvOld, 0.0, 1.0)).a * inOld * (1.0 - onNew);

    vec2 uvNew = uv + vec2(-(1.0 - pw) * 0.22 + bend, 0.0);
    float inNew = step(0.0, uvNew.x) * step(uvNew.x, 1.0);
    float maskNew = texture2D(wB, clamp(uvNew, 0.0, 1.0)).a * inNew * onNew;

    vec3 col = base.rgb;
    col = mix(col, cwA, maskOld);
    col = mix(col, cwB, maskNew);

    vec4 over = mix(texture2D(oA, uv), texture2D(oB, uv), onNew);
    col = mix(col, over.rgb, over.a);

    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
  }
`;

interface HelioHeroProps {
  theme: "light" | "dark";
  onToggleTheme: () => void;
  onOpenResume: () => void;
  onSelectProject: (project: Project) => void;
  onScrollToSection: (sectionId: string) => void;
  projects: Project[];
  prefersReducedMotion: boolean;
}

interface LayoutGeometry {
  vw: number;
  vh: number;
  isMobile: boolean;
  scale: number;
  ox: number;
  oy: number;
}

export default function HelioHero({
  theme,
  onToggleTheme,
  onOpenResume,
  onSelectProject,
  onScrollToSection,
  projects,
  prefersReducedMotion,
}: HelioHeroProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [activeId, setActiveId] = useState<"rigforge" | "pillsync">("rigforge");
  const [isReady, setIsReady] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

  const domRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const setDomRef = useCallback((key: string) => (el: HTMLButtonElement | null) => {
    domRefs.current[key] = el;
  }, []);
  const [layout, setLayout] = useState<LayoutGeometry>(() => ({
    vw: typeof window !== "undefined" ? window.innerWidth : 1440,
    vh: typeof window !== "undefined" ? window.innerHeight : 900,
    isMobile: false,
    scale: 1,
    ox: 0,
    oy: 0,
  }));

  const triggerSwitchRef = useRef<(targetId?: "rigforge" | "pillsync") => void>(() => {});
  const stateRef = useRef<{
    stateA: "rigforge" | "pillsync";
    stateB: "rigforge" | "pillsync";
    switching: boolean;
    switchStart: number;
    swappedMid: boolean;
    lastAutoSwitch: number;
  }>({
    stateA: "rigforge",
    stateB: "pillsync",
    switching: false,
    switchStart: 0,
    swappedMid: false,
    lastAutoSwitch: 0,
  });

  const activeFlavour = FLAVOURS[activeId];
  const activeProject =
    projects.find((p) => p.id === activeFlavour.projectId) || projects[0];

  const handleWordClick = useCallback(() => {
    triggerSwitchRef.current();
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let disposed = false;
    let rafId = 0;

    const getMetrics = (): LayoutGeometry => {
      const vw = container.clientWidth || window.innerWidth;
      const vh = container.clientHeight || window.innerHeight;
      const isMobile = vw < 820 || vw / vh < 0.9;
      const frameW = isMobile ? 390 : 1440;
      const frameH = isMobile ? 844 : 900;
      const scale = Math.min(vw / frameW, vh / frameH);
      const ox = (vw - frameW * scale) / 2;
      const oy = (vh - frameH * scale) / 2;
      return { vw, vh, isMobile, scale, ox, oy };
    };

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglFailed(true);
      setIsReady(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(FLAVOURS.rigforge.bg);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;

    const dirLight = new THREE.DirectionalLight(0xffffff, 2.2);
    dirLight.position.set(-0.6, 1, 0.9);
    scene.add(dirLight);
    scene.add(new THREE.AmbientLight(0xffffff, 0.35));

    const camera = new THREE.PerspectiveCamera(18, 16 / 9, 10, 8000);

    // Build 3D Glass Bottle / Capsule Centerpiece
    const smoothed = buildSmoothedProfile();
    const glassGeo = buildGlassShellGeometry(smoothed);
    const sauceGeo = buildSauceGeometry(smoothed);
    const waxGeo = buildWaxCapGeometry();
    const labelGeo = new THREE.CylinderGeometry(
      BODY_R + 0.8,
      BODY_R + 0.8,
      230,
      128,
      1,
      true,
      (-125 * Math.PI) / 180,
      (250 * Math.PI) / 180
    );

    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x000000,
      roughness: 0.02,
      metalness: 0,
      transparent: true,
      opacity: 1,
      blending: THREE.AdditiveBlending,
      envMapIntensity: 0.55,
      depthWrite: false,
    });

    const sauceMat = new THREE.MeshPhysicalMaterial({
      color: FLAVOURS.rigforge.sauceColor,
      transmission: 0.96,
      roughness: 0.06,
      ior: 1.38,
      thickness: BODY_R * 2,
      attenuationColor: new THREE.Color(FLAVOURS.rigforge.attenuationColor),
      attenuationDistance: FLAVOURS.rigforge.attenuationMultiplier * BODY_R,
      specularIntensity: 1,
      envMapIntensity: 0.35,
      emissive: new THREE.Color(FLAVOURS.rigforge.emissiveColor),
      emissiveIntensity: 0.4,
    });

    // Backlit Fresnel glow patch
    sauceMat.onBeforeCompile = (shader) => {
      shader.fragmentShader = shader.fragmentShader.replace(
        "#include <emissivemap_fragment>",
        `#include <emissivemap_fragment>
        float backlit = pow(clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 2.6);
        totalEmissiveRadiance *= backlit;`
      );
    };

    const waxMat = new THREE.MeshPhysicalMaterial({
      color: 0xa50f17,
      roughness: 0.3,
      clearcoat: 1,
      clearcoatRoughness: 0.12,
      sheen: 0.3,
      sheenColor: new THREE.Color(0xff5a5a),
      envMapIntensity: 1.2,
    });

    const labelAlphaA = buildLabelAlphaTexture(FLAVOURS.rigforge);
    const labelAlphaB = buildLabelAlphaTexture(FLAVOURS.pillsync);

    const labelMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(FLAVOURS.rigforge.labelColor),
      alphaMap: labelAlphaA,
      transparent: true,
      roughness: 0.45,
      depthWrite: false,
    });

    // Bottle meshes built along +Y, parent rotated -90° about Z so neck points screen-right
    const bottleOrientGroup = new THREE.Group();
    bottleOrientGroup.rotation.z = -Math.PI / 2;

    const glassMesh = new THREE.Mesh(glassGeo, glassMat);
    const sauceMesh = new THREE.Mesh(sauceGeo, sauceMat);
    const waxMesh = new THREE.Mesh(waxGeo, waxMat);
    const labelMesh = new THREE.Mesh(labelGeo, labelMat);
    labelMesh.position.y = 165;

    bottleOrientGroup.add(sauceMesh, glassMesh, waxMesh, labelMesh);

    const bottleRollGroup = new THREE.Group();
    bottleRollGroup.add(bottleOrientGroup);

    const bottleRoot = new THREE.Group();
    bottleRoot.add(bottleRollGroup);
    scene.add(bottleRoot);

    // Shadow plane at z = -1097
    const shadowTex = buildShadowTexture();
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: 0.5,
      depthWrite: false,
    });
    const shadowGeo = new THREE.PlaneGeometry(1, 1);
    const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    scene.add(shadowMesh);

    // Hero Shader Plane at z = -1100
    const heroUniforms = {
      tA: { value: new THREE.Texture() },
      tB: { value: new THREE.Texture() },
      wA: { value: new THREE.Texture() },
      wB: { value: new THREE.Texture() },
      oA: { value: new THREE.Texture() },
      oB: { value: new THREE.Texture() },
      cwA: { value: new THREE.Color(FLAVOURS.rigforge.wordColor) },
      cwB: { value: new THREE.Color(FLAVOURS.pillsync.wordColor) },
      pw: { value: 0 },
      wordBaselineUv: { value: 0.42 },
      wordCapHeightUv: { value: 0.36 },
    };

    const heroShaderMat = new THREE.ShaderMaterial({
      uniforms: heroUniforms,
      vertexShader: HERO_VERTEX_SHADER,
      fragmentShader: HERO_FRAGMENT_SHADER,
      depthWrite: true,
    });

    const heroPlaneGeo = new THREE.PlaneGeometry(1, 1);
    const heroPlane = new THREE.Mesh(heroPlaneGeo, heroShaderMat);
    scene.add(heroPlane);

    let texCache: Record<"rigforge" | "pillsync", HeroTextures> | null = null;
    let currentMetrics = getMetrics();
    let capRatio = 0.735;

    const rebuildAllTextures = (m: LayoutGeometry) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      renderer.setPixelRatio(dpr);
      renderer.setSize(m.vw, m.vh, false);

      if (texCache) {
        for (const k of ["rigforge", "pillsync"] as const) {
          texCache[k].t.dispose();
          texCache[k].w.dispose();
          texCache[k].o.dispose();
        }
      }

      texCache = {
        rigforge: buildFlavourTextures(
          FLAVOURS.rigforge,
          m.vw,
          m.vh,
          dpr,
          m.isMobile,
          m.scale,
          m.ox,
          m.oy,
          capRatio
        ),
        pillsync: buildFlavourTextures(
          FLAVOURS.pillsync,
          m.vw,
          m.vh,
          dpr,
          m.isMobile,
          m.scale,
          m.ox,
          m.oy,
          capRatio
        ),
      };

      const st = stateRef.current;
      const a = texCache[st.stateA];
      const b = texCache[st.stateB];
      heroUniforms.tA.value = a.t;
      heroUniforms.wA.value = a.w;
      heroUniforms.oA.value = a.o;
      heroUniforms.tB.value = b.t;
      heroUniforms.wB.value = b.w;
      heroUniforms.oB.value = b.o;
      heroUniforms.cwA.value.set(FLAVOURS[st.stateA].wordColor);
      heroUniforms.cwB.value.set(FLAVOURS[st.stateB].wordColor);
      heroUniforms.wordBaselineUv.value = a.wordBaselineUv;
      heroUniforms.wordCapHeightUv.value = a.wordCapHeightUv;
    };

    const applyBottleFlavor = (id: "rigforge" | "pillsync") => {
      const fl = FLAVOURS[id];
      sauceMat.color.setHex(fl.sauceColor);
      sauceMat.attenuationColor.setHex(fl.attenuationColor);
      sauceMat.attenuationDistance = fl.attenuationMultiplier * BODY_R;
      sauceMat.emissive.setHex(fl.emissiveColor);
      labelMat.color.set(fl.labelColor);
      labelMat.alphaMap = id === "rigforge" ? labelAlphaA : labelAlphaB;
      labelMat.needsUpdate = true;
    };

    const syncDomColors = (edgeX: number, switching: boolean, isMobile: boolean) => {
      const st = stateRef.current;
      const pick = (normX: number): HeroFlavour =>
        switching && edgeX <= normX ? FLAVOURS[st.stateB] : FLAVOURS[st.stateA];

      if (containerRef.current) {
        containerRef.current.style.backgroundColor = FLAVOURS[st.stateA].bg;
      }

      const logoEl = domRefs.current.logo;
      if (logoEl) {
        logoEl.style.color = pick(isMobile ? 0.14 : 0.08).logoColor;
      }

      const navMap: Array<[string, number]> = [
        ["work", 0.35],
        ["stack", 0.44],
        ["timeline", 0.53],
        ["contact", 0.62],
      ];
      for (const [key, nx] of navMap) {
        const el = domRefs.current[key];
        if (el) el.style.color = pick(nx).navColor;
      }

      const themeEl = domRefs.current.theme;
      if (themeEl) {
        const fl = pick(0.82);
        themeEl.style.color = fl.navColor;
        themeEl.style.borderColor = fl.navColor;
      }

      const resumeEl = domRefs.current.resume;
      if (resumeEl) {
        const fl = pick(isMobile ? 0.85 : 0.91);
        resumeEl.style.backgroundColor = fl.pillBg;
        resumeEl.style.color = fl.pillText;
      }

      const ctaEl = domRefs.current.cta;
      if (ctaEl) {
        const fl = pick(isMobile ? 0.23 : 0.88);
        ctaEl.style.backgroundColor = fl.pillBg;
        ctaEl.style.color = fl.pillText;
      }

      const nextEl = domRefs.current.next;
      if (nextEl) {
        const fl = pick(isMobile ? 0.62 : 0.77);
        nextEl.style.color = fl.copyColor;
        nextEl.style.borderColor = fl.navColor;
      }
    };

    triggerSwitchRef.current = (explicitTarget?: "rigforge" | "pillsync") => {
      if (prefersReducedMotion || disposed) return;
      const st = stateRef.current;
      if (st.switching) return;
      const nextId: "rigforge" | "pillsync" =
        explicitTarget ?? (st.stateA === "rigforge" ? "pillsync" : "rigforge");
      if (nextId === st.stateA) return;

      st.stateB = nextId;
      st.switching = true;
      st.switchStart = performance.now();
      st.swappedMid = false;
      st.lastAutoSwitch = st.switchStart;

      if (texCache) {
        const b = texCache[nextId];
        heroUniforms.tB.value = b.t;
        heroUniforms.wB.value = b.w;
        heroUniforms.oB.value = b.o;
        heroUniforms.cwB.value.set(FLAVOURS[nextId].wordColor);
      }

      setActiveId(nextId);
    };

    const handleResize = () => {
      currentMetrics = getMetrics();
      setLayout(currentMetrics);
      if (texCache) rebuildAllTextures(currentMetrics);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Wait for fonts before first canvas texture bake
    const waitFonts = Promise.race([
      Promise.all([
        document.fonts.load('400 100px "Anton"'),
        document.fonts.load('400 24px "Newsreader"'),
        document.fonts.load('600 16px "Archivo Narrow"'),
      ]),
      new Promise((resolve) => setTimeout(resolve, 2500)),
    ]);

    waitFonts.then(() => {
      if (disposed) return;
      capRatio = measureAntonMetrics().capRatio;
      currentMetrics = getMetrics();
      setLayout(currentMetrics);
      rebuildAllTextures(currentMetrics);
      stateRef.current.lastAutoSwitch = performance.now();
      setIsReady(true);

      const tick = (now: number) => {
        if (disposed) return;

        const m = currentMetrics;
        const camZ = m.vh / 2 / Math.tan((9 * Math.PI) / 180);
        camera.aspect = m.vw / m.vh;
        camera.position.set(0, 0, camZ);
        camera.lookAt(0, 0, 0);
        camera.updateProjectionMatrix();

        const kz = (camZ + 1100) / camZ;
        const scrollY = window.scrollY;
        const sc = Math.max(0, Math.min(1.5, scrollY / Math.max(1, m.vh)));

        // Hero plane fills viewport at z = -1100
        heroPlane.position.set(0, 0, -1100);
        heroPlane.scale.set(m.vw * kz, m.vh * kz, 1);

        // Autoplay switch every 4s while at top of page and tab visible
        const st = stateRef.current;
        if (
          !prefersReducedMotion &&
          !st.switching &&
          sc < 0.25 &&
          document.visibilityState === "visible" &&
          now - st.lastAutoSwitch >= 4000
        ) {
          triggerSwitchRef.current();
        }
        if (sc >= 0.25) {
          st.lastAutoSwitch = now;
        }

        // Bottle placement & switch timeline
        const targetScreenLen = (m.isMobile ? 330 : 864) * m.scale;
        const bottleScale = targetScreenLen / 686;
        const centerScreenX = m.ox + (m.isMobile ? 195 : 735) * m.scale;
        const centerScreenY = m.oy + (m.isMobile ? 470 : 450) * m.scale;

        const zBottle = BODY_R * bottleScale + 30;
        const perspFactor = camZ / (camZ - zBottle);

        let slideOffsetX = 0;
        let bottleVisible = true;
        let pw = 0;

        if (st.switching) {
          const elapsed = (now - st.switchStart) / 1000;
          const offDist = m.vw * 0.5 + 0.8 * targetScreenLen;

          if (elapsed < 0.43) {
            const t = elapsed / 0.43;
            slideOffsetX = -offDist * (t * t * t);
          } else if (elapsed < 0.9) {
            bottleVisible = false;
            if (!st.swappedMid) {
              st.swappedMid = true;
              applyBottleFlavor(st.stateB);
            }
          } else if (elapsed < 1.35) {
            if (!st.swappedMid) {
              st.swappedMid = true;
              applyBottleFlavor(st.stateB);
            }
            const t = (elapsed - 0.9) / 0.45;
            const inv = 1 - t;
            slideOffsetX = offDist * (inv * inv * inv);
          } else {
            // Complete transition
            if (!st.swappedMid) {
              applyBottleFlavor(st.stateB);
            }
            st.switching = false;
            st.stateA = st.stateB;
            st.lastAutoSwitch = now;
            if (texCache) {
              const a = texCache[st.stateA];
              heroUniforms.tA.value = a.t;
              heroUniforms.wA.value = a.w;
              heroUniforms.oA.value = a.o;
              heroUniforms.cwA.value.set(FLAVOURS[st.stateA].wordColor);
              heroUniforms.wordBaselineUv.value = a.wordBaselineUv;
              heroUniforms.wordCapHeightUv.value = a.wordCapHeightUv;
            }
            pw = 0;
          }

          if (st.switching && elapsed >= 0.23 && elapsed <= 1.07) {
            const t = Math.min(1, Math.max(0, (elapsed - 0.23) / 0.84));
            // ease-in-out cubic
            pw = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
          } else if (st.switching && elapsed > 1.07) {
            pw = 1;
          }
        }

        const edgeX = 1.12 - 1.24 * pw;
        syncDomColors(edgeX, st.switching, m.isMobile);
        heroUniforms.pw.value = pw;

        // Convert screen coordinates to world coordinates at z = zBottle
        const baseScreenX = centerScreenX - targetScreenLen / 2 + slideOffsetX;
        const worldX = (baseScreenX - m.vw / 2) / perspFactor;
        const worldY = (m.vh / 2 - centerScreenY) / perspFactor;
        const worldScale = bottleScale / perspFactor;

        bottleRoot.visible = bottleVisible;
        bottleRoot.position.set(worldX, worldY, zBottle);
        bottleRoot.scale.setScalar(worldScale);

        // Scroll & subtle live rotation
        const smoothSc = sc * sc * (3 - 2 * sc);
        bottleRoot.rotation.z = -0.087 * (1 - Math.min(1, smoothSc));
        const idleSpin = prefersReducedMotion ? 0 : (now / 1000) * 0.22;
        bottleRollGroup.rotation.x = 0.55 + sc * Math.PI + idleSpin;

        // Shadow under bottle
        shadowMesh.visible = bottleVisible;
        if (bottleVisible) {
          const shadScreenX = centerScreenX + slideOffsetX + 10 * m.scale;
          const shadScreenY = centerScreenY + 0.95 * BODY_R * bottleScale;
          shadowMesh.position.set(
            (shadScreenX - m.vw / 2) * kz,
            (m.vh / 2 - shadScreenY) * kz,
            -1097
          );
          shadowMesh.scale.set(
            targetScreenLen * 1.05 * kz,
            1.2 * BODY_R * bottleScale * kz,
            1
          );
        }

        renderer.render(scene, camera);
        rafId = requestAnimationFrame(tick);
      };

      rafId = requestAnimationFrame(tick);
    });

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      if (texCache) {
        for (const k of ["rigforge", "pillsync"] as const) {
          texCache[k].t.dispose();
          texCache[k].w.dispose();
          texCache[k].o.dispose();
        }
      }
      labelAlphaA.dispose();
      labelAlphaB.dispose();
      shadowTex.dispose();
      glassGeo.dispose();
      sauceGeo.dispose();
      waxGeo.dispose();
      labelGeo.dispose();
      shadowGeo.dispose();
      heroPlaneGeo.dispose();
      glassMat.dispose();
      sauceMat.dispose();
      waxMat.dispose();
      labelMat.dispose();
      shadowMat.dispose();
      heroShaderMat.dispose();
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
  }, [prefersReducedMotion]);

  // Helper for DOM coordinate positioning inside the 1440x900 / 390x844 frame
  const posX = (x: number) => layout.ox + x * layout.scale;
  const posY = (y: number) => layout.oy + y * layout.scale;
  const s = layout.scale;

  const capHeightToFont = (capPx: number) => capPx * s / 0.735;

  const navItems = [
    { key: "work", id: "projects", label: "WORK", x: 490 },
    { key: "stack", id: "tech", label: "STACK", x: 612 },
    { key: "timeline", id: "milestones", label: "TIMELINE", x: 744 },
    { key: "contact", id: "contact", label: "CONTACT", x: 866 },
  ];

  const initFlavour = FLAVOURS.rigforge;

  return (
    <section
      ref={containerRef}
      id="about"
      aria-labelledby="about-heading"
      className="relative w-full h-[100svh] min-h-[620px] max-h-[1080px] overflow-hidden select-none"
      style={{ backgroundColor: initFlavour.bg }}
    >
      {/* WebGL Scene Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full block z-0"
        aria-hidden="true"
      />

      {/* Fallback if WebGL unavailable */}
      {webglFailed && (
        <div
          className="absolute inset-0 z-0 flex flex-col items-center justify-center px-6 text-center"
          style={{ backgroundColor: activeFlavour.bg, color: activeFlavour.wordColor }}
        >
          <span className="font-display text-[clamp(4rem,16vw,13rem)] leading-none tracking-tight">
            {activeFlavour.word}
          </span>
          <p
            className="font-editorial text-lg max-w-md mt-4"
            style={{ color: activeFlavour.copyColor }}
          >
            {activeFlavour.copyLine1} {activeFlavour.copyLine2}
          </p>
        </div>
      )}

      {/* Initial Veil Fade (0.6s once first frame draws) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-30 bg-[#14120b] transition-opacity duration-600 ${
          isReady ? "opacity-0" : "opacity-100"
        }`}
      />

      {/* Front Interactive DOM Layer */}
      <div className="relative z-10 w-full h-full pointer-events-none">
        {/* Screen-reader accessible heading & summary */}
        <h1 id="about-heading" className="sr-only">
          {PROFILE.name} — {activeFlavour.word}: {activeFlavour.copyLine1}{" "}
          {activeFlavour.copyLine2}
        </h1>

        {/* Logo */}
        <button
          ref={setDomRef("logo")}
          type="button"
          onClick={() => onScrollToSection("about")}
          aria-label="Scroll to top"
          className="pointer-events-auto absolute font-display leading-none tracking-[0.01em] cursor-pointer"
          style={{
            left: `${posX(layout.isMobile ? 20 : 56)}px`,
            top: `${posY(layout.isMobile ? 34 : 58)}px`,
            transform: "translateY(-50%)",
            fontSize: `${capHeightToFont(layout.isMobile ? 20 : 34)}px`,
            color: initFlavour.logoColor,
          }}
        >
          ARIF&amp;CO
        </button>

        {/* Desktop Nav Links */}
        {!layout.isMobile &&
          navItems.map((item) => (
            <button
              key={item.id}
              ref={setDomRef(item.key)}
              type="button"
              onClick={() => onScrollToSection(item.id)}
              className="pointer-events-auto absolute font-display leading-none tracking-[0.02em] cursor-pointer hover:opacity-75 transition-opacity duration-150"
              style={{
                left: `${posX(item.x)}px`,
                top: `${posY(58)}px`,
                transform: "translateY(-50%)",
                fontSize: `${capHeightToFont(17)}px`,
                color: initFlavour.navColor,
              }}
            >
              {item.label}
            </button>
          ))}

        {/* Theme Toggle Pill (Desktop) */}
        {!layout.isMobile && (
          <button
            ref={setDomRef("theme")}
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === "light" ? "Switch lower sections to dark theme" : "Switch lower sections to light theme"
            }
            className="pointer-events-auto absolute rounded-full font-display leading-none tracking-[0.03em] flex items-center justify-center cursor-pointer hover:opacity-85 transition-opacity duration-150"
            style={{
              left: `${posX(1136)}px`,
              top: `${posY(58)}px`,
              width: `${102 * s}px`,
              height: `${48 * s}px`,
              transform: "translateY(-50%)",
              fontSize: `${capHeightToFont(14)}px`,
              color: initFlavour.navColor,
              border: `1.5px solid ${initFlavour.navColor}`,
            }}
          >
            {theme === "light" ? "DARK UI" : "LIGHT UI"}
          </button>
        )}

        {/* Primary Top Pill (RESUME) */}
        <button
          ref={setDomRef("resume")}
          type="button"
          onClick={onOpenResume}
          aria-label="Open printable resume"
          className="pointer-events-auto absolute rounded-full font-display leading-none tracking-[0.02em] flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity duration-150"
          style={{
            left: `${posX(layout.isMobile ? 296 : 1260)}px`,
            top: `${posY(layout.isMobile ? 34 : 58)}px`,
            width: `${(layout.isMobile ? 76 : 124) * s}px`,
            height: `${(layout.isMobile ? 36 : 48) * s}px`,
            transform: "translateY(-50%)",
            fontSize: `${capHeightToFont(layout.isMobile ? 12 : 14)}px`,
            backgroundColor: initFlavour.pillBg,
            color: initFlavour.pillText,
          }}
        >
          RESUME
        </button>

        {/* Invisible Click Target Over Giant Word to Trigger Liquid Wipe */}
        <button
          type="button"
          onClick={handleWordClick}
          aria-label={`Switch featured hero system from ${activeFlavour.word}`}
          title="Click to switch featured system"
          className="pointer-events-auto absolute cursor-pointer bg-transparent focus-visible:outline-2"
          style={{
            left: `${posX(layout.isMobile ? 20 : 120)}px`,
            top: `${posY(layout.isMobile ? 420 : 453)}px`,
            width: `${(layout.isMobile ? 350 : 1209) * s}px`,
            height: `${(layout.isMobile ? 160 : 420) * s}px`,
            transform: "translateY(-50%)",
          }}
        />

        {/* Quick Flavour Indicator & Switcher Pill Bottom-Center/Right */}
        <button
          ref={setDomRef("cta")}
          type="button"
          onClick={() => onSelectProject(activeProject)}
          className="pointer-events-auto absolute rounded-full font-display leading-none tracking-[0.02em] flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity duration-150"
          style={{
            left: `${posX(layout.isMobile ? 20 : 1225)}px`,
            top: `${posY(layout.isMobile ? 760 : 775)}px`,
            width: `${(layout.isMobile ? 140 : 162) * s}px`,
            height: `${(layout.isMobile ? 42 : 52) * s}px`,
            transform: "translateY(-50%)",
            fontSize: `${capHeightToFont(layout.isMobile ? 13 : 15)}px`,
            backgroundColor: initFlavour.pillBg,
            color: initFlavour.pillText,
          }}
        >
          {activeFlavour.ctaLabel}
        </button>

        {/* Secondary Switch/Explore Pill on Mobile & Desktop */}
        <button
          ref={setDomRef("next")}
          type="button"
          onClick={handleWordClick}
          className="pointer-events-auto absolute rounded-full font-display leading-none tracking-[0.02em] flex items-center justify-center cursor-pointer hover:opacity-80 transition-opacity duration-150"
          style={{
            left: `${posX(layout.isMobile ? 172 : 1046)}px`,
            top: `${posY(layout.isMobile ? 760 : 775)}px`,
            width: `${(layout.isMobile ? 140 : 160) * s}px`,
            height: `${(layout.isMobile ? 42 : 52) * s}px`,
            transform: "translateY(-50%)",
            fontSize: `${capHeightToFont(layout.isMobile ? 12 : 14)}px`,
            color: initFlavour.copyColor,
            border: `1.5px solid ${initFlavour.navColor}`,
          }}
        >
          {activeId === "rigforge" ? "NEXT: PILLSYNC" : "NEXT: RIGFORGE"}
        </button>
      </div>
    </section>
  );
}
