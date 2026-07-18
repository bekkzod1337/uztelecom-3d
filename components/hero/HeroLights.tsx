"use client";

import { Environment } from "@react-three/drei";

export default function HeroLights() {
  return (
    <>
      {/* Global Ambient */}
      <ambientLight intensity={0.45} />

      {/* Main Key Light */}
      <directionalLight
        position={[6, 8, 5]}
        intensity={3}
        color="#ffffff"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />

      {/* Blue Rim */}
      <pointLight
        position={[-5, 2, 2]}
        intensity={35}
        color="#00BFFF"
      />

      {/* Bottom Fill */}
      <pointLight
        position={[0, -4, 2]}
        intensity={10}
        color="#1E90FF"
      />

      {/* Side Fill */}
      <pointLight
        position={[5, 1, 3]}
        intensity={12}
        color="#6EC6FF"
      />

      {/* Back Glow */}
      <spotLight
        position={[0, 6, -6]}
        angle={0.45}
        penumbra={1}
        intensity={18}
        color="#00AEEF"
      />

      {/* HDRI */}
      <Environment
        preset="city"
        background={false}
      />
    </>
  );
}