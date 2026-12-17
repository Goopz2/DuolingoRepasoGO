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
  { id: 'forest', name: 'Bosque', price: 200 },
  { id: 'ocean', name: 'Fondo del mar', price: 250 },
  { id: 'sunset', name: 'Atardecer', price: 300 },
  { id: 'candy', name: 'Dulces', price: 300 },
  { id: 'space', name: 'Espacio', price: 400 },
  { id: 'matrix', name: 'Código', price: 450 },
  { id: 'synth', name: 'Arcade 80', price: 500 },
  { id: 'city', name: 'Ciudad de héroes', price: 550 },
  { id: 'dojo', name: 'Templo y cerezos', price: 600 },
  { id: 'aurora', name: 'Aurora', price: 600 },
  { id: 'under', name: 'El otro lado', price: 700 },
  { id: 'power', name: 'Energía máxima', price: 750 },
  { id: 'dragonland', name: 'Reino del dragón', price: 900 },
  { id: 'dawn', name: 'Amanecer', level: 8 },
  { id: 'constel', name: 'Constelación', level: 15 },
  { id: 'legendary', name: 'Salón de la fama', level: 25 }
].map((b) => ({ ...b, kind: 'banner' }));
// Diseños propios: no llevan nombres ni emblemas de marcas.
export const OUTFITS = [
  ['Héroes', [['spider', 'Trepamuros', 600], ['speed', 'Velocista', 600], ['amazon', 'Guerrera amazona', 650], ['steel', 'Titán de acero', 750], ['night', 'Caballero nocturno', 800], ['thunder', 'Dios del trueno', 900]]],
  ['Series', [['mentalist', 'El mentalista', 450], ['eighties', 'Chico de los 80', 500], ['player', 'Jugador 321', 500], ['gangster', 'Banda de los años 20', 550], ['heist', 'El gran golpe', 600], ['sombre', 'Chica sombría', 650]]],
  ['Anime', [['straw', 'Capitán de paja', 600], ['ninja', 'Ninja naranja', 700], ['slayer', 'Cazador de demonios', 750], ['sorcerer', 'Hechicero de la venda', 800], ['golden', 'Guerrero dorado', 900]]],
  ['Clásicos', [['pirate', 'Capitán Punch', 350], ['viking', 'Vikingo', 400], ['wizard', 'Gran mago', 500], ['king', 'Rey Punch', 800]]]
].map(([group, list]) => [group, list.map(([id, name, price]) => ({ id, name, price, kind: 'outfit' }))]);

export const BADGES = [
  { id: 'start', name: 'Primeros pasos', level: 3, emblem: 'step', tone: '#58cc02' },
  { id: 'curious', name: 'Mente curiosa', level: 7, emblem: 'bulb', tone: '#1cb0f6' },
  { id: 'steady', name: 'Imparable', level: 10, emblem: 'flame', tone: '#ff9600' },
  { id: 'sharp', name: 'Mente brillante', level: 14, emblem: 'brain', tone: '#ce52e8' },
  { id: 'master', name: 'Maestro', level: 18, emblem: 'cap', tone: '#2b70c9' },
  { id: 'legend', name: 'Leyenda', level: 22, emblem: 'crown', tone: '#e5a400' },
  { id: 'diamond', name: 'Diamante', level: 30, emblem: 'gem', tone: '#00b8d9' }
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
