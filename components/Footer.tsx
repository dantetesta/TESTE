import React from 'react';
import { PawPrint, Instagram, Facebook } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 py-12 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          <div className="flex items-center gap-2">
            <PawPrint className="h-6 w-6 text-emerald-600" />
            <span className="text-xl font-bold text-slate-200">Dr. Dante Testa</span>
          </div>

          <div className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Todos os direitos reservados.
          </div>

          <div className="flex gap-4">
            <a href="#" className="p-2 bg-slate-900 rounded-full text-slate-400 hover:text-emerald-500 transition-colors">
              <Instagram className="h-5 w-5" />
            </a>
            <a href="#" className="p-2 bg-slate-900 rounded-full text-slate-400 hover:text-emerald-500 transition-colors">
              <Facebook className="h-5 w-5" />
            </a>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;