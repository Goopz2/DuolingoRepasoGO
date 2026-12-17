import Icon from '../../components/Icon';
import Mascot from '../../components/Mascot';
import { bestKey, gamesFor } from './list';
import { GAME_CAP } from '../shop/catalog';
import { useWallet } from '../../contexts/WalletContext';

export default function GamesHub({ course, onPlay }) {
  const wallet = useWallet();
  const [mine, rest] = gamesFor(course);
  const card = (g) => {
    const best = wallet.best[bestKey(g.id, course)];
    return <button type="button" key={g.id} className="game-card" style={{ '--tone': g.tone }} onClick={() => onPlay(g.id)}>
      <span className="game-icon"><Icon name={g.icon} size={44} /></span>
      <b>{g.name}</b>
      <span className="desc">{g.text}</span>
      {g.unit && <span className="game-best">{best ? <><Icon name="trophy" size={16} /> Récord: {best} {g.unit}</> : 'Sin récord todavía'}</span>}
    </button>;
  };
  return <section className="hub">
    <header className="hub-hero" style={{ '--tone': 'var(--purple)' }}>
      <div>
        <span className="eyebrow">Juegos · {course.shortName}</span>
        <h1>Aprende jugando</h1>
        <p>{wallet.gameXpLeft ? `Hoy todavía puedes ganar ${wallet.gameXpLeft} XP jugando.` : `Ya ganaste los ${GAME_CAP} XP de juegos de hoy. Puedes seguir jugando por el récord.`}</p>
      </div>
      <Mascot clip="juggle" />
    </header>
    {mine.length > 0 && <><h2 className="subheading">Para {course.shortName}</h2><div className="game-grid">{mine.map(card)}</div></>}
    {rest.length > 0 && <><h2 className="subheading">{mine.length ? 'Más juegos' : 'Todos los juegos'}</h2><div className="game-grid">{rest.map(card)}</div></>}
  </section>;
}
