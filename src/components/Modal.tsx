import { useEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';

export function Modal({ label, onClose, children }: { label: string; onClose: () => void; children: ReactNode }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onCloseRef.current();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
      previous?.focus();
    };
  }, []);

  return (
    <div
      className="service-backdrop fixed inset-0 z-50 flex items-end justify-center bg-[#1C1A18]/70 sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={label}
        className="service-sheet relative max-h-[92svh] w-full max-w-3xl overflow-y-auto bg-[#FAF8F4]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex h-0 justify-end">
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="m-3 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FAF8F4]/90 text-[#1C1A18]"
          >
            <X className="h-5 w-5" strokeWidth={1.3} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
