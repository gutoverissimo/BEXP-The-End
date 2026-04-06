import React from 'react';
import { motion } from 'framer-motion';

const AudienceSection = ({ id, navTitle }) => {
  const audiences = [
    {
      title: "O Insider",
      subtitle: "Cliente Atual BEXP",
      profile: "Proprietários que já estão dentro de casa e frequentam os eventos.",
      role: "Retenção, Orgulho e Endosso. O conteúdo audiovisual deve fazê-los sentir que são a elite da elite. O objetivo é criar peças tão espetaculares (como vídeos dos track days e Copa Porsche) que eles tenham o desejo imediato de compartilhar em suas próprias redes, agindo como embaixadores orgânicos da marca."
    },
    {
      title: "O Outsider",
      subtitle: "Prospects e Clientes da Concorrência",
      profile: "Milionários que compram Porsche em outras concessionárias ou consomem marcas concorrentes diretas.",
      role: "Aquisição via FOMO (Fear of Missing Out). A comunicação deve gerar 'ciúmes'. O objetivo é mostrar a eles que comprar o carro em outro lugar é apenas levar um pedaço de metal; comprar na BEXP é ganhar o acesso ao networking e às experiências mais exclusivas do país."
    },
    {
      title: "O B2B",
      subtitle: "Parceiros e Patrocinadores",
      profile: "Marcas high-ticket (Private Banks, Alta Relojoaria, Real Estate) que desejam acessar o seleto grupo de clientes da BEXP.",
      role: "Geração de Receita B2B. Posicionar a BEXP não apenas como concessionária, mas como Hub de Mídia e Relacionamento. O conteúdo cinematográfico servirá como portfólio luxuoso para atrair patrocínios milionários."
    }
  ];

  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section 
      id={id} 
      data-nav-title={navTitle}
      className="snap-start min-h-screen w-full flex flex-col justify-center p-8 md:p-24 bg-black"
    >
      <div className="max-w-7xl w-full mx-auto">
        <div className="flex items-center gap-4 mb-4">
            <div className="h-[1px] w-12 bg-[#FF1E1E]"></div>
            <h2 className="font-condensed text-3xl tracking-widest text-[#FF1E1E] uppercase">A Audiência</h2>
        </div>
        <p className="text-gray-400 text-xl font-light mb-12 ml-16">A Tríade do Ecossistema UHNWI</p>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {audiences.map((aud, i) => (
            <motion.div 
              key={i}
              variants={item}
              className="border border-[#222] p-8 flex flex-col bg-gradient-to-b from-[#111] to-black hover:border-[#666] transition-colors duration-500 group"
            >
              <div className="mb-8">
                  <h3 className="text-[#FF1E1E] font-condensed text-3xl uppercase tracking-widest mb-2">{aud.title}</h3>
                  <p className="text-gray-400 text-xs tracking-widest uppercase font-medium">{aud.subtitle}</p>
              </div>
              <div className="mb-8">
                  <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-2 border-b border-[#333] pb-2">O Perfil</h4>
                  <p className="text-gray-300 font-light text-sm">{aud.profile}</p>
              </div>
              <div className="flex-1">
                  <h4 className="text-[#FF1E1E] text-xs font-bold uppercase tracking-wider mb-2 border-b border-[#333] pb-2">Papel da Comunicação</h4>
                  <p className="text-gray-400 font-light text-sm leading-relaxed">{aud.role}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default AudienceSection;
