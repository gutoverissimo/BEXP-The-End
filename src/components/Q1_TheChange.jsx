import React from 'react';
import { motion } from 'framer-motion';

const Q1_TheChange = ({ id, navTitle }) => {
  return (
    <section 
      id={id} 
      data-nav-title={navTitle}
      className="snap-start min-h-screen w-full flex flex-col justify-center p-8 md:p-24 bg-black border-y border-[#111]"
    >
      <div className="max-w-5xl w-full mx-auto">
        <div className="mb-16">
            <div className="flex items-center gap-4 mb-4">
                <div className="h-[1px] w-12 bg-[#FF1E1E]"></div>
                <h2 className="font-condensed text-xl tracking-widest text-gray-500 uppercase">1. What are we launching or changing?</h2>
            </div>
            <h3 className="text-4xl md:text-6xl font-condensed tracking-widest text-white uppercase ml-16 mt-4">
              A Mudança: <span className="text-[#FF1E1E]">A Fortaleza Proprietária</span>
            </h3>
        </div>

        <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="border-l-2 border-[#FF1E1E] pl-8 max-w-4xl ml-16"
        >
            <p className="text-white text-3xl md:text-4xl font-light italic font-serif leading-relaxed mb-8">
                "A engenharia alemã já vende o carro. O que nós vamos construir é o <span className="font-bold">desejo absoluto de pertencer</span>."
            </p>
            <p className="text-gray-400 font-light text-xl leading-relaxed mb-6">
                O mercado de luxo automotivo está preso à obviedade: concessionárias agem como supermercados, reféns de comunicação fria, clichê e transacional. A BEXP traça a sua linha aqui.
            </p>
            <p className="text-gray-400 font-light text-xl leading-relaxed">
                Vamos decretar o fim da dispersão de mídia e erguer uma <span className="text-white font-medium">Fortaleza Proprietária</span>. Para tornar a concorrência irrelevante, usaremos a estética como barreira, transformando a BEXP no ecossistema de networking mais exclusivo do país.
            </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Q1_TheChange;
