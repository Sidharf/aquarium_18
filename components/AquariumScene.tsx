'use client';

import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import TankFilter from './features/TankFilter';
import OrangeFish from './features/OrangeFish';
import Shipwreck from './features/Shipwreck';
import BlueFish from './features/BlueFish';
import Waterline from './features/Waterline';
import Pebbles from './features/Pebbles';
import Plant from './features/Plant';

function LoadingFallback() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-[#F7F9FB]">
      <div className="text-[#1F2933] font-display text-xl">Loading aquarium...</div>
    </div>
  );
}

export default function AquariumScene() {
  return (
    <div className="w-full h-full relative">
      <Suspense fallback={<LoadingFallback />}>
        <Canvas
          camera={{ position: [0, 0, 8], fov: 50 }}
          gl={{ antialias: true, alpha: true }}
          dpr={[1, 2]}
        >
          <ambientLight intensity={0.6} />
          <directionalLight position={[5, 10, 5]} intensity={1.2} />
          <directionalLight position={[-5, 5, -5]} intensity={0.4} />
          <pointLight position={[0, 5, 2]} intensity={0.8} color="#5DA9FF" />

          {/* Tank glass */}
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[6, 4, 3]} />
            <meshPhysicalMaterial
              color="#87CEEB"
              transparent
              opacity={0.15}
              roughness={0.05}
              metalness={0.1}
              transmission={0.95}
              thickness={0.1}
              ior={1.33}
            />
          </mesh>

          {/* Feature layout per spec: top-center waterline, top-left tankfilter, center bluefish,
              bottom-left shipwreck, bottom-right orangefish, bottom-right plant, bottom-center pebbles */}
          <Waterline />
          <TankFilter />
          <BlueFish />
          <Shipwreck />
          <OrangeFish />
          <Plant />
          <Pebbles />
        </Canvas>
      </Suspense>
    </div>
  );
}
