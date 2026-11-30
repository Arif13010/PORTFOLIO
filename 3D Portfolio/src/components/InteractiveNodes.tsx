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
}

export default function InteractiveNodes({
  activeSectionIndex,
  onNodeSelect,
  selectedProject,
}: InteractiveNodesProps) {
  const isVisible = activeSectionIndex === 1; // Only show in Projects section (index 1)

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
}

function NodeItem({
  project,
  index,
  isVisible,
  onSelect,
  isSelected,
}: NodeItemProps) {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef1 = useRef<THREE.Mesh>(null);
  const ringRef2 = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  // Smooth appearance transitions
  const scaleRef = useRef(0);

  useFrame((state) => {
    if (!groupRef.current) return;

    const time = state.clock.getElapsedTime();

    // 1. Hover/Visibility scale transition
    const targetScale = isVisible ? (hovered ? 1.3 : 1.0) : 0;
    scaleRef.current = THREE.MathUtils.lerp(scaleRef.current, targetScale, 0.1);
    groupRef.current.scale.set(scaleRef.current, scaleRef.current, scaleRef.current);

    // 2. Slow zero-gravity orbital float
    // Unique float offset based on index
    const waveY = Math.sin(time * 1.2 + index * 4.0) * 0.12;
    const waveX = Math.cos(time * 0.8 + index * 3.0) * 0.08;
    const waveZ = Math.sin(time * 1.5 + index * 2.0) * 0.08;

    groupRef.current.position.set(
      project.nodePosition[0] + waveX,
      project.nodePosition[1] + waveY,
      project.nodePosition[2] + waveZ
    );

    // 3. Pulsing outer ring effects
    if (ringRef1.current) {
      ringRef1.current.rotation.z = time * 0.5;
      const pulse1 = 1.0 + Math.sin(time * 3.0 + index) * 0.15;
      ringRef1.current.scale.set(pulse1, pulse1, pulse1);
    }
    if (ringRef2.current) {
      ringRef2.current.rotation.z = -time * 0.3;
      const pulse2 = 1.3 + Math.cos(time * 2.5 + index * 1.5) * 0.2;
      ringRef2.current.scale.set(pulse2, pulse2, pulse2);
    }
  });

  // Base color parsing
  const color = project.color;

  return (
    <group ref={groupRef} position={project.nodePosition}>
      {/* Click Target (Invisible larger sphere for easier interaction) */}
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
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshBasicMaterial visible={false} />
      </mesh>

      {/* Main Core Node Point */}
      <mesh>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshBasicMaterial color={color} />
      </mesh>

      {/* Glowing Inner Ring */}
      <mesh ref={ringRef1}>
        <ringGeometry args={[0.12, 0.15, 32]} />
        <meshBasicMaterial
          color={color}
          side={THREE.DoubleSide}
          transparent={true}
          opacity={0.8}
        />
      </mesh>

      {/* Glowing Pulsing Outer Ring */}
      <mesh ref={ringRef2}>
        <ringGeometry args={[0.18, 0.2, 32]} />
        <meshBasicMaterial
          color={color}
          side={THREE.DoubleSide}
          transparent={true}
          opacity={0.4}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Floating HTML Tag Label */}
      {isVisible && (
        <Html
          position={[0, 0.35, 0]}
          center
          distanceFactor={6}
          style={{
            pointerEvents: "none",
            transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
            transform: `scale(${hovered || isSelected ? 1 : 0.9})`,
            opacity: hovered || isSelected ? 1 : 0.82,
          }}
        >
          <div className="flex flex-col items-center select-none whitespace-nowrap">
            {/* Minimalist Micro Label */}
            <div
              className="px-2 py-1 text-[10px] font-mono rounded-md border text-white backdrop-blur-md shadow-2xl transition-colors duration-300"
              style={{
                borderColor: `${color}40`,
                background: `rgba(10, 10, 15, 0.75)`,
                boxShadow: `0 4px 20px -2px ${color}30`,
              }}
            >
              <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full animate-ping" style={{ backgroundColor: color }} />
              {project.title}
            </div>
            {/* Stem indicator */}
            <div className="w-px h-2 opacity-50" style={{ backgroundColor: color }} />
          </div>
        </Html>
      )}
    </group>
  );
}
