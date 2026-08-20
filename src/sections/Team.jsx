import { Check, Zap } from 'lucide-react';
import { site } from '../data/site';

function Team() {
  const plans = [
    {
      name: "PLANILHAS DE TREINO",
      price: "R$ 149",
      period: "/mês",
      description: "Para quem já treina e quer direção técnica.",
      features: [
        "Treino atualizado a cada 30 dias",
        "Vídeos de execução de cada exercício",
        "Ajustes por formulário mensal",
        "Entrega organizada em formato digital"
      ],
      popular: false,
      buttonText: "QUERO MINHA PLANILHA",
      message: "Olá! Tenho interesse no plano Planilhas de Treino (R$ 149/mês) e quero começar."
    },
    {
      name: "CONSULTORIA ONLINE",
      price: "R$ 397",
      period: "/mês",
      description: "O método completo, onde você estiver.",
      features: [
        "Avaliação biomecânica por vídeo",
        "Periodização individualizada",
        "Estratégia alimentar integrada",
        "WhatsApp direto comigo, todos os dias",
        "Call de alinhamento quinzenal"
      ],
      popular: true,
      buttonText: "COMEÇAR AGORA",
      message: "Olá! Quero começar a Consultoria Online (R$ 397/mês). Como faço?"
    },
    {
      name: "PERSONAL PRESENCIAL",
      price: "R$ 890",
      period: "/mês",
      description: "Treinos assistidos em Brasília e região (DF).",
      features: [
        "8 sessões presenciais por mês",
        "Avaliação física completa a cada ciclo",
        "Ajuste de técnica em tempo real",
        "Plano de treino para dias extras"
      ],
      popular: false,
      buttonText: "VERIFICAR AGENDA",
      message: "Olá! Gostaria de verificar a disponibilidade na sua agenda para o Personal Presencial (R$ 890/mês)."
    }
  ];

  return (
    <section id="team" className="py-24 bg-[#0e1412] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <h3 className="text-3xl sm:text-5xl font-black text-white uppercase">ESCOLHA COMO QUER SER <span className="text-emerald-500">ACOMPANHADO</span></h3>
          <p className="text-gray-400 text-lg">Soluções estruturadas para caber na sua rotina e entregar o máximo de resultado.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, index) => (
            <div 
              key={index} 
              className={`bg-[#121816] rounded-3xl p-8 border flex flex-col justify-between transition-all relative ${
                plan.popular ? 'border-emerald-500 shadow-[0_0_30px_rgba(16,185,129,0.15)] lg:-translate-y-2' : 'border-emerald-500/20'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-emerald-500 text-black px-4 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider flex items-center gap-1 shadow-md">
                  <Zap className="w-3.5 h-3.5 fill-black" /> Mais Escolhido
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <h4 className="text-xl font-black text-white mb-2 uppercase tracking-wide">{plan.name}</h4>
                  <p className="text-gray-400 text-sm">{plan.description}</p>
                </div>

                <div className="flex items-baseline gap-1">
                  <span className="text-4xl sm:text-5xl font-black text-emerald-400">{plan.price}</span>
                  <span className="text-gray-400 text-sm font-medium">{plan.period}</span>
                </div>

                <div className="space-y-3 pt-4 border-t border-gray-800">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-sm text-gray-300">
                      <Check className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-8">
                <a 
                  href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(plan.message)}`}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className={`w-full py-4 rounded-xl font-extrabold transition-all flex items-center justify-center text-center uppercase tracking-wide text-sm ${
                    plan.popular 
                      ? 'bg-emerald-500 hover:bg-emerald-400 text-black shadow-[0_0_20px_rgba(16,185,129,0.3)]' 
                      : 'border border-emerald-500/40 hover:bg-emerald-500/10 text-emerald-400'
                  }`}
                >
                  {plan.buttonText}
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Team;