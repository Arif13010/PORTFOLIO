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

function CoordinateStarField({
  theme,
  starCount,
  reducedMotion,
}: {
  theme: "light" | "dark";
  starCount: number;
  reducedMotion: boolean;
}) {
  const pointsRef = useRef<THREE.Points>(null);
  const { pointer } = useThree();

  const [positions, lightColors, darkColors] = useMemo(() => {
    const pos = new Float32Array(starCount * 3);
    const lCols = new Float32Array(starCount * 3);
    const dCols = new Float32Array(starCount * 3);

    for (let i = 0; i < starCount; i++) {
      const r = 15 + ((i * 37) % 24);
      const theta = ((i * 137.5) * Math.PI) / 180;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / starCount);

      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);

      const isAccent = i % 13 === 0;
      if (isAccent) {
        lCols[i * 3] = 0.76;
        lCols[i * 3 + 1] = 0.19;
        lCols[i * 3 + 2] = 0.04;

        dCols[i * 3] = 1.0;
        dCols[i * 3 + 1] = 0.45;
        dCols[i * 3 + 2] = 0.3;
      } else {
        lCols[i * 3] = 0.32;
        lCols[i * 3 + 1] = 0.3;
        lCols[i * 3 + 2] = 0.27;

        dCols[i * 3] = 0.72;
        dCols[i * 3 + 1] = 0.7;
        dCols[i * 3 + 2] = 0.65;
      }
    }
    return [pos, lCols, dCols];
  }, [starCount]);

  useFrame((state) => {
    if (!pointsRef.current || reducedMotion) return;
    const t = state.clock.getElapsedTime();
    pointsRef.current.rotation.y = t * 0.008;
    pointsRef.current.position.x = THREE.MathUtils.lerp(
      pointsRef.current.position.x,
      pointer.x * 0.25,
      0.03
    );
    pointsRef.current.position.y = THREE.MathUtils.lerp(
      pointsRef.current.position.y,
      pointer.y * 0.25,
      0.03
    );
  });

  const activeColors = theme === "light" ? lightColors : darkColors;

  return (
    <points ref={pointsRef} key={`${theme}-${starCount}`}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[activeColors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={theme === "light" ? 0.095 : 0.09}
        sizeAttenuation
        vertexColors
        transparent
        opacity={theme === "light" ? 0.28 : 0.42}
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
  const targetPos = useRef(new THREE.Vector3(0, 0, 5.5));

  useEffect(() => {
    const zDepth = 5.5 - Math.min(activeSectionIndex, 4) * 0.12;
    targetPos.current.set(0, activeSectionIndex * 0.05, zDepth);
    if (reducedMotion) {
      camera.position.copy(targetPos.current);
      camera.lookAt(0, 0, 0);
    }
  }, [activeSectionIndex, reducedMotion, camera]);

  useFrame(() => {
    if (reducedMotion) return;
    const destX = targetPos.current.x + pointer.x * 0.2;
    const destY = targetPos.current.y + pointer.y * 0.16;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, destX, 0.04);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, destY, 0.04);
    camera.position.z = THREE.MathUtils.lerp(
      camera.position.z,
      targetPos.current.z,
      0.04
    );
    camera.lookAt(0, 0, 0);
  });

  return null;
}

/**
 * Lazy-loaded subtle atmospheric coordinate canvas with WebGL fallback,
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
        camera={{ position: [0, 0, 5.5], fov: 45 }}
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
        <CoordinateStarField
          theme={theme}
          starCount={lowPower ? 140 : 320}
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
