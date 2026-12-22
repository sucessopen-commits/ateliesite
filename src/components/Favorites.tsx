import { useState } from 'react';
import { Heart, Trash2 } from 'lucide-react';
import { ATELIER_CONFIG, buildWhatsAppUrl } from '../config';
import { DRESSES } from '../dresses';
import { toggleFavorite, useFavorites } from '../favorites';
import { Modal } from './Modal';

export function Favorites() {
  const ids = useFavorites();
  const [open, setOpen] = useState(false);
  const chosen = DRESSES.filter((d) => ids.includes(d.id));
  const message = `${ATELIER_CONFIG.whatsappGreetingPrefix} Gostei destes modelos: ${chosen.map((d) => d.name).join(', ')}.`;

  return (
    <>
      {chosen.length > 0 && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="fixed bottom-5 left-5 z-40 flex h-14 items-center gap-2 rounded-full border border-[#DFD2BD] bg-[#FAF8F4] px-5 text-[13px] shadow-[0_8px_24px_rgba(28,26,24,0.18)] sm:bottom-7 sm:left-7"
        >
          <Heart className="h-4 w-4 text-[#8F734D]" fill="currentColor" />
          Favoritos ({chosen.length})
        </button>
      )}

      {open && (
        <Modal label="Seus favoritos" onClose={() => setOpen(false)}>
          <div className="p-6">
            <h3 className="mb-6 font-serif text-3xl font-light">Seus favoritos</h3>
            {chosen.length === 0 && <p className="text-[14px] text-[#82786D]">Nenhum modelo salvo.</p>}
            <ul className="clear-both divide-y divide-[#E4DDD1]">
              {chosen.map((d) => (
                <li key={d.id} className="flex items-center gap-4 py-3">
                  <img src={d.photo} alt="" className="h-20 w-16 object-cover" />
                  <span className="flex-1 font-serif text-xl">{d.name}</span>
                  <button
                    type="button"
                    onClick={() => toggleFavorite(d.id)}
                    aria-label={`Remover ${d.name}`}
                    className="flex h-11 w-11 items-center justify-center text-[#82786D]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
            {chosen.length > 0 && (
              <a
                href={buildWhatsAppUrl(message)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex min-h-[52px] w-full items-center justify-center bg-[#1C1A18] px-6 text-[13px] text-[#FAF8F4]"
              >
                Enviar lista no WhatsApp
              </a>
            )}
          </div>
        </Modal>
      )}
    </>
  );
}
