import React from 'react';
import { motion } from 'framer-motion';

const QuoteSection = ({ id, navTitle }) => {
  return (
    <section 
      id={id} 
      data-nav-title={navTitle}
      className="snap-start min-h-[70vh] w-full flex items-center justify-center p-8 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#111] via-black to-black"
    >
      <div className="max-w-5xl w-full text-center">
        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <span className="text-[#FF1E1E] text-8xl font-serif leading-none block mb-4 opacity-50">"</span>
          <p className="text-3xl md:text-5xl lg:text-6xl text-white font-light leading-tight tracking-wide">
            Estar no ecossistema da BEXP é uma experiência incomparável. O nível de relacionamento, os eventos e o privilégio de ser um cliente vai muito além de ter um <strong className="font-medium text-[#FF1E1E]">Porsche</strong> na garagem.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default QuoteSection;
