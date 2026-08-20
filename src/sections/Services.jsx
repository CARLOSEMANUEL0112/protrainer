import { Activity, Apple, MessageCircleHeart } from 'lucide-react';

function Services() {
  const services = [
    {
      icon: <Activity className="w-8 h-8 text-emerald-400" />,
      title: "AVALIAÇÃO BIOMECÂNICA",
      description: "Antes de levantar qualquer peso, eu analiso sua postura, mobilidade e limitações. Seu treino é desenhado sob medida para o seu corpo, longe de qualquer modelo genérico."
    },
    {
      icon: <Apple className="w-8 h-8 text-emerald-400" />,
      title: "DIETA AJUSTADA AOS TREINOS",
      description: "Alinhamos a sua estratégia alimentar de acordo com a intensidade dos seus treinos da semana, garantindo energia para render mais e queimar gordura de verdade."
    },
    {
      icon: <MessageCircleHeart className="w-8 h-8 text-emerald-400" />,
      title: "ACOMPANHAMENTO DIÁRIO",
      description: "Você fala diretamente comigo no WhatsApp. Me mande vídeos para eu corrigir sua execução, tirar dúvidas de carga e manter você firme no foco todos os dias."
    }
  ];

  return (
    <section id="services" className="py-24 bg-[#0e1412] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <h3 className="text-3xl sm:text-5xl font-black text-white">
            TRÊS PILARES QUE FAZEM O RESULTADO <span className="text-emerald-500">ACONTECER</span>
          </h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="bg-[#121816] p-8 rounded-2xl border border-emerald-500/20 hover:border-emerald-500/50 transition-all group hover:-translate-y-1 shadow-lg"
            >
              <div className="bg-emerald-500/10 w-16 h-16 rounded-xl flex items-center justify-center mb-6 border border-emerald-500/20 group-hover:bg-emerald-500/20 transition-all">
                {service.icon}
              </div>
              <h4 className="text-xl font-bold text-white mb-3 tracking-wide">{service.title}</h4>
              <p className="text-gray-300 text-sm leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Services;