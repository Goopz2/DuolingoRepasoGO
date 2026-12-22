// Aporte de la 5.ª unidad · Matemática · 3.er grado. Cada sección vale 2 puntos (10 en total).
// Todo se califica solo; en lo que el niño escribe se aceptan varias formas (ver autoTyped en lib/exams.js).
// `ideas` es la respuesta que ve la profe en su panel.
export default {
  id: 'mate-3-u5',
  title: 'Aporte 5.ª unidad · Matemática',
  grade: '3.er grado',
  total: 10,
  note: 'En las preguntas 1, 2 y 5 los niños escriben: la app acepta varias formas (por ejemplo «2,50», «2.5» o «2 dólares con 50 centavos»; «1.º», «1» o «primero»), pero dale una mirada.',
  sections: [
    {
      id: 's1',
      title: 'Escribe el valor que se encuentra representado',
      hint: 'Suma los billetes y las monedas.',
      points: 2,
      kind: 'money',
      items: [
        // 1 + 1 + 0,25 + 0,10 + 0,10 + 0,05
        { id: 'dinero1', art: 'money1', label: 'Primer grupo de dinero', cents: 250, ideas: '$ 2,50' },
        // 1 + 1 + 10 × 0,01 + 0,25 + 0,05 + 0,10
        { id: 'dinero2', art: 'money2', label: 'Segundo grupo de dinero', cents: 250, ideas: '$ 2,50' }
      ]
    },
    {
      id: 's2',
      title: 'Escribe el número ordinal',
      hint: 'Según las actividades que realizó Marco al regresar de la escuela.',
      points: 2,
      kind: 'ordinal',
      items: [
        { id: 'marco-tarea', art: 'tarea', label: 'Hacer la tarea', order: 2, ideas: '2.º (segundo)' },
        { id: 'marco-jugar', art: 'basket', label: 'Jugar baloncesto', order: 3, ideas: '3.º (tercero)' },
        { id: 'marco-comer', art: 'comer', label: 'Comer', order: 1, ideas: '1.º (primero)' }
      ]
    },
    {
      id: 's3',
      title: 'Une con líneas',
      hint: '¿En qué momento del día se hace cada actividad?',
      points: 2,
      kind: 'match',
      right: [
        { value: 'Ponerse la pijama', art: 'pijama' },
        { value: 'Despertarse', art: 'despertar' },
        { value: 'Jugar en el parque', art: 'parque' }
      ],
      items: [
        { id: 'dia-tarde', art: 'sol', label: 'Sol', answer: 'Jugar en el parque' },
        { id: 'dia-manana', art: 'nubes', label: 'Sol entre nubes', answer: 'Despertarse' },
        { id: 'dia-noche', art: 'luna', label: 'Luna y estrellas', answer: 'Ponerse la pijama' }
      ]
    },
    {
      id: 's4',
      title: 'Escribe los días de la semana en orden',
      hint: 'Toca los días en orden. Si te equivocas, toca el día para quitarlo.',
      points: 2,
      kind: 'order',
      words: [['viernes', '#EE6C9E'], ['martes', '#9583CC'], ['lunes', '#4FBFC6'], ['domingo', '#6E92DB'], ['miércoles', '#E8AC38'], ['sábado', '#E0800F'], ['jueves', '#5CB968']],
      items: ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'].map((day, i) => ({ id: `dia${i + 1}`, label: `Día ${i + 1} de la semana`, answer: day }))
    },
    {
      id: 's5',
      title: 'Escribe la información solicitada',
      hint: 'Completa la oración.',
      points: 2,
      kind: 'fill',
      items: [
        { id: 'mes1', before: 'El primer mes del año es', after: '', words: /\bh?ener/, ideas: 'enero' },
        { id: 'anio-dias', before: 'Un año tiene', after: 'días.', number: 365, words: /tre[sc]?[sc]ientos\s+[sc]e[sc]enta\s+(y|i)\s*[sc]in[cs]o/, ideas: '365' },
        { id: 'anio-meses', before: 'Un año tiene', after: 'meses.', number: 12, words: /\bdo[csz]e\b/, ideas: '12' },
        { id: 'semana-dias', before: 'Una semana tiene', after: 'días.', number: 7, words: /\b[sc]iete\b/, ideas: '7' }
      ]
    }
  ]
};
