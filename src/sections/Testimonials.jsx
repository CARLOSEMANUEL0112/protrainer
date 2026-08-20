import { Star } from 'lucide-react';

function Testimonials() {
  const transformations = [
    {
      name: "Rafael M.",
      result: "6 meses · -14kg",
      image: "/resultado1.jpg" // Puxa direto da pasta public
    },
    {
      name: "Juliana P.",
      result: "8 meses · +7kg de massa magra",
      image: "/resultado2.jpg" // Puxa direto da pasta public
    }
  ];

  const testimonials = [
    {
      name: "Rafael M.",
      text: "Já tinha tentado de tudo. O que mudou foi o acompanhamento diário: o personal ajustava o treino conforme minha semana real, não a semana ideal.",
      role: "-14kg em 6 meses"
    },
    {
      name: "Juliana P.",
      text: "A avaliação biomecânica resolveu uma dor no ombro que eu carregava há dois anos. Hoje treino pesado e sem medo.",
      role: "+7kg de massa magra"
    },
    {
      name: "Diego A.",
      text: "Periodização séria, com números. Bati todos os meus recordes de agachamento e supino no último ciclo.",
      role: "Voltou a competir"
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-[#0b0f0e] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* PARTE 1: ANTES E DEPOIS */}
        <div>
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight uppercase">
              ANTES E DEPOIS DE QUEM <span className="text-emerald-500">SEGUIU O PROCESSO</span>
            </h3>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {transformations.map((item, index) => (
              <div 
                key={index} 
                className="bg-[#121816] rounded-2xl overflow-hidden border border-gray-800 shadow-xl flex flex-col"
              >
                {/* Imagem Completa (Já dividida Antes/Depois no arquivo) */}
                <div className="w-full bg-[#121816] relative overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={`Transformação ${item.name}`} 
                    className="w-full h-auto object-cover object-center"
                  />
                </div>

                {/* Rodapé do Card */}
                <div className="px-5 py-4 flex items-center justify-between bg-[#121816]">
                  <h4 className="text-white font-bold text-sm sm:text-base">{item.name}</h4>
                  <span className="text-emerald-500 font-medium text-xs sm:text-sm">
                    {item.result}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* PARTE 2: DEPOIMENTOS EM CARDS */}
        <div>
          <div className="grid md:grid-cols-3 gap-6 items-stretch">
            {testimonials.map((t, index) => (
              <div 
                key={index} 
                className="bg-[#121816] p-6 sm:p-8 rounded-2xl border border-emerald-500/10 hover:border-emerald-500/30 transition-all flex flex-col justify-between shadow-xl"
              >
                <div className="space-y-4">
                  <div className="flex gap-1 text-emerald-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-emerald-500" />
                    ))}
                  </div>

                  <p className="text-gray-400 text-sm italic leading-relaxed">
                    "{t.text}"
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-gray-800 flex items-center justify-between">
                  <div>
                    <h4 className="text-white font-bold text-sm">{t.name}</h4>
                    <p className="text-emerald-500 text-xs font-medium mt-0.5">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

export default Testimonials;