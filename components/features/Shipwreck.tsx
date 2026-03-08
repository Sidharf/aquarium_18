'use client';

import { useRef } from 'react';
import { Group } from 'three';
import { Text } from '@react-three/drei';

export function Shipwreck() {
  const groupRef = useRef<Group>(null);

  return (
    <group ref={groupRef} position={[-2.2, -1, -0.5]}>
      {/* Broken ship hull - wooden/weathered */}
      <mesh position={[0, 0.3, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.2, 0.4, 0.5]} />
        <meshStandardMaterial
          color="#8B4513"
          roughness={0.9}
          metalness={0.1}
        />
      </mesh>
      {/* Broken mast */}
      <mesh position={[0.2, 0.7, 0]} castShadow>
        <cylinderGeometry args={[0.05, 0.05, 0.6, 8]} />
        <meshStandardMaterial color="#654321" roughness={0.8} />
      </mesh>
      {/* Ship deck - tilted */}
      <mesh position={[0, 0.5, 0.1]} rotation={[0, 0, 0.1]} castShadow>
        <boxGeometry args={[1, 0.1, 0.6]} />
        <meshStandardMaterial color="#A0522D" roughness={0.85} />
      </mesh>
      {/* Side with "seabench" in black lettering */}
      <Text
        position={[0, 0.3, 0.26]}
        rotation={[0, 0, 0]}
        fontSize={0.12}
        color="#1F2933"
        anchorX="center"
        anchorY="middle"
      >
        seabench
      </Text>
      {/* Bow */}
      <mesh position={[0.6, 0.35, 0]} castShadow>
        <coneGeometry args={[0.2, 0.3, 6]} />
        <meshStandardMaterial color="#6B4423" roughness={0.9} />
      </mesh>
    </group>
  );
}
