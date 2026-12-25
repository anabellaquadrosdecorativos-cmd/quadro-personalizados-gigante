export const WHATSAPP_NUMBER = '5551995297018';
export const WHATSAPP_DISPLAY = '(51) 99529-7018';
export const UNIFIED_FINISH = 'Borda Infinita (com moldura interna oculta)';

export interface ThemeItem {
  id: string;
  title: string;
  image: string;
  alt: string;
  caption: string;
  description: string;
  whatsappMessage: string;
  featuredWide?: boolean;
}

export type GalleryCategoryId =
  | 'todos'
  | 'leoes'
  | 'automoveis'
  | 'religiosos'
  | 'natureza'
  | 'flores'
  | 'indianos';

export interface GalleryCategory {
  id: GalleryCategoryId;
  label: string;
}

export interface ReadyArtItem {
  id: string;
  category: Exclude<GalleryCategoryId, 'todos'>;
  categoryLabel: string;
  title: string;
  image: string;
  alt: string;
  description: string;
  objectPosition?: string;
}

export interface SizeOption {
  id: string;
  widthCm: number;
  heightCm: number;
  label: string;
  orientationNote: string;
  price: string;
  roomSuggestion: string;
  featured?: boolean;
  highlightLabel?: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface SpecialArtService {
  id: string;
  number: string;
  optionValue: string;
  title: string;
  description: string;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const THEMES: ThemeItem[] = [
  {
    id: 'familia',
    title: 'Família',
    image: '/imagens/familia.jpg',
    alt: 'Quadro gigante personalizado com Borda Infinita e retrato de família em sala iluminada',
    caption: 'Retratos e memórias de casa',
    description:
      'Reúna quem você ama em grande escala para transformar a sala de estar ou de jantar em um espaço cheio de presença.',
    whatsappMessage:
      'Olá! Gostaria de encomendar um quadro gigante personalizado com Borda Infinita no tema Família com a minha foto.',
    featuredWide: true,
  },
  {
    id: 'gestantes',
    title: 'Gestantes',
    image: '/imagens/gestantes.jpg',
    alt: 'Quadro gigante personalizado com Borda Infinita e ensaio fotográfico de gestante no quarto',
    caption: 'Um registro atemporal da espera',
    description:
      'Reprodução fiel de tons de pele e luz suave do seu ensaio, ideal para compor o quarto do casal ou do bebê.',
    whatsappMessage:
      'Olá! Gostaria de encomendar um quadro gigante personalizado com Borda Infinita no tema Gestantes com a minha foto.',
    featuredWide: true,
  },
  {
    id: 'pets',
    title: 'Pets',
    image: '/imagens/pets.jpg',
    alt: 'Quadro gigante personalizado com Borda Infinita e retrato de Golden Retriever na parede',
    caption: 'Personalidade em formato de obra',
    description:
      'Nitidez absoluta nos detalhes do olhar e da pelagem para eternizar o companheiro que faz parte da família.',
    whatsappMessage:
      'Olá! Gostaria de encomendar um quadro gigante personalizado com Borda Infinita no tema Pets com a minha foto.',
  },
  {
    id: 'debutantes',
    title: 'Debutantes',
    image: '/imagens/debutantes.jpg',
    alt: 'Quadro gigante personalizado com Borda Infinita de debutante 15 anos em ambiente sofisticado',
    caption: 'O brilho dos 15 anos em destaque',
    description:
      'Cores equilibradas e definição fotográfica para valorizar cada detalhe do vestido, do cenário e da expressão.',
    whatsappMessage:
      'Olá! Gostaria de encomendar um quadro gigante personalizado com Borda Infinita no tema Debutantes com a minha foto.',
  },
  {
    id: 'formaturas',
    title: 'Formaturas',
    image: '/imagens/formaturas.jpg',
    alt: 'Quadro gigante personalizado com Borda Infinita de formatura em escritório residencial',
    caption: 'Conquista celebrada todos os dias',
    description:
      'Presença imponente para escritórios, consultórios e salas residenciais marcando uma grande etapa da vida.',
    whatsappMessage:
      'Olá! Gostaria de encomendar um quadro gigante personalizado com Borda Infinita no tema Formaturas com a minha foto.',
  },
];

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'religiosos', label: 'Religiosos' },
  { id: 'leoes', label: 'Leões' },
  { id: 'automoveis', label: 'Automóveis' },
  { id: 'natureza', label: 'Natureza' },
  { id: 'flores', label: 'Flores' },
  { id: 'indianos', label: 'Indianos' },
];

