const cache={};
const ext={tap:'wav',correct:'mp3',wrong:'mp3',complete:'mp3'};
export function haptic(kind='tap'){try{if('vibrate' in navigator)navigator.vibrate(kind==='wrong'?[45,35,45]:kind==='correct'?25:10)}catch{}}
export function playSound(name,enabled=true){haptic(name);if(!enabled)return;try{if(!cache[name]){cache[name]=new Audio(`/sounds/${name}.${ext[name]||'wav'}`);cache[name].preload='auto'}const a=cache[name];a.currentTime=0;a.volume=name==='tap'?.32:.58;a.play().catch(()=>{})}catch{}}
