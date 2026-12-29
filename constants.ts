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
    description: 'A primeira plataforma de aço e vidro da América Latina. Caminhe sobre o vale a 360 metros de altura ou ande no brinquedo Abusado para uma dose extra de adrenalina.',
    images: SKYGLASS,
    cover: { photo: SKYGLASS[1], focus: '42% 45%' },
    category: 'adventure',
    features: ['Plataforma de Vidro', 'Abusado', 'Vista do Vale', 'Museu do Ferro']
  },
  {
    id: '2',
    slug: 'mini-mundo',
    name: 'Mini Mundo',
    description: 'Um mundo de sonhos em miniatura. Réplicas fiéis de castelos, estações ferroviárias e marcos arquitetônicos mundiais, 24 vezes menores que o original, habitados por milhares de mini-habitantes.',
    images: MINI_MUNDO,
    cover: { photo: MINI_MUNDO[1], focus: '54% 40%' },
    category: 'family',
    features: ['Réplicas Perfeitas', 'Ao Ar Livre', 'Cenários Fotográficos', 'Personagens Próprios']
  },
  {
    id: '3',
    slug: 'museu-de-cera',
    name: 'Museu de Cera',
    description: 'Fique cara a cara com seus ídolos! O Dreamland Museu de Cera traz réplicas perfeitas de celebridades, heróis e ícones mundiais em cenários imersivos para fotos incríveis.',
    images: MUSEU_DE_CERA,
    cover: { photo: MUSEU_DE_CERA[0], focus: '46% 40%' },
    category: 'family',
    features: ['Celebridades', 'Cenários Temáticos', 'Fotos Divertidas', 'Dreamland']
  },
  {
    id: '4',
    slug: 'maria-fumaca',
    name: 'Maria Fumaça',
    description: 'Uma viagem no tempo pela cultura italiana. O passeio de trem a vapor percorre Bento Gonçalves, Garibaldi e Carlos Barbosa com música, teatro e degustação de vinhos e sucos.',
    images: MARIA_FUMACA,
    cover: { photo: MARIA_FUMACA[0], focus: '80% 50%' },
    category: 'tour',
    features: ['Trem a Vapor', 'Degustação', 'Show Típico', 'Cultura Italiana']
  },
  {
    id: '5',
    slug: 'bondinhos-aereos',
    name: 'Bondinhos Aéreos',
    description: 'A melhor vista da Cascata do Caracol. Desfrute da natureza exuberante da serra em um passeio tranquilo e seguro com mirantes privilegiados.',
    images: BONDINHOS,
    cover: { photo: BONDINHOS[2], focus: '46% 40%' },
    category: 'nature',
    features: ['Cascata do Caracol', 'Natureza', 'Mirantes', 'Eagle']
  },
  {
    id: '6',
    slug: 'vila-da-monica',
    name: 'Vila da Mônica Gramado',
    description: 'Um parque onde a Turma da Mônica ganha vida! Atrações divertidas para toda a família, encontros com personagens e cenários do Bairro do Limoeiro em um ambiente coberto e climatizado.',
    images: VILA_DA_MONICA,
    cover: { photo: VILA_DA_MONICA[2], focus: '50% 50%' },
    category: 'family',
    features: ['Turma da Mônica', 'Parque Coberto', 'Atrações Infantis', 'Shows']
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
  title: "A Magia da Serra Gaúcha Começa Aqui",
  subtitle: "Sua parceira oficial Parksnet para os melhores ingressos e experiências na Serra Gaúcha.",
  cta: "Ver Ingressos"
};

/**
 * Avaliações de clientes. Só entram aqui comentários reais, do jeito que a pessoa escreveu.
 * Exemplo de preenchimento:
 * { name: 'Nome da pessoa', city: 'Cidade, UF', rating: 5, text: 'Comentário', park: 'Mini Mundo', source: 'Google' }
 */
export const REVIEWS_DATA: Review[] = [];
