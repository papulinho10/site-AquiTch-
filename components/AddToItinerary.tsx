import React from 'react';
import { Check, Plus } from 'lucide-react';
import { useItinerary } from '../context/Itinerary';
import { Ticket } from '../types';

interface AddToItineraryProps {
  park: Ticket;
  /** Só a palavra "Roteiro", para caber no canhoto do ingresso. */
  short?: boolean;
  className?: string;
}

/** Botão que põe ou tira um parque do roteiro. */
const AddToItinerary: React.FC<AddToItineraryProps> = ({ park, short, className = '' }) => {
  const { selected, toggle } = useItinerary();
  const on = selected.includes(park.id);
  const Icon = on ? Check : Plus;
  return (
    <button type="button" onClick={() => toggle(park.id)} aria-pressed={on} aria-label={`${on ? 'No roteiro' : 'Colocar no roteiro'}: ${park.name}`} className={className}>
      <Icon size={short ? 17 : 19} strokeWidth={2.4} aria-hidden="true" />
      <span className={short ? '' : 'sm:hidden'}>Roteiro</span>
      {!short && <span className="max-sm:hidden">{on ? 'No roteiro' : 'Colocar no roteiro'}</span>}
    </button>
  );
};

export default AddToItinerary;
