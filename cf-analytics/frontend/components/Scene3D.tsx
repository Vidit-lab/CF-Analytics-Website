'use client';
import { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

function ParticleField() {
  const ref = useRef<THREE.Points>(null!);
  const count = 3000;

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    return pos;
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (ref.current) {
      ref.current.rotation.y = t * 0.04;
      ref.current.rotation.x = Math.sin(t * 0.02) * 0.15;
    }
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled>
      <PointMaterial
        transparent
        color="#8b5cf6"
        size={0.04}
        sizeAttenuation
        depthWrite={false}
        opacity={0.7}
      />
    </Points>
  );
}

function FloatingOrbs() {
  const orbs = useMemo(() => Array.from({ length: 8 }, (_, i) => ({
    position: [
      (Math.random() - 0.5) * 12,
      (Math.random() - 0.5) * 8,
      (Math.random() - 0.5) * 6,
    ] as [number, number, number],
    scale: 0.05 + Math.random() * 0.15,
    speed: 0.3 + Math.random() * 0.7,
    phase: (i / 8) * Math.PI * 2,
    color: ['#7c3aed', '#2563eb', '#06b6d4', '#9333ea'][i % 4],
  })), []);

  const meshRefs = useRef<(THREE.Mesh | null)[]>([]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    orbs.forEach((orb, i) => {
      const mesh = meshRefs.current[i];
      if (mesh) {
        mesh.position.y = orb.position[1] + Math.sin(t * orb.speed + orb.phase) * 0.5;
        mesh.position.x = orb.position[0] + Math.cos(t * orb.speed * 0.7 + orb.phase) * 0.3;
        mesh.rotation.z = t * 0.5;
      }
    });
  });

  return (
    <>
      {orbs.map((orb, i) => (
        <mesh
          key={i}
          ref={el => { meshRefs.current[i] = el; }}
          position={orb.position}
        >
          <icosahedronGeometry args={[orb.scale, 1]} />
          <meshStandardMaterial
            color={orb.color}
            emissive={orb.color}
            emissiveIntensity={0.6}
            transparent
            opacity={0.7}
            wireframe={Math.random() > 0.5}
          />
        </mesh>
      ))}
    </>
  );
}

function CameraRig() {
  const { camera } = useThree();
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    camera.position.x = Math.sin(t * 0.05) * 0.5;
    camera.position.y = Math.cos(t * 0.04) * 0.3;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function Scene3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 60 }}
      gl={{ antialias: true, alpha: true }}
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
    >
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={1} color="#8b5cf6" />
      <pointLight position={[-5, -3, 3]} intensity={0.7} color="#2563eb" />
      <pointLight position={[0, -5, -5]} intensity={0.5} color="#06b6d4" />
      <ParticleField />
      <FloatingOrbs />
      <CameraRig />
    </Canvas>
  );
}
