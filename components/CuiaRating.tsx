import React from 'react';

const BODY = 'M14 29c2 8 8 10 6 18-2 6-9 9-9 17 0 9 9 14 21 14s21-5 21-14c0-8-7-11-9-17-2-8 4-10 6-18Z';

const Shape: React.FC<{ full?: boolean }> = ({ full }) => (
  <svg viewBox="0 0 64 80" fill="none" aria-hidden="true" className={full ? 'cuia-full' : undefined}>
    <path d="M40 22 48 3" stroke={full ? '#f4efe7' : '#6d645b'} strokeWidth="5" strokeLinecap="round" />
    <path d={BODY} fill={full ? '#e8711f' : '#1f1c19'} stroke={full ? '#e8711f' : '#6d645b'} strokeWidth="2.5" />
    <rect x="10" y="21" width="44" height="7" rx="3.5" fill={full ? '#f3c48d' : '#6d645b'} />
  </svg>
);

/** A cuia da logo no lugar da estrela: vazia ou cheia. */
export const Cuia: React.FC<{ full: boolean }> = ({ full }) => (
  <span className={`cuia ${full ? 'is-full' : ''}`}>
    <Shape />
    <Shape full />
  </span>
);

/** Nota pronta, para mostrar em uma avaliação. */
const CuiaRating: React.FC<{ value: number; className?: string }> = ({ value, className = 'w-6' }) => (
  <span className="flex gap-1.5" role="img" aria-label={`Nota ${value} de 5`}>
    {[1, 2, 3, 4, 5].map((step) => (
      <span key={step} className={className}>
        <Cuia full={step <= Math.round(value)} />
      </span>
    ))}
  </span>
);

export default CuiaRating;
