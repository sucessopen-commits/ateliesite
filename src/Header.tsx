import { useState } from 'react';
import { Heart, Menu, X } from 'lucide-react';
import { ATELIER_CONFIG } from './config';
import { WRAP } from './ui';

export const NAV = [
  ['ocasioes', 'Ocasiões'],
  ['catalogo', 'Catálogo'],
  ['como-funciona', 'Como funciona'],
  ['atelie', 'O ateliê'],
  ['duvidas', 'Dúvidas'],
];

export function Brand() {
  const [first, ...rest] = ATELIER_CONFIG.atelierName.split(' ');
  return (
    <span className="font-serif text-2xl uppercase tracking-[0.14em]">
      {first} <span className="text-gold">{rest.join(' ')}</span>
    </span>
  );
}

export function Header({ count, onList }: { count: number; onList: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <p className="bg-ink px-4 py-2 text-center text-[12px] text-white/80">
        <strong className="font-medium text-gold-light">Site modelo demonstrativo</strong> — personalizamos com a sua marca, fotos e catálogo.
      </p>
      <header className="sticky top-0 z-40 border-b border-line bg-cream/90 backdrop-blur">
        <div className={`${WRAP} flex h-[72px] items-center justify-between gap-3`}>
          <a href="#inicio" className="whitespace-nowrap"><Brand /></a>
          <nav className="hidden gap-7 text-[12px] uppercase tracking-[0.14em] text-muted lg:flex">
            {NAV.map(([id, label]) => <a key={id} href={`#${id}`} className="hover:text-gold">{label}</a>)}
          </nav>
          <div className="flex items-center gap-1">
            <button type="button" onClick={onList} className="flex min-h-[44px] items-center gap-2 rounded-full border border-line bg-white px-4 text-[12px] font-medium uppercase tracking-[0.1em]" aria-label={`Minha prova: ${count} modelos`}>
              <Heart className="h-4 w-4" strokeWidth={1.5} />
              <span className="hidden sm:inline">Minha prova</span>
              <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-gold px-1 text-white">{count}</span>
            </button>
            <button type="button" onClick={() => setOpen(!open)} className="flex h-11 w-11 items-center justify-center lg:hidden" aria-label="Menu" aria-expanded={open}>
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {open && (
          <nav className="border-t border-line bg-cream px-5 py-2 lg:hidden">
            {NAV.map(([id, label]) => (
              <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="block py-3 text-[14px] uppercase tracking-[0.12em]">{label}</a>
            ))}
          </nav>
        )}
      </header>
    </>
  );
}
