import { useRef, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

interface OrganicBlobProps {
  scrollProgress: number;
  activeSectionIndex: number;
  zoomActive: boolean;
  theme: "light" | "dark";
}

/** Parametric architectural wireframe sculpture replacing decorative gradient blobs. */
export default function OrganicBlob({
  scrollProgress,
  activeSectionIndex,
  zoomActive,
  theme,
}: OrganicBlobProps) {
  const groupRef = useRef<THREE.Group>(null);
  const latticeRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const ringOuterRef = useRef<THREE.Mesh>(null);
  const ringInnerRef = useRef<THREE.Mesh>(null);
  const pointsRef = useRef<THREE.Points>(null);

  const { pointer, size } = useThree();

  const sectionTransforms = useMemo(
    () => [
      {
        // Index / Hero (anchored cleanly right-of-headline)
        position: new THREE.Vector3(1.85, 0.05, -0.3),
        scale: 1.42,
        tiltX: 0.25,
        spinSpeed: 0.14,
      },
      {
        // Work Index
        position: new THREE.Vector3(2.15, 0.15, -0.65),
        scale: 1.2,
        tiltX: 0.52,
        spinSpeed: 0.22,
      },
      {
        // Capabilities
        position: new THREE.Vector3(-1.9, -0.1, -0.55),
        scale: 1.24,
        tiltX: -0.35,
        spinSpeed: 0.18,
      },
      {
        // Timeline
        position: new THREE.Vector3(1.85, -0.1, -0.5),
        scale: 1.18,
        tiltX: 0.3,
        spinSpeed: 0.12,
      },
      {
        // Contact
        position: new THREE.Vector3(1.55, 0.02, -0.6),
        scale: 1.26,
        tiltX: 0.12,
        spinSpeed: 0.1,
      },
    ],
    []
  );

  // Sparse vertex cloud on an architectural icosahedron
  const cloudGeometry = useMemo(() => {
    const ico = new THREE.IcosahedronGeometry(1.12, 2);
    return ico;
  }, []);

  const isLight = theme === "light";
  const inkHex = isLight ? "#111110" : "#F4F1EA";
  const mutedHex = isLight ? "#676259" : "#8E887E";
  const accentHex = "#FF4D1F";

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    const targetConfig =
      sectionTransforms[activeSectionIndex] || sectionTransforms[0];
    const isMobile = size.width < 768;

    const targetPos = targetConfig.position.clone();
    if (isMobile) {
      targetPos.x = 0;
      targetPos.y = 0.55;
      targetPos.z = -1.1;
    }

    if (groupRef.current) {
      groupRef.current.position.lerp(targetPos, 0.06);
      const baseScale = isMobile
        ? targetConfig.scale * 0.68
        : targetConfig.scale;
      const goalScale = zoomActive ? baseScale * 0.5 : baseScale;
      const nextScale = THREE.MathUtils.lerp(
        groupRef.current.scale.x,
        goalScale,
        0.06
      );
      groupRef.current.scale.setScalar(nextScale);

      const pointerTiltX = pointer.y * 0.25 + targetConfig.tiltX;
      const pointerTiltY = pointer.x * 0.32 + scrollProgress * Math.PI * 0.65;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        pointerTiltX,
        0.05
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointerTiltY,
        0.05
      );
    }

    if (latticeRef.current) {
      latticeRef.current.rotation.y = time * targetConfig.spinSpeed;
      latticeRef.current.rotation.z = Math.sin(time * 0.35) * 0.14;
    }

    if (innerRef.current) {
      innerRef.current.rotation.y = -time * (targetConfig.spinSpeed * 1.35);
      innerRef.current.rotation.x = time * 0.11;
    }

    if (ringOuterRef.current) {
      ringOuterRef.current.rotation.z = time * 0.09;
    }

    if (ringInnerRef.current) {
      ringInnerRef.current.rotation.z = -time * 0.14;
    }

    if (pointsRef.current) {
      pointsRef.current.rotation.y = time * targetConfig.spinSpeed;
      pointsRef.current.rotation.z = Math.sin(time * 0.35) * 0.14;
    }
  });

  return (
    <group ref={groupRef} position={[1.85, 0.05, -0.3]}>
      {/* Primary architectural wireframe lattice */}
      <mesh ref={latticeRef}>
        <icosahedronGeometry args={[1.08, 2]} />
        <meshBasicMaterial
          color={inkHex}
          wireframe
          transparent
          opacity={isLight ? 0.16 : 0.2}
        />
      </mesh>

      {/* Inner faceted octahedron core */}
      <mesh ref={innerRef} scale={0.58}>
        <octahedronGeometry args={[1, 1]} />
        <meshBasicMaterial
          color={mutedHex}
          wireframe
          transparent
          opacity={isLight ? 0.28 : 0.32}
        />
      </mesh>

      {/* Vertex intersection dots */}
      <points ref={pointsRef} geometry={cloudGeometry}>
        <pointsMaterial
          color={inkHex}
          size={isLight ? 0.026 : 0.024}
          sizeAttenuation
          transparent
          opacity={isLight ? 0.45 : 0.55}
        />
      </points>

      {/* Primary Vermilion CAD Axis Ring */}
      <mesh ref={ringOuterRef} rotation={[Math.PI / 2.2, 0.25, 0]}>
        <torusGeometry args={[1.48, 0.0055, 12, 128]} />
        <meshBasicMaterial
          color={accentHex}
          transparent
          opacity={isLight ? 0.55 : 0.72}
        />
      </mesh>

      {/* Secondary Orthogonal Ring */}
      <mesh ref={ringInnerRef} rotation={[-Math.PI / 3.1, -0.4, 0.2]}>
        <torusGeometry args={[1.28, 0.004, 12, 96]} />
        <meshBasicMaterial
          color={inkHex}
          transparent
          opacity={isLight ? 0.18 : 0.24}
        />
      </mesh>
    </group>
  );
}