export const READY_ART_GALLERY: ReadyArtItem[] = [
  {
    id: 'religioso-01',
    category: 'religiosos',
    categoryLabel: 'Religiosos',
    title: 'Leão com Jesus e Cruzes',
    image: '/imagens/religioso-01.jpg',
    alt: 'Quadro gigante com Borda Infinita de Jesus Cristo, Leão e três cruzes em tons quentes sobre sofá',
    description:
      'Arte impactante em textura marcante e tons dourados que transforma a sala com fé e presença.',
    objectPosition: 'object-center',
  },
  {
    id: 'religioso-02',
    category: 'religiosos',
    categoryLabel: 'Religiosos',
    title: 'Jesus Bom Pastor na Neve',
    image: '/imagens/religioso-02.jpg',
    alt: 'Quadro gigante com Borda Infinita de Jesus Bom Pastor caminhando com ovelhas na neve ao sol',
    description:
      'Cena luminosa de paz e cuidado com riqueza de detalhes na textura e nas cores suaves do amanhecer.',
    objectPosition: 'object-[50%_30%]',
  },
  {
    id: 'religioso-03',
    category: 'religiosos',
    categoryLabel: 'Religiosos',
    title: 'Jesus sobre as Águas',
    image: '/imagens/religioso-03.jpg',
    alt: 'Quadro gigante com Borda Infinita de Jesus caminhando sobre as águas sob pôr do sol dourado',
    description:
      'Contrastes intensos de azul e dourado retratando força, serenidade e esperança em grande formato.',
    objectPosition: 'object-[50%_26%]',
  },
  {
    id: 'leao-01',
    category: 'leoes',
    categoryLabel: 'Leões',
    title: 'Nunca foi sorte, sempre foi Deus',
    image: '/imagens/leao-01.jpg',
    alt: 'Quadro gigante com Borda Infinita de leão majestoso com a frase Nunca foi sorte, sempre foi Deus',
    description:
      'Fundo escuro com brilho dourado e olhar marcante para ambientes modernos que pedem destaque imediato.',
    objectPosition: 'object-center',
  },
  {
    id: 'leao-02',
    category: 'leoes',
    categoryLabel: 'Leões',
    title: 'Família de Leões P&B — Juntos Somos Mais Fortes',
    image: '/imagens/leao-02.jpg',
    alt: 'Quadro gigante com Borda Infinita de família de leões em preto e branco com olhos verdes e frase Juntos Somos Mais Fortes',
    description:
      'Clássico preto e branco com realce sutil nos olhos verdes celebrando união, proteção e família.',
    objectPosition: 'object-center',
  },
  {
    id: 'leao-03',
    category: 'leoes',
    categoryLabel: 'Leões',
    title: 'Família de Leões Colorida',
    image: '/imagens/leao-03.jpg',
    alt: 'Quadro gigante com Borda Infinita de família de leões colorida diante de cachoeiras ao pôr do sol',
    description:
      'Cores vibrantes ao entardecer com cachoeiras ao fundo, levando energia e harmonia à sala de estar.',
    objectPosition: 'object-center',
  },
  {
    id: 'arte-automoveis',
    category: 'automoveis',
    categoryLabel: 'Automóveis',
    title: 'Esportivo ao Entardecer',
    image: '/imagens/automoveis.jpg',
    alt: 'Quadro gigante com Borda Infinita de carro esportivo em sala contemporânea',
    description:
      'Design automotivo em iluminação dramática ideal para lofts, escritórios e espaços modernos.',
    objectPosition: 'object-center',
  },
  {
    id: 'arte-natureza',
    category: 'natureza',
    categoryLabel: 'Natureza',
    title: 'Vale ao Amanhecer',
    image: '/imagens/natureza.jpg',
    alt: 'Quadro gigante com Borda Infinita de montanhas e lago ao nascer do sol',
    description:
      'Horizonte de montanhas e reflexo dourado que amplia visualmente salas e quartos iluminados.',
    objectPosition: 'object-center',
  },
  {
    id: 'arte-flores',
    category: 'flores',
    categoryLabel: 'Flores',
    title: 'Peônias em Luz Natural',
    image: '/imagens/flores.jpg',
    alt: 'Quadro gigante com Borda Infinita de flores peônias claras em sala neutra',
    description:
      'Delicadeza botânica em tons suaves para harmonizar com móveis neutros e tecidos naturais.',
    objectPosition: 'object-center',
  },
  {
    id: 'arte-indianos',
    category: 'indianos',
    categoryLabel: 'Indianos',
    title: 'Mandala & Lótus',
    image: '/imagens/indianos.jpg',
    alt: 'Quadro gigante com Borda Infinita de mandala indiana dourada e flor de lótus',
    description:
      'Geometria tradicional indiana em tons de dourado e índigo com textura artística refinada.',
    objectPosition: 'object-center',
  },
];

