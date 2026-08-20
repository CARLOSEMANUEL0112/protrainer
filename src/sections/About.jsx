import { CheckCircle, MessageSquare } from 'lucide-react';
import { site } from '../data/site';

function About() {
  const whatsappMessage = "Fala, Carlos! Vi a parte sobre você no site e quero garantir minha vaga na consultoria. Como faço?";

  return (
    <section id="about" className="py-24 bg-[#0b0f0e] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Coluna da Esquerda: Textos e Tópicos */}
          <div className="space-y-6">
            
            <h2 className="text-3xl sm:text-5xl font-black text-white leading-tight uppercase">
              Quem é <span className="text-emerald-500">Carlos Emanuel</span>
            </h2>
            
            <p className="text-gray-300 text-lg leading-relaxed">
              Bacharel em Educação Física (CREF 000000-G/DF), com pós-graduação em Treinamento de Força e Biomecânica. Anos treinando de iniciantes absolutos a atletas, sempre com a mesma regra: nenhum treino sai igual ao de outro aluno.
            </p>

            {/* Lista de Qualificações com Check */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                <span className="text-gray-200 text-base">Pós-graduado em Biomecânica e Treinamento de Força</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                <span className="text-gray-200 text-base">Certificação em avaliação física e antropometria</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                <span className="text-gray-200 text-base">Atendimento presencial em Brasília e região (DF)</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                <span className="text-gray-200 text-base">Consultoria online para todo o Brasil e exterior</span>
              </div>
            </div>
          </div>

          {/* Coluna da Direita: Card de Chamada para Ação / Vagas */}
          <div className="relative">
            <div className="bg-[#121816] rounded-3xl p-8 sm:p-10 border border-emerald-500/20 shadow-xl space-y-6">
              <h3 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-wide">
                Vagas limitadas por ciclo
              </h3>
              
              <p className="text-gray-400 text-base leading-relaxed">
                Para manter o acompanhamento diário de verdade, abro apenas 12 novas vagas por mês na consultoria online e horários presenciais limitados no DF.
              </p>
              
              <div className="space-y-3 pt-2">
                <a 
                  href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold py-4 rounded-xl transition-all text-center shadow-[0_0_25px_rgba(16,185,129,0.3)] text-base uppercase"
                >
                  <MessageSquare className="w-5 h-5 fill-black" /> Garantir minha vaga
                </a>
                
                <p className="text-center text-gray-500 text-xs">
                  Resposta em até 2 horas em dias úteis
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;