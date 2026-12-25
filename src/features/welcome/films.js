// Videos de bienvenida: salen la primera vez que se entra al curso. Los archivos están en public/videos.
// Cada versión trae dibujo de sobra alrededor, para llenar cualquier ventana sin estirar nada: se recorta lo que sobra.
// upTo: hasta qué forma de ventana se usa (ancho entre alto). full: tamaño del cuadro. safe: la parte del centro que siempre se ve entera.
// at: dónde está dibujado el botón final (izquierda, arriba, ancho, alto, en % del cuadro); encima va el botón de verdad.
export const FILMS = {
  chess: {
    title: 'Bienvenida al curso de Ajedrez',
    poster: '/videos/ajedrez.jpg',
    cuts: [
      { src: '/videos/ajedrez-vertical.mp4', upTo: 0.72, full: [864, 1872], safe: [864, 1200], at: [17.5, 61, 65, 6.75] }, // celular
      { src: '/videos/ajedrez-medio.mp4', upTo: 4 / 3, full: [1600, 1200], safe: [864, 1200], at: [32.45, 67.2, 35.1, 10.5] }, // tablet y media pantalla
      { src: '/videos/ajedrez-ancho.mp4', upTo: Infinity, full: [2700, 1440], safe: [1920, 1080], at: [39.6, 63.65, 20.8, 8.5] } // computadora
    ],
    end: 'Te toca mover', ready: 22.5, show: 23.9,
    lines: [
      [0, 2.96, '¿Ajedrez? Mmm… suena complicado.'], [2.96, 4.5, 'Sobre todo cuando tu rival…'], [4.55, 6.42, '¡se lo toma MUY en serio!'],
      [6.42, 8.89, 'Pero calma: aquí empiezas desde cero.'], [8.89, 12.2, 'Aprendes a mover… a atacar… ¡y a dar mate!'], [12.65, 15.93, 'Con lecciones cortitas, jugada por jugada, en tu celular.'],
      [15.93, 17.96, 'Y cuando menos se lo esperan…'], [17.96, 19.4, '¡JAQUE MATE!'], [21, 23, 'Ajedrez, en Repaso GO.']
    ]
  }
};
