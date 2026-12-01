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

  const currentLookAt = useRef(new THREE.Vector3(0, 0, 0));
  const targetLookAt = useRef(new THREE.Vector3(0, 0, 0));
  const targetPosition = useRef(new THREE.Vector3(0, 0, 5.5));

  useEffect(() => {
    const isMobile = size.width < 768;

    if (selectedProject) {
      const [nx, ny, nz] = selectedProject.nodePosition;
      const offsetX = isMobile ? 0 : 0.35;
      const offsetY = isMobile ? 0.15 : 0;
      targetPosition.current.set(nx + offsetX, ny + offsetY, nz + 1.25);
      targetLookAt.current.set(nx, ny, nz);
    } else {
      let x = 0;
      const y = 0.18;
      let z = 5.5;

      if (activeSectionIndex === 1) {
        x = isMobile ? 0 : -0.2;
        z = 5.05;
      } else if (activeSectionIndex === 2) {
        x = isMobile ? 0 : 0.3;
        z = 5.2;
      } else if (activeSectionIndex === 3) {
        x = isMobile ? 0 : -0.15;
        z = 5.15;
      } else if (activeSectionIndex === 4) {
        z = 4.9;
      }

      targetPosition.current.set(x, y, z);
      targetLookAt.current.set(0, 0, 0);
    }
  }, [selectedProject, activeSectionIndex, size.width]);

  useFrame(() => {
    const lerpSpeed = selectedProject ? 0.06 : 0.08;

    const cursorX = selectedProject ? 0 : pointer.x * 0.42;
    const cursorY = selectedProject ? 0 : pointer.y * 0.32;

    const destX = targetPosition.current.x + cursorX;
    const destY = targetPosition.current.y + cursorY;
    const destZ = targetPosition.current.z;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, destX, lerpSpeed);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, destY, lerpSpeed);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, destZ, lerpSpeed);

    currentLookAt.current.lerp(targetLookAt.current, lerpSpeed);
    camera.lookAt(currentLookAt.current);
  });

  return null;
}
