import { type MouseEvent, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ATELIER_CONFIG, buildWhatsAppUrl } from '../config';
import { Reveal } from './Reveal';

const OCCASION_OPTIONS = [
  'Vestido de noiva',
  'Vestido de festa',
  'Vestido de formatura',
  'Costura e alterações',
  'Outro',
];

interface ContactSectionProps {
  selectedOccasion: string;
}

function formatDatePtBr(dateValue: string): string {
  if (!dateValue) return '';
  const parts = dateValue.split('-');
  if (parts.length !== 3) return dateValue;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

export function ContactSection({ selectedOccasion }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [occasion, setOccasion] = useState(OCCASION_OPTIONS[0]);
  const [eventDate, setEventDate] = useState('');
  const [message, setMessage] = useState('');
  const [nameError, setNameError] = useState('');
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (selectedOccasion && OCCASION_OPTIONS.includes(selectedOccasion)) {
      setOccasion(selectedOccasion);
    }
  }, [selectedOccasion]);

  const whatsappUrl = useMemo(() => {
    const lines = [
      `${ATELIER_CONFIG.whatsappGreetingPrefix} Gostaria de conversar sobre um atendimento.`,
      '',
      `Nome: ${name.trim() || '(não informado)'}`,
      `Ocasião: ${occasion}`,
    ];

    if (eventDate) {
      lines.push(`Data do evento: ${formatDatePtBr(eventDate)}`);
    }

    if (message.trim()) {
      lines.push(`Mensagem: ${message.trim()}`);
    }

    return buildWhatsAppUrl(lines.join('\n'));
  }, [name, occasion, eventDate, message]);

  const handleOpenWhatsApp = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!name.trim()) {
      event.preventDefault();
      setNameError('Informe seu nome para preparar a mensagem.');
      nameInputRef.current?.focus();
      return;
    }
    setNameError('');
  };

  return (
    <section
      id="contato"
      className="border-t border-[#E4DDD1] bg-[#F5F1EA]/65 px-5 py-24 sm:px-8 sm:py-32"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
        {/* Introdução editorial */}
        <Reveal className="lg:col-span-5">
          <div>
            <p className="text-[12px] font-normal tracking-[0.08em] text-[#8F734D]">
              Agendamento
            </p>
            <h2 className="mt-4 font-serif text-[clamp(2rem,4.5vw,3.25rem)] font-light leading-[1.12] text-[#1C1A18]">
              Vamos conversar sobre o seu vestido
            </h2>
            <p className="mt-6 max-w-md text-[15px] leading-[1.8] font-light text-[#5A534B]">
              Preencha os campos abaixo para iniciar a conversa diretamente pelo WhatsApp com a sua mensagem já organizada. Nenhuma informação fica salva nesta página.
            </p>
  
            <div className="mt-10 border-t border-[#DFD6C7] pt-6 text-[13px] leading-[1.7] text-[#5A534B]">
              <p className="font-normal text-[#1C1A18]">Atendimento pelo WhatsApp</p>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-1.5 text-[#8F734D] transition-colors hover:text-[#1C1A18]"
              >
                <span>{ATELIER_CONFIG.whatsappDisplay}</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.4} />
              </a>
            </div>
          </div>
        </Reveal>

        {/* Formulário curto */}
        <Reveal className="lg:col-span-7 lg:pl-6" delay={150}>
          <div>
            <form
              onSubmit={(event) => event.preventDefault()}
              className="space-y-8"
              noValidate
            >
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-[12px] font-normal tracking-[0.05em] text-[#5A534B]"
                >
                  Nome
                </label>
                <input
                  ref={nameInputRef}
                  id="contact-name"
                  name="nome"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(event) => {
                    setName(event.target.value);
                    if (nameError) setNameError('');
                  }}
                  placeholder="Como prefere ser chamada"
                  aria-invalid={Boolean(nameError)}
                  aria-describedby={nameError ? 'contact-name-error' : undefined}
                  className="mt-2 min-h-[48px] w-full border-0 border-b border-[#CFC5B4] bg-transparent px-0 py-2.5 text-[15px] font-light text-[#1C1A18] placeholder:text-[#9D9386] transition-colors focus:border-[#1C1A18] focus:outline-none"
                />
                {nameError && (
                  <p
                    id="contact-name-error"
                    role="alert"
                    className="mt-2 text-[12px] text-[#8B3A2B]"
                  >
                    {nameError}
                  </p>
                )}
              </div>
  
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-occasion"
                    className="block text-[12px] font-normal tracking-[0.05em] text-[#5A534B]"
                  >
                    Ocasião
                  </label>
                  <select
                    id="contact-occasion"
                    name="ocasiao"
                    value={occasion}
                    onChange={(event) => setOccasion(event.target.value)}
                    className="mt-2 min-h-[48px] w-full appearance-none border-0 border-b border-[#CFC5B4] bg-transparent px-0 py-2.5 text-[15px] font-light text-[#1C1A18] transition-colors focus:border-[#1C1A18] focus:outline-none"
                  >
                    {OCCASION_OPTIONS.map((option) => (
                      <option key={option} value={option} className="bg-[#FAF8F4] text-[#1C1A18]">
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
  
                <div>
                  <label
                    htmlFor="contact-date"
                    className="block text-[12px] font-normal tracking-[0.05em] text-[#5A534B]"
                  >
                    Data do evento <span className="font-light text-[#82786D]">(opcional)</span>
                  </label>
                  <input
                    id="contact-date"
                    name="data"
                    type="date"
                    value={eventDate}
                    onChange={(event) => setEventDate(event.target.value)}
                    className="mt-2 min-h-[48px] w-full border-0 border-b border-[#CFC5B4] bg-transparent px-0 py-2.5 text-[15px] font-light text-[#1C1A18] transition-colors focus:border-[#1C1A18] focus:outline-none"
                  />
                </div>
              </div>
  
              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[12px] font-normal tracking-[0.05em] text-[#5A534B]"
                >
                  Mensagem <span className="font-light text-[#82786D]">(opcional)</span>
                </label>
                <textarea
                  id="contact-message"
                  name="mensagem"
                  rows={4}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Conte brevemente o que você imagina para o seu modelo ou ajuste"
                  className="mt-2 w-full resize-none border-0 border-b border-[#CFC5B4] bg-transparent px-0 py-2.5 text-[15px] leading-[1.7] font-light text-[#1C1A18] placeholder:text-[#9D9386] transition-colors focus:border-[#1C1A18] focus:outline-none"
                />
              </div>
  
              <div className="pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleOpenWhatsApp}
                  className="inline-flex min-h-[52px] w-full items-center justify-center gap-3 bg-[#1C1A18] px-8 py-3.5 text-[13px] font-normal tracking-[0.04em] text-[#FAF8F4] transition-colors duration-200 hover:bg-[#342F2A] sm:w-auto"
                >
                  <span>Abrir conversa no WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4 text-[#DFD2BD]" strokeWidth={1.4} />
                </a>
              </div>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
