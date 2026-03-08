'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Points } from 'three';

export function Waterline() {
  const pointsRef = useRef<Points>(null);
  const timeRef = useRef(0);

  const particleCount = 500;
  const positions = new Float32Array(particleCount * 3);

  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 6;
    positions[i * 3 + 1] = 1.8 + (Math.random() - 0.5) * 0.4;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 4;
  }

  useFrame((_, delta) => {
    if (!pointsRef.current) return;
    timeRef.current += delta;
    const positions = pointsRef.current.geometry.attributes.position.array as Float32Array;
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3 + 1] += Math.sin(timeRef.current + i * 0.1) * 0.002;
      positions[i * 3] += Math.cos(timeRef.current * 0.5 + i * 0.05) * 0.001;
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Water surface plane - shimmer effect */}
      <mesh position={[0, 1.9, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[6, 4]} />
        <meshStandardMaterial
          color="#5DA9FF"
          transparent
          opacity={0.6}
          roughness={0.1}
          metalness={0.3}
        />
      </mesh>
      {/* Bubbles particle system */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particleCount}
            array={positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.03}
          color="#FFFFFF"
          transparent
          opacity={0.8}
          sizeAttenuation
        />
      </points>
    </group>
  );
}
