import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Camera, MonitorPlay, Smartphone, Briefcase } from 'lucide-react';

const Q4_TheEngagement = ({ id, navTitle }) => {
  const getIntensityDots = (level) => {
    return (
      <div className="flex gap-[2px] mt-1">
        {[1, 2, 3, 4].map(i => (
          <div key={i} className={`w-3 h-1 ${i <= level ? 'bg-[#FF1E1E]' : 'bg-[#222]'}`}></div>
        ))}
      </div>
    );
  };

  const getIcon = (canal) => {
    switch (canal) {
      case 'WhatsApp': return <MessageCircle size={16} />;
      case 'Instagram': return <Camera size={16} />;
      case 'YouTube': return <MonitorPlay size={16} />;
      case 'TikTok / Reels': return <Smartphone size={16} />;
      case 'LinkedIn': return <Briefcase size={16} />;
      default: return null;
    }
  };

  const matrixData = [
    {
      audience: "O INSIDER",
      subtitle: "(CLIENTE ATUAL)",
      channels: [
        { name: "WhatsApp", intensity: 4, label: "Troféu Digital", desc: "Same-Day Edits entregues em mãos no WhatsApp VIP." },
        { name: "Instagram", intensity: 3, label: "Espelho Social", desc: "Produção contínua de lifestyle e color grading." }
      ]
    },
    {
      audience: "O OUTSIDER",
      subtitle: "(PROSPECT)",
      channels: [
        { name: "TikTok / Reels", intensity: 4, label: "Aquisição Visceral", desc: "Snackables de ASMR agressivos." },
        { name: "YouTube", intensity: 3, label: "A Magia BEXP", desc: "Documentários 4K da grandeza inatingível." }
      ]
    },
    {
      audience: "O B2B",
      subtitle: "(PATROCINADOR)",
      channels: [
        { name: "LinkedIn", intensity: 4, label: "A Vitrine de Deal", desc: "Recortes cirúrgicos da The End focados no QI." },
        { name: "YouTube", intensity: 3, label: "Sizzle Reel", desc: "Portfólio para os iPads de Vendas." }
      ]
    }
  ];

  const steps = [
    { step: "01", title: "Descoberta", subtitle: "Isca TikTok", desc: "ASMR topo de funil desperta o desejo." },
    { step: "02", title: "Test Drive", subtitle: "Educação YouTube", desc: "Guias premium para aquecer o ticket." },
    { step: "03", title: "Handover", subtitle: "Unboxing Cinematográfico", desc: "Vídeo épico do dia da entrega via WhatsApp." },
    { step: "04", title: "Track Day", subtitle: "Same-Day Edit", desc: "Edição na velocidade da luz ostentando a vivência." },
    { step: "05", title: "Up-Sell", subtitle: "Dark Social", desc: "Teasers segmentados reiniciando o funil VIP." }
  ];

  return (
    <section 
      id={id} 
      data-nav-title={navTitle}
      className="snap-start min-h-screen w-full flex flex-col justify-center p-8 md:p-24 bg-black border-y border-[#111]"
    >
      <div className="max-w-7xl w-full mx-auto">
        <div className="mb-16">
            <div className="flex items-center gap-4 mb-4">
                <div className="h-[1px] w-12 bg-[#FF1E1E]"></div>
                <h2 className="font-condensed text-xl tracking-widest text-[#FF1E1E] uppercase">4. Where & how will we engage them?</h2>
            </div>
            <h3 className="text-4xl md:text-5xl font-condensed tracking-widest text-white uppercase ml-16 mt-4">
              O Engajamento
            </h3>
        </div>

        <div className="flex flex-col gap-16">
            
            {/* THE MATRIX */}
            <div className="flex flex-col gap-4">
               {matrixData.map((row, i) => (
                    <div key={i} className="flex flex-col lg:flex-row border border-[#1a1a1a] bg-[#050505]">
                        <div className="lg:w-1/4 p-6 border-b lg:border-b-0 lg:border-r border-[#1a1a1a] flex flex-col justify-center">
                            <h4 className="text-white font-condensed text-2xl uppercase mb-1">{row.audience}</h4>
                            <p className="text-[#FF1E1E] text-[10px] tracking-widest uppercase font-bold">{row.subtitle}</p>
                        </div>
                        <div className="lg:w-3/4 p-6 grid grid-cols-1 md:grid-cols-2 gap-4 bg-black">
                            {row.channels.map((ch, j) => (
                                <div key={j} className="p-4 border border-[#111] bg-[#0a0a0a] flex flex-col group hover:border-[#333] transition-colors">
                                    <div className="flex justify-between items-center mb-4">
                                        <div className="flex items-center gap-2 text-[#FF1E1E]">
                                            {getIcon(ch.name)}
                                            <span className="text-xs uppercase">{ch.name}</span>
                                        </div>
                                        {getIntensityDots(ch.intensity)}
                                    </div>
                                    <h5 className="text-white text-sm uppercase tracking-wider mb-2">{ch.label}</h5>
                                    <p className="text-gray-500 text-xs font-light">{ch.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {/* THE CRM JOURNEY */}
            <motion.div 
               initial={{ opacity: 0 }}
               whileInView={{ opacity: 1 }}
               viewport={{ once: true }}
               className="border-t border-[#222] pt-16"
            >
                <div className="mb-12">
                     <h4 className="font-condensed text-2xl tracking-widest text-[#FF1E1E] uppercase">A Régua de Operação (CRM)</h4>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                    {steps.map((item, index) => (
                        <div key={index} className="flex flex-col border border-[#1a1a1a] bg-[#050505] p-6 relative group hover:border-[#FF1E1E] transition-colors">
                            <span className="text-[#FF1E1E] font-condensed text-xl mb-3">{item.step} //</span>
                            <h5 className="text-white font-condensed tracking-widest uppercase mb-1">{item.title}</h5>
                            <p className="text-gray-500 text-[10px] uppercase font-bold mb-4">{item.subtitle}</p>
                            <p className="text-gray-400 text-xs font-light leading-relaxed">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Q4_TheEngagement;
