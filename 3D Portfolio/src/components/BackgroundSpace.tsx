import { useRef, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

interface BackgroundSpaceProps {
  theme: "light" | "dark";
}

/** Subtle monochrome architectural coordinate particle field. */
export default function BackgroundSpace({ theme }: BackgroundSpaceProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const { pointer } = useThree();

  const count = 420;
  const [positions, lightColors, darkColors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const lCols = new Float32Array(count * 3);
    const dCols = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const r = 14 + Math.random() * 24;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);

      const isAccent = Math.random() < 0.08;
      if (isAccent) {
        // Subtle international vermilion coordinates
        lCols[i * 3] = 1.0;
        lCols[i * 3 + 1] = 0.3;
        lCols[i * 3 + 2] = 0.12;

        dCols[i * 3] = 1.0;
        dCols[i * 3 + 1] = 0.35;
        dCols[i * 3 + 2] = 0.18;
      } else {
        // Warm charcoal / stone neutrals
        lCols[i * 3] = 0.22;
        lCols[i * 3 + 1] = 0.21;
        lCols[i * 3 + 2] = 0.19;

        dCols[i * 3] = 0.72;
        dCols[i * 3 + 1] = 0.7;
        dCols[i * 3 + 2] = 0.65;
      }
    }
    return [pos, lCols, dCols];
  }, []);

  const activeColors = theme === "light" ? lightColors : darkColors;

  useFrame((state) => {
    if (!pointsRef.current) return;
    const time = state.clock.getElapsedTime();

    pointsRef.current.rotation.y = time * 0.01;
    pointsRef.current.rotation.z = time * 0.004;

    const targetX = pointer.x * 0.35;
    const targetY = pointer.y * 0.35;

    pointsRef.current.position.x = THREE.MathUtils.lerp(
      pointsRef.current.position.x,
      targetX,
      0.04
    );
    pointsRef.current.position.y = THREE.MathUtils.lerp(
      pointsRef.current.position.y,
      targetY,
      0.04
    );
  });

  return (
    <points ref={pointsRef} key={theme}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[activeColors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={theme === "light" ? 0.11 : 0.1}
        sizeAttenuation
        vertexColors
        transparent
        opacity={theme === "light" ? 0.32 : 0.48}
        depthWrite={false}
      />
    </points>
  );
}
