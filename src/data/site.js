// src/data/site.js
export const site = {
  name: "Carlos Emanuel Personal", 
  shortName: "Carlos",
  
  city: "Brasília • DF",
  whatsapp: "5589981433161",
  instagram: "@carlos_emanuelrf",
  email: "carlosemanuelr0405@gmail.com",
  
  address: "Trecho 2 • Sol Nascente, Brasília - DF",
  hours: "Seg a Sex, 9h às 19h • Sáb, 9h às 14h",
  isDemo: true,
}

// Função para gerar o link com mensagem personalizada
export function whatsappUrl(message = "Olá! Gostaria de agendar uma avaliação.") {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`
}