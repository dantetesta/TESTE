import React from 'react';
import { ArrowRight } from 'lucide-react';
import { WHATSAPP_NUMBER, WHATSAPP_MESSAGE } from '../constants';

const Hero: React.FC = () => {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950 z-0" />
      
      {/* Decorative Circles */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-emerald-700/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          
          <div className="w-full md:w-1/2 space-y-8 text-center md:text-left">
            <div className="inline-block px-4 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-sm font-semibold mb-4">
              🐾 Amor e Medicina Veterinária
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Cuidando do seu <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">
                melhor amigo
              </span> <br />
              com o coração.
            </h1>
            <p className="text-lg text-slate-400 max-w-lg mx-auto md:mx-0">
              Atendimento veterinário especializado, onde o bem-estar do seu pet é a nossa prioridade número um. Agende uma consulta hoje mesmo.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a 
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full text-slate-900 bg-vet-green hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/20 transform hover:-translate-y-1"
              >
                Agendar no WhatsApp
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
              <a 
                href="#services"
                className="inline-flex items-center justify-center px-8 py-3 border border-slate-700 text-base font-medium rounded-full text-white hover:bg-slate-800 transition-all"
              >
                Nossos Serviços
              </a>
            </div>
          </div>

          <div className="w-full md:w-1/2 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-slate-800 transform rotate-2 hover:rotate-0 transition-transform duration-500">
              <img 
                src="https://picsum.photos/800/800" 
                alt="Veterinário cuidando de um cão" 
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent flex items-end p-8">
                <div className="bg-slate-900/60 backdrop-blur-md p-4 rounded-xl border border-white/10">
                  <p className="text-emerald-300 font-bold">"Eles não falam, mas seus olhos dizem tudo."</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;