export const SIZE_OPTIONS: SizeOption[] = [
  {
    id: '80x60',
    widthCm: 80,
    heightCm: 60,
    label: '80×60 cm',
    orientationNote: 'Horizontal ou vertical',
    price: 'R$ 199,90',
    roomSuggestion: 'Ideal para corredores, closets e escritórios',
  },
  {
    id: '100x50',
    widthCm: 100,
    heightCm: 50,
    label: '100×50 cm',
    orientationNote: 'Panorâmico',
    price: 'R$ 299,90',
    roomSuggestion: 'Perfeito para aparadores e quartos compactos',
  },
  {
    id: '120x60',
    widthCm: 120,
    heightCm: 60,
    label: '120×60 cm',
    orientationNote: 'Panorâmico amplo',
    price: 'R$ 399,90',
    roomSuggestion: 'Equilíbrio ideal acima de camas e sofás',
  },
  {
    id: '150x100',
    widthCm: 150,
    heightCm: 100,
    label: '150×100 cm',
    orientationNote: 'Formato galeria',
    price: 'R$ 499,90',
    roomSuggestion: 'Protagonista absoluto para salas amplas',
    featured: true,
    highlightLabel: 'Mais Vendido · Destaque',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01.',
    title: 'Escolha o tamanho e envie sua foto ou modelo no WhatsApp',
    description:
      'Defina a medida ideal para a sua parede e nos envie sua foto (ou o modelo escolhido da galeria) diretamente pelo WhatsApp.',
  },
  {
    number: '02.',
    title: 'Aprovamos a arte e qualidade antes de produzir',
    description:
      'Nossa equipe avalia a resolução da imagem, prepara o enquadramento perfeito para Borda Infinita e envia a prévia digital para sua aprovação.',
  },
  {
    number: '03.',
    title: 'Receba pronto para pendurar',
    description:
      'Produzimos com impressão fotográfica HD sobre chassi interno oculto, embalamos com proteção reforçada e enviamos pronto para ir direto à parede.',
  },
];

export const SPECIAL_ART_SERVICES: SpecialArtService[] = [
  {
    id: 'restauracao',
    number: '01.',
    optionValue: 'Restauração',
    title: 'Restauração de Imagens Antigas',
    description:
      'Recuperamos nitidez, cores e detalhes de fotos antigas, danificadas ou em baixa resolução.',
  },
  {
    id: 'juncao',
    number: '02.',
    optionValue: 'Junção de Fotos',
    title: 'Junção de Fotos Separadas',
    description:
      'Unimos pessoas ou pets que estão em fotos diferentes em uma única arte harmônica e pronta para impressão.',
  },
  {
    id: 'troca-fundo',
    number: '03.',
    optionValue: 'Troca de Fundo',
    title: 'Troca e Tratamento de Fundo',
    description:
      'Removemos fundos bagunçados ou indesejados e aplicamos cenários elegantes ou fundo de estúdio.',
  },
];

export const QUICK_SERVICE_OPTIONS = [
  'Restauração',
  'Junção de Fotos',
  'Troca de Fundo',
  'Foto Pronta',
] as const;

export const QUICK_SIZE_OPTIONS = [
  '80x60 cm',
  '100x50 cm',
  '120x60 cm',
  '150x100 cm',
  'Ainda não sei',
] as const;

export const PERSONALIZED_EXAMPLE_OPTIONS = [
  'Família',
  'Pets',
  'Gestantes',
  'Debutantes',
  'Formaturas',
  'Restauração / Junção de Fotos',
  'Troca de Fundo',
] as const;

export const READY_CATALOG_OPTIONS = [
  'Leões',
  'Automóveis',
  'Religiosos',
  'Natureza',
  'Flores',
  'Indianos',
] as const;
