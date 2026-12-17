import gem from '../assets/stats/xp.svg';

// Gema: la moneda de la tienda. La XP se representa con el rayo.
export default function Gem({ size = 22 }) {
  return <img className="gem" src={gem} alt="" width={size} height={size} draggable="false" />;
}
