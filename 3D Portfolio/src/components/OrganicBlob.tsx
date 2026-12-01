import { useRef, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

interface OrganicBlobProps {
  scrollProgress: number;
  activeSectionIndex: number;
  zoomActive: boolean;
  theme: "light" | "dark";
}

export default function OrganicBlob({
  activeSectionIndex,
  zoomActive,
  theme,
}: OrganicBlobProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const pointsRef = useRef<THREE.Points>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const pointsMaterialRef = useRef<THREE.ShaderMaterial>(null);

  const { pointer, size } = useThree();

  const sectionTransforms = useMemo(
    () => [
      {
        // Overview / Hero
        position: new THREE.Vector3(1.75, 0.12, -0.35),
        scale: 1.48,
        distortion: 0.13,
        frequency: 1.25,
        colorA: new THREE.Color("#0ea5e9"),
        colorB: new THREE.Color("#6366f1"),
      },
      {
        // Projects
        position: new THREE.Vector3(1.35, 0.05, -0.45),
        scale: 1.22,
        distortion: 0.2,
        frequency: 1.75,
        colorA: new THREE.Color("#4f46e5"),
        colorB: new THREE.Color("#a855f7"),
      },
      {
        // Stack
        position: new THREE.Vector3(-1.55, -0.1, -0.45),
        scale: 1.32,
        distortion: 0.1,
        frequency: 2.0,
        colorA: new THREE.Color("#10b981"),
        colorB: new THREE.Color("#0ea5e9"),
      },
      {
        // Background & Milestones
        position: new THREE.Vector3(1.55, -0.05, -0.5),
        scale: 1.25,
        distortion: 0.12,
        frequency: 1.45,
        colorA: new THREE.Color("#3b82f6"),
        colorB: new THREE.Color("#14b8a6"),
      },
      {
        // Contact
        position: new THREE.Vector3(1.25, 0.08, -0.55),
        scale: 1.3,
        distortion: 0.08,
        frequency: 0.95,
        colorA: new THREE.Color("#6366f1"),
        colorB: new THREE.Color("#0ea5e9"),
      },
    ],
    []
  );

  const vertexShader = `
    uniform float uTime;
    uniform float uDistortion;
    uniform float uFrequency;

    varying vec3 vNormal;
    varying vec3 vPosition;
    varying vec3 vViewPosition;
    varying vec2 vUv;

    float displace(vec3 p) {
      float d = sin(p.x * uFrequency + uTime) * cos(p.y * uFrequency + uTime) * sin(p.z * uFrequency + uTime);
      d += 0.5 * sin(p.x * uFrequency * 2.1 + uTime * 1.5) * cos(p.y * uFrequency * 1.8 + uTime * 1.2) * sin(p.z * uFrequency * 2.3 + uTime * 1.6);
      d += 0.25 * sin(p.x * uFrequency * 4.0 + uTime * 2.0) * cos(p.y * uFrequency * 4.2 + uTime * 2.2);
      return d * uDistortion;
    }

    void main() {
      vNormal = normalize(normalMatrix * normal);
      vUv = uv;

      float disp = displace(position);
      vec3 displacedPosition = position + normal * disp;

      vPosition = displacedPosition;

      vec4 mvPosition = modelViewMatrix * vec4(displacedPosition, 1.0);
      vViewPosition = -mvPosition.xyz;

      gl_Position = projectionMatrix * mvPosition;
    }
  `;

  const fragmentShader = `
    uniform vec3 uColorA;
    uniform vec3 uColorB;
    uniform float uTime;
    uniform float uOpacity;
    uniform float uIsLight;

    varying vec3 vNormal;
    varying vec3 vPosition;
    varying vec3 vViewPosition;
    varying vec2 vUv;

    void main() {
      vec3 viewDir = normalize(vViewPosition);
      float ndotv = max(dot(normalize(vNormal), viewDir), 0.0);
      float fresnel = pow(1.0 - ndotv, 2.6);

      // Iridescent prism shift for vibrant studio crystal look
      vec3 prism = vec3(
        0.5 + 0.5 * sin(uTime * 0.7 + vNormal.x * 2.4),
        0.5 + 0.5 * sin(uTime * 0.7 + vNormal.y * 2.4 + 2.09),
        0.5 + 0.5 * sin(uTime * 0.7 + vNormal.z * 2.4 + 4.18)
      );

      vec3 baseColor = mix(uColorA, uColorB, vNormal.y * 0.5 + 0.5);
      baseColor = mix(baseColor, prism, 0.28);

      float specular = pow(max(dot(reflect(-viewDir, normalize(vNormal)), vec3(0.3, 0.9, 0.4)), 0.0), 22.0);
      float pulse = sin(uTime * 1.5) * 0.04 + 0.96;

      vec3 finalColor = baseColor * pulse + vec3(1.0) * specular * 0.65;
      finalColor += mix(uColorA, uColorB, 0.5) * fresnel * (uIsLight > 0.5 ? 0.9 : 1.5);

      // Subtle pearlescent sheen in light mode
      finalColor = mix(finalColor, vec3(0.96, 0.98, 1.0), uIsLight * ndotv * 0.32);

      gl_FragColor = vec4(finalColor, uOpacity);
    }
  `;

  const pointsVertexShader = `
    uniform float uTime;
    uniform float uDistortion;
    uniform float uFrequency;
    varying vec3 vPosition;

    float displace(vec3 p) {
      float d = sin(p.x * uFrequency + uTime) * cos(p.y * uFrequency + uTime) * sin(p.z * uFrequency + uTime);
      return d * uDistortion * 1.08;
    }

    void main() {
      float disp = displace(position);
      vec3 displacedPosition = position + normal * disp;
      vPosition = displacedPosition;

      vec4 mvPosition = modelViewMatrix * vec4(displacedPosition, 1.0);
      gl_Position = projectionMatrix * mvPosition;

      gl_PointSize = (11.0 / -mvPosition.z) * (1.0 + 0.25 * sin(uTime * 3.0 + position.y * 2.0));
    }
  `;

  const pointsFragmentShader = `
    uniform vec3 uColorA;
    uniform vec3 uColorB;
    uniform float uTime;
    varying vec3 vPosition;

    void main() {
      float dist = length(gl_PointCoord - vec2(0.5));
      if (dist > 0.5) discard;

      float alpha = smoothstep(0.5, 0.1, dist) * 0.78;
      vec3 color = mix(uColorA, uColorB, vPosition.y * 0.5 + 0.5);
      float pulse = sin(uTime * 3.5 + vPosition.x * 3.0) * 0.18 + 0.82;

      gl_FragColor = vec4(color * pulse, alpha);
    }
  `;

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uDistortion: { value: 0.13 },
      uFrequency: { value: 1.25 },
      uColorA: { value: new THREE.Color("#0ea5e9") },
      uColorB: { value: new THREE.Color("#6366f1") },
      uOpacity: { value: 0.55 },
      uIsLight: { value: 1.0 },
    }),
    []
  );

  const pointsUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uDistortion: { value: 0.13 },
      uFrequency: { value: 1.25 },
      uColorA: { value: new THREE.Color("#0ea5e9") },
      uColorB: { value: new THREE.Color("#6366f1") },
    }),
    []
  );

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    const isLight = theme === "light";

    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = time;
      materialRef.current.uniforms.uIsLight.value = THREE.MathUtils.lerp(
        materialRef.current.uniforms.uIsLight.value,
        isLight ? 1.0 : 0.0,
        0.1
      );
    }
    if (pointsMaterialRef.current) {
      pointsMaterialRef.current.uniforms.uTime.value = time;
    }

    const currentTransform =
      sectionTransforms[activeSectionIndex] || sectionTransforms[0];

    const isMobile = size.width < 768;
    const targetPosition = currentTransform.position.clone();
    let targetScale = currentTransform.scale;

    if (isMobile) {
      targetPosition.x = 0;
      targetPosition.y = 0.55;
      targetScale = currentTransform.scale * 0.62;
    }

    if (meshRef.current && pointsRef.current && wireRef.current && ringRef.current) {
      meshRef.current.position.lerp(targetPosition, 0.08);
      pointsRef.current.position.copy(meshRef.current.position);
      wireRef.current.position.copy(meshRef.current.position);
      ringRef.current.position.copy(meshRef.current.position);

      const scaleLerpFactor = THREE.MathUtils.lerp(
        meshRef.current.scale.x,
        targetScale,
        0.08
      );
      meshRef.current.scale.setScalar(scaleLerpFactor);
      pointsRef.current.scale.setScalar(scaleLerpFactor * 0.92);
      wireRef.current.scale.setScalar(scaleLerpFactor * 1.14);
      ringRef.current.scale.setScalar(scaleLerpFactor * 1.38);

      meshRef.current.rotation.y = time * 0.14;
      meshRef.current.rotation.x = time * 0.06;
      pointsRef.current.rotation.y = time * 0.2;
      pointsRef.current.rotation.x = -time * 0.08;
      wireRef.current.rotation.y = -time * 0.08;
      wireRef.current.rotation.z = time * 0.05;

      ringRef.current.rotation.x = Math.PI * 0.38 + Math.sin(time * 0.4) * 0.12;
      ringRef.current.rotation.y = time * 0.22;

      if (!zoomActive) {
        const tiltX = pointer.y * 0.28;
        const tiltY = pointer.x * 0.28;

        meshRef.current.rotation.x += tiltX;
        meshRef.current.rotation.y += tiltY;
        pointsRef.current.rotation.x += tiltX;
        pointsRef.current.rotation.y += tiltY;
        wireRef.current.rotation.x += tiltX * 0.7;
        wireRef.current.rotation.y += tiltY * 0.7;
      }
    }

    if (materialRef.current) {
      materialRef.current.uniforms.uDistortion.value = THREE.MathUtils.lerp(
        materialRef.current.uniforms.uDistortion.value,
        currentTransform.distortion,
        0.08
      );
      materialRef.current.uniforms.uFrequency.value = THREE.MathUtils.lerp(
        materialRef.current.uniforms.uFrequency.value,
        currentTransform.frequency,
        0.08
      );
      materialRef.current.uniforms.uColorA.value.lerp(currentTransform.colorA, 0.08);
      materialRef.current.uniforms.uColorB.value.lerp(currentTransform.colorB, 0.08);

      const baseOpacity = isLight ? 0.44 : 0.62;
      materialRef.current.uniforms.uOpacity.value = THREE.MathUtils.lerp(
        materialRef.current.uniforms.uOpacity.value,
        zoomActive ? 0.18 : baseOpacity,
        0.08
      );
    }

    if (pointsMaterialRef.current) {
      pointsMaterialRef.current.uniforms.uDistortion.value = THREE.MathUtils.lerp(
        pointsMaterialRef.current.uniforms.uDistortion.value,
        currentTransform.distortion,
        0.08
      );
      pointsMaterialRef.current.uniforms.uFrequency.value = THREE.MathUtils.lerp(
        pointsMaterialRef.current.uniforms.uFrequency.value,
        currentTransform.frequency,
        0.08
      );
      pointsMaterialRef.current.uniforms.uColorA.value.lerp(
        currentTransform.colorA,
        0.08
      );
      pointsMaterialRef.current.uniforms.uColorB.value.lerp(
        currentTransform.colorB,
        0.08
      );
    }
  });

  const accentHex =
    activeSectionIndex === 2
      ? "#10b981"
      : activeSectionIndex === 1
      ? "#7c3aed"
      : "#0ea5e9";

  return (
    <group>
      {/* Outer Holographic Crystal Shell */}
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1, 64]} />
        <shaderMaterial
          ref={materialRef}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          uniforms={uniforms}
          transparent={true}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Architectural Geodesic Wireframe Cage */}
      <mesh ref={wireRef}>
        <icosahedronGeometry args={[1, 2]} />
        <meshBasicMaterial
          color={accentHex}
          wireframe={true}
          transparent={true}
          opacity={theme === "light" ? 0.18 : 0.2}
        />
      </mesh>

      {/* Orbital Gyroscope Ring */}
      <mesh ref={ringRef}>
        <torusGeometry args={[1, 0.012, 16, 100]} />
        <meshBasicMaterial
          color={accentHex}
          transparent={true}
          opacity={theme === "light" ? 0.35 : 0.45}
        />
      </mesh>

      {/* Inner Particle Core */}
      <points ref={pointsRef} key={`pts-${theme}`}>
        <icosahedronGeometry args={[0.92, 28]} />
        <shaderMaterial
          ref={pointsMaterialRef}
          vertexShader={pointsVertexShader}
          fragmentShader={pointsFragmentShader}
          uniforms={pointsUniforms}
          transparent={true}
          depthWrite={false}
          blending={theme === "light" ? THREE.NormalBlending : THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}
