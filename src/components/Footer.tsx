import { ArrowUpRight, Instagram } from 'lucide-react';
import { ATELIER_CONFIG, buildWhatsAppUrl } from '../config';
import { BrandMark } from './BrandMark';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E4DDD1] bg-[#FAF8F4] px-5 pt-16 pb-24 sm:px-8 sm:pt-20 sm:pb-16">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-start justify-between gap-12 sm:flex-row sm:items-end">
          <div>
            <a href="#inicio" aria-label="Voltar ao início">
              <BrandMark size="md" />
            </a>
            <p className="mt-5 max-w-xs text-[13px] leading-[1.7] font-light text-[#82786D]">
              Modelos sob medida e exclusivos, vestidos de noiva, festa, formatura e alterações.
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 sm:items-end">
            <a
              href={ATELIER_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[44px] items-center gap-2.5 text-[13px] font-normal text-[#1C1A18] transition-colors hover:text-[#8F734D]"
            >
              <Instagram className="h-4 w-4 text-[#B59970] transition-colors group-hover:text-[#8F734D]" strokeWidth={1.4} />
              <span>{ATELIER_CONFIG.instagramHandle}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#82786D]" strokeWidth={1.3} />
            </a>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-[13px] font-light text-[#5A534B] transition-colors hover:text-[#1C1A18]"
            >
              <span>WhatsApp · {ATELIER_CONFIG.whatsappDisplay}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#82786D]" strokeWidth={1.3} />
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#E4DDD1] pt-6 text-[12px] font-light text-[#82786D] sm:flex-row sm:items-center">
          <p>© {currentYear} {ATELIER_CONFIG.atelierName} por {ATELIER_CONFIG.stylistName}</p>

          <nav className="flex flex-wrap items-center gap-x-6 gap-y-2" aria-label="Links do rodapé">
            <a href="#sobre" className="transition-colors hover:text-[#1C1A18]">
              O Ateliê
            </a>
            <a href="#servicos" className="transition-colors hover:text-[#1C1A18]">
              Serviços
            </a>
            <a href="#processo" className="transition-colors hover:text-[#1C1A18]">
              Processo
            </a>
            <a href="#galeria" className="transition-colors hover:text-[#1C1A18]">
              Catálogo
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
