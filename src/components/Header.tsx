import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ATELIER_CONFIG } from '../config';
import { BrandMark } from './BrandMark';

const NAV_LINKS = [
  { href: '#sobre', label: 'O Ateliê' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#processo', label: 'Processo' },
  { href: '#galeria', label: 'Catálogo' },
  { href: '#madrinhas', label: 'Madrinhas' },
  { href: '#duvidas', label: 'Dúvidas' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      {/* Faixa discreta de demonstração no topo */}
      <div className="bg-[#EFE9DF] border-b border-[#E0D6C6] px-4 py-1.5 text-center">
        <p className="text-[11px] font-normal tracking-[0.06em] text-[#5A534B]">
          {ATELIER_CONFIG.demoBannerText}
        </p>
      </div>

      {/* Cabeçalho principal compacto e responsivo */}
      <header
        className={`sticky top-0 z-40 transition-colors duration-200 ${
          scrolled || menuOpen
            ? 'bg-[#FAF8F4]/95 backdrop-blur-md border-b border-[#E4DDD1]'
            : 'bg-[#FAF8F4]/85 backdrop-blur-sm border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
          <a
            href="#inicio"
            onClick={() => setMenuOpen(false)}
            className="shrink-0 whitespace-nowrap py-1"
            aria-label={`${ATELIER_CONFIG.atelierName} por ${ATELIER_CONFIG.stylistName} — Voltar ao início`}
          >
            <BrandMark size="sm" />
          </a>

          <nav
            className="hidden md:flex items-center gap-7 text-[13px] font-normal tracking-[0.02em] text-[#5A534B]"
            aria-label="Navegação principal"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap shrink-0 border-b border-transparent py-1 transition-colors duration-200 hover:border-[#B59970] hover:text-[#1C1A18]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center shrink-0">
            <a
              href="#contato"
              className="whitespace-nowrap shrink-0 border border-[#1C1A18] px-5 py-2 text-[12px] font-normal tracking-[0.04em] text-[#1C1A18] transition-colors duration-200 hover:bg-[#1C1A18] hover:text-[#FAF8F4]"
            >
              Agendar conversa
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="flex h-11 w-11 items-center justify-center text-[#1C1A18] md:hidden"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? <X className="h-5 w-5" strokeWidth={1.3} /> : <Menu className="h-5 w-5" strokeWidth={1.3} />}
          </button>
        </div>
      </header>

      {/* Menu móvel */}
      {menuOpen && (
        <nav
          id="mobile-navigation"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#FAF8F4] px-5 pt-4 pb-8 md:hidden"
          aria-label="Menu móvel"
        >
          <div className="flex h-16 items-center justify-between border-b border-[#E4DDD1]">
            <a
              href="#inicio"
              onClick={() => setMenuOpen(false)}
              className="shrink-0 whitespace-nowrap py-1"
              aria-label={`${ATELIER_CONFIG.atelierName} por ${ATELIER_CONFIG.stylistName} — Voltar ao início`}
            >
              <BrandMark size="sm" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="flex h-11 w-11 items-center justify-center text-[#1C1A18]"
              aria-label="Fechar menu"
            >
              <X className="h-5 w-5" strokeWidth={1.3} />
            </button>
          </div>

          <div className="flex flex-1 flex-col justify-center">
            <div className="flex flex-col divide-y divide-[#E4DDD1] border-t border-b border-[#E4DDD1]">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[60px] items-center justify-between font-serif text-2xl font-light text-[#1C1A18] transition-colors hover:text-[#8F734D]"
                >
                  <span>{link.label}</span>
                  <span className="h-px w-5 bg-[#B59970]" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div className="pt-4">
            <a
              href="#contato"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[52px] w-full items-center justify-center bg-[#1C1A18] px-6 text-[13px] font-normal tracking-[0.05em] text-[#FAF8F4] transition-colors hover:bg-[#332E29]"
            >
              Agendar uma conversa
            </a>
          </div>
        </nav>
      )}
    </>
  );
}
