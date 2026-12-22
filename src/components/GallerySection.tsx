import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_PHOTOS, type GalleryCategory, type GalleryPhoto } from '../photos';
import { PhotoFrame } from './PhotoFrame';

type FilterValue = 'todas' | GalleryCategory;

const FILTER_OPTIONS: { value: FilterValue; label: string }[] = [
  { value: 'todas', label: 'Todas' },
  { value: 'noivas', label: 'Noivas' },
  { value: 'festa', label: 'Festa' },
];

export function GallerySection() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('todas');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredPhotos = useMemo(() => {
    if (activeFilter === 'todas') return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const activePhoto: GalleryPhoto | null =
    selectedIndex !== null ? (filteredPhotos[selectedIndex] ?? null) : null;

  const closeLightbox = () => setSelectedIndex(null);

  const showPrevious = () => {
    if (filteredPhotos.length === 0 || selectedIndex === null) return;
    setSelectedIndex((selectedIndex - 1 + filteredPhotos.length) % filteredPhotos.length);
  };

  const showNext = () => {
    if (filteredPhotos.length === 0 || selectedIndex === null) return;
    setSelectedIndex((selectedIndex + 1) % filteredPhotos.length);
  };

  useEffect(() => {
    if (selectedIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
        );
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredPhotos.length
        );
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedIndex, filteredPhotos.length]);

  const handleFilterChange = (nextFilter: FilterValue) => {
    setActiveFilter(nextFilter);
    setSelectedIndex(null);
  };

  return (
    <section id="galeria" className="border-t border-[#E4DDD1] px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        {/* Cabeçalho + filtro */}
        <div className="mb-12 flex flex-col justify-between gap-8 sm:mb-16 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <h2 className="font-serif text-[clamp(2rem,4.5vw,3.25rem)] font-light leading-[1.12] text-[#1C1A18]">
              Inspirações
            </h2>
            <p className="mt-3 text-[13px] leading-[1.7] font-light text-[#82786D]">
              Imagens ilustrativas, serão substituídas pelas criações do ateliê
            </p>
          </div>

          <div
            className="flex items-center gap-6 border-b border-[#E4DDD1]"
            role="tablist"
            aria-label="Filtrar inspirações por categoria"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleFilterChange(option.value)}
                  className={`relative min-h-[44px] whitespace-nowrap px-1 pb-3 text-[13px] tracking-[0.03em] transition-colors duration-200 ${
                    isActive
                      ? 'font-normal text-[#1C1A18]'
                      : 'font-light text-[#82786D] hover:text-[#1C1A18]'
                  }`}
                >
                  {option.label}
                  {isActive && (
                    <span
                      className="absolute inset-x-0 -bottom-px h-[1.5px] bg-[#B59970]"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grade responsiva */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-7 sm:gap-y-12 lg:grid-cols-3">
          {filteredPhotos.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setSelectedIndex(index)}
              className="group flex flex-col text-left focus-visible:outline-offset-4"
              aria-label={`Ampliar imagem ilustrativa de ${photo.categoryLabel}`}
            >
              <div className="w-full overflow-hidden">
                <PhotoFrame
                  url={photo.url}
                  alt={photo.alt}
                  tone={photo.tone}
                  objectPositionClass={photo.objectPositionClass}
                  compact
                  className={`${photo.aspectClass} w-full transition-transform duration-500 ease-out group-hover:scale-[1.015]`}
                />
              </div>

              <div className="mt-3 flex flex-col gap-0.5 sm:mt-3.5">
                <span className="font-serif text-[1.2rem] font-light leading-snug text-[#1C1A18] transition-colors duration-200 group-hover:text-[#8F734D] sm:text-[1.35rem]">
                  {photo.categoryLabel}
                </span>
                <span className="text-[11px] font-light tracking-[0.03em] text-[#82786D]">
                  Imagem ilustrativa
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Visualização ampliada (Lightbox) */}
      {activePhoto && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1A18]/88 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={closeLightbox}
        >
          <div
            className="relative flex max-h-[92svh] w-full max-w-4xl flex-col overflow-hidden bg-[#FAF8F4] md:grid md:grid-cols-12"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Botão fechar */}
            <button
              type="button"
              onClick={closeLightbox}
              className="absolute top-3 right-3 z-20 flex h-11 w-11 items-center justify-center bg-[#FAF8F4]/90 text-[#1C1A18] transition-colors hover:bg-[#1C1A18] hover:text-[#FAF8F4]"
              aria-label="Fechar visualização ampliada"
            >
              <X className="h-5 w-5" strokeWidth={1.3} />
            </button>

            {/* Imagem ampliada */}
            <div className="relative flex items-center justify-center bg-[#EFEAE1] md:col-span-7">
              <PhotoFrame
                url={activePhoto.url}
                alt={activePhoto.alt}
                tone={activePhoto.tone}
                objectPositionClass={activePhoto.objectPositionClass}
                className="aspect-[3/4] max-h-[60svh] w-full md:max-h-[85svh]"
              />
            </div>

            {/* Categoria, aviso ilustrativo e navegação */}
            <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-5">
              <div className="pt-1 md:pt-10">
                <h3
                  id="lightbox-title"
                  className="font-serif text-[2rem] font-light leading-tight text-[#1C1A18]"
                >
                  {activePhoto.categoryLabel}
                </h3>
                <p className="mt-2 text-[12px] tracking-[0.04em] text-[#8F734D]">
                  Imagem ilustrativa
                </p>
                <p className="mt-4 text-[13px] leading-[1.7] font-light text-[#82786D]">
                  Referência visual provisória — será substituída pelas criações do ateliê.
                </p>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-[#E4DDD1] pt-5">
                <span className="text-[12px] tracking-[0.04em] text-[#82786D] tabular-nums">
                  {String(selectedIndex + 1).padStart(2, '0')} / {String(filteredPhotos.length).padStart(2, '0')}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={showPrevious}
                    className="flex h-11 w-11 items-center justify-center border border-[#DFD6C7] text-[#1C1A18] transition-colors hover:border-[#1C1A18] hover:bg-[#1C1A18] hover:text-[#FAF8F4]"
                    aria-label="Foto anterior"
                  >
                    <ChevronLeft className="h-4 w-4" strokeWidth={1.4} />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    className="flex h-11 w-11 items-center justify-center border border-[#DFD6C7] text-[#1C1A18] transition-colors hover:border-[#1C1A18] hover:bg-[#1C1A18] hover:text-[#FAF8F4]"
                    aria-label="Próxima foto"
                  >
                    <ChevronRight className="h-4 w-4" strokeWidth={1.4} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
