import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

import SidebarNav from './components/SidebarNav';
import HeroSection from './components/HeroSection';
import Q1_TheChange from './components/Q1_TheChange';
import Q2_TheGoal from './components/Q2_TheGoal';
import Q3_TheAudience from './components/Q3_TheAudience';
import Q4_TheEngagement from './components/Q4_TheEngagement';
import Q5_TheTone from './components/Q5_TheTone';
import Q6_TheMessage from './components/Q6_TheMessage';
import Q7_TheRTB from './components/Q7_TheRTB';
import Q8_TheSuccess from './components/Q8_TheSuccess';
import Footer from './components/Footer';

function App() {
  const [activeSection, setActiveSection] = useState('0. O INÍCIO');

  // Progress bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const title = entry.target.getAttribute('data-nav-title');
          if (title) setActiveSection(title);
        }
      });
    }, { threshold: 0.5 });

    document.querySelectorAll('section').forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative w-full min-h-screen bg-black text-white flex">
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-[#FF1E1E] z-50 origin-left"
        style={{ scaleX }}
      />

      <SidebarNav activeSection={activeSection} />

      <main className="flex-1 ml-12 sm:ml-20 md:ml-24 relative snap-y snap-proximity">
        <header className="fixed top-0 left-0 w-full p-8 z-40 pointer-events-none flex justify-between">
          <div className="ml-12 sm:ml-24 pointer-events-auto">
            <h1 className="font-condensed text-3xl sm:text-5xl tracking-widest text-white">THE END</h1>
          </div>
        </header>

        <HeroSection id="hero" navTitle="0. INÍCIO" />
        
        <Q1_TheChange id="q1" navTitle="1. THE CHANGE" />
        <Q2_TheGoal id="q2" navTitle="2. THE GOAL" />
        <Q3_TheAudience id="q3" navTitle="3. THE AUDIENCE" />
        <Q4_TheEngagement id="q4" navTitle="4. THE ENGAGEMENT" />
        <Q5_TheTone id="q5" navTitle="5. THE TONE" />
        <Q6_TheMessage id="q6" navTitle="6. THE MESSAGE" />
        <Q7_TheRTB id="q7" navTitle="7. THE R.T.B." />
        <Q8_TheSuccess id="q8" navTitle="8. THE SUCCESS" />

        <Footer />
      </main>
    </div>
  );
}

export default App;
