import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PARKS_DATA, REVIEWS_DATA, asset } from '../../constants';
import { Review } from '../../types';
import CuiaRating from '../CuiaRating';
import EmberText from '../effects/EmberText';
import ReviewForm from './ReviewForm';

/**
 * Cartões de exemplo: aparecem só no computador de quem edita e na prévia, nunca no site publicado.
 * Somem sozinhos quando a primeira avaliação real entra em REVIEWS_DATA (constants.ts).
 */
const SHOW_EXAMPLES = REVIEWS_DATA.length === 0 && (import.meta.env.DEV || import.meta.env.VITE_PREVIEW === 'true');
const EXAMPLES: Review[] = [
  { name: 'Nome do cliente', city: 'Cidade, UF', rating: 5, text: 'Aqui entra o comentário de um cliente de verdade, do jeito que ele escreveu.', park: 'Maria Fumaça', source: 'Google' },
  { name: 'Nome do cliente', city: 'Cidade, UF', rating: 5, text: 'A foto do cartão muda sozinha conforme o passeio que a pessoa fez.', park: 'Bondinhos Aéreos', source: 'Instagram' },
  { name: 'Nome do cliente', city: 'Cidade, UF', rating: 4, text: 'Comentários maiores também cabem. Quem visita o site passa os cartões para o lado.', park: 'Mini Mundo', source: 'WhatsApp' },
];
const reviews = SHOW_EXAMPLES ? EXAMPLES : REVIEWS_DATA;

/** Cada avaliação é um cartão-postal: foto do passeio de um lado, recado e selo do outro. */
const Postcard: React.FC<{ review: Review }> = ({ review }) => {
  const photo = PARKS_DATA.find((park) => park.name === review.park)?.images[0];
  return (
    <li className="postcard">
      {photo && (
        <div className="postcard-photo">
          <img src={photo.src} alt="" width={photo.width} height={photo.height} loading="lazy" draggable={false} />
        </div>
      )}
      <div className="flex min-w-0 flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div className="pt-1">
            <CuiaRating value={review.rating} />
            {SHOW_EXAMPLES && <span className="mt-4 inline-block rounded-full bg-ground px-3.5 py-1 text-[14px] font-semibold text-paper">Exemplo</span>}
          </div>
          <span className="stamp" aria-hidden="true">
            <img src={asset('logo/simbolo.webp')} alt="" width={383} height={386} loading="lazy" />
          </span>
        </div>
        <blockquote className="mt-5 flex-1 font-display text-[21px] font-medium leading-[1.36]">“{review.text}”</blockquote>
        <p className="mt-6 border-t border-ground/20 pt-4 text-[16px] leading-snug">
          <span className="font-semibold">{review.name}</span>
          {review.city && `, ${review.city}`}
          <span className="mt-1 block text-[15px] text-[#574e45]">
            {[review.park, review.source && `pelo ${review.source}`].filter(Boolean).join(', ')}
          </span>
        </p>
      </div>
    </li>
  );
};

const Reviews: React.FC = () => {
  const track = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: reviews.length < 2 });
  const average = REVIEWS_DATA.reduce((sum, review) => sum + review.rating, 0) / (REVIEWS_DATA.length || 1);

  // As setas só ficam ativas quando existe cartão escondido para aquele lado.
  useEffect(() => {
    const list = track.current;
    if (!list) return;
    const check = () => setEdges({ start: list.scrollLeft < 8, end: list.scrollLeft + list.clientWidth > list.scrollWidth - 8 });
    const watcher = new ResizeObserver(check);
    watcher.observe(list);
    list.addEventListener('scroll', check, { passive: true });
    return () => {
      watcher.disconnect();
      list.removeEventListener('scroll', check);
    };
  }, []);
  const slide = (side: number) => {
    const card = track.current?.firstElementChild;
    if (card) track.current?.scrollBy({ left: side * (card.clientWidth + 24), behavior: 'smooth' });
  };

  const arrow =
    'grid h-[52px] w-[52px] place-items-center rounded-full border border-line transition duration-300 hover:border-ember hover:bg-ember hover:text-ground disabled:pointer-events-none disabled:opacity-35';

  return (
    <section id="avaliacoes" className="overflow-hidden border-y border-line bg-panel">
      <div className="band shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <EmberText text={reviews.length ? 'Avaliações de quem já foi' : 'Como foi o seu passeio?'} className="title" />
            {REVIEWS_DATA.length > 2 && (
              <p className="mt-5 text-lg text-muted">
                Nota média <strong className="font-semibold text-ink">{average.toFixed(1).replace('.', ',')} de 5</strong> em {REVIEWS_DATA.length} avaliações.
              </p>
            )}
          </div>
          {!(edges.start && edges.end) && (
            <div className="flex gap-3">
              <button type="button" onClick={() => slide(-1)} disabled={edges.start} aria-label="Avaliações anteriores" className={arrow}>
                <ChevronLeft aria-hidden="true" />
              </button>
              <button type="button" onClick={() => slide(1)} disabled={edges.end} aria-label="Próximas avaliações" className={arrow}>
                <ChevronRight aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        {reviews.length > 0 && (
          <ul ref={track} className="postcards no-scrollbar" tabIndex={0} aria-label="Lista de avaliações">
            {reviews.map((review, i) => (
              <Postcard key={i} review={review} />
            ))}
          </ul>
        )}

        <div className="mt-12">
          <ReviewForm />
        </div>
      </div>
    </section>
  );
};

export default Reviews;
