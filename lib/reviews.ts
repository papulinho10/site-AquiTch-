import { REVIEWS_DATA } from '../constants';
import { Review } from '../types';

/** Cartões de exemplo: só no computador de quem edita e na prévia. O site publicado nem carrega esse texto. */
const EXAMPLES: Review[] =
  import.meta.env.DEV || import.meta.env.VITE_PREVIEW === 'true'
    ? [
        { name: 'Nome do cliente', city: 'Cidade, UF', rating: 5, text: 'Aqui entra o comentário de um cliente de verdade, do jeito que ele escreveu.', park: 'Maria Fumaça', source: 'Google' },
        { name: 'Nome do cliente', city: 'Cidade, UF', rating: 5, text: 'A foto do cartão muda conforme o passeio que a pessoa fez.', park: 'Bondinhos Aéreos', source: 'Instagram' },
        { name: 'Nome do cliente', city: 'Cidade, UF', rating: 4, text: 'A nota aparece em cuias, de uma até cinco.', park: 'Mini Mundo', source: 'WhatsApp' },
        { name: 'Nome do cliente', city: 'Cidade, UF', rating: 5, text: 'Os cartões andam sozinhos. Também dá para puxar com o mouse ou com o dedo.', park: 'Skyglass Canela', source: 'Google' },
      ]
    : [];

/** Exemplos somem sozinhos quando a primeira avaliação real entra em REVIEWS_DATA (constants.ts). */
export const areExamples = REVIEWS_DATA.length === 0;
export const reviews = areExamples ? EXAMPLES : REVIEWS_DATA;

/** Sem nenhuma avaliação, a parte inteira e os links do menu para ela ficam fora do site. */
export const hasReviews = reviews.length > 0;
