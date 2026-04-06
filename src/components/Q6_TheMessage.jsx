import React from 'react';
import { motion } from 'framer-motion';

const Q6_TheMessage = ({ id, navTitle }) => {
  return (
    <section 
      id={id} 
      data-nav-title={navTitle}
      className="snap-start min-h-[80vh] w-full flex items-center justify-center p-8 bg-black border-y border-[#111]"
    >
      <div className="max-w-5xl w-full text-center">
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <h2 className="font-condensed text-xl tracking-widest text-gray-500 uppercase mb-8">6. What one thing should the consumer take away from the idea?</h2>
          <p className="text-[#FF1E1E] tracking-[0.3em] uppercase mb-12 text-sm">Single-Minded Proposition</p>
          <p className="text-4xl md:text-5xl lg:text-7xl text-white font-condensed uppercase leading-snug tracking-wide">
            Onde a precisão alemã encontra o networking mais restrito do Brasil.
            <br/><br/>
            Estar na BEXP é estar <span className="text-[#FF1E1E]">um nível acima.</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Q6_TheMessage;
