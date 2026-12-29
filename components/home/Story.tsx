import React from 'react';
import { whatsappLink } from '../../lib/whatsapp';
import EmberText from '../effects/EmberText';
import LitText from '../effects/LitText';
import Label from '../Label';
import WhatsAppIcon from '../WhatsAppIcon';
import PhotoDeck from './PhotoDeck';

const Story: React.FC = () => (
  <section className="overflow-hidden border-y border-line bg-panel">
    <div className="band shell grid items-center gap-x-20 gap-y-16 lg:grid-cols-[1fr_1.25fr]">
      <PhotoDeck />
      <div>
        <Label>Experiências Únicas</Label>
        <EmberText text="Onde cada passeio conta uma história." className="title mt-5" />
        <div className="mt-8 grid max-w-[62ch] gap-5 text-lg text-muted">
          <p>
            Aqui no sul, a hospitalidade é nossa tradição. Somos gaúchos de coração e conhecemos cada detalhe que faz da Serra Gaúcha um lugar mágico.
          </p>
          <p>
            Criamos roteiros personalizados para que você vivencie o melhor da Serra Gaúcha. Dos vinhedos renomados ao charme das ruas floridas, nossa missão é transformar sua viagem em memórias eternas.
          </p>
        </div>
        <LitText
          text="“Mais do que vender ingressos, guiamos você por experiências autênticas, sabores inesquecíveis e paisagens de tirar o fôlego, com o conforto e o carinho que você merece.”"
          className="mt-10 max-w-[30ch] font-display text-[clamp(1.55rem,2.5vw,2.3rem)] font-medium leading-[1.28]"
        />
        <a
          href={whatsappLink('Olá, me encantei com o site e quero planejar minha viagem!')}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-line mt-10"
        >
          <WhatsAppIcon />
          Falar com Consultor
        </a>
      </div>
    </div>
  </section>
);

export default Story;
