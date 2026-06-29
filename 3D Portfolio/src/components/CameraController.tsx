import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { Project } from "../types";

interface CameraControllerProps {
  selectedProject: Project | null;
  activeSectionIndex: number;
}

export default function CameraController({
  selectedProject,
  activeSectionIndex,
}: CameraControllerProps) {
  const { camera, pointer, size } = useThree();

  // Keep track of the current camera center of attention (lookAt vector)
  const currentLookAt = useRef(new THREE.Vector3(0, 0, 0));
  const targetLookAt = useRef(new THREE.Vector3(0, 0, 0));
  const targetPosition = useRef(new THREE.Vector3(0, 0, 5.5));

  // Handle updates to camera targets
  useEffect(() => {
    const isMobile = size.width < 768;

    if (selectedProject) {
      // Zoom focus into active node position
      const [nx, ny, nz] = selectedProject.nodePosition;
      // Position camera slightly offset from node so it frames it nicely alongside overlay
      const offsetX = isMobile ? 0 : 0.35;
      const offsetY = isMobile ? 0.15 : 0;
      targetPosition.current.set(nx + offsetX, ny + offsetY, nz + 1.2);
      targetLookAt.current.set(nx, ny, nz);
    } else {
      // Default viewpoints for each index section
      let x = 0;
      let y = 0.2;
      let z = 5.5;

      if (activeSectionIndex === 1) {
        // Projects list: standard layout viewpoint
        x = isMobile ? 0 : -0.2;
        z = 5.0;
      } else if (activeSectionIndex === 2) {
        // Tech stack grid layout view
        x = isMobile ? 0 : 0.3;
        z = 5.2;
      } else if (activeSectionIndex === 3) {
        // Contact screen
        z = 4.8;
      }

      targetPosition.current.set(x, y, z);
      targetLookAt.current.set(0, 0, 0);
    }
  }, [selectedProject, activeSectionIndex, size.width]);

  useFrame(() => {
    // Determine responsive speeds: slower zoom transitions for cinematic feel
    const lerpSpeed = selectedProject ? 0.06 : 0.08;

    // Subtle cursor mouse-tilt vector (added ONLY when not in focus zoom)
    const cursorX = selectedProject ? 0 : pointer.x * 0.45;
    const cursorY = selectedProject ? 0 : pointer.y * 0.35;

    const destX = targetPosition.current.x + cursorX;
    const destY = targetPosition.current.y + cursorY;
    const destZ = targetPosition.current.z;

    // Lerp Camera Translation
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, destX, lerpSpeed);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, destY, lerpSpeed);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, destZ, lerpSpeed);

    // Lerp Camera Orientation target
    currentLookAt.current.lerp(targetLookAt.current, lerpSpeed);
    camera.lookAt(currentLookAt.current);
  });

  return null;
}
