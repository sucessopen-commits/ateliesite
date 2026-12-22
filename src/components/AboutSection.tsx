import { ATELIER_CONFIG } from '../config';
import { SECTION_PHOTOS } from '../photos';
import { PhotoFrame } from './PhotoFrame';
import { Reveal } from './Reveal';

export function AboutSection() {
  return (
    <section
      id="sobre"
      className="border-t border-[#E4DDD1] bg-[#F5F1EA]/65 px-5 py-24 sm:px-8 sm:py-32"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Retrato editorial */}
        <Reveal className="order-2 lg:order-1 lg:col-span-5">
          <div>
            <PhotoFrame
              url={SECTION_PHOTOS.about.url}
              alt={SECTION_PHOTOS.about.alt}
              tone={SECTION_PHOTOS.about.tone}
              objectPositionClass={SECTION_PHOTOS.about.objectPositionClass}
              className="aspect-[4/5] w-full"
            />
            <p className="mt-2.5 text-[11px] font-light tracking-[0.03em] text-[#82786D]">
              Imagem ilustrativa
            </p>
          </div>
        </Reveal>

        {/* Texto sobre a estilista e o ateliê */}
        <Reveal className="order-1 lg:order-2 lg:col-span-7 lg:pl-8" delay={150}>
          <div>
            <p className="text-[12px] font-normal tracking-[0.08em] text-[#8F734D]">
              Sobre o ateliê
            </p>
  
            <h2 className="mt-4 max-w-xl font-serif text-[clamp(2rem,4.5vw,3.25rem)] font-light leading-[1.12] text-[#1C1A18]">
              Cada peça nasce de uma conversa calma e um olhar atento
            </h2>
  
            <div className="mt-8 max-w-lg space-y-5 text-[15px] leading-[1.8] font-light text-[#5A534B]">
              <p>
                No {ATELIER_CONFIG.atelierName}, {ATELIER_CONFIG.stylistName} assina modelos sob medida pensados para respeitar a essência, o ritmo e o corpo de cada mulher. Do primeiro rabisco ao último ponto feito à mão, o foco está no caimento natural e na escolha honesta de cada tecido.
              </p>
              <p>
                Mais do que confeccionar um vestido, o ateliê acompanha a construção de um momento importante — unindo modelagem exclusiva, atendimento próximo e o cuidado técnico da costura artesanal.
              </p>
            </div>
  
            <div className="mt-10 border-t border-[#E4DDD1] pt-6">
              <p className="font-serif text-2xl font-light italic text-[#1C1A18]">
                {ATELIER_CONFIG.stylistName}
              </p>
              <p className="mt-1 text-[12px] tracking-[0.05em] text-[#82786D]">
                Estilista · {ATELIER_CONFIG.atelierName}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
