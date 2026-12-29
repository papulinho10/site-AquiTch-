import React from 'react';
import { Check, Plus } from 'lucide-react';
import { useItinerary } from '../context/Itinerary';
import { Ticket } from '../types';

/** Botão que põe ou tira um parque do roteiro. */
const AddToItinerary: React.FC<{ park: Ticket; className?: string }> = ({ park, className = '' }) => {
  const { selected, toggle } = useItinerary();
  const on = selected.includes(park.id);
  const Icon = on ? Check : Plus;
  return (
    <button type="button" onClick={() => toggle(park.id)} aria-pressed={on} className={className}>
      <Icon size={19} strokeWidth={2.4} aria-hidden="true" />
      {on ? 'No seu roteiro' : 'Colocar no roteiro'}
    </button>
  );
};

export default AddToItinerary;
