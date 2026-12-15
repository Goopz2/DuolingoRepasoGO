import lion from '../assets/profile/avatars/lion.svg';
import panda from '../assets/profile/avatars/panda.svg';
import elephant from '../assets/profile/avatars/elephant.svg';
import tiger from '../assets/profile/avatars/tiger.svg';
import giraffe from '../assets/profile/avatars/giraffe.svg';
import penguin from '../assets/profile/avatars/penguin.svg';
import monkey from '../assets/profile/avatars/monkey.svg';
import fox from '../assets/profile/avatars/fox.svg';
import owl from '../assets/profile/avatars/owl.svg';
import lamb from '../assets/profile/avatars/lamb.svg';
import cow from '../assets/profile/avatars/cow.svg';
import rooster from '../assets/profile/avatars/rooster.svg';
import pig from '../assets/profile/avatars/pig.svg';
import dog from '../assets/profile/avatars/dog.svg';
import cat from '../assets/profile/avatars/cat.svg';
import rabbit from '../assets/profile/avatars/rabbit.svg';
import bear from '../assets/profile/avatars/bear.svg';
import boar from '../assets/profile/avatars/boar.svg';

const AVATARS = [
  { key:'lion', label:'León', src:lion },
  { key:'panda', label:'Panda', src:panda },
  { key:'elephant', label:'Elefante', src:elephant },
  { key:'tiger', label:'Tigre', src:tiger },
  { key:'giraffe', label:'Jirafa', src:giraffe },
  { key:'penguin', label:'Pingüino', src:penguin },
  { key:'monkey', label:'Mono', src:monkey },
  { key:'fox', label:'Zorro', src:fox },
  { key:'owl', label:'Búho', src:owl },
  { key:'lamb', label:'Cordero', src:lamb },
  { key:'cow', label:'Vaca', src:cow },
  { key:'rooster', label:'Gallo', src:rooster },
  { key:'pig', label:'Cerdito', src:pig },
  { key:'dog', label:'Perro', src:dog },
  { key:'cat', label:'Gato', src:cat },
  { key:'rabbit', label:'Conejo', src:rabbit },
  { key:'bear', label:'Oso', src:bear },
  { key:'boar', label:'Jabalí', src:boar }
];

const LEGACY = {orbit:'lion',wave:'panda',violet:'elephant',ember:'tiger',coral:'giraffe',aqua:'penguin',night:'monkey',sun:'fox'};
export const avatarOptions = AVATARS.map(a=>a.key);
export function normalizeAvatarKey(key){return LEGACY[key]||key||'lion';}
export const avatarBackgroundOptions = ['#74A7D6','#8ED081','#FFD166','#FF9B85','#C7A6FF','#77D7D2','#FFB86B','#89C2FF','#F29CC2','#D8D8D8'];
export function avatarLabel(key){return AVATARS.find(a=>a.key===normalizeAvatarKey(key))?.label||'Avatar';}

function cleanHex(value){return /^#[0-9a-f]{6}$/i.test(value||'')?value.toUpperCase():'#74A7D6';}

export function Avatar({avatarKey='lion',avatarBg='#74A7D6',size=48,className='',label}){
  const item=AVATARS.find(a=>a.key===normalizeAvatarKey(avatarKey))||AVATARS[0];
  return <span
    className={`avatar ${className}`}
    style={{width:size,height:size,'--avatar-bg':cleanHex(avatarBg)}}
    role={label?'img':undefined}
    aria-label={label||undefined}
    aria-hidden={label?undefined:true}
  >
    <img src={item.src} alt="" draggable="false" />
  </span>;
}
export default Avatar;
