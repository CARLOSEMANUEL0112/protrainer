// src/components/FloatingWhatsApp.jsx
import { MessageCircle } from 'lucide-react';
import { site } from '../data/site';

function FloatingWhatsApp() {
  // Mensagem pronta com o texto codificado para o link do WhatsApp
  const message = encodeURIComponent("Olá! Vim pelo site e gostaria de tirar uma dúvida sobre os treinos.");
  const whatsappLink = `https://wa.me/${site.whatsapp}?text=${message}`;

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#20ba5a] text-white p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 flex items-center justify-center group"
      aria-label="Falar no WhatsApp"
    >
      <MessageCircle className="w-7 h-7 fill-white" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-500 ease-in-out text-sm font-bold px-0 group-hover:px-2">
        Falar no WhatsApp
      </span>
    </a>
  );
}

export default FloatingWhatsApp;