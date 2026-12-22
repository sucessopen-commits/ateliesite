import { Reveal } from './Reveal';

export const WRAP = 'mx-auto w-full max-w-6xl px-5 sm:px-8';
export const PILL =
  'inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-7 py-3 text-center text-[12px] font-medium uppercase tracking-[0.14em] transition-colors duration-200';
export const DARK = `${PILL} bg-ink text-white hover:bg-[#3A2D28]`;
export const LINE = `${PILL} border border-ink text-ink hover:bg-ink hover:text-white`;
export const CARD = 'rounded-2xl border border-line bg-white';

export const scrollToId = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

export function Heading({ eyebrow, title, text, center = false, dark = false }: {
  eyebrow: string; title: string; text?: string; center?: boolean; dark?: boolean;
}) {
  return (
    <Reveal className={`mb-10 max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      <p className={`text-[12px] font-medium uppercase tracking-[0.3em] ${dark ? 'text-gold-light' : 'text-muted'}`}>{eyebrow}</p>
      <h2 className="mt-3 font-serif text-[clamp(2.1rem,5vw,3.25rem)] font-medium leading-[1.1]">{title}</h2>
      {text && <p className={`mt-4 text-[15px] leading-[1.7] ${dark ? 'text-white/70' : 'text-muted'}`}>{text}</p>}
    </Reveal>
  );
}
