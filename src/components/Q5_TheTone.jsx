import React from 'react';
import { motion } from 'framer-motion';

const Q5_TheTone = ({ id, navTitle }) => {
  return (
    <section 
      id={id} 
      data-nav-title={navTitle}
      className="snap-start min-h-screen w-full flex flex-col justify-center p-8 md:p-24 bg-[#050505]"
    >
      <div className="max-w-6xl w-full mx-auto text-center">
        <motion.div
           initial={{ opacity: 0, y: 50 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 0.8 }}
        >
          <div className="flex flex-col items-center justify-center gap-4 mb-16">
            <h2 className="font-condensed text-xl tracking-widest text-[#FF1E1E] uppercase mb-4">5. How should the idea feel for the consumer?</h2>
            <p className="text-gray-400 text-sm md:text-base font-light tracking-widest uppercase mb-6">A Direção de Arte</p>
            <p className="text-[#FF1E1E] text-xs font-bold tracking-widest uppercase mb-2">A Síntese</p>
            <p className="text-4xl md:text-7xl text-white font-condensed uppercase tracking-widest">
              Visceral <span className="text-[#333]">/</span> Elegante
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0 text-left bg-black border border-[#1a1a1a]">
              <div className="p-12 md:p-16 border-b md:border-b-0 md:border-r border-[#1a1a1a] hover:bg-[#080808] transition-colors">
                  <h3 className="text-[#FF1E1E] font-condensed tracking-widest uppercase text-3xl mb-6">A Abordagem Visceral</h3>
                  <p className="text-gray-400 font-light leading-relaxed text-lg">
                      A agressividade da pista traduzida em pixels. O design de som atua como isca: o ronco grave que vibra na tela, o estalo metálico do escapamento, o clique milimétrico da porta. Com cortes rápidos e ângulos hiperfocados, entregamos a injeção de adrenalina exata para sequestrar a atenção do prospect em milissegundos.
                  </p>
              </div>
              <div className="p-12 md:p-16 hover:bg-[#080808] transition-colors relative">
                  <div className="absolute top-0 right-0 p-8 opacity-5">
                      <span className="font-condensed text-8xl leading-none italic">+</span>
                  </div>
                  <h3 className="text-white font-condensed tracking-widest uppercase text-3xl mb-6">A Cinematografia Elegante</h3>
                  <p className="text-gray-400 font-light leading-relaxed text-lg">
                      Onde a velocidade cede espaço à contemplação. A aplicação de color grading denso de cinema e o uso estratégico do silêncio para valorizar as texturas do carro e a exclusividade do evento. Abolimos a estética engessada do varejo automotivo; transformando num editorial de alta costura em movimento.
                  </p>
              </div>
          </div>

        </motion.div>
      </div>
    </section>
  );
};

export default Q5_TheTone;
