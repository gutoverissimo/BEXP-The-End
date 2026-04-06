import React from 'react';

const Footer = () => {
  return (
    <footer className="snap-start min-h-[70vh] w-full flex flex-col justify-between p-8 md:p-24 border-t border-[#111]">
      
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
             <h2 className="font-condensed text-3xl md:text-5xl tracking-widest text-[#FF1E1E] mb-4">THE END</h2>
             <p className="text-gray-500 uppercase tracking-widest text-sm">Debriefing Estratégico</p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-end border-t border-[#222] pt-8 text-xs text-gray-500 uppercase tracking-widest">
        <div className="mb-4 md:mb-0">
          <p>© {new Date().getFullYear()} BEXP x THE END</p>
          <p className="mt-2">Todos os direitos reservados.</p>
        </div>
        <div className="text-left md:text-right">
           <p className="text-white mb-2">Contato Corporativo</p>
           <p>11 3032-9736</p>
           <p>atendimento@bexp.theend.tv</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
