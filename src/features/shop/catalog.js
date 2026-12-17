// Todo lo que se compra con XP. Una lección da cerca de 40 XP.
export const GAME_CAP = 120; // XP máxima que dan los juegos por día
export const MAX_FREEZE = 2;

export const POWERUPS = [
  { id: 'freeze', kind: 'freeze', name: 'Protector de racha', text: 'Si un día no puedes estudiar, tu racha no se pierde.', price: 120, icon: 'shield', tone: 'var(--color-spark-blue)' },
  { id: 'boost', kind: 'boost', name: 'XP doble', text: 'Durante 15 minutos ganas el doble en lecciones y juegos.', price: 60, minutes: 15, icon: 'bolt', tone: 'var(--purple)' }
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
export const FRAMES = [
  { id: 'gold', name: 'Oro', price: 150 },
  { id: 'stars', name: 'Órbita', price: 250 },
  { id: 'neon', name: 'Neón', price: 300 },
  { id: 'rainbow', name: 'Arcoíris', price: 400 },
  { id: 'fire', name: 'Fuego', price: 500 }
].map((f) => ({ ...f, kind: 'frame' }));
export const BANNERS = [
  { id: 'forest', name: 'Bosque', price: 200 },
  { id: 'ocean', name: 'Fondo del mar', price: 250 },
  { id: 'sunset', name: 'Atardecer', price: 300 },
  { id: 'candy', name: 'Dulces', price: 300 },
  { id: 'space', name: 'Espacio', price: 400 },
  { id: 'matrix', name: 'Código', price: 450 },
  { id: 'aurora', name: 'Aurora', price: 600 }
].map((b) => ({ ...b, kind: 'banner' }));
export const OUTFITS = [
  { id: 'pirate', name: 'Capitán Punch', price: 350 },
  { id: 'viking', name: 'Vikingo', price: 400 },
  { id: 'wizard', name: 'Gran mago', price: 500 },
  { id: 'king', name: 'Rey Punch', price: 800 }
].map((o) => ({ ...o, kind: 'outfit' }));

export const QUESTS = [
  { id: 'xp', key: 'xp', text: 'Gana 40 XP', goal: 40, prize: 10, icon: 'bolt', tone: 'var(--gold)' },
  { id: 'lessons', key: 'lessons', text: 'Completa 2 lecciones', goal: 2, prize: 20, icon: 'book', tone: 'var(--color-eager-green)' },
  { id: 'games', key: 'games', text: 'Juega una partida', goal: 1, prize: 10, icon: 'games', tone: 'var(--purple)' }
];
