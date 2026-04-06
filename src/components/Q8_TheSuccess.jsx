import React from 'react';
import { motion } from 'framer-motion';

const Q8_TheSuccess = ({ id, navTitle }) => {
  return (
    <section 
      id={id} 
      data-nav-title={navTitle}
      className="snap-start min-h-screen w-full flex flex-col justify-center p-8 md:p-24 bg-black border-t border-[#111]"
    >
      <div className="max-w-7xl w-full mx-auto">
        
        <div className="mb-16">
           <h2 className="font-condensed text-xl tracking-widest text-[#FF1E1E] mb-4 uppercase">8. What will success look like?</h2>
           <motion.h3 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="font-condensed text-5xl md:text-7xl tracking-widest text-white mb-4 uppercase"
          >
            A Entrega Real
          </motion.h3>
          <p className="text-gray-500 text-xl font-light uppercase tracking-widest mb-6">O verdadeiro Payout da nossa parceria</p>
          <p className="text-gray-300 mt-4 text-xl font-light border-l-2 border-[#FF1E1E] pl-6 max-w-3xl leading-relaxed">
            Para além de métricas de vaidade e engajamento vazio, a The End estrutura a sua entrega em três pilares diretos de Retorno sobre Investimento (ROI):
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
            <motion.div 
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.1 }}
               className="p-12 border border-[#222] bg-[#050505] hover:border-[#FF1E1E] transition-colors group relative overflow-hidden"
            >
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#FF1E1E] rounded-full blur-[100px] opacity-0 group-hover:opacity-20 transition-opacity duration-700"></div>
                <div className="text-[#FF1E1E] font-condensed text-3xl mb-8 group-hover:text-white transition-colors">01 //</div>
                <h4 className="text-2xl text-white font-condensed tracking-widest uppercase mb-4 h-16">Brand Equity Tangível</h4>
                <p className="text-gray-400 text-base font-light leading-relaxed">
                  O mercado compara preços; nós tornamos a comparação irrelevante. Entregamos uma elevação estética imediata (cinematografia e color grading global) que blinda a BEXP, posicionando a marca em um patamar inalcançável para a concorrência direta.
                </p>
            </motion.div>

            <motion.div 
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.2 }}
               className="p-12 border border-[#222] bg-[#050505] hover:border-[#FF1E1E] transition-colors group relative overflow-hidden"
            >
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#FF1E1E] rounded-full blur-[100px] opacity-0 group-hover:opacity-20 transition-opacity duration-700"></div>
                <div className="text-[#FF1E1E] font-condensed text-3xl mb-8 group-hover:text-white transition-colors">02 //</div>
                <h4 className="text-2xl text-white font-condensed tracking-widest uppercase mb-4 h-16">A Máquina de Retenção</h4>
                <p className="text-gray-400 text-base font-light leading-relaxed">
                  O conteúdo que trabalha pelo time comercial. Ao munir o cliente com 'Troféus Digitais' (unboxings viscerais e aftermovies) via WhatsApp, inflamamos seu orgulho. Ele se torna o canal de aquisição mais letal e barato da BEXP: a inveja do seu próprio networking.
                </p>
            </motion.div>

            <motion.div 
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.3 }}
               className="p-12 border border-[#222] bg-[#050505] hover:border-[#FF1E1E] transition-colors group relative overflow-hidden"
            >
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#FF1E1E] rounded-full blur-[100px] opacity-0 group-hover:opacity-20 transition-opacity duration-700"></div>
                <div className="text-[#FF1E1E] font-condensed text-3xl mb-8 group-hover:text-white transition-colors">03 //</div>
                <h4 className="text-2xl text-white font-condensed tracking-widest uppercase mb-4 h-16">Ativos de Monetização B2B</h4>
                <p className="text-gray-400 text-base font-light leading-relaxed">
                  Seus eventos deixam de ser custo e viram produtos rentáveis. Entregamos portfólios audiovisuais executivos de altíssima conversão, desenhados especificamente para a BEXP captar cotas de patrocínio milionárias junto a marcas high-ticket parceiras.
                </p>
            </motion.div>
        </div>

      </div>
    </section>
  );
};

export default Q8_TheSuccess;
