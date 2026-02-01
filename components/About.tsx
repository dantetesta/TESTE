import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          <div className="w-full lg:w-1/2 relative order-2 lg:order-1">
            <div className="absolute inset-0 bg-emerald-500 transform translate-x-3 translate-y-3 rounded-2xl"></div>
            <img 
              src="https://picsum.photos/600/800" 
              alt="Dr. Dante Testa" 
              className="relative rounded-2xl w-full h-auto shadow-xl object-cover grayscale hover:grayscale-0 transition-all duration-500"
            />
          </div>

          <div className="w-full lg:w-1/2 order-1 lg:order-2">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Conheça o Dr. Dante Testa</h2>
            <p className="text-emerald-400 text-lg font-medium mb-6">"Dedicação total à saúde de quem sempre está ao seu lado."</p>
            
            <div className="space-y-6 text-slate-300">
              <p>
                Com mais de 10 anos de experiência em clínica médica e cirúrgica de pequenos animais, o Dr. Dante Testa fundou seu consultório com um único propósito: oferecer medicina veterinária de excelência com um toque humano.
              </p>
              <p>
                Especialista em cuidados intensivos e medicina preventiva, ele acredita que o segredo para uma vida longa do seu pet está na prevenção e no acompanhamento rotineiro feito com carinho e atenção aos detalhes.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
                <span className="block text-3xl font-bold text-white mb-1">10+</span>
                <span className="text-sm text-slate-400">Anos de Experiência</span>
              </div>
              <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
                <span className="block text-3xl font-bold text-white mb-1">5k+</span>
                <span className="text-sm text-slate-400">Pets Atendidos</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;