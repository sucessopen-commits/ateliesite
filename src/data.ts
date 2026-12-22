/**
 * Conteúdo do site. Tudo aqui é exemplo, com fotos ilustrativas (Unsplash):
 * troque pelos vestidos, textos e fotos reais de cada ateliê.
 */
export const photo = (id: string, width = 900) =>
  `https://images.unsplash.com/photo-${id}?w=${width}&q=80&auto=format&fit=crop`;

export const OCCASIONS = [
  { name: 'Noiva', note: 'O grande dia', img: '1549416878-b9ca95e26903' },
  { name: 'Madrinha', note: 'Todas combinando', img: '1649305795256-a48bb558ce1d' },
  { name: 'Debutante', note: 'A festa de 15', img: '1788062803042-f04654cf02e4' },
  { name: 'Formanda', note: 'Sua conquista', img: '1765871421513-452fe03d15cc' },
  { name: 'Festa', note: 'Convidadas e mães', img: '1583039949165-96ee24b0d8de' },
  { name: 'Traje social', note: 'Noivo e padrinhos', img: '1594759770056-b9ae0768065d' },
] as const;

export type Occasion = (typeof OCCASIONS)[number]['name'];

export const COLORS: Record<string, string> = {
  'Off-white': '#F2EADF',
  Branco: '#FFFFFF',
  'Verde-sálvia': '#A7BBA0',
  Terracota: '#B0573B',
  'Azul royal': '#2743A6',
  Rosa: '#EDB7CD',
  Lilás: '#D9C2E3',
  Marsala: '#711827',
  Vermelho: '#B5202A',
  Preto: '#1E1D20',
  'Azul-petróleo': '#16506B',
};

export const SIZES = [36, 38, 40, 42, 44, 46, 48, 50];

export interface Dress {
  id: string;
  name: string;
  occasion: Occasion;
  color: string;
  fabric: string;
  cut: string;
  sizes: number[];
  mode: 'Aluguel' | 'Venda' | 'Aluguel e venda';
  text: string;
  img: string;
}

const range = (from: number, to: number) => SIZES.filter((s) => s >= from && s <= to);

const d = (
  id: string, name: string, occasion: Occasion, color: string, fabric: string, cut: string,
  from: number, to: number, mode: Dress['mode'], img: string, text: string,
): Dress => ({ id, name, occasion, color, fabric, cut, sizes: range(from, to), mode, img, text });

export const DRESSES: Dress[] = [
  d('helena', 'Helena', 'Noiva', 'Off-white', 'Renda bordada', 'Sereia', 36, 42, 'Aluguel e venda', '1585241920473-b472eb9ffbae', 'Renda que acompanha o corpo, costas trabalhadas e cauda na medida certa.'),
  d('liz', 'Liz', 'Noiva', 'Off-white', 'Tule', 'Princesa', 36, 46, 'Aluguel e venda', '1622277430358-f4d134452e2e', 'Saia volumosa em camadas e corpete delicado para uma entrada marcante.'),
  d('marina', 'Marina', 'Noiva', 'Branco', 'Tule e cetim', 'Evasê', 38, 46, 'Venda', '1599142296733-1c1f2073e6de', 'Leve e solta, pensada para casamento ao ar livre ou na praia.'),
  d('salvia', 'Olívia', 'Madrinha', 'Verde-sálvia', 'Chiffon', 'Evasê', 36, 46, 'Aluguel e venda', '1596783047904-4000addd05cd', 'Alças finas, fenda discreta e caimento fresco para cerimônia de dia.'),
  d('terra', 'Flora', 'Madrinha', 'Terracota', 'Cetim', 'Reto', 36, 48, 'Aluguel', '1668028563825-f3b7138db3de', 'Cor quente em cetim encorpado, ótima para casamento no campo.'),
  d('safira', 'Safira', 'Formanda', 'Azul royal', 'Renda com brilho', 'Princesa', 36, 44, 'Aluguel', '1617258856138-402b60da4e2a', 'Ombro a ombro em azul intenso, com bordados que brilham nas fotos.'),
  d('jasmim', 'Jasmim', 'Debutante', 'Rosa', 'Tule com flores', 'Princesa', 34, 42, 'Aluguel e venda', '1788062803042-f04654cf02e4', 'Flores aplicadas uma a uma sobre uma saia rodada de tule.'),
  d('melina', 'Melina', 'Debutante', 'Lilás', 'Tule bordado', 'Princesa', 36, 42, 'Aluguel', '1774537211395-0377d957cfbc', 'Corpete bordado e saia fluida para dançar a valsa sem aperto.'),
  d('rubi', 'Rubi', 'Festa', 'Marsala', 'Tule bordado', 'Evasê', 38, 48, 'Aluguel', '1568252542512-9fe8fe9c87bb', 'Cauda esvoaçante com aplicações, para quem quer presença.'),
  d('aurora', 'Carmim', 'Festa', 'Vermelho', 'Cetim', 'Evasê', 36, 44, 'Aluguel e venda', '1595777457583-95e059d581b8', 'Vermelho vivo com saia que se move a cada passo.'),
  d('classico', 'Smoking clássico', 'Traje social', 'Preto', 'Lã fria', 'Slim', 44, 50, 'Aluguel e venda', '1539025828301-b314ca222fa9', 'Smoking preto com gravata borboleta, para noivo e padrinhos.'),
  d('oceano', 'Blazer oceano', 'Traje social', 'Azul-petróleo', 'Sarja acetinada', 'Slim', 44, 50, 'Aluguel', '1611937663641-5cef5189d71b', 'Um tom diferente do preto, alinhado e elegante.'),
];

export const FAQ = [
  ['Preciso marcar horário?', 'O atendimento é com hora marcada, para o provador e a consultoria serem só seus. O pedido pelo site leva cerca de um minuto.'],
  ['Com quanto tempo de antecedência devo procurar?', 'Para noivas, o ideal é de 6 a 9 meses. Para madrinhas, formandas e debutantes, de 2 a 4 meses. Se a data estiver perto, fale com a gente mesmo assim.'],
  ['Vocês alugam ou vendem?', 'Os dois. Cada modelo do catálogo mostra se está disponível para aluguel, venda ou ambos.'],
  ['O ajuste está incluso?', 'Sim. Barra, cintura e alças são ajustadas na sua medida, com uma prova antes da entrega.'],
  ['Posso levar acompanhantes?', 'Pode. Recomendamos até duas pessoas de confiança.'],
  ['E se eu não achar meu tamanho?', 'Favorite o modelo mesmo assim e informe seu tamanho no pedido. Vários podem ser ajustados ou encomendados.'],
];
