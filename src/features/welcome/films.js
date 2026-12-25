// Videos de bienvenida: salen la primera vez que se entra al curso. Los archivos están en public/videos.
// ratio: ancho entre alto del archivo. safe: hasta qué forma de pantalla se puede recortar arriba y abajo sin cortar a nadie.
// at: dónde está dibujado el botón final (izquierda, arriba, ancho, alto, en % del cuadro); encima va el botón de verdad.
export const FILMS = {
  chess: {
    title: 'Bienvenida al curso de Ajedrez',
    poster: '/videos/ajedrez.jpg',
    tall: { src: '/videos/ajedrez-vertical.mp4', ratio: 9 / 19.5, safe: 0.72, at: [17.5, 61, 65, 6.75] },
    wide: { src: '/videos/ajedrez-horizontal.mp4', ratio: 16 / 9, safe: 16 / 9, at: [35.4, 68.2, 29.2, 11.3] },
    end: 'Te toca mover', ready: 22.5, show: 23.9,
    lines: [
      [0, 2.96, '¿Ajedrez? Mmm… suena complicado.'], [2.96, 4.5, 'Sobre todo cuando tu rival…'], [4.55, 6.42, '¡se lo toma MUY en serio!'],
      [6.42, 8.89, 'Pero calma: aquí empiezas desde cero.'], [8.89, 12.2, 'Aprendes a mover… a atacar… ¡y a dar mate!'], [12.65, 15.93, 'Con lecciones cortitas, jugada por jugada, en tu celular.'],
      [15.93, 17.96, 'Y cuando menos se lo esperan…'], [17.96, 19.4, '¡JAQUE MATE!'], [21, 23, 'Ajedrez, en Repaso GO.']
    ]
  }
};
