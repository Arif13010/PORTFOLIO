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
  const ringRef1 = useRef<THREE.Mesh>(null);
  const ringRef2 = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  const scaleRef = useRef(0);

  useFrame((state) => {
    if (!groupRef.current) return;
    const time = state.clock.getElapsedTime();

    const targetScale = isVisible ? (hovered ? 1.3 : 1.0) : 0;
    scaleRef.current = THREE.MathUtils.lerp(scaleRef.current, targetScale, 0.1);
    groupRef.current.scale.setScalar(scaleRef.current);

    const waveY = Math.sin(time * 1.2 + index * 4.0) * 0.12;
    const waveX = Math.cos(time * 0.8 + index * 3.0) * 0.08;
    const waveZ = Math.sin(time * 1.5 + index * 2.0) * 0.08;

    groupRef.current.position.set(
      project.nodePosition[0] + waveX,
      project.nodePosition[1] + waveY,
      project.nodePosition[2] + waveZ
    );

    if (ringRef1.current) {
      ringRef1.current.rotation.z = time * 0.5;
      const pulse1 = 1.0 + Math.sin(time * 3.0 + index) * 0.15;
      ringRef1.current.scale.setScalar(pulse1);
    }
    if (ringRef2.current) {
      ringRef2.current.rotation.z = -time * 0.3;
      const pulse2 = 1.3 + Math.cos(time * 2.5 + index * 1.5) * 0.2;
      ringRef2.current.scale.setScalar(pulse2);
    }
  });

  const color = project.color;
  const isLight = theme === "light";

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
        <sphereGeometry args={[0.32, 16, 16]} />
        <meshBasicMaterial visible={false} />
      </mesh>

      <mesh>
        <sphereGeometry args={[0.085, 16, 16]} />
        <meshBasicMaterial color={color} />
      </mesh>

      <mesh ref={ringRef1}>
        <ringGeometry args={[0.125, 0.155, 32]} />
        <meshBasicMaterial
          color={color}
          side={THREE.DoubleSide}
          transparent={true}
          opacity={0.85}
        />
      </mesh>

      <mesh ref={ringRef2}>
        <ringGeometry args={[0.19, 0.215, 32]} />
        <meshBasicMaterial
          color={color}
          side={THREE.DoubleSide}
          transparent={true}
          opacity={0.45}
          blending={isLight ? THREE.NormalBlending : THREE.AdditiveBlending}
        />
      </mesh>

      {isVisible && (
        <Html
          position={[0, 0.36, 0]}
          center
          distanceFactor={6}
          style={{
            pointerEvents: "none",
            transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
            transform: `scale(${hovered || isSelected ? 1.04 : 0.94})`,
            opacity: hovered || isSelected ? 1 : 0.92,
          }}
        >
          <div className="flex flex-col items-center select-none whitespace-nowrap">
            <div
              className={`px-2.5 py-1 text-[10px] font-mono font-semibold rounded-full border backdrop-blur-md transition-colors duration-300 ${
                isLight ? "text-slate-900" : "text-white"
              }`}
              style={{
                borderColor: `${color}55`,
                background: isLight
                  ? "rgba(255, 255, 255, 0.92)"
                  : "rgba(11, 16, 33, 0.85)",
                boxShadow: isLight
                  ? `0 8px 24px -6px ${color}35`
                  : `0 6px 24px -4px ${color}40`,
              }}
            >
              <span
                className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full animate-pulse"
                style={{ backgroundColor: color }}
              />
              {project.title}
            </div>
            <div
              className="w-px h-2.5 opacity-60"
              style={{ backgroundColor: color }}
            />
          </div>
        </Html>
      )}
    </group>
  );
}
