import { useState } from 'react';
import { Dumbbell, MessageCircle, Menu, X } from 'lucide-react';
import { site } from '../data/site';

function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  return (
    <header className="sticky top-0 z-50 bg-[#0b0f0e]/80 backdrop-blur-md border-b border-emerald-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-emerald-500 text-black p-2 rounded-lg font-bold flex items-center justify-center">
            <Dumbbell className="w-6 h-6" />
          </div>
          <span className="text-xl font-black tracking-wider uppercase">
            PRO<span className="text-emerald-500">TRAINER</span>
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a href="#services" className="hover:text-emerald-400 transition-colors">Método</a>
          <a href="#about" className="hover:text-emerald-400 transition-colors">Sobre</a>
          <a href="#team" className="hover:text-emerald-400 transition-colors">Planos</a>
          <a href="#testimonials" className="hover:text-emerald-400 transition-colors">Resultados</a>
          <a href="#faq" className="hover:text-emerald-400 transition-colors">FAQ</a>
        </nav>

        <div className="hidden md:block">
          <a 
           href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Olá! Vi o site e gostaria de agendar uma avaliação.")}`} 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-emerald-500 hover:bg-emerald-400 text-black font-bold px-5 py-2.5 rounded-lg transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] flex items-center gap-2"
          >
            <MessageCircle className="w-5 h-5" />
            Falar no WhatsApp
          </a>
        </div>

        <button 
          className="md:hidden text-gray-300 hover:text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0b0f0e] border-b border-emerald-500/20 px-4 pt-2 pb-6 space-y-3">
          <a href="#services" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-lg hover:text-emerald-400">Método</a>
          <a href="#about" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-lg hover:text-emerald-400">Sobre</a>
          <a href="#team" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-lg hover:text-emerald-400">Planos</a>
          <a href="#testimonials" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-lg hover:text-emerald-400">Resultados</a>
          <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-lg hover:text-emerald-400">FAQ</a>
        </div>
      )}
    </header>
  );
}

export default Header;