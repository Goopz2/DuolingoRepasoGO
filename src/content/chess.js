import { M, O, P, Q, T, X, build } from './kit.js';

const EMPTY = '8/8/8/8/8/8/8/8 w - - 0 1';
const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const mate = { mate: true };

// Todas las posiciones se comprueban con `npm run validate:data`: jugadas legales y mates de verdad.
export const chess = build({
  glossary: {
    'columna|columnas': ['Cada línea vertical del tablero. Se nombran con letras, de la a a la h.', 'La columna e está en el centro.'],
    'fila|filas': ['Cada línea horizontal del tablero. Se numeran del 1 al 8.', 'Las blancas empiezan en las filas 1 y 2.'],
    'diagonal|diagonales': ['Línea inclinada de casillas del mismo color.', 'El alfil solo se mueve por ellas.'],
    'capturar|captura': ['Mover una pieza a la casilla de una pieza rival y sacarla del tablero.', 'Solo puedes capturar piezas del otro color.'],
    'jaque': ['El rey está siendo atacado. Hay que salvarlo en esa misma jugada.', 'Puedes mover el rey, tapar o capturar al atacante.'],
    'jaque mate|mate': ['El rey está atacado y no tiene ninguna forma de salvarse. Se acaba la partida.', 'Quien da mate, gana.'],
    'ahogado': ['Le toca jugar a alguien que no está en jaque pero no tiene ninguna jugada legal. Es empate.', 'Pasa mucho cuando ganas por demasiado y te apuras.'],
    'enroque|enrocar': ['Jugada especial: el rey se mueve dos casillas hacia la torre y la torre salta al otro lado.', 'Solo si ninguno de los dos se ha movido y el camino está libre.'],
    'al paso': ['Captura especial de peón: si el rival avanza dos casillas y queda a tu lado, puedes capturarlo como si hubiera avanzado una.', 'Solo vale en la jugada siguiente.'],
    'promoción|coronar|corona': ['Cuando un peón llega al final, se convierte en la pieza que quieras.', 'Casi siempre se elige dama.'],
    'horquilla|doble ataque': ['Una pieza ataca a dos al mismo tiempo. El rival solo puede salvar una.', 'El caballo es el rey de las horquillas.'],
    'clavada|clavar': ['Una pieza no puede moverse porque detrás hay otra más valiosa.', 'Si detrás está el rey, moverla es ilegal.'],
    'enfilada|rayos x': ['Como una clavada al revés: atacas la pieza valiosa, se aparta y capturas la de atrás.', 'Torre contra rey y dama en la misma línea.'],
    'ataque descubierto|descubierto': ['Mueves una pieza y destapas el ataque de la que estaba detrás.', 'Ganas una jugada gratis.'],
    'desarrollar|desarrollo': ['Sacar las piezas de su casilla inicial para que participen.', 'Caballos y alfiles primero.'],
    'centro': ['Las casillas e4, d4, e5 y d5. Desde ahí las piezas llegan a todos lados.', 'Por eso se empieza con e4 o d4.'],
    'oposición': ['Los reyes frente a frente con una casilla en medio. Quien no tiene que mover lleva ventaja.', 'Clave en finales de peones.'],
    'apertura|aperturas': ['Las primeras jugadas de la partida.', 'La italiana, la española, la siciliana…'],
    'táctica|tácticas': ['Una serie corta de jugadas que gana algo a la fuerza.', 'Horquillas, clavadas, descubiertos.']
  },
  units: [
    ['piezas', 'El tablero y las piezas', 'Mueve cada pieza con tus propias manos.', [
      ['Casillas', 'Cada casilla se llama por su columna y su fila: e4 es columna e, fila 4.'],
      ['Torre', 'Se mueve en línea recta por filas y columnas.'],
      ['Alfil', 'Solo por diagonales. Nunca cambia de color de casilla.'],
      ['Dama', 'Torre y alfil a la vez.'],
      ['Caballo', 'En forma de L: dos casillas y una al lado. Es la única que salta.'],
      ['Peón', 'Avanza recto, captura en diagonal. En su primera jugada puede avanzar dos.']
    ], [
      ['Las que van lejos', 'learn', [
        T('Cada casilla tiene nombre', 'Primero la **columna** (letra) y luego la **fila** (número). La casilla marcada es e4.', { fen: EMPTY, still: true, marks: { e4: 'mark' } }),
        Q('¿Cómo se llama la casilla marcada?', ['c6', 'f3', 'c3', 'f6'], 'Columna c, fila 6.', { fen: EMPTY, marks: { c6: 'mark' } }),
        T('La torre', 'Va en línea recta: adelante, atrás y a los lados, todo lo que quiera.', { fen: '8/8/8/8/3R4/8/8/8 w - - 0 1' }),
        X('Captura el peón con la torre.', '8/8/8/3p4/8/8/8/3R4 w - - 0 1', 'd1d5', 'La columna d estaba libre.', { title: 'Mueve la torre' }),
        T('El alfil', 'Se mueve en diagonal. Si empieza en una casilla clara, jamás pisará una oscura.', { fen: '8/8/8/8/3B4/8/8/8 w - - 0 1' }),
        X('Captura la torre con el alfil.', '8/6r1/8/8/8/8/1B6/8 w - - 0 1', 'b2g7', 'Toda la diagonal estaba libre.', { title: 'Mueve el alfil' }),
        T('La dama', 'Combina torre y alfil. Es la pieza más fuerte, por eso conviene cuidarla.', { fen: '8/8/8/8/3Q4/8/8/8 w - - 0 1' }),
        X('La dama solo puede capturar una de las dos piezas. ¡Encuéntrala!', '8/6n1/8/8/8/8/5r2/Q7 w - - 0 1', 'a1g7', 'De a1 a g7 hay una diagonal. La torre de f2 queda a salto de caballo, y la dama no salta.', { title: 'Mueve la dama' })
      ]],
      ['Caballo, rey y peón', 'practice', [
        T('El caballo', 'Salta en L: dos casillas rectas y una de lado. Siempre cae en el color contrario.', { fen: '8/8/8/8/3N4/8/8/8 w - - 0 1' }),
        X('Captura el alfil con el caballo.', '8/8/4b3/8/3N4/8/8/8 w - - 0 1', 'd4e6', 'Dos hacia arriba y una a la derecha.', { title: 'Mueve el caballo' }),
        X('Está rodeado, pero al caballo no le importa. Captura la dama.', '8/8/2q5/2ppp3/2pNp3/2ppp3/8/8 w - - 0 1', 'd4c6', 'Es la única pieza que salta sobre las demás.', { title: 'Mueve el caballo' }),
        T('El rey', 'Una casilla en cualquier dirección. Nunca puede ponerse donde lo capturen.', { fen: '8/8/8/8/3K4/8/8/8 w - - 0 1' }),
        T('El peón', 'Camina hacia adelante pero captura en diagonal. Pruébalo: puede avanzar una, dos o capturar.', { fen: '8/8/8/8/8/3p4/4P3/8 w - - 0 1' }),
        X('¡Una casilla más! Convierte tu peón en dama.', '8/P5k1/8/8/8/8/8/6K1 w - - 0 1', 'a7a8', 'Eso se llama promoción.', { title: 'Corona el peón' }),
        P([['Dama', '9 puntos'], ['Torre', '5 puntos'], ['Alfil', '3 puntos'], ['Peón', '1 punto']], 'Une cada pieza con su valor'),
        Q('¿Conviene cambiar una torre por un caballo?', ['No: entregas 5 y recibes 3', 'Sí: el caballo vale más', 'Da igual', 'Solo si juegas con negras'], 'El caballo y el alfil valen 3, la torre 5.')
      ]]
    ]],
    ['jaque', 'Jaque y reglas especiales', 'Proteger al rey, enrocar y capturar al paso.', [
      ['Salir del jaque', 'Tres formas: mover el rey, tapar la línea o capturar al atacante.'],
      ['Enroque', 'El rey va dos casillas hacia la torre. No se puede si está en jaque o si pasa por una casilla atacada.'],
      ['Al paso', 'Solo en la jugada siguiente al avance doble del peón rival.']
    ], [
      ['Salvar al rey', 'learn', [
        T('Tres formas de salvarte', 'Cuando te dan **jaque** tienes que responder ya: **mover** el rey, **tapar** con otra pieza o **capturar** a quien ataca.', { fen: '4r1k1/5ppp/8/8/8/8/3B1PPP/4K3 w - - 0 1', still: true, marks: { e8: 'mark', e1: 'mark' } }),
        X('La torre te da jaque. **Tápalo** con el alfil.', '4r1k1/5ppp/8/8/8/8/3B1PPP/4K3 w - - 0 1', 'd2e3', 'El alfil se pone en medio, protegido por el peón de f2.'),
        X('Otro jaque, pero esta vez el atacante está descuidado. **Captúralo**.', '6k1/5ppp/8/8/8/2B5/5PPP/r5K1 w - - 0 1', 'c3a1', 'Eliminar al atacante suele ser lo mejor.'),
        X('No puedes tapar ni capturar. **Mueve** el rey a un lugar seguro.', '6k1/8/8/8/8/8/5PP1/r5K1 w - - 0 1', 'g1h2', 'h2 no está en la fila de la torre.'),
        Q('Un caballo te da jaque. ¿Qué NO funciona?', ['Tapar con otra pieza', 'Capturar el caballo', 'Mover el rey'], 'El caballo salta: no hay nada que tapar.'),
        M('¿Cuándo está prohibido enrocar?', ['Si el rey está en jaque', 'Si el rey ya se movió'], ['Si ya perdiste un peón', 'Si juegas con negras'], 'Tampoco se puede si el rey pasa por una casilla atacada.')
      ]],
      ['Jugadas especiales', 'practice', [
        T('El enroque', 'En una sola jugada proteges al rey y activas la torre. Toca el rey y luego la casilla dos lugares más allá.', { fen: '4k3/8/8/8/8/8/5PPP/4K2R w K - 0 1' }),
        X('Enroca para poner a salvo al rey.', 'r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4', 'e1g1', 'El rey quedó detrás de tres peones.'),
        T('Captura al paso', 'El peón negro acaba de avanzar dos casillas para esquivar al tuyo. Puedes capturarlo como si hubiera avanzado solo una.', { fen: '4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1', still: true, marks: { d5: 'mark', d6: 'mark' } }),
        X('El peón negro acaba de jugar d7–d5. Captúralo al paso.', '4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1', 'e5d6', 'Tu peón va a d6 y el de d5 desaparece.'),
        O('Ordena la revisión antes de cada jugada', ['¿Estoy en jaque?', '¿Qué amenaza la última jugada del rival?', '¿Puedo capturar algo gratis?', '¿Mi jugada deja algo sin defender?'], 'Esta rutina evita la mayoría de los errores de principiante.'),
        X('Hay una pieza regalada. ¡Tómala!', '6k1/5ppp/8/3r4/8/1B6/5PPP/6K1 w - - 0 1', 'b3d5', 'Nadie defendía la torre.')
      ]]
    ]],
    ['mates', 'Jaque mate', 'Los patrones que deciden partidas.', [
      ['Pasillo', 'El rey queda encerrado por sus propios peones y una torre lo remata en la última fila.'],
      ['Dama apoyada', 'La dama pegada al rey, defendida por otra pieza.'],
      ['Escalera', 'Dos torres se turnan para quitarle filas al rey.'],
      ['Ahogado', 'Si no está en jaque y no puede mover, es empate. Cuidado.']
    ], [
      ['Mate en una', 'learn', [
        T('El mate del pasillo', 'El rey negro está encerrado por sus propios peones. Si una torre llega a la última fila, no tiene escape.', { fen: '3R2k1/5ppp/8/8/8/8/5PPP/6K1 b - - 0 1', still: true, marks: { d8: 'mark', g8: 'mark' } }),
        X('Da mate en una jugada.', '6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1', 'd1d8', 'Los peones del rey fueron su cárcel.', mate),
        X('Ahora con negras. Mate en una.', '3r2k1/5ppp/8/8/8/8/5PPP/6K1 b - - 0 1', 'd8d1', 'El mismo patrón, del otro lado.', mate),
        T('La dama con apoyo', 'La dama puede pegarse al rey si otra pieza la defiende: el rey no puede capturarla.', { fen: '7k/6Q1/5K2/8/8/8/8/8 b - - 0 1', still: true, marks: { g7: 'mark' } }),
        X('Mate en una con la dama.', '7k/8/5K2/6Q1/8/8/8/8 w - - 0 1', 'g5g7', 'El rey blanco la protege.', mate),
        X('La escalera: una torre corta la fila 7. Remata con la otra.', '6k1/R7/8/8/8/8/8/1R5K w - - 0 1', 'b1b8', 'Una torre encierra y la otra da mate.', mate)
      ]],
      ['Mates famosos', 'practice', [
        X('El mate del pastor. ¿Dónde está el punto débil?', 'r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4', 'h5f7', 'f7 solo lo defiende el rey, y el alfil apoya a la dama.', mate),
        X('Te lo quieren hacer a ti. Defiéndete.', 'r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3', 'g7g6', 'Cierras el paso y atacas a la dama.', { any: ['d8e7', 'd8f6', 'g8h6'] }),
        X('El mate más rápido que existe. Juegan negras.', 'rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR b KQkq - 0 2', 'd8h4', 'Se llama mate del loco: las blancas abrieron la puerta de su rey.', mate),
        X('El rey está ahogado por sus propias piezas. Remata con el caballo.', '6rk/6pp/8/4N3/8/8/8/6K1 w - - 0 1', 'e5f7', 'Mate de la coz: el caballo salta y nadie puede capturarlo.', mate),
        Q('Le toca a las negras. ¿Qué resultado es?', ['Empate por ahogado', 'Ganan las blancas', 'Ganan las negras', 'La partida sigue'], 'El rey no está en jaque, pero no tiene a dónde ir.', { fen: '7k/5Q2/6K1/8/8/8/8/8 b - - 0 1' }),
        X('Mate en **dos**. La última fila está defendida una vez, pero tú atacas dos.', '2r1r1k1/5ppp/8/8/8/8/4RPPP/4R1K1 w - - 0 1', 'e2e8 c8e8 e1e8', 'Cambias un defensor y entra la segunda torre.', mate)
      ]]
    ]],
    ['tacticas', 'Tácticas', 'Golpes que ganan material a la fuerza.', [
      ['Horquilla', 'Una pieza ataca a dos. Busca saltos de caballo con jaque.'],
      ['Clavada', 'La pieza no puede moverse porque tapa a otra más valiosa.'],
      ['Enfilada', 'Atacas la valiosa, se aparta y capturas la de atrás.'],
      ['Descubierto', 'Mueves una pieza y ataca la que estaba detrás.']
    ], [
      ['Horquillas', 'learn', [
        T('Atacar a dos a la vez', 'El caballo en c7 ataca al rey **y** a la torre. El rey tiene que moverse y la torre se pierde. Es una **horquilla**.', { fen: 'r3k3/2N5/8/8/8/8/8/4K3 b - - 0 1', still: true, marks: { c7: 'mark', e8: 'mark', a8: 'mark' } }),
        X('Haz la horquilla y después cobra la torre.', 'r3k3/8/8/1N6/8/8/8/4K3 w - - 0 1', 'b5c7 e8d7 c7a8', 'Jaque y torre de un salto.'),
        X('También los peones pueden. Ataca dos piezas a la vez.', '4k3/8/2n1r3/8/3P4/8/8/6K1 w - - 0 1', 'd4d5', 'El peón ataca en diagonal hacia c6 y e6.'),
        X('Con la dama: da jaque y ataca al caballo.', '6k1/8/8/n7/8/8/8/3Q2K1 w - - 0 1', 'd1d8', 'Por la fila da jaque, por la diagonal ataca a5.', { any: ['d1d5'] }),
        Q('¿Por qué el caballo es tan bueno para esto?', ['Ataca casillas que las otras piezas no ven', 'Es la pieza que más vale', 'Se mueve más lejos que todas', 'No puede ser capturado'], 'Ataca a una dama o a una torre sin que ellas lo ataquen a él.')
      ]],
      ['Líneas peligrosas', 'practice', [
        T('La clavada', 'El caballo negro no puede moverse: dejaría a su rey en jaque. Está **clavado** y puedes atacarlo con calma.', { fen: '4k3/4n3/8/8/8/8/8/4R1K1 w - - 0 1', still: true, marks: { e7: 'mark', e1: 'mark' } }),
        X('Clava el caballo contra su rey.', '4k3/4n3/8/8/8/8/8/R5K1 w - - 0 1', 'a1e1', 'Ahora no se puede mover.'),
        X('Enfilada: jaque al rey y captura lo que hay detrás.', '4q3/8/8/4k3/8/8/8/R5K1 w - - 0 1', 'a1e1 e5d5 e1e8', 'El rey se apartó y la dama quedó sola.'),
        T('El ataque descubierto', 'La torre apunta al rey, pero el alfil está en medio. Al moverlo das jaque con la torre **y** el alfil ataca otra cosa gratis.', { fen: '4k3/8/8/8/4B3/8/q7/4R1K1 w - - 0 1', still: true, marks: { e1: 'mark', e8: 'mark' } }),
        X('Mueve el alfil para dar jaque y atacar a la dama.', '4k3/8/8/8/4B3/8/q7/4R1K1 w - - 0 1', 'e4d5', 'El rival debe atender el jaque y pierde la dama.', { any: ['e4b1'] }),
        P([['Horquilla', 'una ataca a dos'], ['Clavada', 'no puede moverse'], ['Enfilada', 'se aparta y cae la de atrás'], ['Descubierto', 'destapa a la de atrás']])
      ]]
    ]],
    ['aperturas', 'Aperturas', 'Empieza bien sin memorizar cien jugadas.', [
      ['Centro', 'Ocupa el centro con un peón: e4 o d4.'],
      ['Desarrollo', 'Saca caballos y alfiles antes de mover la dama.'],
      ['Rey seguro', 'Enroca pronto, mejor antes de la jugada 10.'],
      ['No repitas', 'Evita mover la misma pieza dos veces en la apertura sin necesidad.']
    ], [
      ['Los tres principios', 'learn', [
        T('Centro, piezas, rey', 'Toda buena apertura hace lo mismo: controla el **centro**, **desarrolla** las piezas y pone al rey a salvo.', { fen: START, still: true, marks: { e4: 'mark', d4: 'mark', e5: 'mark', d5: 'mark' } }),
        X('Primera jugada: lleva un peón al centro.', START, 'e2e4', 'Abre camino al alfil y a la dama.', { any: ['d2d4'] }),
        X('Ataca el peón de e5 mientras desarrollas una pieza.', 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2', 'g1f3', 'El caballo sale y amenaza a la vez.'),
        O('Ordena un buen comienzo', ['Peón al centro', 'Sacar caballos', 'Sacar alfiles', 'Enrocar', 'Conectar las torres'], 'No es una ley, pero casi siempre funciona.'),
        Q('¿Por qué no sacar la dama en las primeras jugadas?', ['La atacan y pierdes tiempo moviéndola', 'Está prohibido', 'Vale poco', 'No puede salir antes que los caballos'], 'Cada vez que la atacan, el rival desarrolla una pieza gratis.')
      ]],
      ['Tu primera apertura', 'practice', [
        T('La italiana', 'Es fácil de entender: e4, caballo a f3 y alfil a c4, apuntando al punto débil f7.', { fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3', still: true, marks: { c4: 'mark', f7: 'mark' } }),
        X('Juega la italiana: peón a e4, caballo a f3 y alfil a c4.', START, 'e2e4 e7e5 g1f3 b8c6 f1c4', 'En tres jugadas ya casi puedes enrocar.'),
        Q('¿Cuál es el punto más débil de las negras al comenzar?', ['f7', 'e5', 'a8', 'd7'], 'Solo lo defiende el rey.'),
        X('Con negras, responde a e4 ocupando el centro.', 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1', 'e7e5', 'La respuesta más clásica.', { any: ['c7c5', 'd7d5', 'e7e6', 'c7c6'] }),
        M('¿Cuáles son buenos hábitos en la apertura?', ['Enrocar pronto', 'Desarrollar una pieza nueva en cada jugada'], ['Mover todos los peones del borde', 'Atacar solo con la dama'], 'Los ataques de una sola pieza se defienden fácil.')
      ]]
    ]],
    ['finales', 'Finales', 'Convertir la ventaja en victoria.', [
      ['Rey activo', 'En el final ya no hay peligro de mate: el rey sale a pelear.'],
      ['Oposición', 'Rey frente a rey con una casilla en medio.'],
      ['Peón pasado', 'Un peón sin rivales que lo frenen hay que empujarlo.']
    ], [
      ['Rematar', 'learn', [
        T('Rey y torre contra rey', 'El rey rival va al borde, el tuyo se pone enfrente y la torre da mate.', { fen: '3k3R/8/3K4/8/8/8/8/8 b - - 0 1', still: true, marks: { h8: 'mark', d8: 'mark' } }),
        X('Mate en una con la torre.', '3k4/8/3K4/8/8/8/8/7R w - - 0 1', 'h1h8', 'Tu rey le quita las tres casillas de escape.', mate),
        X('Cuidado: una jugada da mate y otra ahoga. Elige la buena.', '7k/8/6K1/8/8/8/5Q2/8 w - - 0 1', 'f2f8', 'Dama a f7 habría sido empate.', mate),
        Q('Tienes dama y rey contra rey solo. ¿Cuál es el mayor peligro?', ['Ahogar al rival', 'Perder la partida', 'Quedarte sin tiempo para enrocar', 'Que el rey capture tu rey'], 'Antes de cada jugada, revisa que el rival tenga a dónde moverse.')
      ]],
      ['Peones que valen oro', 'practice', [
        T('El rey va delante', 'Si tu rey llega a la fila 6 delante de su peón, ganas siempre, le toque a quien le toque.', { fen: '4k3/8/4K3/4P3/8/8/8/8 w - - 0 1', still: true, marks: { e6: 'mark', e5: 'mark' } }),
        X('Abre paso a tu peón sin soltar el control.', '4k3/8/4K3/4P3/8/8/8/8 w - - 0 1', 'e6d6', 'El rey se aparta, pero sigue cuidando la casilla de enfrente.', { any: ['e6f6'] }),
        X('El rey negro está lejos. ¿Qué haces?', '8/8/8/P6k/8/8/8/7K w - - 0 1', 'a5a6', 'Le faltan 3 pasos al peón y 7 al rey: no llega.'),
        Q('En el final, el rey debe…', ['salir al centro a ayudar', 'quedarse en su esquina', 'enrocar otra vez', 'evitar a los peones'], 'Con pocas piezas, el rey se vuelve un atacante más.'),
        O('Ordena el plan de un final ganador', ['Activar el rey', 'Crear un peón pasado', 'Escoltarlo hasta el final', 'Coronar', 'Dar mate sin ahogar'], 'Primero la ventaja segura, después el mate.')
      ]]
    ]]
  ]
});
