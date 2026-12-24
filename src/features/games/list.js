import { allItems } from '../../utils/questions';
import { canSpeak } from '../../lib/speech';

// Preguntas de una sola respuesta, cortas, que se pueden contestar en segundos
export const quickItems = (data) => allItems(data).filter((x) => (!x.type || x.type === 'gen') && (x.q || '').length < 160 && (!x.o || x.o.every((o) => o.length < 90)));
export const wordPairs = (data) => (data.flashcards || []).filter(([a, b]) => a && b && a.length < 34 && b.length < 110);

// for: materias donde el juego encaja mejor (sale primero). when: si se puede jugar.
export const GAMES = [
  { id: 'rush', name: 'Contrarreloj', text: '60 segundos. Cada acierto suma, cada error te quita tiempo.', icon: 'clock', tone: 'var(--orange)', unit: 'aciertos', own: true, when: (data) => quickItems(data).length >= 6 },
  { id: 'pairs', name: 'Parejas', text: 'Une cada palabra con su significado lo más rápido que puedas.', icon: 'cards', tone: 'var(--color-eager-green)', unit: 'puntos', own: true, when: (data) => wordPairs(data).length >= 10 },
  { id: 'chess', name: 'Juega contra Punch', text: 'Una partida de ajedrez completa, en tres niveles.', icon: 'knight', tone: '#58a700', unit: 'victorias', for: ['chess'], when: () => true },
  { id: 'squares', name: 'Encuentra la casilla', text: 'Te digo e4, tú la tocas. Tienes 45 segundos.', icon: 'target', tone: 'var(--color-spark-blue)', unit: 'casillas', for: ['chess'], when: () => true },
  { id: 'lab', name: 'Taller de código', text: 'Escribe lo que quieras en Python, JavaScript, HTML o SQL y ejecútalo.', icon: 'code', tone: '#7c4dff', for: ['logic', 'python', 'javascript', 'web', 'sql'], when: () => true },
  { id: 'mental', name: 'Cálculo mental', text: 'Operaciones rápidas que se complican mientras aciertas.', icon: 'sigma', tone: '#2b70c9', unit: 'aciertos', for: ['arithmetic', 'fractions', 'algebra', 'calculus'], when: () => true },
  { id: 'ear', name: 'Oído rápido', text: 'Escucha una palabra en inglés y elige qué significa.', icon: 'ear', tone: '#ff6b9d', unit: 'aciertos', for: ['english'], when: () => canSpeak() }
];
export const gamesFor = (course) => {
  const list = GAMES.filter((g) => g.when(course.data));
  const mine = (g) => g.own || g.for?.includes(course.id);
  return [list.filter(mine), list.filter((g) => !mine(g))];
};
export const bestKey = (id, course) => (GAMES.find((g) => g.id === id)?.own ? `${id}:${course.id}` : id);
