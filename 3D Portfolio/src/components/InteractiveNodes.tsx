import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { Project } from "../types";
import { PROJECTS } from "../data";

interface InteractiveNodesProps {
  activeSectionIndex: number;
  onNodeSelect: (project: Project) => void;
  selectedProject: Project | null;
  theme: "light" | "dark";
}

/** Crisp architectural reticle waypoints visible in the Work section. */
export default function InteractiveNodes({
  activeSectionIndex,
  onNodeSelect,
  selectedProject,
  theme,
}: InteractiveNodesProps) {
  const isVisible = activeSectionIndex === 1;

  return (
    <group>
      {PROJECTS.map((project, idx) => (
        <NodeItem
          key={project.id}
          project={project}
          index={idx}
          isVisible={isVisible}
          onSelect={onNodeSelect}
          isSelected={selectedProject?.id === project.id}
          theme={theme}
        />
      ))}
    </group>
  );
}

interface NodeItemProps {
  project: Project;
  index: number;
  isVisible: boolean;
  onSelect: (project: Project) => void;
  isSelected: boolean;
  theme: "light" | "dark";
}

function NodeItem({
  project,
  index,
  isVisible,
  onSelect,
  isSelected,
  theme,
}: NodeItemProps) {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  const scaleRef = useRef(0);

  useFrame((state) => {
    if (!groupRef.current) return;
    const time = state.clock.getElapsedTime();

    const targetScale = isVisible ? (hovered || isSelected ? 1.2 : 0.95) : 0;
    scaleRef.current = THREE.MathUtils.lerp(scaleRef.current, targetScale, 0.1);
    groupRef.current.scale.setScalar(scaleRef.current);

    const waveY = Math.sin(time * 0.9 + index * 2.5) * 0.08;
    const waveX = Math.cos(time * 0.7 + index * 2.0) * 0.06;

    groupRef.current.position.set(
      project.nodePosition[0] + waveX,
      project.nodePosition[1] + waveY,
      project.nodePosition[2]
    );

    if (ringRef.current) {
      ringRef.current.rotation.z = time * 0.4;
    }
  });

  const isLight = theme === "light";
  const strokeHex = hovered || isSelected ? "#FF4D1F" : isLight ? "#111110" : "#F4F1EA";

  return (
    <group ref={groupRef} position={project.nodePosition}>
      <mesh
        onPointerOver={(e) => {
          e.stopPropagation();
          if (isVisible) {
            setHovered(true);
            document.body.style.cursor = "pointer";
          }
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          setHovered(false);
          document.body.style.cursor = "default";
        }}
        onClick={(e) => {
          e.stopPropagation();
          if (isVisible) {
            onSelect(project);
          }
        }}
      >
        <sphereGeometry args={[0.28, 12, 12]} />
        <meshBasicMaterial visible={false} />
      </mesh>

      {/* Core square/octahedral pin */}
      <mesh>
        <octahedronGeometry args={[0.075, 0]} />
        <meshBasicMaterial color={strokeHex} wireframe={!hovered && !isSelected} />
      </mesh>

      {/* Precision CAD crosshair ring */}
      <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.19, 0.004, 8, 48]} />
        <meshBasicMaterial
          color={strokeHex}
          transparent
          opacity={hovered || isSelected ? 0.9 : 0.35}
        />
      </mesh>

      {isVisible && (
        <Html
          center
          distanceFactor={8}
          position={[0, 0.3, 0]}
          style={{ pointerEvents: "none" }}
        >
          <div
            className={`px-2 py-0.5 border font-mono text-[9px] uppercase tracking-[0.14em] whitespace-nowrap transition-all duration-150 ${
              hovered || isSelected
                ? "border-[#FF4D1F] bg-[#FF4D1F] text-[#F4F1EA]"
                : isLight
                ? "border-[#111110]/20 bg-[#F4F1EA]/90 text-[#111110]"
                : "border-[#F4F1EA]/20 bg-[#0D0D0C]/90 text-[#F4F1EA]"
            }`}
          >
            0{index + 1} · {project.title}
          </div>
        </Html>
      )}
    </group>
  );
}
