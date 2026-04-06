import React from 'react';
import { motion } from 'framer-motion';
import { MonitorPlay, Smartphone, Briefcase, MessageCircle, Camera, ShieldCheck } from 'lucide-react';

const Q3_TheAudience = ({ id, navTitle }) => {
  const audiences = [
    {
      title: "O INSIDER",
      subtitle: "(Inseridos no ecossistema BEXP)",
      role: "Retenção e Endosso. Transformá-los em embaixadores orgânicos entregando conteúdos que afaguem o ego e os orgulhem de pertencer."
    },
    {
      title: "O OUTSIDER",
      subtitle: "(Prospects & Concorrência)",
      role: "Gerar FOMO (medo de ficar de fora). Esfregar na cara deles o clube de networking imensurável que estão perdendo ao comprar em outro lugar."
    },
    {
      title: "O ECOSSISTEMA B2B",
      subtitle: "(Patrocinadores / Marcas High-Ticket)",
      role: "Monetização e Autoridade. Usar o peso e estética do conteúdo como prova irrefutável da qualificação do público para vender cotas."
    }
  ];

  const channels = [
    { icon: <Camera size={20} />, name: "Instagram", desc: "Hub de Lifestyle e Vitrine diária." },
    { icon: <MonitorPlay size={20} />, name: "YouTube", desc: "Home Cinema de Conteúdo HERO." },
    { icon: <Smartphone size={20} />, name: "TikTok / Reels", desc: "Motor de aquisição visceral." },
    { icon: <Briefcase size={20} />, name: "LinkedIn", desc: "A vitrine B2B de networking." },
    { icon: <MessageCircle size={20} />, name: "WhatsApp", desc: "Entrega 1-a-1 de ativos VIPs." }
  ];

  return (
    <section 
      id={id} 
      data-nav-title={navTitle}
      className="snap-start min-h-screen w-full flex flex-col justify-center p-8 md:p-24 bg-[#050505]"
    >
      <div className="max-w-7xl w-full mx-auto">
        <div className="mb-16">
            <div className="flex items-center gap-4 mb-4">
                <div className="h-[1px] w-12 bg-[#FF1E1E]"></div>
                <h2 className="font-condensed text-xl tracking-widest text-[#FF1E1E] uppercase">3. Who are we speaking to?</h2>
            </div>
            <h3 className="text-4xl md:text-5xl font-condensed tracking-widest text-white uppercase ml-16 mt-4">
              A Audiência
            </h3>
        </div>

        {/* Audiences */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {audiences.map((aud, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.15 }}
              className="border border-[#111] p-8 md:p-10 flex flex-col bg-black hover:border-gray-700 transition-colors duration-500 group"
            >
              <div className="mb-8">
                  <h4 className="text-white font-condensed text-2xl lg:text-3xl uppercase tracking-widest mb-2">{aud.title}</h4>
                  <p className="text-gray-500 text-xs tracking-widest uppercase font-bold">{aud.subtitle}</p>
              </div>
              <div className="mt-auto border-t border-[#222] pt-6 group-hover:border-[#FF1E1E] transition-colors">
                  <p className="text-[#FF1E1E] text-xs font-bold uppercase tracking-wider mb-3">Papel Estratégico</p>
                  <p className="text-gray-400 font-light text-sm leading-relaxed">{aud.role}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Owned Media Fortress */}
        <motion.div 
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           viewport={{ once: true }}
           transition={{ delay: 0.6 }}
           className="border-t border-[#222] flex flex-col xl:flex-row gap-8 pt-12"
        >
             <div className="xl:w-1/3">
                 <div className="flex items-center gap-3 text-[#FF1E1E] mb-6">
                     <ShieldCheck size={28} />
                     <h4 className="text-white font-condensed tracking-widest text-2xl uppercase">A Fortaleza Proprietária</h4>
                 </div>
                 <p className="text-gray-400 font-light text-sm leading-relaxed border-l-2 border-[#FF1E1E] pl-4">
                    Com os públicos definidos, o objetivo final é empurrá-los para consolidar o ecossistema proprietário (<span className="text-white font-medium">Owned Media</span>), reduzindo dramaticamente a dependência histórica de anúncios isolados de performance.
                 </p>
             </div>
             
             <div className="xl:w-2/3 grid grid-cols-2 md:grid-cols-5 gap-4">
                {channels.map((ch, i) => (
                    <div key={i} className="p-4 border border-[#222] bg-black flex flex-col gap-3 hover:border-[#FF1E1E] transition-colors duration-300 items-center text-center">
                        <div className="text-white mb-2">{ch.icon}</div>
                        <span className="font-condensed tracking-widest uppercase text-sm text-white">{ch.name}</span>
                        <p className="text-gray-600 font-light text-[10px] leading-relaxed uppercase">{ch.desc}</p>
                    </div>
                ))}
             </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Q3_TheAudience;
