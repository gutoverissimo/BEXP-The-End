import React from 'react';
import { motion } from 'framer-motion';

const StrategySection = ({ id, navTitle }) => {
  const strategies = [
    {
      title: "Blindagem Proprietária",
      desc: "Foco obsessivo nos canais da BEXP (Instagram/TikTok) para reter o tráfego qualificado."
    },
    {
      title: "Live Marketing Elevado",
      desc: "Eternizar as experiências de pista (Copa Porsche) com qualidade de cinema. O evento acontece, a obra fica."
    },
    {
      title: "Endosso de Pares",
      desc: "Utilizar os próprios formadores de opinião do networking BEXP para reverberar os cortes dinâmicos (snackables)."
    }
  ];

  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  const item = {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0, transition: { duration: 0.6 } }
  };

  return (
    <section 
      id={id} 
      data-nav-title={navTitle}
      className="snap-start min-h-screen w-full flex flex-col justify-center p-8 md:p-24 bg-[#0a0a0a]"
    >
      <div className="max-w-6xl w-full mx-auto">
        
        <div className="flex items-center gap-4 mb-4">
            <div className="h-[1px] w-12 bg-[#FF1E1E]"></div>
            <h2 className="font-condensed text-3xl tracking-widest text-[#FF1E1E] uppercase">Canais e Estratégia</h2>
        </div>
        <p className="text-gray-400 text-xl font-light mb-16 ml-16">A Tríade da Exclusividade</p>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {strategies.map((strat, i) => (
            <motion.div 
              key={i}
              variants={item}
              className="border border-[#1a1a1a] p-8 hover:border-[#FF1E1E] transition-colors duration-500 bg-black"
            >
              <div className="text-[#333] font-condensed text-4xl mb-6">0{i+1}</div>
              <h3 className="text-white text-xl md:text-2xl font-light mb-4 uppercase tracking-wider">{strat.title}</h3>
              <p className="text-gray-500 font-light text-sm md:text-base leading-relaxed">
                {strat.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default StrategySection;
