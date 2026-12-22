import { Heart, X } from 'lucide-react';
import { COLORS, DRESSES, OCCASIONS, SIZES, photo, type Dress, type Occasion } from './data';
import { toggleFavorite } from './favorites';
import { Modal } from './Modal';
import { Reveal } from './Reveal';
import { CARD, DARK, Heading, LINE, PILL, WRAP, scrollToId } from './ui';

export interface Filters {
  occasion: Occasion | null;
  color: string | null;
  size: number | null;
  cut: string | null;
}

export const NO_FILTERS: Filters = { occasion: null, color: null, size: null, cut: null };

const chip = (active: boolean) =>
  `min-h-[44px] min-w-[44px] rounded-full border px-4 text-[13px] ${active ? 'border-ink bg-ink text-white' : 'border-line bg-white hover:border-gold'}`;
const label = 'w-24 shrink-0 text-[11px] font-medium uppercase tracking-[0.18em] text-muted';
const sizeText = (d: Dress) => `Tam. ${d.sizes[0]}–${d.sizes[d.sizes.length - 1]}`;

interface Props {
  filters: Filters;
  setFilters: (f: Filters) => void;
  hidden: string[];
  favorites: string[];
  onOpen: (d: Dress) => void;
}

export function Catalog({ filters, setFilters, hidden, favorites, onOpen }: Props) {
  const set = (patch: Partial<Filters>) => setFilters({ ...filters, ...patch });
  const online = DRESSES.filter((d) => !hidden.includes(d.id));
  const list = online.filter(
    (d) =>
      (!filters.occasion || d.occasion === filters.occasion) &&
      (!filters.color || d.color === filters.color) &&
      (!filters.size || d.sizes.includes(filters.size)) &&
      (!filters.cut || d.cut === filters.cut),
  );
  const row = 'flex flex-wrap items-center gap-2 border-b border-dashed border-line py-3 last:border-0';

  return (
    <section id="catalogo" className="py-24">
      <div className={WRAP}>
        <Heading eyebrow="Catálogo" title="Encontre o seu modelo" text="Filtre por ocasião, cor, tamanho e modelagem. Toque no coração para montar a lista da sua prova." />
        <div className={`${CARD} px-5 py-2`}>
          <div className={row} role="group" aria-label="Ocasião">
            <span className={label}>Ocasião</span>
            <button type="button" className={chip(!filters.occasion)} onClick={() => set({ occasion: null })}>Todas</button>
            {OCCASIONS.map((o) => <button key={o.name} type="button" aria-pressed={filters.occasion === o.name} className={chip(filters.occasion === o.name)} onClick={() => set({ occasion: o.name })}>{o.name}</button>)}
          </div>
          <div className={row} role="group" aria-label="Cor">
            <span className={label}>Cor</span>
            <button type="button" className={chip(!filters.color)} onClick={() => set({ color: null })}>Todas</button>
            {Object.entries(COLORS).map(([name, hex]) => (
              <button key={name} type="button" title={name} aria-label={name} aria-pressed={filters.color === name} onClick={() => set({ color: name })}
                className={`h-9 w-9 rounded-full border-2 border-white ring-1 ${filters.color === name ? 'ring-2 ring-ink' : 'ring-line'}`} style={{ backgroundColor: hex }} />
            ))}
          </div>
          <div className={row} role="group" aria-label="Tamanho">
            <span className={label}>Tamanho</span>
            <button type="button" className={chip(!filters.size)} onClick={() => set({ size: null })}>Todos</button>
            {SIZES.map((s) => <button key={s} type="button" aria-pressed={filters.size === s} className={chip(filters.size === s)} onClick={() => set({ size: s })}>{s}</button>)}
            <label className="flex items-center gap-2 lg:ml-auto">
              <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">Modelagem</span>
              <select value={filters.cut ?? ''} onChange={(e) => set({ cut: e.target.value || null })} className="min-h-[44px] rounded-full border border-line bg-white px-4 text-[13px]">
                <option value="">Todas</option>
                {[...new Set(DRESSES.map((d) => d.cut))].map((c) => <option key={c}>{c}</option>)}
              </select>
            </label>
          </div>
        </div>

        <div className="my-6 flex items-center justify-between text-[13px] text-muted">
          <span role="status">{list.length} {list.length === 1 ? 'modelo encontrado' : 'modelos encontrados'}</span>
          <button type="button" onClick={() => setFilters(NO_FILTERS)} className="min-h-[44px] text-gold underline underline-offset-4">Limpar filtros</button>
        </div>

        {list.length === 0 && <p className={`${CARD} p-8 text-center text-muted`}>Nenhum modelo com esses filtros. Limpe os filtros ou fale com a gente no pedido de prova.</p>}

        <div key={Object.values(filters).join()} className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {list.map((d, i) => {
            const fav = favorites.includes(d.id);
            return (
              <Reveal key={d.id} delay={(i % 4) * 100} className={`${CARD} group flex flex-col overflow-hidden`}>
                <div className="relative">
                  <button type="button" onClick={() => onOpen(d)} className="block aspect-[3/4] w-full overflow-hidden bg-sand" aria-label={`Ver ${d.name}`}>
                    <img src={photo(d.img, 600)} alt={`Imagem ilustrativa: ${d.name}`} loading="lazy" className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
                  </button>
                  <span className="pointer-events-none absolute left-2 top-2 rounded-full bg-white/90 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.14em]">{d.occasion}</span>
                  <button type="button" onClick={() => toggleFavorite(d.id)} aria-pressed={fav} aria-label={`${fav ? 'Remover' : 'Salvar'} ${d.name}`} className="absolute bottom-2 right-2 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-gold">
                    <Heart className="h-5 w-5" strokeWidth={1.5} fill={fav ? 'currentColor' : 'none'} />
                  </button>
                </div>
                <div className="flex flex-1 flex-col p-3 sm:p-4">
                  <h3 className="font-serif text-2xl leading-tight">{d.name}</h3>
                  <p className="mt-1 text-[12px] text-muted">{d.color} · {d.fabric}</p>
                  <div className="my-3 flex flex-wrap gap-1.5 text-[11px] text-muted">
                    {[d.cut, sizeText(d), d.mode].map((t) => <span key={t} className="rounded-full border border-line px-2.5 py-0.5">{t}</span>)}
                  </div>
                  <button type="button" onClick={() => onOpen(d)} className={`${LINE} mt-auto !min-h-[44px] !px-3`}>Ver detalhes</button>
                </div>
              </Reveal>
            );
          })}
        </div>
        <p className="mt-5 text-[12px] text-muted">Modelos, cores, tamanhos e fotos ilustrativos: na versão da loja entra o acervo real.</p>
      </div>
    </section>
  );
}

