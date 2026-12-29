import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import AddToItinerary from '../components/AddToItinerary';
import EmberText from '../components/effects/EmberText';
import Label from '../components/Label';
import ParkCuia from '../components/park/ParkCuia';
import PhotoMosaic from '../components/park/PhotoMosaic';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { CATEGORY_LABELS, PARKS_DATA } from '../constants';
import { buyMessage, whatsappLink } from '../lib/whatsapp';

const Park: React.FC = () => {
  const { slug } = useParams();
  const index = PARKS_DATA.findIndex((item) => item.slug === slug);
  if (index < 0) return <Navigate to="/ingressos" replace />;

  const park = PARKS_DATA[index];
  const next = PARKS_DATA[(index + 1) % PARKS_DATA.length];

  return (
    <article key={park.id}>
      <section className="relative overflow-hidden pt-[var(--header)]">
        <div className="shell grid items-center gap-x-12 gap-y-6 pb-14 pt-6 lg:min-h-[calc(100svh-var(--header))] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:pb-10 lg:pt-4">
          <div className="relative z-10">
            <Link to="/ingressos" className="group inline-flex min-h-[44px] items-center gap-2.5 text-[16px] font-medium text-muted transition-colors hover:text-ink">
              <ArrowLeft size={19} className="transition-transform duration-300 group-hover:-translate-x-1" aria-hidden="true" />
              Todos os ingressos
            </Link>
            <Label className="mt-6">{CATEGORY_LABELS[park.category]}</Label>
            <EmberText as="h1" text={park.name} unit="letter" reactive delay={0.15} className="mt-4 text-[clamp(2.65rem,5.5vw,5.2rem)] !leading-[1.03]" />
            <p className="mt-6 max-w-[54ch] text-lg text-muted">{park.description}</p>
            <ul className="mt-7 grid max-w-[520px] gap-x-6 gap-y-3 font-medium sm:grid-cols-2">
              {park.features.map((feature) => (
                <li key={feature} className="flex items-center gap-3.5">
                  <span className="diamond" aria-hidden="true" />
                  {feature}
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={whatsappLink(buyMessage(park))} target="_blank" rel="noopener noreferrer" className="btn btn-ember">
                <WhatsAppIcon />
                Comprar Agora
              </a>
              <AddToItinerary park={park} className="btn btn-line aria-pressed:border-ember-light aria-pressed:text-ember-light" />
            </div>
          </div>
          <ParkCuia park={park} />
        </div>
      </section>

      <section className="shell pb-[clamp(76px,10vw,152px)] pt-6" aria-label="Fotos">
        <PhotoMosaic park={park} />
      </section>

      <section className="border-t border-line bg-panel">
        <Link to={`/ingressos/${next.slug}`} className="shell group flex flex-col items-start gap-x-16 gap-y-8 py-[clamp(56px,7vw,110px)] sm:flex-row sm:items-center">
          <span className="next-photo" aria-hidden="true">
            <span>
              <img src={next.cover.photo.src} alt="" loading="lazy" width={next.cover.photo.width} height={next.cover.photo.height} style={{ objectPosition: next.cover.focus }} />
            </span>
          </span>
          <span className="min-w-0">
            <span className="flex items-center gap-3 text-lg text-muted">
              Próximo passeio
              <ArrowRight size={22} className="text-ember-light transition-transform duration-500 ease-glide group-hover:translate-x-3" aria-hidden="true" />
            </span>
            <span className="next-name mt-3 block font-display text-[clamp(2.5rem,7.2vw,6.8rem)] font-medium leading-[1.02] tracking-[-0.012em]">{next.name}</span>
          </span>
        </Link>
      </section>
    </article>
  );
};

export default Park;
