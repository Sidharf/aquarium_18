'use client';

import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Group } from 'three';

export function TankFilter() {
  const meshRef = useRef<Group>(null);
  const [isOn, setIsOn] = useState(true);
  const scumLevel = useRef(0);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    if (isOn) {
      scumLevel.current = Math.max(0, scumLevel.current - delta * 0.2);
    } else {
      scumLevel.current = Math.min(1, scumLevel.current + delta * 0.1);
    }
  });

  return (
    <group ref={meshRef} position={[-2.5, 1.2, 0]} onClick={() => setIsOn(!isOn)}>
      {/* Metal filter body - cylindrical base */}
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[0.4, 0.5, 1.2, 16]} />
        <meshStandardMaterial
          color="#8B8B8B"
          metalness={0.9}
          roughness={0.2}
          envMapIntensity={1}
        />
      </mesh>
      {/* Top switch - clickable part sticking out */}
      <mesh position={[0, 0.8, 0]} castShadow>
        <cylinderGeometry args={[0.15, 0.2, 0.3, 12]} />
        <meshStandardMaterial
          color={isOn ? '#4CD3A1' : '#6B7280'}
          metalness={0.7}
          roughness={0.3}
        />
      </mesh>
      {/* Filter intake */}
      <mesh position={[0, -0.2, 0.3]} castShadow>
        <boxGeometry args={[0.6, 0.3, 0.1]} />
        <meshStandardMaterial color="#6B6B6B" metalness={0.8} roughness={0.25} />
      </mesh>
    </group>
  );
}
