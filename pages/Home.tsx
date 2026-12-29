import React from 'react';
import HelpTicket from '../components/HelpTicket';
import Difference from '../components/home/Difference';
import FeaturedParks from '../components/home/FeaturedParks';
import Hero from '../components/home/Hero';
import LanternCta from '../components/home/LanternCta';
import ParkMarquee from '../components/home/ParkMarquee';
import Reviews from '../components/home/Reviews';
import Story from '../components/home/Story';
import TicketPillars from '../components/home/TicketPillars';
import TripPlanner from '../components/home/TripPlanner';
import { hasReviews } from '../lib/reviews';

const Home: React.FC = () => (
  <>
    <Hero />
    <ParkMarquee />
    <TicketPillars />
    <FeaturedParks />
    {hasReviews ? <Reviews /> : <div className="h-[var(--band)]" />}
    <Story />
    <Difference />
    <TripPlanner />
    <HelpTicket message="Olá, estou procurando um ingresso específico e preciso de ajuda!" />
    <LanternCta />
  </>
);

export default Home;
