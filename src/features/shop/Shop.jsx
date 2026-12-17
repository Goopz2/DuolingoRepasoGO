import { useState } from 'react';
import Icon from '../../components/Icon';
import Avatar from '../../components/Avatar';
import Gem from '../../components/Gem';
import Mascot from '../../components/Mascot';
import LevelPath from './LevelPath';
import Quests from './Quests';
import { Banner } from './art';
import { AVATARS, BANNERS, FRAMES, MAX_FREEZE, OUTFITS, POWERUPS, WAYS } from './catalog';
import { useAuth } from '../../contexts/AuthContext';
import { useWallet } from '../../contexts/WalletContext';
import { useBackClose } from '../../hooks/useBackClose';
import { playSound } from '../../utils/audio';

const minutesLeft = (until) => Math.max(1, Math.ceil((until - Date.now()) / 60000));
const TABS = [['banner', 'Banners'], ['frame', 'Marcos'], ['avatar', 'Avatares'], ['outfit', 'Atuendos'], ['power', 'Ayudas']];
const CLIPS = ['celebrate', 'wave', 'groove', 'clap'];
const ACTS = ['wave', 'celebrate', 'study', 'sad']; // en un legendario, cada una es una actuación exclusiva

export default function Shop({ sound }) {
  const { profile, updateProfile } = useAuth();
  const wallet = useWallet();
  const [tab, setTab] = useState('banner');
  const [item, setItem] = useState(null); // lo que se está por comprar
  const [pose, setPose] = useState(0);
  const [note, setNote] = useState('');
  useBackClose(Boolean(item), () => setItem(null));

  const worn = (x) => (x.kind === 'avatar' ? profile?.avatar_key === x.id : wallet.equip[x.kind] === x.id);
  async function wear(x, on = true) {
    playSound('tap', sound);
    setNote('');
    if (x.kind !== 'avatar') { wallet.equipItem(x.kind, on ? x.id : null); return; }
    try {
      await updateProfile(on ? { avatar_key: x.id, avatar_bg: x.bg } : { avatar_key: 'lion' });
    } catch {
      setNote('No pudimos cambiar tu avatar. Revisa tu conexión e inténtalo otra vez.');
    }
  }
  function tap(x) {
    if (wallet.has(x.id)) wear(x, !worn(x));
    else { playSound('tap', sound); setPose(0); setItem(x); }
  }
  function buy() {
    const x = item;
    if (!wallet.buy(x)) return;
    playSound('complete', sound);
    setItem(null);
    if (x.kind === 'avatar') wear(x);
  }

  const me = { avatarKey: profile?.avatar_key, avatarBg: profile?.avatar_bg };
  const view = (x, big) => (x.kind === 'avatar' ? <Avatar avatarKey={x.id} avatarBg={x.bg} size={big ? 150 : 92} />
    : x.kind === 'frame' ? <Avatar {...me} frame={x.id} size={big ? 170 : 104} />
    : x.kind === 'banner' ? <span className="banner-view"><Banner id={x.id} /></span>
    : x.kind === 'outfit' ? <Mascot key={big ? pose : x.id} clip={big ? (x.legendary ? ACTS : CLIPS)[pose % 4] : x.legendary ? 'wave' : 'rest'} outfit={x.id} />
    : <span className="hub-icon" style={{ '--tone': x.tone }}><Icon name={x.icon} size={big ? 44 : 34} /></span>);

  const card = (x) => {
    const own = wallet.has(x.id);
    const on = own && worn(x);
    const state = on ? 'en uso, tocar para quitar' : own ? 'tuyo, tocar para usar' : x.level ? `se gana en el nivel ${x.level}` : `${x.price} gemas`;
    return <button type="button" key={x.id} className={`shop-item is-${x.kind} ${x.legendary ? 'is-legendary' : ''} ${on ? 'is-on' : ''}`} onClick={() => tap(x)} aria-label={`${x.name}: ${state}`}>
      {view(x)}
      {x.legendary ? <span className="legend-copy"><em>Legendario</em><b>{x.name}</b><span>{x.text}</span></span> : <b>{x.name}</b>}
      {on ? <span className="price is-own"><Icon name="check" size={16} /> En uso</span>
        : own ? <span className="price is-own">Usar</span>
          : x.level ? <span className="price is-level"><Icon name="lock" size={15} /> Nivel {x.level}</span>
            : <span className={`price ${wallet.gems < x.price ? 'is-far' : ''}`}><Gem size={18} />{x.price}</span>}
    </button>;
  };

  return <section className="hub shop">
    <header className={`hub-hero shop-hero ${wallet.equip.banner ? 'has-banner' : ''}`} style={{ '--tone': 'var(--color-spark-blue)' }}>
      <Banner id={wallet.equip.banner} />
      <div>
        <span className="eyebrow">Tienda</span>
        <h1 className="balance"><Gem size={44} />{wallet.gems.toLocaleString('es')} <small>gemas</small></h1>
        <p>Las gemas se gastan aquí. Tu XP nunca se gasta: sirve para subir de nivel.</p>
      </div>
      <Avatar {...me} frame={wallet.equip.frame} size={108} />
    </header>
    {note && <p className="alert error" role="alert">{note}</p>}

    {wallet.refund > 0 && <div className="alert info refund" role="status"><span>Retiramos algunos objetos de la tienda y te devolvimos {wallet.refund.toLocaleString('es')} gemas.</span><button type="button" className="icon-btn" onClick={wallet.closeRefund} aria-label="Cerrar aviso"><Icon name="close" size={20} /></button></div>}

    <LevelPath sound={sound} />

    <details className="card ways">
      <summary><Gem size={28} /> ¿Cómo consigo gemas? <Icon name="chevronRight" size={20} /></summary>
      <ul>{WAYS.map(([icon, text, n]) => <li key={text}><Icon name={icon} size={24} /><span>{text}</span><b>+{n} <Gem size={18} /></b></li>)}</ul>
      <p>También ganas gemas con las misiones del día y al subir de nivel.</p>
    </details>
    <div className="only-narrow"><Quests sound={sound} /></div>

    <div className="shop-tabs" role="group" aria-label="Secciones de la tienda">{TABS.map(([id, name]) => <button type="button" key={id} aria-pressed={tab === id} className={tab === id ? 'is-active' : ''} onClick={() => { playSound('tap', sound); setTab(id); }}>{name}</button>)}</div>

    {tab === 'outfit' && <div className="shop-grid is-outfits">{OUTFITS.map(card)}</div>}
    {tab === 'frame' && <div className="shop-grid">{FRAMES.map(card)}</div>}
    {tab === 'banner' && <div className="shop-grid is-wide">{BANNERS.map(card)}</div>}
    {tab === 'avatar' && <div className="shop-grid">{AVATARS.map(card)}</div>}
    {tab === 'power' && <div className="hub-list">
      {POWERUPS.map((x) => {
        const full = x.kind === 'freeze' && wallet.freeze >= MAX_FREEZE;
        const status = x.kind === 'freeze' ? `Tienes ${wallet.freeze} de ${MAX_FREEZE}.` : wallet.boosted ? `Activa: quedan ${minutesLeft(wallet.boostUntil)} min.` : '';
        return <div className="power-row" key={x.id}>
          {view(x)}
          <div><b>{x.name}</b><p>{x.text} {status && <strong>{status}</strong>}</p></div>
          <button type="button" className="btn btn-sm btn-outline" disabled={full} onClick={() => { playSound('tap', sound); setItem(x); }}>{full ? 'Completo' : <><Gem size={18} />{x.price}</>}</button>
        </div>;
      })}
    </div>}

    {item && <div className="quit" role="dialog" aria-modal="true" aria-label={item.name} onClick={() => setItem(null)} onKeyDown={(e) => { if (e.key === 'Escape') setItem(null); }}>
      <div className="quit-card buy-card" onClick={(e) => e.stopPropagation()}>
        <div className={`buy-view is-${item.kind} ${item.legendary ? 'is-legendary' : ''}`}>{view(item, true)}</div>
        {item.kind === 'outfit' && <button type="button" className="btn btn-outline btn-sm" onClick={() => setPose(pose + 1)}>Ver otra animación</button>}
        <h2>{item.name}</h2>
        {item.level ? <><p>No se vende: te lo ganas al llegar al nivel {item.level}.</p><button type="button" autoFocus className="btn btn-wide" onClick={() => setItem(null)}>Entendido</button></>
          : <>
            <p>{wallet.gems >= item.price ? <>Tienes {wallet.gems.toLocaleString('es')} gemas. Te quedarán {(wallet.gems - item.price).toLocaleString('es')}.</> : <>Te faltan {(item.price - wallet.gems).toLocaleString('es')} gemas. Cada lección nueva te da 15, y 5 más si no fallas.</>}</p>
            <button type="button" autoFocus className="btn btn-wide" disabled={wallet.gems < item.price} onClick={buy}>Comprar por {item.price} <Gem size={20} /></button>
            <button type="button" className="btn btn-ghost" onClick={() => setItem(null)}>Ahora no</button>
          </>}
      </div>
    </div>}
  </section>;
}