export function DressModal({ dress, favorite, onClose }: { dress: Dress; favorite: boolean; onClose: () => void }) {
  return (
    <Modal label={dress.name} onClose={onClose}>
      <div className="grid sm:grid-cols-2">
        <img src={photo(dress.img)} alt={`Imagem ilustrativa: ${dress.name}`} className="h-[50svh] w-full object-cover object-top sm:h-full" />
        <div className="p-6 sm:p-8">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold">{dress.occasion} · exemplo</p>
          <h3 className="mt-2 font-serif text-4xl">{dress.name}</h3>
          <p className="mt-3 text-[14px] leading-[1.7] text-muted">{dress.text}</p>
          <dl className="my-5 divide-y divide-line border-y border-line text-[14px]">
            {[['Cor', dress.color], ['Modelagem', dress.cut], ['Tecido', dress.fabric], ['Tamanhos', dress.sizes.join(', ')], ['Disponibilidade', dress.mode], ['Ajuste', 'Incluso']].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 py-2.5"><dt className="text-muted">{k}</dt><dd className="text-right font-medium">{v}</dd></div>
            ))}
          </dl>
          <div className="grid gap-2">
            <button type="button" onClick={() => toggleFavorite(dress.id)} className={DARK}>
              <Heart className="h-4 w-4" fill={favorite ? 'currentColor' : 'none'} />{favorite ? 'Salvo para provar' : 'Favoritar para provar'}
            </button>
            <button type="button" className={LINE} onClick={() => { if (!favorite) toggleFavorite(dress.id); onClose(); setTimeout(() => scrollToId('agendar'), 50); }}>
              Agendar prova com este modelo
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}

export function ListDrawer({ items, onClose }: { items: Dress[]; onClose: () => void }) {
  const go = (id: string) => { onClose(); setTimeout(() => scrollToId(id), 50); };
  return (
    <Modal label="Minha prova" onClose={onClose}>
      <div className="p-6">
        <h3 className="mb-4 pr-14 font-serif text-3xl">Minha prova</h3>
        {items.length === 0 && <p className="mb-6 text-muted">Nenhum modelo salvo ainda. Toque no coração no catálogo.</p>}
        <ul className="mb-6 divide-y divide-line">
          {items.map((d) => (
            <li key={d.id} className="flex items-center gap-3 py-3">
              <img src={photo(d.img, 120)} alt="" className="h-16 w-12 rounded-md object-cover" />
              <div className="flex-1"><p className="font-medium">{d.name}</p><p className="text-[12px] text-muted">{d.occasion} · {d.color}</p></div>
              <button type="button" onClick={() => toggleFavorite(d.id)} aria-label={`Remover ${d.name}`} className="flex h-11 w-11 items-center justify-center rounded-full border border-line"><X className="h-4 w-4" /></button>
            </li>
          ))}
        </ul>
        <div className="grid gap-2 sm:grid-cols-2">
          <button type="button" onClick={() => go('agendar')} className={DARK}>Agendar prova</button>
          <button type="button" onClick={() => go('catalogo')} className={`${PILL} border border-line`}>Continuar explorando</button>
        </div>
      </div>
    </Modal>
  );
}
