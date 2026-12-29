export type Category = 'adventure' | 'family' | 'romantic' | 'nature' | 'tour';

export interface Photo {
  src: string;
  /** Miniatura quadrada de 240 px. */
  mini: string;
  width: number;
  height: number;
  alt: string;
  /** Foto com a marca d'água de outra pessoa: fica só na galeria do parque, nunca em destaque. */
  watermark?: boolean;
}

export interface Ticket {
  id: string;
  slug: string;
  name: string;
  city: string;
  /** Convite de uma linha: aparece na abertura do site, no ingresso e na página do parque. */
  hook: string;
  /** Tópicos curtos. O ingresso mostra os três primeiros e a página do parque, todos. */
  features: string[];
  images: Photo[];
  /** Foto usada na roda da abertura e no topo da página do parque. */
  cover: { photo: Photo; focus: string };
  category: Category;
}

export interface Review {
  name: string;
  /** Nota de 1 a 5. */
  rating: number;
  text: string;
  city?: string;
  park?: string;
  /** De onde veio a avaliação: Google, Instagram, WhatsApp... */
  source?: string;
}
