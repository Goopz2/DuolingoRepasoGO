// La XP sube de nivel y no se gasta. Las gemas se gastan en la tienda.
export const GAME_CAP = 120; // XP máxima que dan los juegos por día
export const MAX_FREEZE = 2;

// Cuántas gemas da cada cosa
export const GEMS = { lesson: 15, repeat: 5, perfect: 5, exam: 25, review: 10, game: 5, gamesPerDay: 4 };
export const WAYS = [
  ['book', 'Completa una lección nueva', GEMS.lesson],
  ['star', 'Termínala sin errores', GEMS.perfect],
  ['reset', 'Repite una lección', GEMS.repeat],
  ['clock', 'Haz el repaso de hoy', GEMS.review],
  ['exam', 'Aprueba un simulacro con 70% o más', GEMS.exam],
  ['games', 'Juega una partida (4 al día)', GEMS.game]
];

export const POWERUPS = [
  { id: 'freeze', kind: 'freeze', name: 'Protector de racha', text: 'Si un día no puedes estudiar, tu racha no se pierde.', price: 120, icon: 'shield', tone: 'var(--color-spark-blue)' },
  { id: 'boost', kind: 'boost', name: 'XP doble', text: 'Durante 15 minutos ganas el doble de XP y subes de nivel más rápido.', price: 60, minutes: 15, icon: 'bolt', tone: 'var(--purple)' }
];
export const AVATARS = [
  { id: 'x-astro', name: 'Astronauta', price: 300, bg: '#2B3A67' },
  { id: 'x-ninja', name: 'Ninja', price: 300, bg: '#FF9B85' },
  { id: 'x-pirate', name: 'Pirata', price: 350, bg: '#77D7D2' },
  { id: 'x-alien', name: 'Alien', price: 350, bg: '#C7A6FF' },
  { id: 'x-robot', name: 'Robot', price: 450, bg: '#FFD166' },
  { id: 'x-wizard', name: 'Mago', price: 500, bg: '#89C2FF' },
  { id: 'x-king', name: 'Rey', price: 700, bg: '#F29CC2' },
  { id: 'x-dragon', name: 'Dragón', price: 900, bg: '#FFB86B' }
].map((a) => ({ ...a, kind: 'avatar' }));
// level: no se vende, se gana al llegar a ese nivel
export const FRAMES = [
  { id: 'gold', name: 'Laurel de oro', price: 150 },
  { id: 'stars', name: 'Órbita', price: 250 },
  { id: 'neon', name: 'Neón', price: 300 },
  { id: 'rainbow', name: 'Arcoíris', price: 350 },
  { id: 'sakura', name: 'Cerezo', price: 450 },
  { id: 'storm', name: 'Tormenta', price: 500 },
  { id: 'fire', name: 'Fuego vivo', price: 550 },
  { id: 'wings', name: 'Alas', price: 650 },
  { id: 'portal', name: 'Portal', price: 700 },
  { id: 'dragon', name: 'Dragón guardián', price: 900 },
  { id: 'sprout', name: 'Brote', level: 5 },
  { id: 'crystal', name: 'Cristal', level: 12 },
  { id: 'legend', name: 'Leyenda', level: 20 }
].map((f) => ({ ...f, kind: 'frame' }));
export const BANNERS = [
  { id: 'forest', name: 'Bosque al amanecer', price: 200 },
  { id: 'ocean', name: 'Gran azul', price: 250 },
  { id: 'sunset', name: 'Lago al atardecer', price: 300 },
  { id: 'space', name: 'Gigante de anillos', price: 400 },
  { id: 'city', name: 'Ciudad de noche', price: 450 },
  { id: 'synth', name: 'Arcade 80', price: 500 },
  { id: 'dojo', name: 'Templo del lago', price: 600 },
  { id: 'aurora', name: 'Aurora boreal', price: 700 },
  { id: 'dawn', name: 'Mar de nubes', level: 8 },
  { id: 'constel', name: 'Vía Láctea', level: 15 },
  { id: 'legendary', name: 'Castillo del cielo', level: 25 }
].map((b) => ({ ...b, kind: 'banner' }));
export const OUTFITS = [
  { id: 'pirate', name: 'Capitán Punch', price: 350 },
  { id: 'viking', name: 'Vikingo', price: 400 },
  { id: 'wizard', name: 'Gran mago', price: 500 },
  { id: 'king', name: 'Rey Punch', price: 800 }
].map((o) => ({ ...o, kind: 'outfit' }));
// Objetos retirados y lo que costaban: a quien los tenga se le devuelven sus gemas.
export const RETIRED = {
  candy: 300, matrix: 450, under: 700, power: 750, dragonland: 900,
  spider: 600, speed: 600, amazon: 650, steel: 750, night: 800, thunder: 900,
  mentalist: 450, eighties: 500, player: 500, gangster: 550, heist: 600, sombre: 650,
  straw: 600, ninja: 700, slayer: 750, sorcerer: 800, golden: 900, eclipse: 1200
};

// Medallas: se ganan por nivel. El dibujo de cada una está en features/medals/art.jsx
export const BADGES = [
  { id: 'start', name: 'Primeros pasos', level: 3, tone: '#58cc02', text: 'Rompiste el cascarón. Ahora nadie te para.' },
  { id: 'curious', name: 'Mente curiosa', level: 7, tone: '#1cb0f6', text: 'Lo miras todo con lupa y preguntas de más.' },
  { id: 'steady', name: 'Imparable', level: 10, tone: '#ff9600', text: 'Ni un meteorito te quita las ganas de estudiar.' },
  { id: 'sharp', name: 'Mente brillante', level: 14, tone: '#ce52e8', text: 'Ocho brazos y una idea para cada uno.' },
  { id: 'turbo', name: 'Turbo', level: 16, tone: '#ff4b7d', text: 'Paso a paso llegas lejos. Con cohete, más.' },
  { id: 'master', name: 'Maestro', level: 18, tone: '#2b70c9', text: 'Memoria de elefante: no se te olvida nada.' },
  { id: 'legend', name: 'Leyenda', level: 22, tone: '#e5a400', text: 'Rey de la selva y de los exámenes.' },
  { id: 'cosmic', name: 'Cósmico', level: 26, tone: '#5b46e0', text: 'Tus notas ya no son de este planeta.' },
  { id: 'diamond', name: 'Diamante', level: 30, tone: '#00b8d9', text: 'Rareza máxima: muy pocos llegan hasta aquí.' }
].map((b) => ({ ...b, kind: 'badge' }));

// Cada nivel da algo: un objeto exclusivo o gemas.
export const TOP_LEVEL = 30;
const PRIZES = Object.fromEntries([...FRAMES, ...BANNERS, ...BADGES].filter((x) => x.level).map((x) => [x.level, x]));
export function rewardAt(level) {
  const item = PRIZES[level];
  return { level, item, gems: item ? (item.kind === 'badge' ? 30 : 0) : 30 + level * 5 };
}
export const REWARDS = Array.from({ length: TOP_LEVEL - 1 }, (_, i) => rewardAt(i + 2));

export const QUESTS = [
  { id: 'xp', key: 'xp', text: 'Gana 40 XP', goal: 40, prize: 15, icon: 'bolt', tone: 'var(--gold)' },
  { id: 'lessons', key: 'lessons', text: 'Completa 2 lecciones', goal: 2, prize: 25, icon: 'book', tone: 'var(--color-eager-green)' },
  { id: 'games', key: 'games', text: 'Juega una partida', goal: 1, prize: 15, icon: 'games', tone: 'var(--purple)' }
];
