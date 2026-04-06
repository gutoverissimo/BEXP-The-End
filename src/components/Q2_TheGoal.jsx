import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

const Q2_TheGoal = ({ id, navTitle }) => {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    {
      id: "stuttgart",
      name: "Porsche Center Stuttgart",
      boaPratica: "Tradição e volume de eventos de pista.",
      lacuna: "Comunicação institucional fria, com \"cara de loja\", sem embalagem cinematográfica."
    },
    {
      id: "via-italia",
      name: "Via Itália",
      boaPratica: "Posicionamento inatingível e desejo supremo.",
      lacuna: "Dependência de imagens globais da matriz; falta de visceralidade e networking local brasileiro."
    },
    {
      id: "osten",
      name: "Osten Group",
      boaPratica: "Inteligência de ecossistema B2B e jornada financeira.",
      lacuna: "Estética transacional e \"engessada\"; falta a paixão e o design de som que o luxo Porsche exige."
    }
  ];

  return (
    <section 
      id={id} 
      data-nav-title={navTitle}
      className="snap-start min-h-screen w-full flex flex-col justify-center p-8 md:p-24 bg-[#0a0a0a]"
    >
      <div className="max-w-7xl w-full mx-auto">
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 1 }}
        >
          <div className="flex flex-col items-center mb-16 text-center">
            <h2 className="font-condensed text-xl tracking-widest text-[#FF1E1E] uppercase mb-6">2. What’s our big, hairy, audacious goal?</h2>
            <h3 className="font-condensed text-5xl md:text-7xl tracking-widest text-white mb-4 uppercase leading-none">
              A Supremacia do Pertencimento
            </h3>
          </div>

          <div className="flex flex-col xl:flex-row gap-16 border-t border-[#222] pt-16">
            
            <div className="xl:w-5/12 flex flex-col justify-center border-l-2 border-[#333] pl-8">
               <p className="text-2xl md:text-4xl text-gray-300 font-light leading-snug mb-8">
                "Tornar a BEXP a referência <strong className="text-white">definitiva em Porsche</strong> no Brasil."
              </p>
              <p className="text-lg text-gray-400 font-light leading-relaxed">
                Nosso objetivo não é criar audiência, é <strong>criar súditos</strong>. Queremos que o privilégio de pertencer ao ecossistema BEXP seja tão desejado quanto o próprio veículo na garagem. 
                <br/><br/>
                Para isso, precisamos superar os padrões dos grandes players e <strong>tornar a concorrência irrelevante.</strong>
              </p>
            </div>

            <div className="xl:w-7/12 flex flex-col">
                <div className="flex border-b border-[#222] mb-8 overflow-x-auto no-scrollbar">
                    {tabs.map((tab, index) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(index)}
                            className={`px-6 py-4 font-condensed tracking-widest uppercase text-[15px] md:text-lg whitespace-nowrap transition-colors relative ${activeTab === index ? 'text-[#FF1E1E]' : 'text-gray-600 hover:text-gray-400'}`}
                        >
                            {tab.name}
                            {activeTab === index && (
                                <motion.div 
                                    layoutId="benchmarking-tab"
                                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#FF1E1E]"
                                />
                            )}
                        </button>
                    ))}
                </div>

                <div className="min-h-[250px] bg-[#050505] border border-[#1a1a1a] p-8 md:p-12 relative overflow-hidden group hover:border-[#333] transition-colors">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.3 }}
                            className="flex flex-col h-full"
                        >
                            <div className="mb-8">
                                <h4 className="text-gray-600 text-xs font-bold tracking-widest uppercase mb-3">O Que Eles Fazem (A Boa Prática)</h4>
                                <div className="flex items-start gap-4">
                                    <ChevronRight className="text-[#FF1E1E] shrink-0 mt-1" size={16} />
                                    <p className="text-white text-lg font-light leading-relaxed">{tabs[activeTab].boaPratica}</p>
                                </div>
                            </div>
                            
                            <div className="border-t border-[#222] pt-8">
                                <h4 className="text-gray-600 text-xs font-bold tracking-widest uppercase mb-3 text-[#FF1E1E]">A Grande Lacuna</h4>
                                <div className="flex items-start gap-4">
                                    <ChevronRight className="text-gray-600 shrink-0 mt-1" size={16} />
                                    <p className="text-gray-400 text-lg font-light leading-relaxed">{tabs[activeTab].lacuna}</p>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>

          </div>

        </motion.div>
      </div>
    </section>
  );
};

export default Q2_TheGoal;
