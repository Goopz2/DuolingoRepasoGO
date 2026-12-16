// Reparto: qué actuación y qué ropa tocan en cada momento, para que la app no repita siempre lo mismo.
import { createContext } from 'react';

// Conjunto que llevan puesto durante toda una lección (lo define App y lo lee Mascot).
export const Look = createContext(null);

const DECKS = {
  outfit: [null, 'scholar', 'sport', 'hero', 'party', 'explorer', 'artist', 'street', 'winter'],
  // Pregunta: quién la presenta mientras respondes
  ask: ['wave', 'toyRead', 'study', 'toyWave', 'search', 'toyPlant', 'cocoa', 'toyBanana', 'laptop', 'toySkate', 'exam'],
  yesPunch: ['celebrate', 'fist', 'clap', 'groove'],
  yesToy: ['toyDance', 'toyClap', 'toySpin', 'toyHeart'],
  noPunch: ['sad', 'oops', 'shrug', 'hug'],
  noToy: ['toyThink', 'toyPeek'],
  // Rachas de aciertos
  fly: ['toyFly', 'toySkate', 'toyBalloon'],
  peek: ['cool', 'juggle', 'groove', 'lift', 'guitar'],
  // Resultado y pantallas sueltas
  passed: ['celebrate', 'groove', 'clap', 'guitar', 'juggle', 'fist'],
  failed: ['toyHeart', 'hug', 'cocoa', 'toyPlant'],
  level: ['toyWave', 'toyClap', 'toyDance', 'toySpin'],
  learn: ['study', 'laptop', 'toyRead', 'cocoa'],
  practice: ['lift', 'exam', 'juggle', 'toySkate'],
  case: ['search', 'laptop', 'toyThink'],
  hello: ['wave', 'guitar', 'groove', 'juggle'],
  splash: ['toyDance', 'toySkate', 'toyBalloon', 'toySpin']
};
// En diciembre también salen con gorro navideño
if (new Date().getMonth() === 11) DECKS.outfit.push('santa', 'santa');

const left = {};
const last = {};
// Saca una carta al azar. No se repite ninguna hasta agotar el mazo, ni la última al volver a barajar.
export function deal(name) {
  if (!left[name]?.length) left[name] = [...DECKS[name]];
  const pile = left[name];
  const options = pile.filter((x) => x !== last[name]);
  const card = options.length ? options[Math.floor(Math.random() * options.length)] : pile[0];
  pile.splice(pile.indexOf(card), 1);
  last[name] = card;
  return card;
}

// Camino de unidades: orden fijo, para que cada unidad conserve a su personaje.
const PATH = [
  ['wave', null], ['toyBanana', null], ['study', 'scholar'], ['toySkate', 'street'], ['laptop', null], ['toyPlant', 'explorer'],
  ['guitar', 'artist'], ['toyBalloon', 'scholar'], ['search', null], ['toyRead', null], ['lift', 'sport'], ['toyWave', 'hero'],
  ['juggle', 'party'], ['toyDance', 'street'], ['cocoa', 'winter'], ['toyHeart', null], ['exam', 'scholar'], ['toyFly', null], ['groove', 'street'], ['toySpin', 'sport']
];
const WINNERS = [['celebrate', 'grad'], ['toyDance', 'party'], ['fist', 'sport'], ['toyClap', 'grad'], ['groove', null], ['toySpin', 'hero'], ['clap', 'party'], ['toyHeart', 'scholar']];
const SLEEPERS = [['sleep', null], ['toyNap', null], ['sleep', 'winter'], ['toyNap', null]];

// seed: distinto por materia, para que no todas empiecen con el mismo.
export function unitCast(state, index, seed = '') {
  const list = state === 'done' ? WINNERS : state === 'locked' ? SLEEPERS : PATH;
  const shift = [...seed].reduce((n, c) => n + c.charCodeAt(0), 0);
  const [clip, outfit] = list[(index + shift) % list.length];
  return { clip, outfit };
}
