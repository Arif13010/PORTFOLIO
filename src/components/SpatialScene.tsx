import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import StaticSpatialFallback from "./StaticSpatialFallback";

export interface SpatialSceneProps {
  theme: "light" | "dark";
  activeSectionIndex: number;
  reducedMotion: boolean;
}

function isWebGLSupported(): boolean {
  if (typeof window === "undefined" || typeof document === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl")
    );
  } catch {
    return false;
  }
}

/**
 * Deterministic pseudo-random helper in [0, 1) so particle distribution
 * stays consistent across renders without allocating arrays of random state.
 */
function seededUnit(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

/**
 * Anchor AI-inspired concentric 3D particle wave & ascending core field,
 * tuned for Paper (#F4F1EA) and Obsidian (#0D0D0C) with #FF4D1F vermilion crests.
 */
function HarmonicParticleField({
  theme,
  lowPower,
  activeSectionIndex,
  reducedMotion,
}: {
  theme: "light" | "dark";
  lowPower: boolean;
  activeSectionIndex: number;
  reducedMotion: boolean;
}) {
  const pointsRef = useRef<THREE.Points>(null);
  const geomRef = useRef<THREE.BufferGeometry>(null);
  const { pointer } = useThree();
  const smoothSectionRef = useRef(activeSectionIndex);

  const ringCount = lowPower ? 24 : 38;
  const baseRingSamples = lowPower ? 18 : 26;
  const coreCount = lowPower ? 180 : 420;
  const ambientCount = lowPower ? 90 : 200;

  const {
    positions,
    baseMeta,
    lightColors,
    darkColors,
    totalCount,
    waveAndCoreCount,
  } = useMemo(() => {
    const coords: number[] = [];
    // Metadata per vertex: [baseX, baseY, baseZ, radius, angle, kind (0=wave, 1=core, 2=ambient)]
    const meta: number[] = [];
    const lCols: number[] = [];
    const dCols: number[] = [];

    const pushColor = (vermilionMix: number, falloff: number) => {
      // Light mode: ink (#262420) -> vermilion (#C2310B)
      const lR = THREE.MathUtils.lerp(0.18, 0.78, vermilionMix) * (1 - falloff * 0.15);
      const lG = THREE.MathUtils.lerp(0.16, 0.2, vermilionMix) * (1 - falloff * 0.15);
      const lB = THREE.MathUtils.lerp(0.14, 0.05, vermilionMix) * (1 - falloff * 0.15);
      lCols.push(lR, lG, lB);

      // Dark mode: bone (#D6D0C4) -> luminous vermilion (#FF5E33)
      const dR = THREE.MathUtils.lerp(0.82, 1.0, vermilionMix);
      const dG = THREE.MathUtils.lerp(0.79, 0.36, vermilionMix);
      const dB = THREE.MathUtils.lerp(0.74, 0.19, vermilionMix);
      dCols.push(dR, dG, dB);
    };

    // 1. Concentric harmonic wave rings (Anchor AI horizon ripple)
    for (let rIdx = 1; rIdx <= ringCount; rIdx++) {
      const r = rIdx * (lowPower ? 0.3 : 0.21);
      const samples = Math.floor(baseRingSamples + rIdx * (lowPower ? 2.1 : 3.2));
      for (let s = 0; s < samples; s++) {
        const angle = (s / samples) * Math.PI * 2 + rIdx * 0.17;
        const x = Math.cos(angle) * r;
        const z = Math.sin(angle) * r;
        const initialY =
          Math.sin(r * 1.45) * 0.28 * Math.exp(-r * 0.12) +
          Math.cos(angle * 3) * 0.06 * Math.min(1, r * 0.25) -
          0.95;

        coords.push(x, initialY, z);
        meta.push(x, initialY, z, r, angle, 0);

        const normR = Math.min(1, r / 7.5);
        const crestAccent = rIdx % 4 === 0 ? 0.85 : Math.max(0, 1 - normR * 1.2) * 0.55;
        pushColor(crestAccent, normR);
      }
    }

    // 2. Ascending central particle plume (Anchor AI vertical core)
    for (let i = 0; i < coreCount; i++) {
      const t = i / coreCount;
      const height = -0.95 + Math.pow(t, 0.82) * 3.1;
      const spread = 0.22 + Math.pow(t, 1.55) * 1.65;
      const angle = i * 2.399963 + seededUnit(i + 1) * 0.45;
      const radialJitter = (0.35 + 0.65 * seededUnit(i + 101)) * spread;
      const x = Math.cos(angle) * radialJitter;
      const z = Math.sin(angle) * radialJitter;

      coords.push(x, height, z);
      meta.push(x, height, z, radialJitter, angle, 1);

      const vermilionMix = 0.45 + 0.55 * (1 - t * 0.55);
      pushColor(vermilionMix, t * 0.3);
    }

    const waveAndCore = coords.length / 3;

    // 3. Sparse outer coordinate dust
    for (let i = 0; i < ambientCount; i++) {
      const r = 6.5 + seededUnit(i + 500) * 11;
      const theta = seededUnit(i + 900) * Math.PI * 2;
      const y = (seededUnit(i + 1300) - 0.35) * 7;
      const x = Math.cos(theta) * r;
      const z = Math.sin(theta) * r - 2.5;

      coords.push(x, y, z);
      meta.push(x, y, z, r, theta, 2);
      pushColor(i % 7 === 0 ? 0.75 : 0.08, 0.6);
    }

    return {
      positions: new Float32Array(coords),
      baseMeta: new Float32Array(meta),
      lightColors: new Float32Array(lCols),
      darkColors: new Float32Array(dCols),
      totalCount: coords.length / 3,
      waveAndCoreCount: waveAndCore,
    };
  }, [ringCount, baseRingSamples, coreCount, ambientCount, lowPower]);

  useFrame((state) => {
    if (!pointsRef.current || !geomRef.current || reducedMotion) return;

    const t = state.clock.getElapsedTime();
    smoothSectionRef.current = THREE.MathUtils.lerp(
      smoothSectionRef.current,
      activeSectionIndex,
      0.04
    );
    const secPhase = smoothSectionRef.current * 0.45;
    const posAttr = geomRef.current.getAttribute("position") as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;

    for (let i = 0; i < waveAndCoreCount; i++) {
      const mIdx = i * 6;
      const pIdx = i * 3;
      const bx = baseMeta[mIdx];
      const by = baseMeta[mIdx + 1];
      const bz = baseMeta[mIdx + 2];
      const r = baseMeta[mIdx + 3];
      const angle = baseMeta[mIdx + 4];
      const kind = baseMeta[mIdx + 5];

      if (kind === 0) {
        // Concentric harmonic ripple
        const wave =
          Math.sin(r * 1.45 - t * 1.15 + secPhase) * 0.28 * Math.exp(-r * 0.12) +
          Math.cos(angle * 3 + t * 0.42) * 0.065 * Math.min(1, r * 0.25);
        arr[pIdx] = bx;
        arr[pIdx + 1] = wave - 0.95;
        arr[pIdx + 2] = bz;
      } else {
        // Swirling core plume
        const spinAngle = angle + t * 0.14;
        const lift = Math.sin(t * 0.8 + r * 2.2) * 0.08;
        arr[pIdx] = Math.cos(spinAngle) * r;
        arr[pIdx + 1] = by + lift;
        arr[pIdx + 2] = Math.sin(spinAngle) * r;
      }
    }

    posAttr.needsUpdate = true;

    pointsRef.current.rotation.y = t * 0.025 + pointer.x * 0.12;
    pointsRef.current.rotation.x = THREE.MathUtils.lerp(
      pointsRef.current.rotation.x,
      pointer.y * 0.06,
      0.04
    );
  });

  const activeColors = theme === "light" ? lightColors : darkColors;
  const colorBuffer = useMemo(() => new Float32Array(activeColors), [totalCount]);

  useEffect(() => {
    if (!geomRef.current) return;
    const colorAttr = geomRef.current.getAttribute("color") as
      | THREE.BufferAttribute
      | undefined;
    if (colorAttr) {
      (colorAttr.array as Float32Array).set(activeColors);
      colorAttr.needsUpdate = true;
    }
  }, [activeColors]);

  return (
    <points ref={pointsRef} key={totalCount} position={[1.1, -0.1, -0.6]}>
      <bufferGeometry ref={geomRef}>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colorBuffer, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={theme === "light" ? 0.055 : 0.058}
        sizeAttenuation
        vertexColors
        transparent
        opacity={theme === "light" ? 0.42 : 0.62}
        depthWrite={false}
      />
    </points>
  );
}

function GentleCameraRig({
  activeSectionIndex,
  reducedMotion,
}: {
  activeSectionIndex: number;
  reducedMotion: boolean;
}) {
  const { camera, pointer } = useThree();
  const targetPos = useRef(new THREE.Vector3(0, 1.55, 6.4));

  useEffect(() => {
    const idx = Math.min(activeSectionIndex, 4);
    targetPos.current.set(idx * 0.12 - 0.2, 1.55 - idx * 0.14, 6.4 - idx * 0.22);
    if (reducedMotion) {
      camera.position.copy(targetPos.current);
      camera.lookAt(0.4, -0.25, 0);
    }
  }, [activeSectionIndex, reducedMotion, camera]);

  useFrame(() => {
    if (reducedMotion) return;
    const destX = targetPos.current.x + pointer.x * 0.35;
    const destY = targetPos.current.y + pointer.y * 0.22;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, destX, 0.04);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, destY, 0.04);
    camera.position.z = THREE.MathUtils.lerp(
      camera.position.z,
      targetPos.current.z,
      0.04
    );
    camera.lookAt(0.4, -0.25, 0);
  });

  return null;
}

