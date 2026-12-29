import { Category, Photo, Review, Ticket } from './types';

export const COMPANY_INFO = {
  name: "AquiTchê Turismo",
  whatsapp: "5554996413434", // (54) 99641-3434 formatted for API
  whatsappDisplay: "(54) 99641-3434",
  instagramUrl: "https://www.instagram.com/aquitcheturismo/",
  email: "contato@aquitche.site",
};

/** Caminho de um arquivo da pasta public, em qualquer endereço em que o site esteja. */
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

const photo = (name: string, width: number, height: number, alt: string): Photo => ({
  src: asset(`fotos/${name}.webp`),
  mini: asset(`fotos/mini/${name}.webp`),
  width,
  height,
  alt,
});

const SKYGLASS = [
  photo('skyglass-1', 800, 600, 'Plataforma de vidro do Skyglass vista de cima, com a ponte laranja sobre a mata'),
  photo('skyglass-2', 1067, 800, 'Visitantes na plataforma de vidro do Skyglass, com o brinquedo Abusado suspenso sobre o vale'),
  photo('skyglass-3', 800, 530, 'Skyglass entre as araucárias, com a torre laranja ao fundo'),
  // Tem a marca do @cafeviagem: trocar por uma foto própria quando houver.
  { ...photo('skyglass-4', 1280, 704, 'Cadeiras do Abusado suspensas sobre o vale, em Canela'), watermark: true },
];

const MINI_MUNDO = [
  photo('mini-mundo-1', 1198, 800, 'Rua em miniatura do Mini Mundo, com um castelo e visitantes ao fundo'),
  photo('mini-mundo-2', 800, 600, 'Mascote do Mini Mundo atrás de uma rua com carros e prédios em miniatura'),
  photo('mini-mundo-3', 964, 800, 'Menina brincando entre os carrinhos em miniatura do Mini Mundo'),
  photo('mini-mundo-4', 1200, 800, 'Castelos, estrada e casas em miniatura no Mini Mundo'),
];

const MUSEU_DE_CERA = [
  photo('museu-de-cera-1', 800, 600, 'Fachada do Dreamland Museu de Cera'),
  photo('museu-de-cera-2', 900, 596, 'Estátuas de cera de jogadores de futebol no Dreamland'),
  photo('museu-de-cera-3', 700, 525, 'Cenário com personagens de desenhos animados no Dreamland'),
];

const MARIA_FUMACA = [
  photo('maria-fumaca-1', 720, 480, 'Maria Fumaça passando entre hortênsias brancas'),
  photo('maria-fumaca-2', 750, 422, 'Maria Fumaça fazendo a curva sobre uma ponte de pedra'),
  photo('maria-fumaca-3', 1203, 800, 'Artistas em trajes típicos cantando para os passageiros dentro do trem'),
];

const BONDINHOS = [
  photo('bondinhos-1', 524, 397, 'Bondinho amarelo em frente à Cascata do Caracol'),
  photo('bondinhos-2', 800, 530, 'Bondinhos vermelho e amarelo com a Cascata do Caracol ao fundo'),
  photo('bondinhos-3', 1024, 768, 'Bondinhos sobre a mata, ao lado da Cascata do Caracol'),
];

const VILA_DA_MONICA = [
  photo('vila-da-monica-1', 800, 530, 'Fachada da Vila da Mônica Gramado, com a turma na sacada'),
  photo('vila-da-monica-2', 1024, 576, 'Turma da Mônica no palco do parque'),
  photo('vila-da-monica-3', 800, 600, 'Carrossel iluminado da Vila da Mônica'),
];

export const PARKS_DATA: Ticket[] = [
  {
    id: '1',
    slug: 'skyglass-canela',
    name: 'Skyglass Canela',
    city: 'Canela',
    hook: 'Pise no vidro a 360 metros de altura.',
    features: ['Pioneiro na América Latina', 'Brinquedo Abusado', 'Museu do Ferro', 'Vista do vale'],
    images: SKYGLASS,
    cover: { photo: SKYGLASS[1], focus: '42% 45%' },
    category: 'adventure',
  },
  {
    id: '2',
    slug: 'mini-mundo',
    name: 'Mini Mundo',
    city: 'Gramado',
    hook: 'Vire gigante num mundo 24 vezes menor.',
    features: ['Castelos e estações de trem', 'Milhares de mini-habitantes', 'Passeio ao ar livre', 'Cenários para fotos'],
    images: MINI_MUNDO,
    cover: { photo: MINI_MUNDO[1], focus: '54% 40%' },
    category: 'family',
  },
  {
    id: '3',
    slug: 'museu-de-cera',
    name: 'Museu de Cera',
    city: 'Gramado',
    hook: 'Faça a foto que faltava com o seu ídolo.',
    features: ['Celebridades e heróis', 'Cenários temáticos', 'Dreamland Gramado', 'Fotos divertidas'],
    images: MUSEU_DE_CERA,
    cover: { photo: MUSEU_DE_CERA[0], focus: '46% 40%' },
    category: 'family',
  },
  {
    id: '4',
    slug: 'maria-fumaca',
    name: 'Maria Fumaça',
    city: 'Bento Gonçalves',
    hook: 'Embarque num trem com vinho e música.',
    features: ['Trem a vapor', 'Show típico italiano', 'Degustação de vinhos e sucos', 'Bento, Garibaldi e Carlos Barbosa'],
    images: MARIA_FUMACA,
    cover: { photo: MARIA_FUMACA[0], focus: '80% 50%' },
    category: 'tour',
  },
  {
    id: '5',
    slug: 'bondinhos-aereos',
    name: 'Bondinhos Aéreos',
    city: 'Canela',
    hook: 'Veja a Cascata do Caracol de frente.',
    features: ['Mirantes privilegiados', 'Passeio tranquilo e seguro', 'Natureza da serra', 'Eagle'],
    images: BONDINHOS,
    cover: { photo: BONDINHOS[2], focus: '46% 40%' },
    category: 'nature',
  },
  {
    id: '6',
    slug: 'vila-da-monica',
    name: 'Vila da Mônica Gramado',
    city: 'Gramado',
    hook: 'Entre no Bairro do Limoeiro de verdade.',
    features: ['Encontro com os personagens', 'Coberto e climatizado', 'Shows e atrações infantis', 'Para toda a família'],
    images: VILA_DA_MONICA,
    cover: { photo: VILA_DA_MONICA[2], focus: '50% 50%' },
    category: 'family',
  }
];

export const CATEGORY_LABELS: Record<Category, string> = {
  adventure: 'Aventura',
  family: 'Família',
  romantic: 'Romântico',
  nature: 'Natureza',
  tour: 'Passeio',
};

/** Faixa laranja: parques parceiros citados no site. */
export const PARTNER_PARKS = [
  'Skyglass Canela',
  'Maria Fumaça',
  'Mini Mundo',
  'Bondinhos Aéreos',
  'Dreamland Museu de Cera',
  'Vila da Mônica',
  'Exceed Games Park',
  'Cristais de Gramado',
  'Snowland',
  'Acquamotion',
  'NBA Park',
];

export const HERO_CONTENT = {
  title: "Acha que conhece Gramado?",
  cta: "Ver Ingressos"
};

/**
 * Avaliações de clientes. Só entram aqui comentários reais, do jeito que a pessoa escreveu.
 * Exemplo de preenchimento:
 * { name: 'Nome da pessoa', city: 'Cidade, UF', rating: 5, text: 'Comentário', park: 'Mini Mundo', source: 'Google' }
 */
export const REVIEWS_DATA: Review[] = [];
