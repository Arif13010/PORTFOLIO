import { useRef, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

export default function BackgroundSpace() {
  const pointsRef = useRef<THREE.Points>(null);
  const { pointer } = useThree();

  const count = 1200;
  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const cols = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      // Generate stars distributed in a shell far away from the camera
      const r = 25 + Math.random() * 25; // radius between 25 and 50
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);

      // Distribute star colors (futuristic blues, purples, and crisp whites)
      const colorRand = Math.random();
      if (colorRand < 0.25) {
        // Soft electric blue
        cols[i * 3] = 0.4;
        cols[i * 3 + 1] = 0.8;
        cols[i * 3 + 2] = 1.0;
      } else if (colorRand < 0.45) {
        // Soft lavender/purple
        cols[i * 3] = 0.8;
        cols[i * 3 + 1] = 0.5;
        cols[i * 3 + 2] = 1.0;
      } else {
        // High-purity white stars
        cols[i * 3] = 0.95;
        cols[i * 3 + 1] = 0.95;
        cols[i * 3 + 2] = 1.0;
      }
    }
    return [pos, cols];
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;

    const time = state.clock.getElapsedTime();

    // Constant slow orbital rotation
    pointsRef.current.rotation.y = time * 0.012;
    pointsRef.current.rotation.z = time * 0.004;

    // Soft cursor parallax tracking (tilting the background stars)
    const targetX = pointer.x * 0.4;
    const targetY = pointer.y * 0.4;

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
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.12}
        sizeAttenuation={true}
        vertexColors={true}
        transparent={true}
        opacity={0.8}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}
