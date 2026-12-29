import React, { useState } from 'react';
import { PARKS_DATA } from '../../constants';
import { whatsappLink } from '../../lib/whatsapp';
import { Cuia } from '../CuiaRating';
import WhatsAppIcon from '../WhatsAppIcon';

const FEELINGS = ['', 'Não gostei', 'Dava para melhorar', 'Foi bom', 'Muito bom!', 'Bah, foi demais!'];

/** O visitante dá a nota em cuias, escreve o que achou e a avaliação chega pronta no WhatsApp da agência. */
const ReviewForm: React.FC = () => {
  const [rating, setRating] = useState(0);
  const [hovered, setHovered] = useState(0);
  const [park, setPark] = useState('');
  const [name, setName] = useState('');
  const [comment, setComment] = useState('');
  const [missing, setMissing] = useState(false);
  const shown = hovered || rating;

  const lines = ['Olá! Quero deixar minha avaliação da AquiTchê.', '', `Nota: ${rating} de 5`];
  if (park) lines.push(`Passeio: ${park}`);
  if (name.trim()) lines.push(`Nome: ${name.trim()}`);
  if (comment.trim()) lines.push(`Comentário: ${comment.trim()}`);

  return (
    <div className="grid gap-x-16 gap-y-10 rounded-[28px] border border-line bg-panel p-6 sm:p-10 lg:grid-cols-[1fr_1.1fr] lg:p-14">
      <div>
        <h3 className="text-[clamp(1.8rem,3vw,2.7rem)]">Já passeou com a gente?</h3>
        <fieldset className="mt-6" onMouseLeave={() => setHovered(0)}>
          <legend className="text-lg text-muted">Quantas cuias o passeio merece?</legend>
          <div className="-mx-1.5 mt-6 flex max-w-[460px]">
            {[1, 2, 3, 4, 5].map((step) => (
              <label key={step} className="group/cuia flex-1 cursor-pointer px-1.5" onMouseEnter={() => setHovered(step)}>
                <input
                  type="radio"
                  name="nota"
                  value={step}
                  checked={rating === step}
                  onChange={() => {
                    setRating(step);
                    setMissing(false);
                  }}
                  className="peer sr-only"
                />
                <span className="block rounded-[16px] p-1.5 transition-transform duration-300 ease-glide group-hover/cuia:-translate-y-2 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-ember-light">
                  <Cuia full={step <= shown} />
                </span>
                <span className="sr-only">
                  {step} de 5: {FEELINGS[step]}
                </span>
              </label>
            ))}
          </div>
          <p className="mt-4 min-h-[1.6em] font-display text-2xl font-medium text-ember-light" aria-live="polite">
            {missing && !shown ? 'Escolha uma nota para enviar.' : FEELINGS[shown]}
          </p>
        </fieldset>
      </div>

      <div className="grid content-start gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="avaliacao-passeio" className="field-label">Qual passeio você fez?</label>
          <select id="avaliacao-passeio" value={park} onChange={(event) => setPark(event.target.value)} className="field h-[52px]">
            <option value="">Escolha na lista</option>
            {PARKS_DATA.map((item) => (
              <option key={item.id}>{item.name}</option>
            ))}
            <option>Outro passeio</option>
          </select>
        </div>
        <div>
          <label htmlFor="avaliacao-nome" className="field-label">Seu nome</label>
          <input id="avaliacao-nome" value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" className="field h-[52px]" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="avaliacao-texto" className="field-label">Conte como foi</label>
          <textarea id="avaliacao-texto" value={comment} onChange={(event) => setComment(event.target.value)} rows={4} className="field block resize-y" />
        </div>
        <a
          href={whatsappLink(lines.join('\n'))}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(event) => {
            if (rating) return;
            event.preventDefault();
            setMissing(true);
          }}
          className="btn btn-ember justify-self-stretch sm:col-span-2 sm:justify-self-start"
        >
          <WhatsAppIcon />
          Enviar avaliação
        </a>
      </div>
    </div>
  );
};

export default ReviewForm;
