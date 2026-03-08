'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Group } from 'three';

export function OrangeFish() {
  const meshRef = useRef<Group>(null);
  const timeRef = useRef(0);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    timeRef.current += delta;
    const x = 1.5 + Math.sin(timeRef.current * 0.8) * 0.8;
    const z = 1.5 + Math.cos(timeRef.current * 0.6) * 0.6;
    const y = -0.8 + Math.sin(timeRef.current * 0.5) * 0.2;
    meshRef.current.position.set(x, y, z);
    meshRef.current.rotation.y = Math.sin(timeRef.current * 0.8) * 0.3;
  });

  return (
    <group ref={meshRef} position={[1.5, -0.8, 1.5]}>
      {/* Clownfish body - orange with white stripes */}
      <mesh castShadow>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial color="#FF8A65" />
      </mesh>
      {/* White stripe 1 */}
      <mesh position={[0, 0.05, 0]} castShadow>
        <boxGeometry args={[0.35, 0.04, 0.02]} />
        <meshStandardMaterial color="#FFFFFF" />
      </mesh>
      {/* White stripe 2 */}
      <mesh position={[0, -0.05, 0]} castShadow>
        <boxGeometry args={[0.3, 0.04, 0.02]} />
        <meshStandardMaterial color="#FFFFFF" />
      </mesh>
      {/* Tail fin */}
      <mesh position={[-0.2, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <coneGeometry args={[0.08, 0.2, 8]} />
        <meshStandardMaterial color="#FF8A65" />
      </mesh>
    </group>
  );
}
