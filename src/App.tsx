import { useState } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import { FloatingPetals, ToranHeader } from './components/RoyalOrnaments';
import { QuickNav } from './components/QuickNav';
import { EntryCurtain } from './components/EntryCurtain';
import { HeroSection } from './components/HeroSection';
import { InvitationSection } from './components/InvitationSection';
import { EventsSection } from './components/EventsSection';
import { TahukoSection } from './components/TahukoSection';
import { FamilyDirectorySection } from './components/FamilyDirectorySection';
import { VenueContactSection } from './components/VenueContactSection';

export function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bandhani-bg text-[#2B1E1A] overflow-x-hidden">
        {/* Royal Jharokha Gate Entry Animation */}
        <EntryCurtain isOpen={hasEntered} onOpen={() => setHasEntered(true)} />

        {/* 120fps GPU Scroll Progress Gold Ribbon */}
        <motion.div
          style={{ scaleX: smoothProgress, willChange: 'transform' }}
          className="fixed top-0 left-0 right-0 h-[3px] origin-left bg-gradient-to-r from-[#C59B27] via-[#E6CB78] to-[#7A1C1C] z-40 pointer-events-none"
          aria-hidden="true"
        />

        <FloatingPetals />
        <ToranHeader />
        <QuickNav />

        <main className="relative z-10">
          <HeroSection hasEntered={hasEntered} />
          <InvitationSection />
          <EventsSection />
          <TahukoSection />
          <FamilyDirectorySection />
          <VenueContactSection />
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;
