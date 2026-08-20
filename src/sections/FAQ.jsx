import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const questions = [
    {
      q: "Serve para iniciantes?",
      a: "Sim, 100%! O treino é totalmente individualizado de acordo com o seu nível atual de experiência, biotipo e tempo disponível, garantindo que você evolua com segurança."
    },
    {
      q: "Como recebo os treinos?",
      a: "O seu treino é enviado diretamente de forma personalizada (via PDF, planilha ou suporte), contendo todas as orientações, divisões e instruções detalhadas para você executar cada exercício com segurança."
    },
    {
      q: "Preciso de academia completa?",
      a: "Não! O treino é montado de acordo com a sua realidade e os equipamentos disponíveis na academia que você frequenta ou até mesmo em casa."
    },
    {
      q: "Quem responde no WhatsApp?",
      a: "Você terá contato direto comigo via WhatsApp para tirar dúvidas, ajustar o treino ou receber orientações sobre a execução dos exercícios."
    },
    {
      q: "Existe fidelidade ou multa?",
      a: "Não há fidelidade abusiva ou multas complexas. Você tem total liberdade sobre a continuidade do seu acompanhamento."
    },
    {
      q: "Em quanto tempo vejo resultado?",
      a: "As primeiras mudanças de disposição e força aparecem em 3 a 4 semanas. Alterações visíveis de composição corporal, entre 8 e 12 semanas de constância."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-[#0b0f0e] relative overflow-hidden">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center space-y-3 mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight uppercase">
            PERGUNTAS <span className="text-emerald-500">FREQUENTES</span>
          </h2>
        </div>

        <div className="space-y-4">
          {questions.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={index} 
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen 
                    ? 'bg-[#121816] border-emerald-500/40 shadow-lg shadow-emerald-500/5' 
                    : 'bg-[#121816]/60 border-emerald-500/10 hover:border-emerald-500/25'
                }`}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full py-5 px-6 flex items-center justify-between text-left focus:outline-none cursor-pointer"
                >
                  <span className="text-white font-bold text-base sm:text-lg pr-4">
                    {item.q}
                  </span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-300 ${isOpen ? 'rotate-180 text-emerald-400 bg-emerald-500/10' : 'text-emerald-500'}`}>
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </button>

                <div 
                  className={`transition-all duration-300 ease-in-out px-6 overflow-hidden ${
                    isOpen ? 'max-h-96 pb-6 opacity-100' : 'max-h-0 pb-0 opacity-0'
                  }`}
                >
                  <p className="text-gray-300 text-sm sm:text-base leading-relaxed border-t border-emerald-500/10 pt-4">
                    {item.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default FAQ;