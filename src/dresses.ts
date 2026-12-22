/**
 * Catálogo do ateliê. Edite esta lista para trocar os vestidos.
 * As fotos atuais são ilustrativas (Unsplash) e os dados são exemplos.
 */
export type DressCategory = 'Noiva' | 'Madrinha' | 'Festa';

export interface Dress {
  id: string;
  name: string;
  category: DressCategory;
  color: string;
  fabric: string;
  sizes: string;
  mode: 'Sob medida' | 'Aluguel';
  photo: string;
}

/** Cores mostradas na paleta das madrinhas. */
export const PALETTE = [
  { name: 'Verde esmeralda', hex: '#0F6B4F' },
  { name: 'Marsala', hex: '#7B2D3A' },
  { name: 'Azul royal', hex: '#1F3A93' },
  { name: 'Rosé', hex: '#D8A7A0' },
  { name: 'Champanhe', hex: '#DCC7A1' },
  { name: 'Terracota', hex: '#B5603F' },
];

const img = (id: string) =>
  `https://images.unsplash.com/${id}?w=900&q=80&auto=format&fit=crop`;

const dress = (
  n: number,
  category: DressCategory,
  color: string,
  fabric: string,
  mode: Dress['mode'],
  photo: string,
): Dress => {
  const num = String(n).padStart(2, '0');
  return {
    id: num,
    name: `Modelo exemplo ${num}`,
    category,
    color,
    fabric,
    sizes: '36 ao 48 (exemplo)',
    mode,
    photo: img(photo),
  };
};

export const DRESSES: Dress[] = [
  dress(1, 'Noiva', 'Off-white', 'Cetim e tule', 'Sob medida', 'photo-1550005809-91ad75fb315f'),
  dress(2, 'Festa', 'Marsala', 'Tule bordado', 'Aluguel', 'photo-1568252542512-9fe8fe9c87bb'),
  dress(3, 'Noiva', 'Off-white', 'Renda', 'Sob medida', 'photo-1521467752200-3bccf80f16ed'),
  dress(4, 'Madrinha', 'Marsala', 'Cetim', 'Aluguel', 'photo-1583039949165-96ee24b0d8de'),
  dress(5, 'Noiva', 'Off-white', 'Renda bordada', 'Aluguel', 'photo-1774660810310-5023390fe028'),
  dress(6, 'Festa', 'Azul royal', 'Renda e brilho', 'Sob medida', 'photo-1617258856138-402b60da4e2a'),
  dress(7, 'Madrinha', 'Verde esmeralda', 'Tule com brilho', 'Sob medida', 'photo-1765871421513-452fe03d15cc'),
  dress(8, 'Noiva', 'Off-white', 'Tule', 'Sob medida', 'photo-1549416878-b9ca95e26903'),
  dress(9, 'Noiva', 'Off-white', 'Renda e tule', 'Aluguel', 'photo-1622277430358-f4d134452e2e'),
];
