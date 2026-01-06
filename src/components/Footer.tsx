
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-slate-500 text-sm">
          © {new Date().getFullYear()} Portfólio Dev Jr. Todos os direitos reservados.
        </div>
        
        <div className="flex gap-6">
          <a href="#" className="text-slate-500 hover:text-purple-400 transition-colors">LinkedIn</a>
          <a href="#" className="text-slate-500 hover:text-purple-400 transition-colors">GitHub</a>
          <a href="#" className="text-slate-500 hover:text-purple-400 transition-colors">Twitter</a>
          <a href="#" className="text-slate-500 hover:text-purple-400 transition-colors">Instagram</a>
        </div>
        
        <div className="text-slate-400 text-sm font-medium">
          Feito com <span className="text-pink-500">❤️</span> e <span className="text-blue-500">React</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
