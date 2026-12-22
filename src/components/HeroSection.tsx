import { ArrowDownRight } from 'lucide-react';
import { SECTION_PHOTOS } from '../photos';
import { BrandMark } from './BrandMark';
import { PhotoFrame } from './PhotoFrame';

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[calc(100svh-94px)] flex-col justify-center px-5 pt-8 pb-16 sm:px-8 lg:py-16"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Coluna editorial de texto */}
        <div className="flex flex-col justify-center lg:col-span-6 lg:pr-6">
          <div className="hero-in mb-10 sm:mb-12">
            <BrandMark size="md" />
          </div>

          <h1 className="hero-in [animation-delay:150ms] max-w-xl font-serif text-[clamp(2.75rem,7.2vw,5.25rem)] font-light leading-[1.03] tracking-[-0.015em] text-[#1C1A18]">
            Sob medida para o seu momento
          </h1>

          <p className="hero-in [animation-delay:350ms] mt-7 max-w-md text-[15px] leading-[1.75] font-light text-[#5A534B] sm:text-base">
            Vestidos de noiva, festa e formatura criados com exclusividade, escuta atenta e acabamento artesanal em cada detalhe.
          </p>

          <div className="hero-in [animation-delay:550ms] mt-10 flex flex-wrap items-center gap-6">
            <a
              href="#contato"
              className="inline-flex min-h-[50px] items-center justify-center gap-3 bg-[#1C1A18] px-8 py-3.5 text-[13px] font-normal tracking-[0.04em] text-[#FAF8F4] transition-colors duration-200 hover:bg-[#342F2A]"
            >
              <span>Agendar uma conversa</span>
              <ArrowDownRight className="h-4 w-4 text-[#DFD2BD]" strokeWidth={1.3} />
            </a>

            <a
              href="#galeria"
              className="inline-flex min-h-[44px] items-center border-b border-[#B59970] pb-0.5 text-[13px] font-normal tracking-[0.03em] text-[#1C1A18] transition-colors duration-200 hover:border-[#1C1A18] hover:text-[#8F734D]"
            >
              Ver catálogo
            </a>
          </div>
        </div>

        {/* Coluna visual principal */}
        <div className="hero-photo flex flex-col lg:col-span-6">
          <PhotoFrame
            url={SECTION_PHOTOS.hero.url}
            alt={SECTION_PHOTOS.hero.alt}
            tone={SECTION_PHOTOS.hero.tone}
            objectPositionClass={SECTION_PHOTOS.hero.objectPositionClass}
            priority
            className="aspect-[4/5] w-full lg:aspect-auto lg:flex-1 lg:min-h-[540px]"
          />
          <p className="mt-2.5 text-right text-[11px] font-light tracking-[0.03em] text-[#82786D]">
            Imagem ilustrativa
          </p>
        </div>
      </div>

      {/* Linha sutil de transição */}
      <div className="mx-auto mt-16 hidden w-full max-w-6xl items-center justify-between border-t border-[#E4DDD1] pt-5 text-[12px] tracking-[0.04em] text-[#82786D] sm:flex">
        <span>Noivas</span>
        <span aria-hidden="true" className="text-[#C8B9A1]">·</span>
        <span>Festa e Formatura</span>
        <span aria-hidden="true" className="text-[#C8B9A1]">·</span>
        <span>Costura e Alterações</span>
      </div>
    </section>
  );
}
