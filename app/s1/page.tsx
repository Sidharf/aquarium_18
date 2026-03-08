'use client';

import dynamic from 'next/dynamic';

const AquariumScene = dynamic(
  () => import('@/components/AquariumScene'),
  { ssr: false }
);

export default function S1Page() {
  return (
    <main className="w-full h-screen bg-[#F7F9FB]">
      <AquariumScene />
    </main>
  );
}
