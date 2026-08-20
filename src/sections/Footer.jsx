// src/sections/Footer.jsx
import { Dumbbell, Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import { site } from '../data/site';

function Footer() {
  const getDisplayName = (fullName) => {
    if (!fullName) return "PERSONAL";
    return fullName.replace(/Personal/gi, '').trim();
  };

  const displayName = getDisplayName(site.name);

  return (
    <footer className="bg-[#080c0b] text-gray-400 border-t border-emerald-500/10 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Grid de 3 Colunas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
          
          {/* Coluna 1: Marca / Nome idêntica ao Header */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="bg-emerald-500 text-black p-2 rounded-lg font-bold flex items-center justify-center">
                <Dumbbell className="w-5 h-5" />
              </div>
              <span className="text-xl font-black tracking-wider uppercase text-white">
                {displayName} <span className="text-emerald-500">PERSONAL</span>
              </span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
              Treinamento individualizado, presencial e online.
            </p>
          </div>

          {/* Coluna 2: Contato */}
          <div className="space-y-4">
            <h4 className="text-emerald-500 font-bold text-xs uppercase tracking-widest">Contato</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a 
                  href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Olá, Carlos! Vi seu contato no site e gostaria de saber mais informações sobre os seus treinos.")}`} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center gap-3 hover:text-emerald-400 transition-colors"
                >
                  <Phone className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                  <span>
                    ({site.whatsapp.slice(2, 4)}) {site.whatsapp.slice(4, 9)}-{site.whatsapp.slice(9)}
                  </span>
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="flex items-center gap-3 hover:text-emerald-400 transition-colors">
                  <Mail className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                  <span>{site.email}</span>
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <span>{site.city}</span>
              </li>
            </ul>
          </div>

          {/* Coluna 3: Redes Sociais */}
          <div className="space-y-4">
            <h4 className="text-emerald-500 font-bold text-xs uppercase tracking-widest">Redes Sociais</h4>
            <div className="flex items-center gap-3">
              <a 
                href={`https://instagram.com/${site.instagram.replace('@', '')}`} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-[#121816] border border-emerald-500/10 flex items-center justify-center text-gray-300 hover:text-emerald-400 hover:border-emerald-500/30 transition-all"
                aria-label="Instagram"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                </svg>
              </a>

              <a 
                href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Olá, Carlos! Estava olhando o seu site e gostaria de tirar algumas dúvidas sobre os treinos.")}`} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-[#121816] border border-emerald-500/10 flex items-center justify-center text-gray-300 hover:text-emerald-400 hover:border-emerald-500/30 transition-all"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

        </div>

        {/* Linha Divisória Inferior */}
        <div className="pt-8 border-t border-gray-800/60 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <p>© {new Date().getFullYear()} {site.name}. Todos os direitos reservados.</p>
          <p>{site.city}</p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;