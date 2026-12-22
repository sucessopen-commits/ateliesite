import { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';
import { ATELIER_CONFIG, buildWhatsAppUrl } from '../config';
import { DRESSES, PALETTE, type Dress, type DressCategory } from '../dresses';
import { toggleFavorite, useFavorites } from '../favorites';
import { Modal } from './Modal';
import { PhotoFrame } from './PhotoFrame';
import { Reveal } from './Reveal';

const FILTERS: ('Todos' | DressCategory)[] = ['Todos', 'Noiva', 'Madrinha', 'Festa'];

const primaryButton =
  'flex min-h-[52px] w-full items-center justify-center bg-[#1C1A18] px-6 text-[13px] tracking-[0.05em] text-[#FAF8F4] transition-colors hover:bg-[#332E29]';

const dressFromHash = () =>
  DRESSES.find((d) => `#vestido-${d.id}` === window.location.hash) ?? null;

function FavoriteButton({ dress, className = '' }: { dress: Dress; className?: string }) {
  const active = useFavorites().includes(dress.id);
  return (
    <button
      type="button"
      onClick={() => toggleFavorite(dress.id)}
      aria-pressed={active}
      aria-label={`${active ? 'Remover' : 'Salvar'} ${dress.name} ${active ? 'dos' : 'nos'} favoritos`}
      className={`flex h-11 w-11 items-center justify-center rounded-full bg-[#FAF8F4]/90 text-[#8F734D] ${className}`}
    >
      <Heart className="h-5 w-5" strokeWidth={1.4} fill={active ? 'currentColor' : 'none'} />
    </button>
  );
}

function DressGrid({ dresses }: { dresses: Dress[] }) {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-7 lg:grid-cols-3">
      {dresses.map((dress, position) => (
        <Reveal key={dress.id} className="relative" delay={(position % 3) * 130}>
          <a href={`#vestido-${dress.id}`} className="group block">
            <PhotoFrame url={dress.photo} alt={`Imagem ilustrativa: ${dress.name}`} compact className="aspect-[3/4] w-full" imgClassName="group-hover:scale-[1.04]" />
            <span className="mt-3 block font-serif text-[1.2rem] leading-snug">{dress.name}</span>
            <span className="block text-[12px] text-[#82786D]">
              {dress.category} · {dress.mode}
            </span>
            <span className="block text-[11px] text-[#82786D]">Imagem ilustrativa</span>
          </a>
          <FavoriteButton dress={dress} className="absolute right-2 top-2" />
        </Reveal>
      ))}
    </div>
  );
}

export function CatalogSection() {
  const [filter, setFilter] = useState<'Todos' | DressCategory>('Todos');
  const [color, setColor] = useState<string | null>(null);
  const [open, setOpen] = useState<Dress | null>(dressFromHash);

  useEffect(() => {
    const onHashChange = () => setOpen(dressFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const close = () => {
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
    setOpen(null);
  };

  const list = filter === 'Todos' ? DRESSES : DRESSES.filter((d) => d.category === filter);
  const byColor = DRESSES.filter((d) => d.color === color);

  return (
    <>
      <section id="galeria" className="scroll-mt-16 border-t border-[#E4DDD1] px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <h2 className="font-serif text-[clamp(2rem,4.5vw,3.25rem)] font-light leading-[1.12]">Catálogo</h2>
          </Reveal>
          <p className="mt-3 text-[13px] text-[#82786D]">
            Modelos de exemplo com imagens ilustrativas, a substituir pelas criações do ateliê
          </p>
          <div className="my-8 flex flex-wrap gap-2" role="group" aria-label="Filtrar por categoria">
            {FILTERS.map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={filter === option}
                onClick={() => setFilter(option)}
                className={`min-h-[44px] border px-5 text-[13px] ${
                  filter === option ? 'border-[#1C1A18] bg-[#1C1A18] text-[#FAF8F4]' : 'border-[#DFD2BD]'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
          <DressGrid key={filter} dresses={list} />
        </div>
      </section>

      <section id="madrinhas" className="scroll-mt-16 border-t border-[#E4DDD1] bg-[#F2EDE4] px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <h2 className="font-serif text-[clamp(2rem,4.5vw,3.25rem)] font-light leading-[1.12]">Paleta das madrinhas</h2>
          </Reveal>
          <p className="mt-3 text-[13px] text-[#82786D]">Toque na cor do casamento.</p>
          <Reveal delay={120}>
            <div className="my-8 grid grid-cols-3 gap-4 sm:flex sm:gap-8">
              {PALETTE.map((item) => (
                <button
                  key={item.name}
                  type="button"
                  aria-pressed={color === item.name}
                  onClick={() => setColor(item.name)}
                  className="flex flex-col items-center gap-2 text-[12px] text-[#5A534B]"
                >
                  <span
                    className={`h-16 w-16 rounded-full ${color === item.name ? 'ring-2 ring-[#1C1A18] ring-offset-4 ring-offset-[#F2EDE4]' : ''}`}
                    style={{ backgroundColor: item.hex }}
                  />
                  {item.name}
                </button>
              ))}
            </div>
          </Reveal>
          {color && byColor.length > 0 && <DressGrid key={color} dresses={byColor} />}
          {color && byColor.length === 0 && (
            <div className="max-w-sm">
              <p className="mb-4 font-serif text-2xl">Criamos sob medida nesta cor</p>
              <a
                href={buildWhatsAppUrl(`${ATELIER_CONFIG.whatsappGreetingPrefix} Quero um vestido de madrinha na cor ${color}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className={primaryButton}
              >
                Falar sobre {color}
              </a>
            </div>
          )}
        </div>
      </section>

      {open && (
        <Modal label={open.name} onClose={close}>
          <div className="grid sm:grid-cols-2">
            <PhotoFrame key={open.id} url={open.photo} alt={`Imagem ilustrativa: ${open.name}`} className="aspect-[3/4] max-h-[55svh] w-full sm:max-h-none" />
            <div className="flex flex-col gap-5 p-6">
              <div>
                <h3 className="font-serif text-3xl font-light">{open.name}</h3>
                <p className="text-[12px] text-[#8F734D]">Imagem ilustrativa</p>
              </div>
              <dl className="divide-y divide-[#E4DDD1] border-y border-[#E4DDD1] text-[14px]">
                {[
                  ['Categoria', open.category],
                  ['Cor', open.color],
                  ['Tecido', open.fabric],
                  ['Tamanhos', open.sizes],
                  ['Modalidade', open.mode],
                ].map(([term, value]) => (
                  <div key={term} className="flex justify-between gap-4 py-2.5">
                    <dt className="text-[#82786D]">{term}</dt>
                    <dd className="text-right">{value}</dd>
                  </div>
                ))}
              </dl>
              <a
                href={buildWhatsAppUrl(`${ATELIER_CONFIG.whatsappGreetingPrefix} Quero saber sobre o ${open.name} (${open.category}, ${open.mode}).`)}
                target="_blank"
                rel="noopener noreferrer"
                className={primaryButton}
              >
                Quero este
              </a>
              <div className="flex items-center gap-3 text-[13px] text-[#5A534B]">
                <FavoriteButton dress={open} className="border border-[#DFD2BD]" />
                Salvar nos favoritos
              </div>
            </div>
          </div>
        </Modal>
      )}
    </>
  );
}
