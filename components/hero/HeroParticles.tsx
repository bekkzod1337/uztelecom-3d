"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const COUNT = 1200;

export default function HeroParticles() {
  const points = useRef<THREE.Points>(null!);

  const positions = useMemo(() => {
    const array = new Float32Array(COUNT * 3);

    for (let i = 0; i < COUNT; i++) {
      array[i * 3] = (Math.random() - 0.5) * 30;
      array[i * 3 + 1] = (Math.random() - 0.5) * 20;
      array[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }

    return array;
  }, []);

  useFrame((state) => {
    if (!points.current) return;

    const t = state.clock.getElapsedTime();

    points.current.rotation.y = t * 0.03;
    points.current.rotation.x = Math.sin(t * 0.2) * 0.05;

    points.current.position.x = state.mouse.x * 0.6;
    points.current.position.y = state.mouse.y * 0.4;
  });

  return (
  <points ref={points}>
    <bufferGeometry>
      <bufferAttribute
        attach="attributes-position"
        args={[positions, 3]}
      />
    </bufferGeometry>

    <pointsMaterial
      color="#5fd8ff"
      size={0.05}
      sizeAttenuation
      transparent
      opacity={0.9}
      depthWrite={false}
    />
  </points>
);
}