// Reparto: qué actuación y qué ropa tocan en cada momento, para que la app no repita siempre lo mismo.
import { createContext } from 'react';
import { CLIPS } from './clips.js';

// Conjunto que llevan puesto durante toda una lección (lo define App y lo lee Mascot).
export const Look = createContext(null);

// Alguien más es el foco (la racha que pasa volando): la mascota de la pregunta se queda tranquila.
export const Quiet = createContext(false);

const DECKS = {
  outfit: [null, 'scholar', 'sport', 'hero', 'party', 'explorer', 'artist', 'street', 'winter'],
  // Rachas de aciertos
  fly: ['toyFly', 'toySkate', 'toyBalloon', 'toyGlide'],
  peek: ['cool', 'juggle', 'groove', 'lift', 'guitar', 'muscles', 'love'],
  // Nivel, en la pantalla de resultado
  level: ['toyWave', 'toyClap', 'toyDance', 'toySpin', 'toyMuscles', 'toyBow', 'toyLove']
};
// En diciembre también salen con gorro navideño
if (new Date().getMonth() === 11) DECKS.outfit.push('santa', 'santa');

const left = {};
// La última que salió se recuerda al cerrar la app, para no abrir dos veces seguidas con la misma
const MEMORY = 'repaso-go-ultimas';
const last = (() => { try { return JSON.parse(localStorage.getItem(MEMORY)) || {}; } catch { return {}; } })();
// Saca una carta al azar de una lista. No se repite ninguna hasta agotarla, ni la última al volver a barajar.
export function draw(name, cards) {
  if (!left[name]?.length) left[name] = [...cards];
  const pile = left[name];
  const options = pile.filter((x) => x !== last[name]);
  const card = options.length ? options[Math.floor(Math.random() * options.length)] : pile[0];
  pile.splice(pile.indexOf(card), 1);
  last[name] = card;
  try { localStorage.setItem(MEMORY, JSON.stringify(last)); } catch { /* sin almacenamiento */ }
  return card;
}
export const deal = (name) => draw(name, DECKS[name]);

// ---------- Escenas ----------
// Qué actuaciones pegan con cada momento de la app. Cada aparición elige una sola y se queda con ella;
// la próxima vez sale otra.
const ROOM = { punch: [-206, -440, 440, 460], toy: [-116, -216, 232, 232] };
const SCENES = {
  // Saludo de la página inicial
  home: { punch: ['wave', 'bow', 'salute', 'kiss', 'cradle', 'shy', 'peekaboo', 'guitar'] },
  // Presenta la pregunta: tranquilo, para no distraer
  ask: { punch: ['wave', 'study', 'search', 'cocoa', 'laptop', 'exam', 'idea', 'salute'], toy: ['toyRead', 'toyWave', 'toyPlant', 'toyBanana', 'toySkate', 'toyIdea', 'toyThink', 'toySalute'] },
  // Se queda atento sin actuar, cuando el foco está en otro lado
  still: { punch: ['rest'], toy: ['toyRest'] },
  // Acertó
  yes: { punch: ['celebrate', 'fist', 'clap', 'groove', 'highfive', 'love', 'kiss', 'bow'], toy: ['toyDance', 'toyClap', 'toySpin', 'toyHeart', 'toyFive', 'toyLove', 'toyKiss', 'toyBow'] },
  // Falló: cariño y ánimo, nunca burla
  no: { punch: ['sad', 'oops', 'shrug', 'hug', 'again', 'cradle'], toy: ['toyThink', 'toyPeek', 'toyAgain', 'toyShy'] },
  passed: { punch: ['celebrate', 'twirl', 'groove', 'clap', 'guitar', 'juggle', 'fist', 'bow', 'love'] },
  perfect: { punch: ['twirl', 'muscles', 'disco', 'love', 'celebrate', 'bow'] },
  failed: { punch: ['hug', 'cocoa', 'again', 'cradle'], toy: ['toyHeart', 'toyPlant', 'toyAgain', 'toyBighug'] },
  learn: { punch: ['study', 'laptop', 'cocoa', 'idea'], toy: ['toyRead', 'toyIdea'] },
  practice: { punch: ['lift', 'exam', 'juggle', 'stretch'], toy: ['toySkate', 'toyStretch'] },
  case: { punch: ['search', 'laptop', 'idea'], toy: ['toyThink', 'toyIdea'] },
  gym: { punch: ['lift', 'stretch', 'muscles'] },
  splash: { toy: ['toyDance', 'toySkate', 'toyBalloon', 'toySpin', 'toyGlide', 'toyWave'] },
  quit: { punch: ['sad', 'beg'] },
  games: { punch: ['juggle', 'twirl', 'silly', 'peekaboo', 'robot', 'chicken', 'laugh'] }
};
export const isNap = (clip) => clip === 'sleep' || clip === 'toyNap';
// De noche recibe con sueño y temprano se estira
const byHour = (h) => (h >= 21 || h < 5 ? ['yawn', 'cocoa', 'cradle'] : h < 9 ? ['stretch', 'wave', 'salute'] : null);

// Reparto de una escena. toy fija el personaje, para que quien pregunta sea también quien celebra.
export function casting(scene, clip, toy) {
  if (clip) return { clip, toy: CLIPS[clip].cast === 'toy', box: null };
  const s = SCENES[scene];
  const who = toy === undefined ? draw(`who:${scene}`, Object.keys(s)) : toy ? 'toy' : 'punch';
  const early = scene === 'home' && byHour(new Date().getHours());
  return { clip: early ? draw('hour', early) : draw(`${scene}:${who}`, s[who]), toy: who === 'toy', box: ROOM[who] };
}

// Camino de unidades: orden fijo, para que cada unidad conserve a su personaje.
const PATH = [
  ['wave', null], ['toyBanana', null], ['study', 'scholar'], ['toySkate', 'street'], ['laptop', null], ['toyPlant', 'explorer'],
  ['guitar', 'artist'], ['toyBalloon', 'scholar'], ['search', null], ['toyRead', null], ['lift', 'sport'], ['toyWave', 'hero'],
  ['juggle', 'party'], ['toyDance', 'street'], ['cocoa', 'winter'], ['toyHeart', null], ['exam', 'scholar'], ['toyFly', null], ['groove', 'street'], ['toySpin', 'sport'],
  ['salute', 'explorer'], ['toyKiss', null], ['stretch', 'sport'], ['toyIdea', 'scholar'], ['cradle', null], ['toyBow', 'party'], ['idea', 'scholar'], ['toyMuscles', 'hero'], ['peekaboo', null], ['toyGlide', 'street'], ['bow', 'artist'], ['toyShy', null], ['silly', 'party'], ['toyStretch', 'sport'], ['kiss', null], ['toyBoo', 'explorer']
];
const WINNERS = [['celebrate', 'grad'], ['toyDance', 'party'], ['fist', 'sport'], ['toyClap', 'grad'], ['groove', null], ['toySpin', 'hero'], ['clap', 'party'], ['toyHeart', 'scholar'], ['bow', 'grad'], ['toyLove', 'party'], ['muscles', 'hero'], ['toyKiss', 'grad']];
const SLEEPERS = [['sleep', null], ['toyNap', null], ['sleep', 'winter'], ['toyNap', null]];

// seed: distinto por materia, para que no todas empiecen con el mismo.
export function unitCast(state, index, seed = '') {
  const list = state === 'done' ? WINNERS : state === 'locked' ? SLEEPERS : PATH;
  const shift = [...seed].reduce((n, c) => n + c.charCodeAt(0), 0);
  const [clip, outfit] = list[(index + shift) % list.length];
  return { clip, outfit };
}
