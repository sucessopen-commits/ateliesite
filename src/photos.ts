/**
 * Arquivo central de fotos — Modelo de site para ateliê
 *
 * Atualmente preenchido com imagens ilustrativas do Unsplash.
 * Para trocar pelas fotos reais do ateliê, basta substituir o campo `url`
 * de cada item abaixo. Caso algum campo fique vazio (''), o site exibirá
 * automaticamente um bloco neutro com a legenda "Foto em breve".
 */

export type GalleryCategory = 'noivas' | 'festa';

export type PhotoTone = 'linen' | 'stone' | 'sand' | 'ivory';

export interface PhotoSlot {
  id: string;
  url: string;
  alt: string;
  tone: PhotoTone;
  objectPositionClass?: string;
}

export interface GalleryPhoto extends PhotoSlot {
  category: GalleryCategory;
  categoryLabel: string;
  aspectClass: string;
}

const unsplashUrl = (id: string) =>
  `https://images.unsplash.com/${id}?w=1200&q=80&auto=format&fit=crop`;

/** Fotos principais das seções editoriais */
export const SECTION_PHOTOS: Record<
  'hero' | 'about' | 'serviceBridal' | 'serviceParty' | 'serviceAlterations',
  PhotoSlot
> = {
  hero: {
    id: 'hero-principal',
    url: unsplashUrl('photo-1622277430358-f4d134452e2e'),
    alt: 'Imagem ilustrativa de vestido elegante',
    tone: 'sand',
    objectPositionClass: 'object-[50%_20%]',
  },
  about: {
    id: 'sobre-atelie',
    url: unsplashUrl('photo-1761116065261-586acfd09b7f'),
    alt: 'Imagem ilustrativa de ambiente de ateliê de costura',
    tone: 'linen',
    objectPositionClass: 'object-[50%_25%]',
  },
  serviceBridal: {
    id: 'servico-noivas',
    url: unsplashUrl('photo-1549416878-b9ca95e26903'),
    alt: 'Imagem ilustrativa de vestido de noiva',
    tone: 'ivory',
    objectPositionClass: 'object-[50%_18%]',
  },
  serviceParty: {
    id: 'servico-festa',
    url: unsplashUrl('photo-1765871421513-452fe03d15cc'),
    alt: 'Imagem ilustrativa de vestido de festa e formatura',
    tone: 'sand',
    objectPositionClass: 'object-[50%_18%]',
  },
  serviceAlterations: {
    id: 'servico-alteracoes',
    url: unsplashUrl('photo-1626784579980-db39c1a13aa9'),
    alt: 'Imagem ilustrativa de trabalho de costura e alterações',
    tone: 'stone',
    objectPositionClass: 'object-center',
  },
};

/** Galeria de inspirações (filtrável por Noivas e Festa) */
export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'galeria-noiva-01',
    url: unsplashUrl('photo-1550005809-91ad75fb315f'),
    alt: 'Imagem ilustrativa — Noivas',
    category: 'noivas',
    categoryLabel: 'Noivas',
    tone: 'linen',
    aspectClass: 'aspect-[3/4]',
    objectPositionClass: 'object-[50%_18%]',
  },
  {
    id: 'galeria-festa-01',
    url: unsplashUrl('photo-1568252542512-9fe8fe9c87bb'),
    alt: 'Imagem ilustrativa — Festa',
    category: 'festa',
    categoryLabel: 'Festa',
    tone: 'stone',
    aspectClass: 'aspect-[3/4]',
    objectPositionClass: 'object-[50%_18%]',
  },
  {
    id: 'galeria-noiva-02',
    url: unsplashUrl('photo-1521467752200-3bccf80f16ed'),
    alt: 'Imagem ilustrativa — Noivas',
    category: 'noivas',
    categoryLabel: 'Noivas',
    tone: 'sand',
    aspectClass: 'aspect-[3/4]',
    objectPositionClass: 'object-[50%_18%]',
  },
  {
    id: 'galeria-festa-02',
    url: unsplashUrl('photo-1583039949165-96ee24b0d8de'),
    alt: 'Imagem ilustrativa — Festa',
    category: 'festa',
    categoryLabel: 'Festa',
    tone: 'ivory',
    aspectClass: 'aspect-[3/4]',
    objectPositionClass: 'object-[50%_18%]',
  },
  {
    id: 'galeria-noiva-03',
    url: unsplashUrl('photo-1774660810310-5023390fe028'),
    alt: 'Imagem ilustrativa — Noivas',
    category: 'noivas',
    categoryLabel: 'Noivas',
    tone: 'stone',
    aspectClass: 'aspect-[3/4]',
    objectPositionClass: 'object-[50%_18%]',
  },
  {
    id: 'galeria-festa-03',
    url: unsplashUrl('photo-1617258856138-402b60da4e2a'),
    alt: 'Imagem ilustrativa — Festa',
    category: 'festa',
    categoryLabel: 'Festa',
    tone: 'sand',
    aspectClass: 'aspect-[3/4]',
    objectPositionClass: 'object-[50%_18%]',
  },
];
