import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SERVICES_DATA, type ServiceConfig } from '../serviceOptions';
import { PhotoFrame } from './PhotoFrame';
import { Reveal } from './Reveal';
import { ServicePanel } from './ServicePanel';

export function ServicesSection() {
  const [activeService, setActiveService] = useState<ServiceConfig | null>(null);

  return (
    <section id="servicos" className="border-t border-[#E4DDD1] px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="mb-16 max-w-2xl sm:mb-20">
            <p className="text-[12px] font-normal tracking-[0.08em] text-[#8F734D]">
              O que fazemos
            </p>
            <h2 className="mt-4 font-serif text-[clamp(2rem,4.5vw,3.25rem)] font-light leading-[1.12] text-[#1C1A18]">
              Criação exclusiva e cuidado em cada ponto
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-14 md:grid-cols-3 md:gap-8 lg:gap-10">
          {SERVICES_DATA.map((service, position) => (
            <Reveal key={service.id} delay={position * 150}>
            <article
              role="button"
              tabIndex={0}
              onClick={() => setActiveService(service)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  setActiveService(service);
                }
              }}
              className="group flex h-full w-full cursor-pointer flex-col text-left focus-visible:outline-offset-4"
              aria-label={`Abrir opções de ${service.title}`}
            >
              <PhotoFrame
                url={service.photo.url}
                alt={service.photo.alt}
                tone={service.photo.tone}
                objectPositionClass={service.photo.objectPositionClass}
                compact
                className="aspect-[4/5] w-full"
                imgClassName="group-hover:scale-[1.03]"
              />
              <span className="mt-2 block text-[11px] font-light tracking-[0.03em] text-[#82786D]">
                Imagem ilustrativa
              </span>

              <div className="mt-4 flex w-full flex-1 flex-col border-t border-[#E4DDD1] pt-5">
                <span className="font-serif text-sm font-normal tracking-[0.08em] text-[#8F734D] tabular-nums">
                  {service.index}
                </span>

                <h3 className="mt-2 font-serif text-[1.75rem] font-light leading-snug text-[#1C1A18] transition-colors duration-200 group-hover:text-[#8F734D]">
                  {service.title}
                </h3>

                <p className="mt-3 flex-1 text-[14px] leading-[1.75] font-light text-[#5A534B]">
                  {service.description}
                </p>

                <span className="mt-6 inline-flex min-h-[44px] w-fit items-center gap-2 border-b border-transparent text-[13px] font-normal text-[#1C1A18] transition-colors duration-200 group-hover:border-[#B59970] group-hover:text-[#8F734D]">
                  <span>{service.ctaLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" strokeWidth={1.4} />
                </span>
              </div>
            </article>
            </Reveal>
          ))}
        </div>
      </div>

      <ServicePanel
        service={activeService}
        onClose={() => setActiveService(null)}
      />
    </section>
  );
}
