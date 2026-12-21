// Aporte de la 5.ª unidad · Lengua y Literatura · 3.er grado.
// Cada sección vale 2 puntos (10 en total). `answer` es la respuesta correcta;
// las preguntas `open` se califican solas con `accept` (comienzos de palabra que valen,
// sin tildes ni mayúsculas) y el profesor puede cambiar la nota.
export default {
  id: 'lengua-3-u5',
  title: 'Aporte 5.ª unidad · Lengua y Literatura',
  grade: '3.er grado',
  total: 10,
  sections: [
    {
      id: 's1',
      title: 'Escoge las opciones correctas',
      hint: 'Identifica el género y el número de cada sustantivo.',
      points: 2,
      kind: 'choice',
      items: [
        { id: 'llave-genero', pic: 'key', label: 'llave', ask: 'Género', options: ['masculino', 'femenino'], answer: 'femenino' },
        { id: 'llave-numero', pic: 'key', label: 'llave', ask: 'Número', options: ['singular', 'plural'], answer: 'singular' },
        { id: 'camion-genero', pic: 'truck', label: 'camión', ask: 'Género', options: ['masculino', 'femenino'], answer: 'masculino' },
        { id: 'camion-numero', pic: 'truck', label: 'camión', ask: 'Número', options: ['singular', 'plural'], answer: 'singular' }
      ]
    },
    {
      id: 's2',
      title: 'Colorea la palabra bien escrita',
      hint: 'Toca la palabra que está bien escrita.',
      points: 2,
      kind: 'color',
      items: [
        { id: 'cepillo', pic: 'brush', label: 'cepillo', options: ['cepillo', 'zepillo'], answer: 'cepillo' },
        { id: 'cabeza', pic: 'head', label: 'cabeza', options: ['cabeca', 'cabeza'], answer: 'cabeza' },
        { id: 'cazuela', pic: 'pot', label: 'cazuela', options: ['cacuela', 'cazuela'], answer: 'cazuela' },
        { id: 'maceta', pic: 'plant', label: 'maceta', options: ['maceta', 'mazeta'], answer: 'maceta' }
      ]
    },
    {
      id: 's3',
      title: 'Completa cada oración',
      hint: 'Elige una palabra del recuadro. Puedes usar una palabra más de una vez.',
      points: 2,
      kind: 'blank',
      words: ['Lima', 'vino', 'vela'],
      items: [
        { id: 'o1', before: 'En la cena sirvieron una copa de', after: 'tinto.', answer: 'vino' },
        { id: 'o2', before: 'El viento movió la', after: 'del barco en medio del mar.', answer: 'vela' },
        { id: 'o3', before: 'Se fue la luz y encendimos una', after: 'en la sala.', answer: 'vela' },
        { id: 'o4', before: 'Sofía compró una', after: 'para limarse las uñas.', answer: 'Lima' },
        { id: 'o5', before: 'Viajamos a', after: ', la capital del Perú, durante las vacaciones.', answer: 'Lima' }
      ]
    },
    {
      id: 's4',
      title: '¿A qué cuento pertenece?',
      hint: 'Lee la descripción y elige el cuento.',
      points: 2,
      kind: 'story',
      text: 'El hada mayor dijo que colocaría las estrellas en el firmamento y haría que todos los planetas fueran girando y girando alrededor del sol. La hermana mediana dijo que ella conseguiría que no hubiese personas solas en el mundo y haría que el amor uniera a las almas gemelas.',
      items: [
        { id: 'cuento', ask: 'Este texto es del cuento…', options: ['El hada de los dientes', 'La ratita blanca'], answer: 'La ratita blanca' }
      ]
    },
    {
      id: 's5',
      title: 'Escribe el tono de voz',
      hint: 'Observa cada dibujo y escribe el tono de voz que están usando.',
      points: 2,
      kind: 'open',
      items: [
        { id: 'tono1', scene: 'sad', label: 'Niño triste con las manos en la cara', ideas: 'triste, preocupado', accept: ['trist', 'preocup', 'llor', 'apenad', 'pena', 'desanim', 'angust', 'deprim', 'melancol', 'dolid', 'solloz', 'afligid', 'mal'] },
        { id: 'tono2', scene: 'hug', label: 'Papá le habla bajito a su hijo', ideas: 'cariñoso, suave, bajito', accept: ['carin', 'suav', 'bajit', 'bajo', 'tiern', 'amor', 'dulc', 'tranquil', 'calm', 'susurr', 'despac', 'secret', 'baja'] },
        { id: 'tono3', scene: 'talk', label: 'Clientes conversan con la cajera', ideas: 'amable, normal, respetuoso', accept: ['amabl', 'normal', 'respet', 'educad', 'cortes', 'tranquil', 'amist', 'calm', 'simpat', 'gentil', 'agrad', 'cordial', 'buen', 'alegr', 'feliz', 'content'] },
        { id: 'tono4', scene: 'party', label: 'Niños en una fiesta', ideas: 'alegre, divertido', accept: ['alegr', 'divert', 'feliz', 'content', 'emocion', 'entusias', 'animad', 'festiv', 'jugueton', 'risa', 'rien', 'fiest'] },
        { id: 'tono5', scene: 'shout', label: 'Niña gritando con la boca abierta', ideas: 'fuerte, gritando, enojado', accept: ['fuert', 'grit', 'enoj', 'enfad', 'molest', 'alto', 'alta', 'furi', 'furios', 'brav', 'rabi', 'alterad', 'desesper', 'asust', 'miedo', 'chill'] }
      ]
    }
  ]
};
