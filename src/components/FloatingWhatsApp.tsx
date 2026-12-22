import { MessageCircle } from 'lucide-react';
import { ATELIER_CONFIG, buildWhatsAppUrl } from '../config';

const DEFAULT_GREETING = `${ATELIER_CONFIG.whatsappGreetingPrefix} Gostaria de agendar uma conversa com o ateliê.`;

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl(DEFAULT_GREETING)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar pelo WhatsApp"
      title="Falar pelo WhatsApp"
      className="fixed right-5 bottom-5 z-40 flex h-14 w-14 items-center justify-center rounded-full border border-[#DFD2BD]/70 bg-[#1C1A18] text-[#FAF8F4] shadow-[0_8px_24px_rgba(28,26,24,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#8F734D] hover:border-[#8F734D] focus-visible:outline-offset-4 sm:right-7 sm:bottom-7"
    >
      <MessageCircle className="h-5 w-5" strokeWidth={1.4} />
    </a>
  );
}
