import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { site } from '../data/site';

function Hero() {
  const whatsappMessage = "Fala, Carlos! Vi seu site e quero começar minha transformação com o seu acompanhamento. Como funciona?";

  return (
    <section className="relative overflow-hidden py-16 lg:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-900/20 via-[#0b0f0e] to-[#0b0f0e] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-6">
            
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-none text-white">
              SUPERE SEUS <span className="text-emerald-500 underline decoration-emerald-500/30">LIMITES</span> COM FOCO E RESULTADO.
            </h1>
            
            <p className="text-gray-400 text-lg sm:text-xl font-normal leading-relaxed">
              Treinamento personalizado, periodização inteligente e acompanhamento de perto para você alcançar o corpo que deseja.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <a 
                href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`}
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold px-7 py-4 rounded-xl transition-all shadow-[0_0_25px_rgba(16,185,129,0.4)] flex items-center justify-center gap-3 text-base sm:text-lg"
              >
                Começar Minha Transformação
                <ArrowRight className="w-5 h-5" />
              </a>
              
              <a 
                href="#team" 
                className="border border-emerald-500/30 hover:bg-emerald-500/10 font-bold px-7 py-4 rounded-xl transition-all flex items-center justify-center text-base sm:text-lg text-emerald-400 whitespace-nowrap"
              >
                Conhecer Planos
              </a>
            </div>

            <div className="flex items-center gap-6 pt-4 border-t border-gray-800/80">
              <div className="flex items-center gap-2 text-sm text-gray-300">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" /> +500 Alunos Transformados
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-300">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" /> Suporte Individual
              </div>
            </div>
          </div>

          {/* Lado da Foto do Personal */}
          <div className="relative flex justify-center">
            <div className="relative w-full max-w-md">
              {/* Efeito de brilho de fundo atrás da foto */}
              <div className="absolute inset-0 bg-emerald-500/20 rounded-3xl blur-2xl -z-10" />
              
              <div className="bg-[#121816] rounded-3xl p-3 border border-emerald-500/30 shadow-[0_0_40px_rgba(0,0,0,0.8)] overflow-hidden">
                <img 
                    src="/personal.jpg" 
                    alt="Personal Trainer" 
                    className="w-full h-[420px] object-cover rounded-2xl transition-all duration-500"
                    />
                <div className="p-4 text-center">
                  <h3 className="text-lg font-bold text-white">Especialista em Performance</h3>
                  <p className="text-xs text-emerald-400 font-semibold tracking-wider uppercase mt-1">Consultoria Online & Presencial</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;