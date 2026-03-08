'use client';

import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Group } from 'three';

export function BlueFish() {
  const meshRef = useRef<Group>(null);
  const timeRef = useRef(0);
  const [clicked, setClicked] = useState(false);
  const clickTimeRef = useRef(0);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    timeRef.current += delta;

    if (clicked) {
      clickTimeRef.current += delta;
      if (clickTimeRef.current >= 3) {
        setClicked(false);
      } else {
        meshRef.current.rotation.z = Math.sin(clickTimeRef.current * 20) * 0.5;
        meshRef.current.scale.setScalar(1 + Math.sin(clickTimeRef.current * 15) * 0.05);
      }
    } else {
      const x = Math.sin(timeRef.current * 0.5) * 0.8;
      const z = Math.cos(timeRef.current * 0.4) * 0.6;
      meshRef.current.position.set(x, 0, z);
      meshRef.current.rotation.y = Math.sin(timeRef.current * 0.5) * 0.2;
    }
  });

  return (
    <group
      ref={meshRef}
      position={[0, 0, 0]}
      onClick={() => {
        setClicked(true);
        clickTimeRef.current = 0;
      }}
    >
      {/* Dark blue body */}
      <mesh castShadow>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshStandardMaterial color="#1E3A5F" />
      </mesh>
      {/* Yellow fins */}
      <mesh position={[0.15, 0.08, 0]} rotation={[0, 0, -Math.PI / 4]} castShadow>
        <coneGeometry args={[0.05, 0.15, 6]} />
        <meshStandardMaterial color="#FFD700" />
      </mesh>
      <mesh position={[0.15, -0.08, 0]} rotation={[0, 0, Math.PI / 4]} castShadow>
        <coneGeometry args={[0.05, 0.15, 6]} />
        <meshStandardMaterial color="#FFD700" />
      </mesh>
      {/* Yellow tail */}
      <mesh position={[-0.25, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <coneGeometry args={[0.1, 0.25, 8]} />
        <meshStandardMaterial color="#FFD700" />
      </mesh>
      {/* Eyes - wider when clicked */}
      <mesh position={[0.12, 0.06, 0.18]}>
        <sphereGeometry args={[clicked ? 0.04 : 0.03, 8, 8]} />
        <meshStandardMaterial color="#FFFFFF" />
      </mesh>
      <mesh position={[0.12, -0.06, 0.18]}>
        <sphereGeometry args={[clicked ? 0.04 : 0.03, 8, 8]} />
        <meshStandardMaterial color="#FFFFFF" />
      </mesh>
    </group>
  );
}
