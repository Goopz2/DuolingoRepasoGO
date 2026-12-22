import { useAuth } from '../contexts/AuthContext';
import { useWallet } from '../contexts/WalletContext';
import { Frame } from '../features/shop/frames';
import { FACES, Face } from '../features/avatars/faces';
import { AVATARS as EXCLUSIVE } from '../features/shop/catalog';
import { Medal } from '../features/medals/Medal';

const AVATARS = [
  { key:'lion', label:'León' },
  { key:'panda', label:'Panda' },
  { key:'elephant', label:'Elefante' },
  { key:'tiger', label:'Tigre' },
  { key:'giraffe', label:'Jirafa' },
  { key:'penguin', label:'Pingüino' },
  { key:'monkey', label:'Mono' },
  { key:'fox', label:'Zorro' },
  { key:'owl', label:'Búho' },
  { key:'lamb', label:'Cordero' },
  { key:'cow', label:'Vaca' },
  { key:'rooster', label:'Gallo' },
  { key:'pig', label:'Cerdito' },
  { key:'dog', label:'Perro' },
  { key:'cat', label:'Gato' },
  { key:'rabbit', label:'Conejo' },
  { key:'bear', label:'Oso' },
  { key:'boar', label:'Jabalí' }
];

const LEGACY = {orbit:'lion',wave:'panda',violet:'elephant',ember:'tiger',coral:'giraffe',aqua:'penguin',night:'monkey',sun:'fox'};
export const avatarOptions = AVATARS.map(a=>a.key);
export function normalizeAvatarKey(key){return LEGACY[key]||key||'lion';}
export const avatarBackgroundOptions = ['#74A7D6','#8ED081','#FFD166','#FF9B85','#C7A6FF','#77D7D2','#FFB86B','#89C2FF','#F29CC2','#D8D8D8'];
export function avatarLabel(key){return AVATARS.find(a=>a.key===normalizeAvatarKey(key))?.label||EXCLUSIVE.find(a=>a.id===key)?.name||'Avatar';}

function cleanHex(value){return /^#[0-9a-f]{6}$/i.test(value||'')?value.toUpperCase():'#74A7D6';}

export function Avatar({avatarKey='lion',avatarBg='#74A7D6',size=48,className='',label,frame,bare}){
  // Marco comprado en la tienda: rodea al avatar sin cambiar el tamaño total.
  if(frame) return <Frame id={frame} size={size}><Avatar avatarKey={avatarKey} avatarBg={avatarBg} size={Math.round(size*.72)} className={className} label={label}/></Frame>;
  // Calcomanía sobre un disco de color. En tamaños pequeños no parpadea.
  const id=FACES[avatarKey]?avatarKey:normalizeAvatarKey(avatarKey);
  return <span
    className={`avatar ${bare?'is-bare':''} ${className}`}
    style={{width:size,height:size,'--avatar-bg':cleanHex(avatarBg)}}
    role={label?'img':undefined}
    aria-label={label||undefined}
    aria-hidden={label?undefined:true}
  >
    <Face id={id} still={size<64}/>
  </span>;
}
// El avatar de quien tiene la sesión abierta, con su marco y la medalla que lleva puesta.
// En tamaños mínimos (menús) la medalla no se distingue, así que no se dibuja.
export function MyAvatar(props){
  const {profile}=useAuth();
  const wallet=useWallet();
  const {size=48}=props;
  const pin=wallet?.equip.badge;
  const face=<Avatar avatarKey={profile?.avatar_key} avatarBg={profile?.avatar_bg} frame={wallet?.equip.frame} {...props}/>;
  if(!pin||size<44) return face;
  return <span className="pinned">{face}<Medal id={pin} size={Math.round(size*.46)} still={size<90} className="avatar-pin"/></span>;
}
export default Avatar;
