import { useState } from 'react';
import Icon from '../../components/Icon';
import Avatar from '../../components/Avatar';
import Mascot from '../../components/Mascot';
import Quests from './Quests';
import { Banner } from './art';
import { AVATARS, BANNERS, FRAMES, MAX_FREEZE, OUTFITS, POWERUPS } from './catalog';
import { useAuth } from '../../contexts/AuthContext';
import { useWallet } from '../../contexts/WalletContext';
import { useBackClose } from '../../hooks/useBackClose';
import { playSound } from '../../utils/audio';

const minutesLeft = (until) => Math.max(1, Math.ceil((until - Date.now()) / 60000));

export default function Shop({ sound }) {
  const { profile, updateProfile } = useAuth();
  const wallet = useWallet();
  const [item, setItem] = useState(null); // lo que se está por comprar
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
    else { playSound('tap', sound); setItem(x); }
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
    : x.kind === 'frame' ? <Avatar {...me} frame={x.id} size={big ? 150 : 92} />
    : x.kind === 'banner' ? <span className="banner-view"><Banner id={x.id} /></span>
    : x.kind === 'outfit' ? <Mascot clip={big ? 'celebrate' : 'wave'} outfit={x.id} />
    : <span className="hub-icon" style={{ '--tone': x.tone }}><Icon name={x.icon} size={big ? 44 : 34} /></span>);

  const card = (x) => {
    const own = wallet.has(x.id);
    const on = own && worn(x);
    return <button type="button" key={x.id} className={`shop-item is-${x.kind} ${on ? 'is-on' : ''}`} onClick={() => tap(x)} aria-label={`${x.name}: ${on ? 'en uso, tocar para quitar' : own ? 'tuyo, tocar para usar' : `${x.price} XP`}`}>
      {view(x)}
      <b>{x.name}</b>
      {on ? <span className="price is-own"><Icon name="check" size={16} /> En uso</span>
        : own ? <span className="price is-own">Usar</span>
          : <span className={`price ${wallet.balance < x.price ? 'is-far' : ''}`}><Icon name="bolt" size={16} />{x.price}</span>}
    </button>;
  };

  return <section className="hub shop">
    <header className={`hub-hero shop-hero ${wallet.equip.banner ? 'has-banner' : ''}`} style={{ '--tone': 'var(--purple)' }}>
      <Banner id={wallet.equip.banner} />
      <div>
        <span className="eyebrow">Tienda</span>
        <h1 className="balance"><Icon name="bolt" size={34} />{wallet.balance.toLocaleString('es')} <small>XP</small></h1>
        <p>Tu experiencia es tu dinero. Comprar no te baja de nivel.</p>
      </div>
      <Avatar {...me} frame={wallet.equip.frame} size={108} />
    </header>
    {note && <p className="alert error" role="alert">{note}</p>}

    <div className="only-narrow"><Quests sound={sound} /></div>

    <h2 className="subheading">Ayudas</h2>
    <div className="hub-list">
      {POWERUPS.map((x) => {
        const full = x.kind === 'freeze' && wallet.freeze >= MAX_FREEZE;
        const status = x.kind === 'freeze' ? `Tienes ${wallet.freeze} de ${MAX_FREEZE}.` : wallet.boosted ? `Activa: quedan ${minutesLeft(wallet.boostUntil)} min.` : '';
        return <div className="power-row" key={x.id}>
          {view(x)}
          <div><b>{x.name}</b><p>{x.text} {status && <strong>{status}</strong>}</p></div>
          <button type="button" className="btn btn-sm btn-outline" disabled={full} onClick={() => { playSound('tap', sound); setItem(x); }}>{full ? 'Completo' : <><Icon name="bolt" size={16} />{x.price}</>}</button>
        </div>;
      })}
    </div>

    <h2 className="subheading">Banners animados</h2>
    <div className="shop-grid is-wide">{BANNERS.map(card)}</div>
    <h2 className="subheading">Avatares exclusivos</h2>
    <div className="shop-grid">{AVATARS.map(card)}</div>
    <h2 className="subheading">Marcos para tu avatar</h2>
    <div className="shop-grid">{FRAMES.map(card)}</div>
    <h2 className="subheading">Ropa de Punch</h2>
    <div className="shop-grid">{OUTFITS.map(card)}</div>

    {item && <div className="quit" role="dialog" aria-modal="true" aria-label={`Comprar ${item.name}`} onClick={() => setItem(null)} onKeyDown={(e) => { if (e.key === 'Escape') setItem(null); }}>
      <div className="quit-card buy-card" onClick={(e) => e.stopPropagation()}>
        <div className={`buy-view is-${item.kind}`}>{view(item, true)}</div>
        <h2>{item.name}</h2>
        <p>{wallet.balance >= item.price ? <>Tienes {wallet.balance.toLocaleString('es')} XP. Te quedarán {(wallet.balance - item.price).toLocaleString('es')}.</> : <>Te faltan {(item.price - wallet.balance).toLocaleString('es')} XP. Una lección te da unos 40.</>}</p>
        <button type="button" autoFocus className="btn btn-wide" disabled={wallet.balance < item.price} onClick={buy}>Comprar por {item.price} XP</button>
        <button type="button" className="btn btn-ghost" onClick={() => setItem(null)}>Ahora no</button>
      </div>
    </div>}
  </section>;
}
