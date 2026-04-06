import React from 'react';
import { motion } from 'framer-motion';

const HeroSection = ({ id, navTitle }) => {
  return (
    <section 
      id={id} 
      data-nav-title={navTitle}
      className="snap-start min-h-screen w-full flex flex-col items-center justify-center relative p-8"
    >
      <div className="max-w-4xl w-full text-center z-10 flex flex-col items-center">
        
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-[#FF1E1E] text-sm md:text-base tracking-[0.3em] font-medium uppercase mb-6"
        >
          Debriefing do Projeto
        </motion.p>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="font-condensed text-5xl md:text-7xl lg:text-8xl leading-none tracking-wide text-white uppercase mb-8"
        >
          Alinhamento<br/>
          <span className="text-gray-400">Estratégico</span><br/>
          BEXP <span className="text-[#FF1E1E]">x</span> The End
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="text-gray-400 text-lg md:text-xl font-light tracking-wide max-w-2xl"
        >
          "Do primeiro corte ao ecossistema de prestígio."
        </motion.p>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.05, scale: 1 }}
        transition={{ duration: 2 }}
        className="absolute w-[600px] h-[600px] border border-white rounded-full pointer-events-none"
      />
      <div className="absolute w-[1px] h-full bg-[#111] left-1/2 pointer-events-none" />
      <div className="absolute h-[1px] w-full bg-[#111] top-1/2 pointer-events-none" />

    </section>
  );
};

export default HeroSection;
