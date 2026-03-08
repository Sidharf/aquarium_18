'use client';

import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Group } from 'three';

export function Plant() {
  const groupRef = useRef<Group>(null);
  const [dragVelocity, setDragVelocity] = useState({ x: 0, z: 0 });
  const velocityRef = useRef({ x: 0, z: 0 });
  const timeRef = useRef(0);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    timeRef.current += delta;

    const sway = Math.sin(timeRef.current * 1.5) * 0.1;
    groupRef.current.rotation.z = sway + velocityRef.current.z * 0.5;
    groupRef.current.rotation.x = velocityRef.current.x * 0.5;

    velocityRef.current.x *= 0.95;
    velocityRef.current.z *= 0.95;
  });

  return (
    <group
      ref={groupRef}
      position={[2, -1.2, 1.5]}
      onPointerDown={(e) => e.stopPropagation()}
      onPointerUp={(e) => {
        const v = (e as unknown as { velocity?: { x: number; z: number } }).velocity;
        if (v) {
          velocityRef.current = { x: -v.x * 2, z: -v.z * 2 };
        }
      }}
    >
      {/* Stem from pebbles */}
      <mesh position={[0, 0.4, 0]} castShadow>
        <cylinderGeometry args={[0.03, 0.05, 0.8, 8]} />
        <meshStandardMaterial color="#228B22" roughness={0.7} />
      </mesh>
      {/* Leaf 1 */}
      <mesh position={[0, 0.6, 0.2]} rotation={[0.3, 0, 0]} castShadow>
        <sphereGeometry args={[0.15, 8, 8]} />
        <meshStandardMaterial color="#2E8B57" roughness={0.6} />
      </mesh>
      {/* Leaf 2 */}
      <mesh position={[0.15, 0.75, 0]} rotation={[0, 0, 0.5]} castShadow>
        <sphereGeometry args={[0.12, 8, 8]} />
        <meshStandardMaterial color="#3CB371" roughness={0.6} />
      </mesh>
      {/* Leaf 3 */}
      <mesh position={[-0.1, 0.7, -0.1]} rotation={[0.2, 0, -0.3]} castShadow>
        <sphereGeometry args={[0.13, 8, 8]} />
        <meshStandardMaterial color="#228B22" roughness={0.6} />
      </mesh>
      {/* Leaf 4 */}
      <mesh position={[0, 0.85, 0.15]} rotation={[0.4, 0, 0]} castShadow>
        <sphereGeometry args={[0.1, 8, 8]} />
        <meshStandardMaterial color="#2E8B57" roughness={0.6} />
      </mesh>
    </group>
  );
}
