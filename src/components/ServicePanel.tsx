import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Check, X } from 'lucide-react';
import {
  buildServiceWhatsAppUrl,
  type ServiceConfig,
  type ServiceOption,
} from '../serviceOptions';

interface ServicePanelProps {
  service: ServiceConfig | null;
  onClose: () => void;
}

export function ServicePanel({ service, onClose }: ServicePanelProps) {
  const [selectedOption, setSelectedOption] = useState<ServiceOption | null>(null);
  const [eventDate, setEventDate] = useState('');

  useEffect(() => {
    setSelectedOption(null);
    setEventDate('');
  }, [service?.id]);

  useEffect(() => {
    if (!service) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [service, onClose]);

  const whatsappUrl = useMemo(() => {
    if (!selectedOption) return '';
    return buildServiceWhatsAppUrl(selectedOption.message, eventDate);
  }, [selectedOption, eventDate]);

  if (!service) return null;

  return (
    <div
      className="service-backdrop fixed inset-0 z-50 flex items-end justify-center bg-[#1C1A18]/65 backdrop-blur-[2px] sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-panel-title"
      onClick={onClose}
    >
      <div
        className="service-sheet relative flex max-h-[90svh] w-full flex-col overflow-hidden bg-[#FAF8F4] shadow-[0_24px_64px_rgba(28,26,24,0.24)] sm:max-w-lg sm:rounded-none rounded-t-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Indicador visual de bottom sheet no celular */}
        <div className="flex justify-center pt-3 pb-1 sm:hidden" aria-hidden="true">
          <span className="h-1 w-10 rounded-full bg-[#D9CFBF]" />
        </div>

        {/* Cabeçalho do painel */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E4DDD1] px-6 pt-4 pb-5 sm:px-8 sm:pt-7">
          <div>
            <p className="text-[11px] font-normal tracking-[0.08em] text-[#8F734D]">
              {service.title}
            </p>
            <h3
              id="service-panel-title"
              className="mt-1.5 font-serif text-[1.75rem] font-light leading-tight text-[#1C1A18] sm:text-[2rem]"
            >
              {service.question}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="-mr-2 flex h-11 w-11 shrink-0 items-center justify-center text-[#5A534B] transition-colors hover:bg-[#EFE9DF] hover:text-[#1C1A18]"
            aria-label="Fechar painel"
          >
            <X className="h-5 w-5" strokeWidth={1.3} />
          </button>
        </div>

        {/* Conteúdo rolável */}
        <div className="overflow-y-auto px-6 py-6 sm:px-8 sm:py-7">
          {!selectedOption ? (
            <div className="flex flex-col gap-3">
              {service.options.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setSelectedOption(option)}
                  className="group flex min-h-[56px] w-full items-center justify-between gap-4 border border-[#DFD6C7] bg-[#FFFFFF]/70 px-5 py-3.5 text-left text-[15px] font-light text-[#1C1A18] transition-colors duration-150 hover:border-[#B59970] hover:bg-[#F3EDE3] active:scale-[0.99]"
                >
                  <span>{option.label}</span>
                  <span
                    className="h-px w-4 shrink-0 bg-[#C8B9A1] transition-all duration-150 group-hover:w-6 group-hover:bg-[#8F734D]"
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>
          ) : (
            <div className="flex flex-col">
              {/* Opção selecionada */}
              <div className="flex items-start justify-between gap-4 border border-[#B59970]/60 bg-[#F3EDE3]/80 px-5 py-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center bg-[#1C1A18] text-[#FAF8F4]">
                    <Check className="h-3.5 w-3.5" strokeWidth={1.6} />
                  </span>
                  <span className="text-[15px] font-normal text-[#1C1A18]">
                    {selectedOption.label}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedOption(null)}
                  className="inline-flex min-h-[32px] shrink-0 items-center gap-1 text-[12px] font-light text-[#5A534B] underline-offset-4 transition-colors hover:text-[#1C1A18] hover:underline"
                >
                  <ArrowLeft className="h-3 w-3" strokeWidth={1.4} />
                  <span>Trocar</span>
                </button>
              </div>

              {/* Campo opcional de data do evento */}
              <div className="mt-7">
                <label
                  htmlFor="service-panel-date"
                  className="block text-[12px] font-normal tracking-[0.05em] text-[#5A534B]"
                >
                  Data do evento <span className="font-light text-[#82786D]">(opcional)</span>
                </label>
                <input
                  id="service-panel-date"
                  type="date"
                  value={eventDate}
                  onChange={(event) => setEventDate(event.target.value)}
                  className="mt-2 min-h-[50px] w-full border-0 border-b border-[#CFC5B4] bg-transparent px-0 py-2.5 text-[15px] font-light text-[#1C1A18] transition-colors focus:border-[#1C1A18] focus:outline-none"
                />
              </div>

              {/* Ação principal */}
              <div className="mt-8 pb-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onClose}
                  className="inline-flex min-h-[54px] w-full items-center justify-center gap-3 bg-[#1C1A18] px-6 py-3.5 text-[13px] font-normal tracking-[0.04em] text-[#FAF8F4] transition-colors duration-200 hover:bg-[#342F2A]"
                >
                  <span>Chamar no WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4 text-[#DFD2BD]" strokeWidth={1.4} />
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
