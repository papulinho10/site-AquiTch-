import React from 'react';
import HelpTicket from '../components/HelpTicket';
import Essence from '../components/home/Essence';
import FeaturedParks from '../components/home/FeaturedParks';
import Hero from '../components/home/Hero';
import LanternCta from '../components/home/LanternCta';
import ParkMarquee from '../components/home/ParkMarquee';
import Reviews from '../components/home/Reviews';
import Story from '../components/home/Story';
import TicketPillars from '../components/home/TicketPillars';
import TripPlanner from '../components/home/TripPlanner';

const Home: React.FC = () => (
  <>
    <Hero />
    <ParkMarquee />
    <TicketPillars />
    <FeaturedParks />
    <Story />
    <Essence />
    <Reviews />
    <TripPlanner />
    <HelpTicket
      title="Não encontrou o ingresso que procurava?"
      button="Falar com Consultor"
      message="Olá, estou procurando um ingresso específico e preciso de ajuda!"
    >
      Não se preocupe! Nós temos parceria com <strong className="font-semibold text-ink">todos os parques da Serra Gaúcha</strong>. Se a atração que você deseja não está listada em nosso site, nossa equipe encontra a melhor opção para você.
    </HelpTicket>
    <LanternCta />
  </>
);

export default Home;
