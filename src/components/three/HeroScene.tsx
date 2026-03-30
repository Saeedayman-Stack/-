"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, MeshWobbleMaterial } from "@react-three/drei";
import { useRef, useMemo } from "react";
import * as THREE from "three";

const FloatingParticles = () => {
  const count = 40;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return pos;
  }, []);

  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.05;
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.02;
    }
  });

  const JSX: any = 'mesh';
  const BG: any = 'bufferGeometry';
  const BA: any = 'bufferAttribute';
  const MBM: any = 'meshBasicMaterial';

  return (
    <JSX ref={meshRef}>
      <BG>
        <BA
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </BG>
      <MBM color="#D4AF37" transparent opacity={0.6} />
    </JSX>
  );
};

const HeroScene = () => {
  const AL: any = 'ambientLight';
  const SL: any = 'spotLight';
  const PL: any = 'pointLight';
  const M: any = 'mesh';
  const TKG: any = 'torusKnotGeometry';
  const SG: any = 'sphereGeometry';

  return (
    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden opacity-60">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <AL intensity={1.5} />
        <SL position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} />
        <PL position={[-10, -10, -10]} color="#D4AF37" intensity={1} />

        <Float
          speed={2}
          rotationIntensity={1.5}
          floatIntensity={1.5}
        >
          <M rotation={[Math.PI / 4, Math.PI / 4, 0]}>
            <TKG args={[1, 0.25, 256, 64]} />
            <MeshDistortMaterial
              color="#D4AF37"
              speed={2}
              distort={0.5}
              radius={1}
              roughness={0.1}
              metalness={0.9}
              emissive="#996515"
              emissiveIntensity={0.2}
            />
          </M>
        </Float>

        <M position={[0, 0, -2]}>
             <SG args={[2.5, 64, 64]} />
             <MeshWobbleMaterial
                color="#121212"
                factor={0.4}
                speed={1}
                roughness={0}
                metalness={1}
                transparent
                opacity={0.3}
             />
        </M>

        <FloatingParticles />
      </Canvas>
    </div>
  );
};

export default HeroScene;
