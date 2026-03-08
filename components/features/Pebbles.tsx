'use client';

import { useRef } from 'react';
import { Mesh } from 'three';

const PEBBLE_COUNT = 25;
const pebblePositions = Array.from({ length: PEBBLE_COUNT }, () => ({
  x: (Math.random() - 0.5) * 5,
  z: (Math.random() - 0.5) * 3,
  scale: 0.1 + Math.random() * 0.15,
  rotation: Math.random() * Math.PI * 2,
}));

export function Pebbles() {
  return (
    <group position={[0, -1.5, 0]}>
      {pebblePositions.map((p, i) => (
        <mesh
          key={i}
          position={[p.x, 0, p.z]}
          rotation={[0, p.rotation, Math.random() * 0.3]}
          castShadow
          receiveShadow
        >
          <dodecahedronGeometry args={[p.scale, 0]} />
          <meshStandardMaterial
            color="#D2B48C"
            roughness={0.9}
            metalness={0.05}
          />
        </mesh>
      ))}
    </group>
  );
}
