import React from 'react';
import { motion } from 'framer-motion';

const ProofSection = ({ id, navTitle }) => {
  const deliverables = [
    {
      title: "Auditoria e Benchmarking",
      desc: "Análise profunda dos canais da BEXP versus os principais concorrentes do mercado."
    },
    {
      title: "Estratégia de Conteúdo",
      desc: "Mapa do ecossistema de iniciativas mostrando para onde vão as sinergias dos filmes captados."
    },
    {
      title: "Briefing Criativo Consolidado",
      desc: "Documento detalhando os códigos visuais da Porsche e os outputs audiovisuais esperados."
    },
    {
      title: "Visão Pragmática de ROI",
      desc: "A percepção clara de valor em contratar uma produtora estruturada versus captações isoladas."
    }
  ];

  return (
    <section 
      id={id} 
      data-nav-title={navTitle}
      className="snap-start min-h-screen w-full flex flex-col justify-center p-8 md:p-24"
    >
      <div className="max-w-5xl w-full mx-auto">
        
        <div className="mb-12 text-center md:text-left">
           <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="font-condensed text-4xl md:text-5xl tracking-widest text-[#FF1E1E] mb-4 uppercase"
          >
            Escopo Operacional & Entregáveis
          </motion.h2>
          <p className="text-gray-400 text-lg">Para garantir o sucesso, nossa entrega para a BEXP via The End contemplará:</p>
        </div>

        <div className="border-t border-[#333]">
          {deliverables.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="border-b border-[#333] py-8 flex flex-col md:flex-row md:items-center hover:bg-[#050505] transition-colors gap-4 md:gap-8 group"
            >
              <span className="text-gray-600 font-condensed text-2xl w-16 px-4 group-hover:text-[#FF1E1E] transition-colors">{`0${index + 1}`}</span>
              <div className="flex-1">
                <h3 className="text-white text-xl md:text-3xl font-light mb-2">{item.title}</h3>
                <p className="text-gray-500 font-light text-sm md:text-base">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
        
        <motion.div 
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           viewport={{ once: true }}
           transition={{ delay: 0.6 }}
           className="mt-12 text-sm text-gray-500 tracking-wide uppercase flex flex-col md:flex-row justify-between gap-4"
        >
           <span className="text-[#FF1E1E]">Reasons to Believe //</span>
           <span className="text-left md:text-right max-w-md">
             A BEXP já executa um calendário prático de excelência. A <strong className="text-white">The End</strong> possui o rigor estético para traduzir isso para o audiovisual de forma infinitamente superior a captações convencionais.
           </span>
        </motion.div>
      </div>
    </section>
  );
};

export default ProofSection;
