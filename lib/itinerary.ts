import { PARKS_DATA } from '../constants';

interface Trip {
  parks: string[];
  adults?: number;
  kids?: number;
  /** aaaa-mm-dd, como o campo de data entrega. */
  date?: string;
}

const count = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

/** Monta a mensagem do roteiro que vai para o WhatsApp. */
export const itineraryMessage = ({ parks, adults = 0, kids = 0, date }: Trip) => {
  const lines = ['Olá, gostaria de ajuda para planejar meu roteiro na Serra Gaúcha!'];

  const names = PARKS_DATA.filter((park) => parks.includes(park.id)).map((park) => `• ${park.name}`);
  if (names.length) lines.push('', 'Quero conhecer:', ...names);

  const people = [
    adults > 0 && count(adults, 'adulto', 'adultos'),
    kids > 0 && count(kids, 'criança', 'crianças'),
  ].filter(Boolean);
  const extras: string[] = [];
  if (people.length) extras.push(`Pessoas: ${people.join(' e ')}`);
  if (date) extras.push(`Data da viagem: ${date.split('-').reverse().join('/')}`);
  if (extras.length) lines.push('', ...extras);

  return lines.join('\n');
};
