import { useRef, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

interface OrganicBlobProps {
  scrollProgress: number; // 0 to 1
  activeSectionIndex: number;
  zoomActive: boolean;
}

export default function OrganicBlob({
  scrollProgress,
  activeSectionIndex,
  zoomActive,
}: OrganicBlobProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const pointsRef = useRef<THREE.Points>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const pointsMaterialRef = useRef<THREE.ShaderMaterial>(null);
  
  const { pointer, size } = useThree();

  // Define section-based target transformation states
  const sectionTransforms = useMemo(() => [
    {
      position: new THREE.Vector3(0, 0.2, 0),
      scale: 1.8,
      distortion: 0.15,
      frequency: 1.2,
      colorA: new THREE.Color("#007aff"), // Apple standard blue
      colorB: new THREE.Color("#5856d6"), // Purple
    },
    {
      position: new THREE.Vector3(-1.3, 0.0, 0), // Shift left for project info
      scale: 1.3,
      distortion: 0.25, // More energetic morphing
      frequency: 1.8,
      colorA: new THREE.Color("#ff2d55"), // Rose/pink
      colorB: new THREE.Color("#af52de"), // Violet
    },
    {
      position: new THREE.Vector3(1.3, -0.2, 0), // Shift right for tech stack
      scale: 1.5,
      distortion: 0.1, // Subtle, sharp technical state
      frequency: 2.2,
      colorA: new THREE.Color("#34c759"), // Green
      colorB: new THREE.Color("#00c7be"), // Teal
    },
    {
      position: new THREE.Vector3(0, 0.3, -0.5), // Center, deep
      scale: 1.4,
      distortion: 0.08, // Serene, peaceful
      frequency: 0.9,
      colorA: new THREE.Color("#007aff"), // Blue
      colorB: new THREE.Color("#ff9500"), // Orange highlight
    },
  ], []);

  // Custom Shader for the Outer Holographic Glass Blob
  const vertexShader = `
    uniform float uTime;
    uniform float uDistortion;
    uniform float uFrequency;
    
    varying vec3 vNormal;
    varying vec3 vPosition;
    varying vec3 vViewPosition;
    varying vec2 vUv;

    // A fast procedural displacement based on trigonometric harmonics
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

    varying vec3 vNormal;
    varying vec3 vPosition;
    varying vec3 vViewPosition;
    varying vec2 vUv;

    void main() {
      // Normalize view direction
      vec3 viewDir = normalize(vViewPosition);
      
      // Calculate Fresnel edge-glow
      float fresnel = pow(1.0 - max(dot(vNormal, viewDir), 0.0), 3.0);
      
      // Compute dual gradient background color based on normal directions
      vec3 baseColor = mix(uColorA, uColorB, vNormal.y * 0.5 + 0.5);
      
      // High-frequency holographic glass highlight
      float specular = pow(max(dot(reflect(-viewDir, vNormal), vec3(0.0, 1.0, 0.0)), 0.0), 16.0);
      
      // Soft ambient pulse
      float pulse = sin(uTime * 1.5) * 0.05 + 0.95;
      
      // Construct final color
      vec3 finalColor = baseColor * pulse + vec3(1.0, 1.0, 1.0) * specular * 0.4;
      
      // Add neon glow border
      finalColor += mix(uColorA, uColorB, 0.5) * fresnel * 1.6;
      
      // Subtle procedural scanlines for sci-fi look
      float scanline = sin(vPosition.y * 25.0 + uTime * 3.0) * 0.02;
      finalColor += vec3(scanline);

      gl_FragColor = vec4(finalColor, uOpacity);
    }
  `;

  // Custom Shader for the Inner Particle/Core Star points
  const pointsVertexShader = `
    uniform float uTime;
    uniform float uDistortion;
    uniform float uFrequency;
    varying vec3 vPosition;

    float displace(vec3 p) {
      float d = sin(p.x * uFrequency + uTime) * cos(p.y * uFrequency + uTime) * sin(p.z * uFrequency + uTime);
      return d * uDistortion * 1.1; // Slightly wider displacement
    }

    void main() {
      float disp = displace(position);
      vec3 displacedPosition = position + normal * disp;
      vPosition = displacedPosition;
      
      vec4 mvPosition = modelViewMatrix * vec4(displacedPosition, 1.0);
      gl_Position = projectionMatrix * mvPosition;
      
      // Size attenuation
      gl_PointSize = (12.0 / -mvPosition.z) * (1.0 + 0.3 * sin(uTime * 3.0 + position.y * 2.0));
    }
  `;

  const pointsFragmentShader = `
    uniform vec3 uColorA;
    uniform vec3 uColorB;
    uniform float uTime;
    varying vec3 vPosition;

    void main() {
      // Circular point design
      float dist = length(gl_PointCoord - vec2(0.5));
      if (dist > 0.5) discard;
      
      // Soft fading glow edges
      float alpha = smoothstep(0.5, 0.1, dist) * 0.7;
      
      vec3 color = mix(uColorA, uColorB, vPosition.y * 0.5 + 0.5);
      
      // Sparkle pulse over time
      float pulse = sin(uTime * 4.0 + vPosition.x * 3.0) * 0.2 + 0.8;
      
      gl_FragColor = vec4(color * pulse, alpha);
    }
  `;

  // Uniform declarations for shader compilation
  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uDistortion: { value: 0.15 },
    uFrequency: { value: 1.2 },
    uColorA: { value: new THREE.Color("#007aff") },
    uColorB: { value: new THREE.Color("#5856d6") },
    uOpacity: { value: 0.82 },
  }), []);

  const pointsUniforms = useMemo(() => ({
    uTime: { value: 0 },
    uDistortion: { value: 0.15 },
    uFrequency: { value: 1.2 },
    uColorA: { value: new THREE.Color("#007aff") },
    uColorB: { value: new THREE.Color("#5856d6") },
  }), []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    // 1. Update general uniforms
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = time;
    }
    if (pointsMaterialRef.current) {
      pointsMaterialRef.current.uniforms.uTime.value = time;
    }

    // Determine current fractional position in sections for smooth intermediate morphing
    // We can calculate this by interpolating targets based on activeSectionIndex
    const currentTransform = sectionTransforms[activeSectionIndex] || sectionTransforms[0];
    
    // Adapt target positions for mobile view (center them if screen width is narrow)
    const isMobile = size.width < 768;
    const targetPosition = currentTransform.position.clone();
    let targetScale = currentTransform.scale;

    if (isMobile) {
      // Center the blob on mobile so it doesn't clip off-screen
      targetPosition.x = 0;
      targetPosition.y = 0.4; // Shift up slightly for layout
      targetScale = currentTransform.scale * 0.7; // Scale down on mobile
    }

    // 2. Perform smooth lerping to targets
    if (meshRef.current && pointsRef.current) {
      // Position lerp
      meshRef.current.position.lerp(targetPosition, 0.08);
      pointsRef.current.position.copy(meshRef.current.position);

      // Scale lerp
      const scaleLerpFactor = THREE.MathUtils.lerp(meshRef.current.scale.x, targetScale, 0.08);
      meshRef.current.scale.set(scaleLerpFactor, scaleLerpFactor, scaleLerpFactor);
      pointsRef.current.scale.copy(meshRef.current.scale);

      // Subtle base rotation
      meshRef.current.rotation.y = time * 0.12;
      meshRef.current.rotation.x = time * 0.05;
      pointsRef.current.rotation.y = time * 0.18; // Rotating inner core slightly faster
      pointsRef.current.rotation.x = -time * 0.08;

      // 3. Cursor tilting when NOT zoomed into an interactive hotspot node
      if (!zoomActive) {
        const tiltX = pointer.y * 0.3; // tilt up/down
        const tiltY = pointer.x * 0.3; // tilt left/right
        
        meshRef.current.rotation.x += tiltX;
        meshRef.current.rotation.y += tiltY;
        pointsRef.current.rotation.x += tiltX;
        pointsRef.current.rotation.y += tiltY;
      }
    }

    // 4. Interpolate shader uniforms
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
      
      // Fade outer shell slightly when zooming to nodes to make content stand out
      materialRef.current.uniforms.uOpacity.value = THREE.MathUtils.lerp(
        materialRef.current.uniforms.uOpacity.value,
        zoomActive ? 0.3 : 0.82,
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
      pointsMaterialRef.current.uniforms.uColorA.value.lerp(currentTransform.colorA, 0.08);
      pointsMaterialRef.current.uniforms.uColorB.value.lerp(currentTransform.colorB, 0.08);
    }
  });

  return (
    <group>
      {/* Outer Holographic Glass Shell */}
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1, 64]} />
        <shaderMaterial
          ref={materialRef}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          uniforms={uniforms}
          transparent={true}
          depthWrite={true}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Inner Glowing Star Particle Core */}
      <points ref={pointsRef}>
        <icosahedronGeometry args={[0.9, 32]} />
        <shaderMaterial
          ref={pointsMaterialRef}
          vertexShader={pointsVertexShader}
          fragmentShader={pointsFragmentShader}
          uniforms={pointsUniforms}
          transparent={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}
