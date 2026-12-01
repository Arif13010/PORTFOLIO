import { useRef, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

interface BackgroundSpaceProps {
  theme: "light" | "dark";
}

export default function BackgroundSpace({ theme }: BackgroundSpaceProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const { pointer } = useThree();

  const count = 900;
  const [positions, lightColors, darkColors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const lCols = new Float32Array(count * 3);
    const dCols = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const r = 18 + Math.random() * 26;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);

      const colorRand = Math.random();
      if (colorRand < 0.35) {
        // Vibrant sky/cobalt
        lCols[i * 3] = 0.05;
        lCols[i * 3 + 1] = 0.52;
        lCols[i * 3 + 2] = 0.92;

        dCols[i * 3] = 0.35;
        dCols[i * 3 + 1] = 0.82;
        dCols[i * 3 + 2] = 1.0;
      } else if (colorRand < 0.65) {
        // Indigo / violet
        lCols[i * 3] = 0.42;
        lCols[i * 3 + 1] = 0.28;
        lCols[i * 3 + 2] = 0.92;

        dCols[i * 3] = 0.72;
        dCols[i * 3 + 1] = 0.52;
        dCols[i * 3 + 2] = 1.0;
      } else if (colorRand < 0.85) {
        // Emerald mint accent
        lCols[i * 3] = 0.06;
        lCols[i * 3 + 1] = 0.68;
        lCols[i * 3 + 2] = 0.48;

        dCols[i * 3] = 0.25;
        dCols[i * 3 + 1] = 0.92;
        dCols[i * 3 + 2] = 0.7;
      } else {
        // Crisp slate/white
        lCols[i * 3] = 0.52;
        lCols[i * 3 + 1] = 0.62;
        lCols[i * 3 + 2] = 0.78;

        dCols[i * 3] = 0.95;
        dCols[i * 3 + 1] = 0.97;
        dCols[i * 3 + 2] = 1.0;
      }
    }
    return [pos, lCols, dCols];
  }, []);

  const activeColors = theme === "light" ? lightColors : darkColors;

  useFrame((state) => {
    if (!pointsRef.current) return;
    const time = state.clock.getElapsedTime();

    pointsRef.current.rotation.y = time * 0.015;
    pointsRef.current.rotation.z = time * 0.005;

    const targetX = pointer.x * 0.45;
    const targetY = pointer.y * 0.45;

    pointsRef.current.position.x = THREE.MathUtils.lerp(
      pointsRef.current.position.x,
      targetX,
      0.05
    );
    pointsRef.current.position.y = THREE.MathUtils.lerp(
      pointsRef.current.position.y,
      targetY,
      0.05
    );
  });

  return (
    <points ref={pointsRef} key={theme}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[activeColors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={theme === "light" ? 0.14 : 0.13}
        sizeAttenuation={true}
        vertexColors={true}
        transparent={true}
        opacity={theme === "light" ? 0.55 : 0.85}
        blending={theme === "light" ? THREE.NormalBlending : THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}
