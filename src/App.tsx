/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useRef, useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { BuilderPreset, HotDogBuilder } from './components/HotDogBuilder';
import { MenuBoard } from './components/MenuBoard';
import { Navbar } from './components/Navbar';
import { ReviewsAndLocation } from './components/ReviewsAndLocation';
import { ScrollMascot } from './components/ScrollMascot';

export default function App() {
  const [builderPreset, setBuilderPreset] = useState<BuilderPreset | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const heroAnchorRef = useRef<HTMLDivElement | null>(null);
  const builderAnchorRef = useRef<HTMLDivElement | null>(null);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar />

      <main className="flex-1 overflow-x-clip">
        {/* Shared stage spanning Page 1 (Hero) -> Page 2 (DIY Builder) for the walking mascot */}
        <div ref={stageRef} className="relative">
          <ScrollMascot
            stageRef={stageRef}
            heroAnchorRef={heroAnchorRef}
            builderAnchorRef={builderAnchorRef}
          />
          <HeroSection heroAnchorRef={heroAnchorRef} />
          <HotDogBuilder
            preset={builderPreset}
            builderAnchorRef={builderAnchorRef}
          />
        </div>

        <MenuBoard onSelectMainForBuilder={setBuilderPreset} />

        <ReviewsAndLocation />
      </main>
    </div>
  );
}
