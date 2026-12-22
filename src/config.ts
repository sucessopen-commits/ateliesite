/**
 * Configuração central do modelo de ateliê.
 *
 * Para personalizar o site para um novo ateliê, basta editar os valores abaixo.
 * Todos os textos de marca, links de contato e mensagens do WhatsApp leem daqui.
 */

export const ATELIER_CONFIG = {
  atelierName: 'Seu Ateliê',
  stylistName: 'Nome da Estilista',
  whatsappNumber: '5500000000000',
  whatsappDisplay: '(00) 00000-0000',
  instagramHandle: '@seuatelie',
  instagramUrl: 'https://www.instagram.com/',
  whatsappGreetingPrefix: 'Olá! Vi o site de vocês.',
  demoBannerText: 'Modelo de demonstração',
} as const;

export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${ATELIER_CONFIG.whatsappNumber}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}
