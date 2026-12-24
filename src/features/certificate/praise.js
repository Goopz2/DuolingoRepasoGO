// Lo que el certificado y el trofeo dicen de cada curso.
const PRAISE = {
  arithmetic: 'Sumas, restas, multiplicas y divides sin miedo.',
  fractions: 'Nadie te engaña con un descuento, ni repartiendo la pizza.',
  algebra: 'Encontraste la x. Ya puede dejar de esconderse.',
  geometry: 'Mides ángulos, áreas y volúmenes con muy buen ojo.',
  trigonometry: 'Surfeas senos y cosenos sin caerte de la ola.',
  statistics: 'Lees los datos y descubres a los que hacen trampa.',
  calculus: 'Derivas e integras: eso ya es tener superpoderes.',
  logic: 'Piensas paso a paso y ningún error se te esconde.',
  python: 'Domaste a Python y ahora trabaja para ti.',
  javascript: 'Les das vida a las páginas con tu propio código.',
  web: 'Construyes páginas desde cero y las vistes con estilo.',
  sql: 'Les preguntas a los datos y siempre te responden.',
  chess: 'Piensas antes de mover y sabes dar jaque mate.',
  english: 'You did it! Te presentas, viajas y opinas en inglés.'
};
export const praise = (id) => PRAISE[id] || 'Llegaste hasta el final, lección por lección.';
