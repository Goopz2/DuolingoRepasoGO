// Juegos con la mascota: qué parte le tocaron, cómo reacciona y qué dice.
import { draw } from './cast.js';

const turn = (x, y, deg) => { const a = (deg * Math.PI) / 180; return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)]; };
const far = ([a, b], [c, d]) => Math.hypot(a - c, b - d);

// Parte del cuerpo bajo el punto [x, y] del dibujo. Las manos y la nariz van primero, porque quedan encima.
export function partAt({ punch, toy }, cast, at) {
  const parts = (who, k) => {
    const b = who;
    const world = ([x, y]) => { const [a, c] = turn(x, y, b.root.a); return [b.root.x + a, b.root.y + c]; };
    const face = (x, y) => { const [a, c] = turn(x, y, b.headAngW); return [b.headW[0] + a, b.headW[1] + c]; };
    const hips = world(b.sp.at(0.3).p);
    return [
      ['nose', face(0, k < 1 ? -20 : -36), k < 1 ? 13 : 27],
      ['ear', face(k < 1 ? -50 : -112, k < 1 ? -38 : -76), k < 1 ? 15 : 34], ['ear', face(k < 1 ? 50 : 112, k < 1 ? -38 : -76), k < 1 ? 15 : 34],
      ['hand', world(b.armR.end), k < 1 ? 17 : 30], ['hand', world(b.armL.end), k < 1 ? 17 : 30],
      ['foot', world(b.legL.end), k < 1 ? 20 : 40], ['foot', world(b.legR.end), k < 1 ? 20 : 40],
      ['head', face(0, k < 1 ? -56 : -118), k < 1 ? 40 : 78], ['cheek', face(0, k < 1 ? -36 : -72), k < 1 ? 48 : 108],
      ['belly', hips, k < 1 ? 42 : 84]
    ];
  };
  const hit = (list) => list.find(([, p, r]) => far(p, at) < r)?.[0];
  if (cast === 'toy') return hit(parts(toy, 0.5)) || null;
  // El peluche que acompaña cuenta como una sola parte, menos cuando le tocan la nariz
  const [mx, my] = toy.headW;
  if (far([mx, my - 34], at) < 50 || far([toy.root.x, toy.root.y - 60], at) < 44) return 'toy';
  return hit(parts(punch, 1)) || null;
}

const MOVES = {
  nose: ['boop', 'sneeze', 'boop'],
  ear: ['listen', 'shy'],
  hand: ['highfive', 'salute', 'fist', 'muscles'],
  foot: ['footsie', 'hop', 'chicken'],
  head: ['patted', 'kiss', 'silly', 'idea'],
  cheek: ['shy', 'love', 'kiss', 'peekaboo'],
  belly: ['tickle', 'laugh', 'tickle', 'disco'],
  toy: ['cradle', 'hug', 'wave', 'celebrate'],
  air: ['wave', 'twirl', 'surprise', 'glide', 'robot', 'bow'],
  dizzy: ['dizzy'], enough: ['laugh', 'bighug'], hold: ['bighug'], stroke: ['patted']
};
const TOY_MOVES = {
  nose: ['toyBoop', 'toySneeze', 'toyBoop'],
  ear: ['toyListen', 'toyShy'],
  hand: ['toyFive', 'toySalute', 'toyMuscles'],
  foot: ['toyFootsie', 'toyHop', 'toyChicken'],
  head: ['toyPatted', 'toyKiss', 'toySilly', 'toyIdea'],
  cheek: ['toyShy', 'toyLove', 'toyKiss', 'toyBoo'],
  belly: ['toyLaugh', 'toyFlip', 'toySpin'],
  air: ['toyWave', 'toySurprise', 'toyGlide', 'toyRobot', 'toyBow'],
  dizzy: ['toyDizzy'], enough: ['toyLaugh', 'toyBighug'], hold: ['toyBighug'], stroke: ['toyPatted']
};
const WORDS = {
  nose: ['¡Bip! Mi nariz', '¡Ay, esa es mi nariz!', 'Me vas a hacer estornudar', '¡Bup!'],
  ear: ['¿Eh? ¿Qué dijiste?', 'Te escucho clarito', '¡Mi orejita!'],
  hand: ['¡Choca esos cinco!', '¡Equipo!', '¡Eso, compañero!'],
  foot: ['¡Jiji, mi pie!', '¡Cosquillas no!', '¡Ay, ay, ay!'],
  head: ['Mmm… qué rico', '¡Me despeinas!', 'Otro mimo, porfa'],
  cheek: ['Me pones rojito', '¡Qué pena!', '¡Un besito para ti!'],
  belly: ['¡Jajaja, para!', '¡Cosquillas!', '¡Mi pancita!'],
  toy: ['¡Cuidado con mi peluche!', 'Él también te saluda', 'Es mi mejor amigo'],
  air: ['¡Hola, hola!', '¡Aquí estoy!', '¿Jugamos?'],
  dizzy: ['Todo me da vueltas…', '¡Uy, qué mareo!', 'Veo estrellitas…'],
  enough: ['¡Ya, ya! Me haces reír', '¡No puedo más, jajaja!'],
  hold: ['¡Un abrazo para ti!', 'Aquí me quedo', '¡Abrazote!'],
  stroke: ['Mmm… no pares', 'Qué bonito mimo', 'Así, así…']
};
const CHEER = ['¡Tú puedes!', '¡Vamos, una lección más!', '¡Hoy toca repasar!', 'Paso a paso se llega', '¡Qué bueno verte!'];
const SPARKS = { nose: 'star', ear: 'star', hand: 'spark', foot: 'star', head: 'heart', cheek: 'heart', belly: 'note', toy: 'heart', air: 'spark', hold: 'heart', stroke: 'heart', enough: 'note', dizzy: 'star' };

// zone: parte tocada; streak: toques seguidos.
export function reply(zone, { toy, streak = 1, phrases }) {
  const part = streak >= 5 && zone !== 'hold' && zone !== 'stroke' ? (streak % 5 === 0 ? 'dizzy' : streak % 5 === 3 ? 'enough' : zone) : zone;
  const own = ['dizzy', 'enough', 'hold', 'stroke'].includes(part);
  const clip = draw(`play:${toy}:${part}`, (toy ? TOY_MOVES : MOVES)[part] || MOVES.air);
  const words = phrases || (!own && Math.random() < 0.22 ? CHEER : WORDS[part]);
  return { clip, text: draw(`say:${phrases ? phrases[0] : words === CHEER ? 'cheer' : part}`, words), spark: SPARKS[part] || 'spark' };
}
