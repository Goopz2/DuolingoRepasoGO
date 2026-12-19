import { algebra } from '../content/algebra.js';
import { calculus } from '../content/calculus.js';
import { chess } from '../content/chess.js';
import { english } from '../content/english.js';
import { javascript } from '../content/javascript.js';
import { logic, python } from '../content/python.js';
import { sql, web } from '../content/web.js';

// Áreas: agrupan varias rutas en la pantalla de materias.
export const groups = {
  math: { id: 'math', name: 'Matemáticas', description: 'Desde los números negativos hasta las integrales, con gráficas que se mueven.', ask: '¿Por dónde quieres empezar?', icon: 'sigma', color: '#1cb0f6' },
  code: { id: 'code', name: 'Programación', description: 'Escribe código de verdad y míralo funcionar. Elige tu lenguaje.', ask: '¿Qué quieres aprender de programación?', icon: 'code', color: '#7c4dff' }
};

const course = (id, name, shortName, icon, color, description, method, data, extra = {}) => ({
  id, name, shortName, icon, color, description, method, data, eyebrow: name.toUpperCase(),
  practiceDescription: 'Retos mezclados de toda la materia.', progressKey: `repaso-go-progress-${id}-v1`, ...extra
});

export const courses = Object.fromEntries([
  course('algebra', 'Álgebra y funciones', 'Álgebra', 'sigma', '#1cb0f6', 'Ecuaciones, potencias, rectas, parábolas y triángulos.', 'Ejemplos paso a paso y ejercicios con números nuevos cada vez.', algebra, { group: 'math', tag: 'Empieza aquí' }),
  course('calculus', 'Cálculo', 'Cálculo', 'curve', '#2b70c9', 'Límites, derivadas, optimización e integrales.', 'Mueves la curva y ves nacer la derivada y la integral.', calculus, { group: 'math' }),
  course('logic', 'Lógica de programación', 'Lógica', 'logic', '#ff9600', 'Aprende a pensar como programador desde cero.', 'Ordenas, predices y sigues el código en tu cabeza.', logic, { group: 'code', tag: 'Empieza aquí' }),
  course('python', 'Python', 'Python', 'python', '#3776ab', 'El lenguaje más pedido para datos, IA y automatizar.', 'Escribes Python y se ejecuta en la app.', python, { group: 'code', tag: 'Popular', logo: ['python'] }),
  course('javascript', 'JavaScript', 'JavaScript', 'js', '#e0a800', 'El lenguaje que da vida a las páginas web.', 'Escribes JavaScript y se ejecuta en la app.', javascript, { group: 'code', logo: ['javascript'] }),
  course('web', 'HTML y CSS', 'HTML y CSS', 'web', '#e8590c', 'Construye y diseña tus propias páginas.', 'Ves tu página cambiar mientras escribes.', web, { group: 'code', logo: ['html', 'css'] }),
  course('sql', 'SQL', 'SQL', 'database', '#00a37a', 'Haz preguntas a bases de datos como en una empresa.', 'Consultas una tienda con datos reales de práctica.', sql, { group: 'code', logo: ['sqlite'] }),
  course('chess', 'Ajedrez', 'Ajedrez', 'knight', '#58a700', 'De mover las piezas a encontrar mates y tácticas.', 'Juegas cada idea en el tablero, y partidas contra Punch.', chess),
  course('english', 'Inglés', 'Inglés', 'chat', '#ff6b9d', 'Preséntate, viaja y cuenta lo que hiciste ayer.', 'Escuchas, armas frases y toca cada palabra para saber qué significa.', english)
].map((c) => [c.id, c]));

export const courseList = Object.values(courses);
