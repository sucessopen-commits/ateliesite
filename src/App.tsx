import { useState } from 'react';
import { Booking, Panel, type Request } from './Booking';
import { Catalog, DressModal, ListDrawer, NO_FILTERS, type Filters } from './Catalog';
import { DRESSES, type Dress, type Occasion } from './data';
import { useFavorites } from './favorites';
import { Header } from './Header';
import { Atelier, Collections, Cta, Faq, Footer, Hero, Occasions, Steps } from './Landing';
import { scrollToId } from './ui';

export default function App() {
  const [filters, setFilters] = useState<Filters>(NO_FILTERS);
  const [hidden, setHidden] = useState<string[]>([]);
  const [requests, setRequests] = useState<Request[]>([]);
  const [open, setOpen] = useState<Dress | null>(null);
  const [listOpen, setListOpen] = useState(false);
  const ids = useFavorites();
  const favorites = DRESSES.filter((d) => ids.includes(d.id));

  const pick = (occasion: Occasion) => {
    setFilters({ ...NO_FILTERS, occasion });
    scrollToId('catalogo');
  };

  return (
    <div className="min-h-screen bg-cream text-ink">
      <Header count={favorites.length} onList={() => setListOpen(true)} />
      <main>
        <Hero />
        <Occasions onPick={pick} />
        <Collections onPick={pick} />
        <Catalog filters={filters} setFilters={setFilters} hidden={hidden} favorites={ids} onOpen={setOpen} />
        <Steps />
        <Booking chosen={favorites} onSend={(r) => setRequests((list) => [r, ...list])} />
        <Panel
          requests={requests}
          hidden={hidden}
          favorites={favorites}
          onToggle={(id) => setHidden((list) => (list.includes(id) ? list.filter((i) => i !== id) : [...list, id]))}
        />
        <Atelier />
        <Faq />
        <Cta />
      </main>
      <Footer onPick={pick} />
      {open && <DressModal dress={open} favorite={ids.includes(open.id)} onClose={() => setOpen(null)} />}
      {listOpen && <ListDrawer items={favorites} onClose={() => setListOpen(false)} />}
    </div>
  );
}
