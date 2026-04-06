import React from 'react';
import { motion } from 'framer-motion';

const Q7_TheRTB = ({ id, navTitle }) => {
  const rtbs = [
    {
      num: "01",
      title: "Craft de Cinema",
      desc: "A BEXP entrega a melhor engenharia alemã; nós entregamos a estética à altura. Como uma casa de pós-produção global, aplicamos Color Grading cinematográfico (HDR) e Sound Design imersivo (ASMR) em cada peça. O conteúdo terá o peso e a textura de um editorial de luxo."
    },
    {
      num: "02",
      title: "Workflow de Alta Performance",
      desc: "O luxo exige timing. Unimos o rigor estético da publicidade à agilidade inegociável do Live Marketing. Nossa estrutura permite entregar desde campanhas HERO altamente polidas até Same-Day Edits viscerais, operando diretamente do pit lane de Interlagos para o WhatsApp do cliente."
    },
    {
      num: "03",
      title: "Engenharia de Formatos",
      desc: "Maximização absoluta do investimento. Um dia de captação na BEXP não gera apenas 'um vídeo', mas um ecossistema de ativos: mini-documentários para o YouTube, pílulas magnéticas para o TikTok e cápsulas VIP para CRM."
    }
  ];

  return (
    <section 
      id={id} 
      data-nav-title={navTitle}
      className="snap-start min-h-screen w-full flex flex-col justify-center p-8 md:p-24 bg-[#0a0a0a]"
    >
      <div className="max-w-5xl w-full mx-auto">
        <div className="mb-16">
            <h2 className="font-condensed text-xl tracking-widest text-[#FF1E1E] mb-4 uppercase">7. Why is any of this believable?</h2>
            <h3 className="font-condensed text-4xl md:text-6xl tracking-widest text-white mb-2 uppercase">Reason to Believe</h3>
            <p className="text-gray-400 text-xl font-light uppercase tracking-widest mb-12">A Chancela: Por que a The End?</p>
        </div>

        <div className="flex flex-col">
          {rtbs.map((rtb, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.15 }}
              className="flex flex-col md:flex-row gap-6 md:gap-12 py-10 border-b border-[#222] group"
            >
              <div className="md:w-1/3 flex items-start gap-4">
                  <span className="text-[#FF1E1E] font-condensed text-3xl tracking-widest">{rtb.num} //</span>
                  <h4 className="text-white text-2xl font-condensed tracking-widest uppercase transition-colors mt-1">{rtb.title}</h4>
              </div>
              
              <div className="md:w-2/3">
                  <p className="text-gray-400 font-light text-xl leading-relaxed group-hover:text-gray-200 transition-colors">
                    {rtb.desc}
                  </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Q7_TheRTB;
