import React, { useEffect, useRef, useState } from 'react';
import { animate, motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { PARKS_DATA, asset } from '../../constants';
import { areExamples, reviews } from '../../lib/reviews';
import { Review } from '../../types';
import CuiaRating from '../CuiaRating';
import EmberText from '../effects/EmberText';

const SPEED = 46; // velocidade da fila sozinha, em px por segundo
const mod = (value: number, size: number) => ((value % size) + size) % size;

/** Cada avaliação é um cartão-postal: foto do passeio de um lado, recado e selo do outro. */
const Postcard: React.FC<{ review: Review; near: boolean }> = ({ review, near }) => {
  const photo = PARKS_DATA.find((park) => park.name === review.park)?.images[0];
  return (
    <li className="postcard">
      {photo && (
        <div className="postcard-photo">
          <img src={photo.src} alt="" width={photo.width} height={photo.height} loading={near ? 'eager' : 'lazy'} draggable={false} />
        </div>
      )}
      <div className="flex min-w-0 flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="pt-1">
            <CuiaRating value={review.rating} className="w-5" />
            {areExamples && <span className="mt-3 inline-block rounded-full bg-ground px-3 py-0.5 text-[14px] font-semibold text-paper">Exemplo</span>}
          </div>
          <span className="stamp" aria-hidden="true">
            <img src={asset('logo/simbolo.webp')} alt="" width={383} height={386} loading={near ? 'eager' : 'lazy'} draggable={false} />
          </span>
        </div>
        <blockquote className="mt-4 flex-1 font-display text-[19px] font-medium leading-[1.36]">“{review.text}”</blockquote>
        <p className="mt-5 text-[15.5px] leading-snug">
          <span className="font-semibold">{review.name}</span>
          {review.city && `, ${review.city}`}
          <span className="mt-0.5 block text-[15px] text-[#574e45]">
            {[review.park, review.source && `pelo ${review.source}`].filter(Boolean).join(', ')}
          </span>
        </p>
      </div>
    </li>
  );
};

/** Fila de avaliações que anda sozinha para a esquerda, sem fim, e que também pode ser puxada. */
const Reviews: React.FC = () => {
  const strip = useRef<HTMLDivElement>(null);
  const lap = useRef<HTMLUListElement>(null); // uma volta: todas as avaliações, uma vez
  const onScreen = useInView(strip);
  const near = useInView(strip, { once: true, margin: '700px 0px' });
  const reduceMotion = useReducedMotion();
  const [stopped, setStopped] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [laps, setLaps] = useState(2);
  const moves = laps > 1;

  const x = useMotionValue(0);
  const length = useRef(0); // tamanho de uma volta, em px (zero com a fila parada)
  const travel = useRef(0); // quanto a fila já andou para a esquerda, em px
  const pace = useRef(0); // velocidade de agora, em px por segundo
  const grip = useRef<{ id: number; x: number; time: number } | null>(null);
  const glide = useRef<{ stop: () => void } | null>(null);
  const attention = useRef<'mouse' | 'keyboard' | null>(null);

  const advance = (distance: number) => {
    if (!length.current) return x.set(0);
    travel.current += distance;
    x.set(-mod(travel.current, length.current));
  };

  // Repete a volta o bastante para nunca sobrar espaço vazio. Com poucas avaliações numa tela grande,
  // a fila fica parada: andando, mostraria o mesmo comentário lado a lado.
  useEffect(() => {
    const box = strip.current;
    const list = lap.current;
    if (!box || !list) return;
    const measure = () => {
      const enough = reviews.length > 1 && list.offsetWidth > box.offsetWidth * 0.75;
      length.current = enough ? list.offsetWidth : 0;
      setLaps(enough ? Math.ceil(box.offsetWidth / list.offsetWidth) + 1 : 1);
      advance(0);
    };
    const watcher = new ResizeObserver(measure);
    watcher.observe(box);
    watcher.observe(list);
    // Rolar de lado no touchpad também puxa a fila.
    const onWheel = (event: WheelEvent) => {
      if (!length.current || Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      event.preventDefault();
      advance(event.deltaX);
    };
    box.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      watcher.disconnect();
      box.removeEventListener('wheel', onWheel);
      glide.current?.stop();
    };
  }, []);

  useAnimationFrame((_, delta) => {
    if (!moves || !onScreen || grip.current || glide.current) return;
    const seconds = Math.min(delta, 50) / 1000;
    const still = reduceMotion || stopped || attention.current === 'keyboard';
    // Com o mouse em cima, anda devagar para dar tempo de ler.
    const cruise = still ? 0 : attention.current === 'mouse' ? SPEED * 0.35 : SPEED;
    pace.current += (cruise - pace.current) * (1 - Math.exp(-3 * seconds));
    if (Math.abs(pace.current) > 0.4) advance(pace.current * seconds);
  });

  const step = (side: number) => {
    const card = lap.current?.firstElementChild as HTMLElement | null;
    if (!card) return;
    glide.current?.stop();
    const from = travel.current;
    let done = 0;
    glide.current = animate(0, side * (card.offsetWidth + 20), {
      duration: reduceMotion ? 0 : 0.65,
      ease: [0.2, 0.8, 0.2, 1],
      onUpdate: (value) => {
        advance(value - done);
        done = value;
      },
      onComplete: () => {
        travel.current = from + side * (card.offsetWidth + 20);
        advance(0);
        glide.current = null;
      },
    });
  };

  const onPointerDown = (event: React.PointerEvent) => {
    if (!moves || event.button !== 0) return;
    glide.current?.stop();
    glide.current = null;
    pace.current = 0;
    grip.current = { id: event.pointerId, x: event.clientX, time: event.timeStamp };
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
  };
  const onPointerMove = (event: React.PointerEvent) => {
    if (event.pointerType === 'mouse') attention.current = 'mouse';
    const hand = grip.current;
    if (!hand || hand.id !== event.pointerId) return;
    const distance = hand.x - event.clientX;
    const seconds = Math.max(event.timeStamp - hand.time, 1) / 1000;
    pace.current = pace.current * 0.6 + (distance / seconds) * 0.4;
    advance(distance);
    hand.x = event.clientX;
    hand.time = event.timeStamp;
  };
  // Ao soltar, a fila segue no embalo da mão e volta aos poucos para a velocidade normal.
  const onPointerEnd = (event: React.PointerEvent) => {
    const hand = grip.current;
    if (!hand || hand.id !== event.pointerId) return;
    if (event.timeStamp - hand.time > 90) pace.current = 0;
    pace.current = Math.min(Math.max(pace.current, -2400), 2400);
    grip.current = null;
    setDragging(false);
  };

  const control = 'h-12 w-12 place-items-center rounded-full border border-line transition duration-300 hover:border-ember hover:bg-ember hover:text-ground';

  return (
    <section id="avaliacoes" className="overflow-hidden pb-[var(--band)] pt-[clamp(56px,6vw,92px)]">
      <div className="shell flex items-center justify-between gap-6">
        <EmberText text="Quem já foi, conta" className="title" />
        {moves && (
          <div className="flex gap-2.5">
            <button type="button" onClick={() => step(-1)} aria-label="Avaliação anterior" className={`hidden md:grid ${control}`}>
              <ChevronLeft size={22} aria-hidden="true" />
            </button>
            {!reduceMotion && (
              <button type="button" onClick={() => setStopped(!stopped)} aria-label={stopped ? 'Voltar a rolar sozinho' : 'Pausar a rolagem'} className={`grid ${control}`}>
                {stopped ? <Play size={18} fill="currentColor" aria-hidden="true" /> : <Pause size={18} fill="currentColor" aria-hidden="true" />}
              </button>
            )}
            <button type="button" onClick={() => step(1)} aria-label="Próxima avaliação" className={`hidden md:grid ${control}`}>
              <ChevronRight size={22} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      <div
        ref={strip}
        role="group"
        aria-roledescription={moves ? 'carrossel' : undefined}
        aria-label="Avaliações de clientes"
        tabIndex={moves ? 0 : undefined}
        className={`postcards ${dragging ? 'is-dragging' : ''} ${moves ? '' : 'is-still'}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onPointerLeave={() => attention.current === 'mouse' && (attention.current = null)}
        onFocus={(event) => event.target.matches(':focus-visible') && (attention.current = 'keyboard')}
        onBlur={() => (attention.current = null)}
        onKeyDown={(event) => {
          if (!moves) return;
          if (event.key === 'ArrowLeft') step(-1);
          if (event.key === 'ArrowRight') step(1);
        }}
      >
        <motion.div className={`flex items-stretch ${moves ? 'w-max' : 'shell'}`} style={{ x }}>
          {Array.from({ length: laps }, (_, copy) => (
            <ul key={copy} ref={copy ? undefined : lap} aria-hidden={copy > 0 || undefined} className="flex shrink-0 gap-5 pr-5">
              {reviews.map((review, i) => (
                <Postcard key={i} review={review} near={near} />
              ))}
            </ul>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Reviews;
