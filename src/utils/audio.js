const cache={};
const ext={tap:'wav',correct:'mp3',wrong:'mp3',complete:'mp3'};
// Los archivos empiezan con un silencio: se salta para que el golpe caiga junto con la imagen
const LEAD={correct:.26,wrong:.29,complete:.4};
export function haptic(kind='tap'){try{if('vibrate' in navigator)navigator.vibrate(kind==='wrong'?[45,35,45]:kind==='correct'?25:10)}catch{}}
export function playSound(name,enabled=true){haptic(name);if(!enabled)return;try{if(!cache[name]){cache[name]=new Audio(`/sounds/${name}.${ext[name]||'wav'}`);cache[name].preload='auto'}const a=cache[name];a.currentTime=LEAD[name]||0;a.volume=name==='tap'?.32:.58;a.play().catch(()=>{})}catch{}}
// Música larga. Se pide con el toque de la persona (el iPhone solo deja sonar lo que nació de un toque) y suena después; `ready` avisa cuando cargó.
const tunes={};
export function preload(name){try{if(!tunes[name]){tunes[name]=new Audio(`/sounds/${name}.mp3`);tunes[name].preload='auto'}}catch{}}
export function cue(name,enabled=true){if(!enabled)return null;try{preload(name);const a=tunes[name];a.volume=.7;if(!a.ready){a.muted=true;a.ready=a.play().then(()=>a.pause()).catch(()=>{}).then(()=>{a.muted=false;a.currentTime=0})}return a}catch{return null}}
