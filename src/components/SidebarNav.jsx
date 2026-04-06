import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SidebarNav = ({ activeSection }) => {
  return (
    <div className="fixed top-0 left-0 h-full w-12 sm:w-20 md:w-24 border-r border-[#333] z-50 flex flex-col items-center justify-between py-12 bg-black">
      
      {/* Top spacer */}
      <div className="w-full flex justify-center opacity-30">
         <span className="text-[10px] uppercase font-bold tracking-widest vertical-text">&lt;&lt; BEXP </span>
      </div>

      {/* Active Section Label with Vertical Text */}
      <div className="relative flex-1 flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="vertical-text text-sm sm:text-base tracking-[0.3em] font-medium text-white whitespace-nowrap"
          >
            {activeSection}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom element (Chevrons pulsing) */}
      <motion.div 
        animate={{ y: [0, 8, 0] }} 
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        className="opacity-50"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="7 13 12 18 17 13"></polyline>
            <polyline points="7 6 12 11 17 6"></polyline>
        </svg>
      </motion.div>
    </div>
  );
};

export default SidebarNav;