/**
 * Lazy-loaded Anchor AI-inspired 3D particle wave canvas with WebGL fallback,
 * context-lost recovery, and low-power device detail scaling.
 */
export default function SpatialScene({
  theme,
  activeSectionIndex,
  reducedMotion,
}: SpatialSceneProps) {
  const isLight = theme === "light";
  const [webglReady, setWebglReady] = useState<boolean>(() => isWebGLSupported());
  const [contextLost, setContextLost] = useState(false);

  const [lowPower, setLowPower] = useState(false);
  useEffect(() => {
    const checkPower = () => {
      const lowCores =
        typeof navigator !== "undefined" &&
        typeof navigator.hardwareConcurrency === "number" &&
        navigator.hardwareConcurrency > 0 &&
        navigator.hardwareConcurrency <= 4;
      const narrow = typeof window !== "undefined" && window.innerWidth < 768;
      setLowPower(lowCores || narrow);
    };
    checkPower();
    window.addEventListener("resize", checkPower, { passive: true });
    return () => window.removeEventListener("resize", checkPower);
  }, []);

  useEffect(() => {
    setWebglReady(isWebGLSupported());
  }, []);

  if (!webglReady || contextLost) {
    return <StaticSpatialFallback isLight={isLight} />;
  }

  return (
    <div
      aria-hidden="true"
      className="no-print fixed inset-0 w-full h-full z-[1] pointer-events-none"
    >
      <Canvas
        aria-hidden="true"
        dpr={lowPower ? [1, 1.5] : [1, 2]}
        camera={{ position: [0, 1.55, 6.4], fov: 46 }}
        gl={{
          antialias: !lowPower,
          alpha: true,
          powerPreference: lowPower ? "low-power" : "high-performance",
        }}
        onCreated={({ gl }) => {
          const dom = gl.domElement;
          const handleLost = (e: Event) => {
            e.preventDefault();
            setContextLost(true);
          };
          dom.addEventListener("webglcontextlost", handleLost, false);
        }}
      >
        <HarmonicParticleField
          theme={theme}
          lowPower={lowPower}
          activeSectionIndex={activeSectionIndex}
          reducedMotion={reducedMotion}
        />
        <GentleCameraRig
          activeSectionIndex={activeSectionIndex}
          reducedMotion={reducedMotion}
        />
      </Canvas>
    </div>
  );
}
