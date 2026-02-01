import React from 'react';
import { Phone, MapPin, Clock, MessageCircle } from 'lucide-react';
import { WHATSAPP_NUMBER, WHATSAPP_MESSAGE } from '../constants';

const Contact: React.FC = () => {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

  return (
    <section id="contact" className="py-24 bg-emerald-950 relative overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-600/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-800/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-slate-900 rounded-3xl p-8 md:p-16 shadow-2xl border border-emerald-900/50">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">Pronto para agendar?</h2>
              <p className="text-slate-300 mb-8 text-lg">
                Seu pet merece o melhor cuidado. Entre em contato conosco agora mesmo para tirar dúvidas ou marcar uma visita.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <MapPin className="h-6 w-6 text-emerald-500 mt-1 mr-4" />
                  <div>
                    <h4 className="text-white font-medium">Localização</h4>
                    <p className="text-slate-400">Rua dos Animais Felizes, 123 - Centro</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Clock className="h-6 w-6 text-emerald-500 mt-1 mr-4" />
                  <div>
                    <h4 className="text-white font-medium">Horário</h4>
                    <p className="text-slate-400">Seg - Sex: 08h às 19h<br/>Sáb: 08h às 14h</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Phone className="h-6 w-6 text-emerald-500 mt-1 mr-4" />
                  <div>
                    <h4 className="text-white font-medium">Telefone</h4>
                    <p className="text-slate-400">(11) 9999-9999</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-emerald-900/20 p-8 rounded-2xl border border-emerald-500/20 text-center">
              <MessageCircle className="h-16 w-16 text-emerald-400 mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-white mb-4">Fale no WhatsApp</h3>
              <p className="text-slate-300 mb-8">
                A maneira mais rápida de falar com o Dr. Dante. Clique no botão abaixo para iniciar a conversa.
              </p>
              <a 
                href={whatsappUrl}
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center justify-center w-full px-6 py-4 text-lg font-bold text-slate-900 bg-vet-green rounded-xl hover:bg-emerald-400 transition-all shadow-lg hover:shadow-emerald-500/25 transform hover:-translate-y-1"
              >
                Chamar no WhatsApp
              </a>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;