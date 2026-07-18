"use client";

import { Canvas } from "@react-three/fiber";
import {
  Environment,
  Float,
  OrbitControls,
  ContactShadows,
  MeshTransmissionMaterial,
  RoundedBox,
} from "@react-three/drei";

import { EffectComposer, Bloom } from "@react-three/postprocessing";

function SimCard() {
  return (
    <Float
      speed={2}
      rotationIntensity={1.2}
      floatIntensity={1.8}
    >
      <RoundedBox
        args={[2.4, 3.6, 0.12]}
        radius={0.12}
        smoothness={8}
      >
        <MeshTransmissionMaterial
          transmission={1}
          roughness={0.05}
          thickness={0.4}
          chromaticAberration={0.05}
          anisotropy={0.2}
          distortion={0.1}
          distortionScale={0.25}
          temporalDistortion={0.15}
          backside
          transparent
        />
      </RoundedBox>

      {/* Chip */}
      <mesh position={[0, 0.7, 0.08]}>
        <boxGeometry args={[0.9, 0.9, 0.05]} />
        <meshStandardMaterial
          color="#ffd95e"
          metalness={1}
          roughness={0.2}
        />
      </mesh>

      {/* Decorative Lines */}
      {[0.2, -0.2, -0.6].map((y, i) => (
        <mesh key={i} position={[0, y, 0.07]}>
          <boxGeometry args={[1.3, 0.05, 0.02]} />
          <meshStandardMaterial
            color="#1fb6ff"
            emissive="#00bfff"
            emissiveIntensity={3}
          />
        </mesh>
      ))}
    </Float>
  );
}

export default function HeroCanvas() {
  return (
    <Canvas
      shadows
      camera={{
        position: [0, 0, 7],
        fov: 35,
      }}
    >
      {/* Background */}
      <color attach="background" args={["#030712"]} />

      {/* Lights */}
      <ambientLight intensity={0.8} />

      <directionalLight
        position={[5, 5, 5]}
        intensity={3}
        castShadow
      />

      <pointLight
        position={[-4, 2, 2]}
        color="#00bfff"
        intensity={25}
      />

      <pointLight
        position={[4, -3, 1]}
        color="#3b82f6"
        intensity={15}
      />

      {/* Environment */}
      <Environment preset="city" />

      {/* Model */}
      <SimCard />

      {/* Shadow */}
      <ContactShadows
        position={[0, -2.4, 0]}
        opacity={0.45}
        blur={2.5}
        scale={10}
      />

      {/* Mouse Rotate */}
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.5}
        maxPolarAngle={Math.PI / 2}
        minPolarAngle={Math.PI / 2}
      />

      {/* Post Processing */}
      <EffectComposer>
        <Bloom
          mipmapBlur
          intensity={1.3}
          luminanceThreshold={0.3}
        />
      </EffectComposer>
    </Canvas>
  );
}