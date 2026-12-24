import { G, M, N, O, P, Q, T, V, W, build } from './kit.js';

const w = (q, ans, e, extra) => W(q, ans, e, { numeric: true, ...extra });
const tri = { k: 'geo', w: 345, h: 200, p: [[[40, 155], [250, 155], [250, 30]]], r: [[250, 155, -90]], a: [[40, 155, 46, 0, 31]], t: [[106, 147, 'θ'], [145, 184, 'adyacente'], [298, 98, 'opuesto'], [104, 76, 'hipotenusa']] };

export const trigonometry = build({
  glossary: {
    'trigonometría': ['La parte de las matemáticas que relaciona ángulos con lados.', 'Sirve para medir montañas sin subirlas.'],
    'hipotenusa': ['El lado más largo de un triángulo rectángulo, frente al ángulo recto.', 'En un triángulo 3, 4, 5 es 5.'],
    'opuesto': ['El cateto que está enfrente del ángulo que miras.', 'No toca al ángulo.'],
    'adyacente': ['El cateto que está pegado al ángulo que miras.', 'Forma el ángulo junto con la hipotenusa.'],
    'seno': ['Opuesto dividido para hipotenusa.', '$sen(30°) = 0.5$'],
    'coseno': ['Adyacente dividido para hipotenusa.', '$cos(60°) = 0.5$'],
    'tangente': ['Opuesto dividido para adyacente. Es la pendiente.', '$tan(45°) = 1$'],
    'radián|radianes': ['Otra forma de medir ángulos: usa el radio como regla.', '180° son π radianes.'],
    'círculo unitario': ['Un círculo de radio 1 con centro en el origen.', 'El punto a 0° es $(1, 0)$.'],
    'amplitud': ['Qué tan alta es una onda desde su centro.', 'En $3 sen(x)$ es 3.'],
    'periodo': ['Cuánto tarda una onda en empezar a repetirse.', 'En $sen(x)$ es 2π.'],
    'identidad|identidades': ['Una igualdad que se cumple con cualquier ángulo.', '$sen^2(x) + cos^2(x) = 1$'],
    'ángulo de elevación': ['El ángulo que levantas la vista desde el horizonte.', 'Al mirar la punta de un árbol.']
  },
  units: [
    ['razones', 'Seno, coseno y tangente', 'Tres divisiones que conectan ángulos y lados.', [
      ['Los nombres dependen del ángulo', 'El opuesto está enfrente y el adyacente está pegado.'],
      ['SOH CAH TOA', 'Seno: Opuesto/Hipotenusa. Coseno: Adyacente/Hipotenusa. Tangente: Opuesto/Adyacente.'],
      ['El tamaño no importa', 'Con el mismo ángulo, las divisiones dan lo mismo en cualquier triángulo.']
    ], [
      ['Los tres lados', 'learn', [
        T('Ponte en el ángulo', 'Mira el triángulo desde el ángulo θ. El lado de **enfrente** es el opuesto, el que tienes **pegado** es el adyacente y el más largo es la hipotenusa.', { fig: tri }),
        Q('Desde el ángulo θ, ¿cómo se llama el lado que está enfrente?', ['Opuesto', 'Adyacente', 'Hipotenusa', 'Base'], 'Es el único que no toca al ángulo.'),
        T('¿Por qué sirven?', 'Haz el triángulo el doble de grande sin cambiar el ángulo: los lados se duplican, pero al **dividirlos** da lo mismo. Esa división identifica al ángulo.', { steps: ['Lados 3, 4, 5: opuesto ÷ hipotenusa = $frac(3)(5) = 0.6$', 'Lados 6, 8, 10: $frac(6)(10) = 0.6$', 'Mismo ángulo, mismo seno'] }),
        P([['seno', 'opuesto ÷ hipotenusa'], ['coseno', 'adyacente ÷ hipotenusa'], ['tangente', 'opuesto ÷ adyacente']]),
        N('razon', 3),
        w('Opuesto 6 e hipotenusa 10. ¿Cuánto vale el seno?', 0.6, '$6 ÷ 10$.')
      ]],
      ['Practicar las razones', 'practice', [
        N('razon', 2),
        Q('Si $sen(θ) = frac(5)(13)$, ¿cuánto vale $cos(θ)$?', ['$frac(12)(13)$', '$frac(5)(12)$', '$frac(13)(5)$', '$frac(8)(13)$'], 'Falta el adyacente: $169 − 25 = 144$, es 12.'),
        T('Seno y coseno se turnan', 'En un triángulo rectángulo los dos ángulos agudos suman 90°. El opuesto de uno es el adyacente del otro: por eso $sen(30°) = cos(60°)$.'),
        w('$sen(20°)$ es igual al coseno de… ¿cuántos grados?', 70, '$90 − 20 = 70$.'),
        Q('El seno de un ángulo agudo nunca puede ser…', ['mayor que 1', 'menor que 1', '0.5', 'una fracción'], 'El cateto siempre es más corto que la hipotenusa.'),
        w('Opuesto 7 y adyacente 7. ¿Cuánto vale la tangente?', 1, 'Lados iguales: es el ángulo de 45°.')
      ]]
    ]],
    ['lados', 'Hallar lados y ángulos', 'Medir edificios y rampas sin subirse.', [
      ['Elegir la razón', 'Mira qué lado tienes y cuál buscas.'],
      ['Despejar', '$opuesto = hipotenusa · sen(θ)$'],
      ['Al revés', '$sen^{−1}$ te da el ángulo a partir de la división.']
    ], [
      ['Encontrar un lado', 'learn', [
        T('¿Qué tengo y qué busco?', 'En trigonometría, esa pregunta decide la razón. Si tienes la hipotenusa y buscas el opuesto, usa el seno.', { steps: ['Una rampa de 8 m sube con un ángulo de 30°. ¿Qué altura alcanza?', 'Tengo la hipotenusa, busco el opuesto: seno', '$sen(30°) = frac(altura)(8)$', '$altura = 8 × 0.5 = 4$ m'] }),
        N('ladoSeno', 3),
        P([['tengo hipotenusa, busco opuesto', 'seno'], ['tengo hipotenusa, busco adyacente', 'coseno'], ['tengo adyacente, busco opuesto', 'tangente']]),
        w('Estás a 20 m de un árbol y ves su punta con un ángulo de elevación de 45°. ¿Cuánto mide el árbol desde tus ojos?', 20, '$tan(45°) = 1$, así que la altura es igual a la distancia.'),
        w('A 10 m de un poste ves su punta con un ángulo cuya tangente es 0.7. ¿Qué altura tiene desde tus ojos?', 7, '$10 × 0.7 = 7$.')
      ]],
      ['Encontrar el ángulo', 'practice', [
        T('La pregunta al revés', 'Si sabes la división y quieres el ángulo, usas la función inversa. En la calculadora es $sen^{−1}$, $cos^{−1}$ o $tan^{−1}$.', { steps: ['Opuesto 5, hipotenusa 10', '$sen(θ) = 0.5$', '$θ = sen^{−1}(0.5)$', '$θ = 30°$'] }),
        w('Si $cos(θ) = 0.5$, ¿cuántos grados mide θ?', 60, '$cos(60°) = 0.5$.'),
        w('Una rampa avanza 3 m y sube 3 m. ¿Cuántos grados tiene de inclinación?', 45, '$tan(θ) = 1$.'),
        Q('$sen^{−1}(0.8)$ quiere decir…', ['el ángulo cuyo seno es 0.8', '$frac(1)(0.8)$', 'el seno de 0.8', '−0.8'], 'Ese −1 no es un exponente: significa «función inversa».'),
        O('Ordena los pasos para resolver un problema', ['Dibujar el triángulo', 'Marcar lo que tienes y lo que buscas', 'Elegir seno, coseno o tangente', 'Despejar y calcular'], 'Con el dibujo casi todo se vuelve fácil.'),
        w('Una cuerda de 12 m sostiene una antena y forma 60° con el piso. ¿A cuántos metros de la base está clavada?', 6, 'Busco el adyacente: $12 × cos(60°) = 12 × 0.5$.')
      ]]
    ]],
    ['notables', 'Ángulos notables', '30°, 45° y 60°: los que conviene saber de memoria.', [
      ['30° y 60°', 'Salen de un triángulo equilátero cortado a la mitad.'],
      ['45°', 'Sale de un cuadrado cortado por la diagonal.'],
      ['Truco del seno', '0°, 30°, 45°, 60°, 90°: $frac(sqrt(0))(2)$, $frac(sqrt(1))(2)$, $frac(sqrt(2))(2)$, $frac(sqrt(3))(2)$, $frac(sqrt(4))(2)$.']
    ], [
      ['De dónde salen', 'learn', [
        T('Medio triángulo equilátero', 'Corta por la mitad un triángulo de lado 2. Queda uno con hipotenusa 2, base 1 y altura $sqrt(3)$. Sus ángulos son 30°, 60° y 90°.', { steps: ['$sen(30°) = frac(1)(2)$', '$cos(30°) = frac(sqrt(3))(2)$', '$sen(60°) = frac(sqrt(3))(2)$', '$cos(60°) = frac(1)(2)$'] }),
        Q('¿Cuánto vale $sen(60°)$?', ['$frac(sqrt(3))(2)$', '$frac(1)(2)$', '$frac(sqrt(2))(2)$', '1'], 'Es el lado largo del medio triángulo, dividido para 2.'),
        T('Medio cuadrado', 'Corta un cuadrado de lado 1 por la diagonal, que mide $sqrt(2)$. Los dos ángulos son de 45°.', { steps: ['$sen(45°) = frac(1)(sqrt(2)) = frac(sqrt(2))(2)$', 'Más o menos 0.71', '$tan(45°) = frac(1)(1) = 1$'] }),
        Q('¿Cuál es igual a $sen(45°)$?', ['$cos(45°)$', '$cos(30°)$', '$tan(45°)$', '$sen(30°)$'], 'En medio cuadrado los dos catetos son iguales.'),
        N('notable', 2),
        P([['$sen(30°)$', '$frac(1)(2)$'], ['$sen(45°)$', '$frac(sqrt(2))(2)$'], ['$sen(60°)$', '$frac(sqrt(3))(2)$'], ['$sen(90°)$', '1']])
      ]],
      ['Usarlos', 'practice', [
        N('notable', 2),
        w('Un triángulo equilátero tiene lados de 10. ¿Cuánto mide la mitad de su base?', 5, 'La altura lo corta justo por el medio.'),
        Q('Hipotenusa 10 y ángulo de 60°. ¿Cuánto mide el opuesto?', ['$5 sqrt(3)$', '5', '$10 sqrt(3)$', '$5 sqrt(2)$'], '$10 × frac(sqrt(3))(2) = 5 sqrt(3)$, cerca de 8.66.'),
        Q('La diagonal de un cuadrado de lado 4 mide…', ['$4 sqrt(2)$', '8', '$2 sqrt(4)$', '16'], 'Por Pitágoras: $sqrt(16 + 16) = 4 sqrt(2)$.'),
        O('Ordena de menor a mayor', ['$sen(0°)$', '$sen(30°)$', '$sen(45°)$', '$sen(60°)$', '$sen(90°)$'], 'De 0° a 90° el seno solo crece.'),
        w('Calcula: $sen(30°) + cos(60°)$', 1, '$0.5 + 0.5$.')
      ]]
    ]],
    ['circulo', 'El círculo unitario', 'Seno y coseno para cualquier ángulo, no solo en triángulos.', [
      ['Coordenadas', 'El punto a un ángulo θ es $(cos θ, sen θ)$.'],
      ['Radianes', '180° = π. Para pasar a grados, cambia π por 180.'],
      ['Signos', 'Arriba el seno es positivo. A la derecha el coseno es positivo.']
    ], [
      ['Girar alrededor de un punto', 'learn', [
        T('Un punto que da vueltas', 'Un punto gira en un círculo de radio 1, el círculo unitario. Su **altura** es el seno y su distancia hacia los **lados** es el coseno. ¡Gíralo y mira cómo cambian!', { fig: { k: 'turn', start: 35 } }),
        Q('¿En qué ángulo el seno vale 1?', ['90°', '0°', '180°', '270°'], 'Es el punto más alto del círculo.'),
        Q('Entre 90° y 180°, el coseno es…', ['negativo', 'positivo', 'cero', 'mayor que 1'], 'El punto está a la izquierda del centro.'),
        N('notable', 2),
        Q('$sen(150°)$ es igual a…', ['$sen(30°)$', '$−sen(30°)$', '$cos(30°)$', '$sen(60°)$'], 'Están a la misma altura, uno a cada lado: 0.5.'),
        M('¿Dónde son negativos el seno **y** el coseno?', ['200°', '250°'], ['100°', '300°'], 'Entre 180° y 270° el punto está abajo y a la izquierda.')
      ]],
      ['Radianes', 'practice', [
        T('El radio como regla', 'Estira el radio sobre el borde del círculo: ese ángulo es 1 radián. Media vuelta mide π radios, así que **180° = π**.', { steps: ['90° es la mitad de 180°: $frac(π)(2)$', '60° es un tercio: $frac(π)(3)$', '45° es un cuarto: $frac(π)(4)$', '30° es un sexto: $frac(π)(6)$'] }),
        N('radianes', 4),
        w('¿Cuánto vale $sen(frac(π)(2))$?', 1, '$frac(π)(2)$ son 90°.'),
        w('Una rueda de radio 3 gira 2 radianes. ¿Cuánto avanza su borde?', 6, 'En radianes es directo: $arco = radio × ángulo$.')
      ]]
    ]],
    ['ondas', 'Las ondas', 'Seno y coseno como gráficas: sonido, luz y mareas.', [
      ['La onda', 'Si dibujas la altura del punto que gira, sale una onda.'],
      ['Amplitud', '$A sen(x)$ sube hasta A y baja hasta −A.'],
      ['Periodo', '$sen(Bx)$ se repite cada $frac(2π)(B)$.']
    ], [
      ['Del círculo a la onda', 'learn', [
        T('La altura, dibujada', 'Esta es la gráfica de $2 sen(x)$. Sube, baja, y vuelve a empezar cada 2π (cerca de 6.28).', { plot: { fn: 'seno', start: 0, min: -4, max: 4 } }),
        V('Lleva el punto a la **cima** de la onda, a la derecha del cero.', { fn: 'seno', goal: 1.6, start: 0, min: -1, max: 4, tol: 0.21 }, 'La cima está en $frac(π)(2)$, cerca de 1.57.'),
        V('Lleva el punto a donde la onda vuelve a cruzar el cero, a la derecha.', { fn: 'seno', goal: 3.1, start: 1, min: 0.5, max: 4, tol: 0.11 }, 'En π, cerca de 3.14.'),
        w('¿Cuál es la amplitud de $5 sen(x)$?', 5, 'Sube hasta 5 y baja hasta −5.'),
        Q('¿Qué diferencia hay entre las gráficas de seno y coseno?', ['El coseno va adelantado un cuarto de vuelta', 'El coseno es más alto', 'El coseno no se repite', 'Ninguna'], 'El coseno empieza en su cima; el seno, en cero.')
      ]],
      ['Estirar y apretar', 'practice', [
        T('Qué hace cada número', 'En $A sen(Bx) + C$: **A** la hace más alta, **B** la aprieta y **C** la sube entera.', { steps: ['$3 sen(2x) + 1$', 'Amplitud 3', 'Se repite cada $frac(2π)(2) = π$', 'Su centro está en 1: va de −2 a 4'] }),
        P([['$4 sen(x)$', 'más alta'], ['$sen(4x)$', 'más apretada'], ['$sen(x) + 4$', 'más arriba']]),
        w('¿Cuál es el valor más alto de $2 sen(x) + 3$?', 5, '$2 × 1 + 3$.'),
        Q('El periodo de $sen(4x)$ es…', ['$frac(π)(2)$', '4π', '4', '2π'], '$frac(2π)(4) = frac(π)(2)$.'),
        Q('En un sonido, una onda más **alta** se escucha…', ['más fuerte', 'más aguda', 'más rápida', 'más grave'], 'La altura es el volumen. Si se aprieta, suena más aguda.'),
        w('La marea sigue $2 sen(t) + 5$ metros. ¿Cuál es la altura más baja?', 3, '$2 × (−1) + 5 = 3$.')
      ]]
    ]],
    ['leyes', 'Triángulos sin ángulo recto', 'Ley de senos y ley de cosenos.', [
      ['Ley de senos', '$frac(a)(sen A) = frac(b)(sen B)$. Cada lado con su ángulo de enfrente.'],
      ['Ley de cosenos', '$c^2 = a^2 + b^2 − 2ab · cos(C)$. Es Pitágoras con una corrección.'],
      ['Cuál usar', 'Senos si tienes una pareja completa (lado y ángulo opuesto). Cosenos si no.']
    ], [
      ['Ley de senos', 'learn', [
        T('Cada lado con su ángulo', 'En cualquier triángulo, un lado dividido para el seno del ángulo de **enfrente** da siempre lo mismo.', { fig: { k: 'geo', w: 320, h: 190, p: [[[30, 155], [290, 155], [200, 30]]], t: [[72, 148, 'A'], [252, 148, 'B'], [200, 64, 'C'], [162, 182, 'c'], [262, 90, 'a'], [100, 86, 'b']] }, steps: ['$frac(a)(sen A) = frac(b)(sen B)$', '$a = 8$, $A = 30°$, $B = 90°$', '$frac(8)(0.5) = 16$', '$b = 16 × sen(90°) = 16$'] }),
        w('$a = 5$ y $A = 30°$. ¿Cuánto vale $frac(a)(sen A)$?', 10, '$5 ÷ 0.5$.'),
        w('En ese triángulo $sen B = 0.8$. ¿Cuánto mide $b$?', 8, '$10 × 0.8 = 8$.'),
        G('Completa', 'a / sen A = b / ___', ['sen B'], ['sen A', 'cos B', 'B'], 'Cada lado va con el ángulo que tiene enfrente.'),
        Q('En un triángulo, el lado más largo está siempre frente…', ['al ángulo más grande', 'al ángulo más pequeño', 'al ángulo recto', 'a cualquier ángulo'], 'Mientras más se abre el ángulo, más largo es el lado de enfrente.')
      ]],
      ['Ley de cosenos', 'practice', [
        T('Pitágoras corregido', 'Si el ángulo no es de 90°, Pitágoras se pasa o le falta. La corrección es $−2ab · cos(C)$.', { steps: ['Lados 5 y 8 con 60° entre ellos', '$c^2 = 25 + 64 − 2 · 5 · 8 · 0.5$', '$c^2 = 89 − 40 = 49$', '$c = 7$'] }),
        w('Lados 3 y 8 con 60° entre ellos. ¿Cuánto mide el tercero?', 7, '$9 + 64 − 2 · 3 · 8 · 0.5 = 73 − 24 = 49$.'),
        Q('Si $C = 90°$, la ley de cosenos se convierte en…', ['el teorema de Pitágoras', 'la ley de senos', '$c = a + b$', 'cero'], '$cos(90°) = 0$ y la corrección desaparece.'),
        P([['conozco dos lados y el ángulo entre ellos', 'ley de cosenos'], ['conozco un lado, su ángulo de enfrente y otro ángulo', 'ley de senos'], ['hay un ángulo recto', 'Pitágoras']]),
        T('Área con seno', 'Si conoces dos lados y el ángulo entre ellos: $frac(1)(2) a b · sen(C)$.', { steps: ['Lados 6 y 10 con 30° entre ellos', '$frac(1)(2) · 6 · 10 · 0.5$', 'Área: $15$'] }),
        w('Lados 8 y 5 con 30° entre ellos. ¿Cuál es el área?', 10, '$frac(1)(2) · 8 · 5 · 0.5 = 10$.')
      ]]
    ]],
    ['identidades', 'Identidades', 'Igualdades que siempre se cumplen y simplifican todo.', [
      ['La principal', '$sen^2(x) + cos^2(x) = 1$'],
      ['Tangente', '$tan(x) = frac(sen(x))(cos(x))$'],
      ['Ángulo doble', '$sen(2x) = 2 sen(x) cos(x)$']
    ], [
      ['La identidad de Pitágoras', 'learn', [
        T('Pitágoras en el círculo', 'En el círculo de radio 1, los catetos son $cos(x)$ y $sen(x)$, y la hipotenusa es 1. Entonces siempre: $sen^2(x) + cos^2(x) = 1$.', { fig: { k: 'turn', start: 55 } }),
        w('Si $sen(x) = 0.6$ y $x$ es agudo, ¿cuánto vale $cos(x)$?', 0.8, '$1 − 0.36 = 0.64$ y su raíz es 0.8.'),
        w('¿Cuánto vale $sen^2(17°) + cos^2(17°)$?', 1, 'Da 1 con cualquier ángulo.'),
        T('La tangente sale de las otras dos', 'Opuesto entre adyacente es lo mismo que seno entre coseno.', { steps: ['$sen(x) = 0.6$, $cos(x) = 0.8$', '$tan(x) = frac(0.6)(0.8)$', '$0.75$'] }),
        Q('$1 − cos^2(x)$ es igual a…', ['$sen^2(x)$', '$sen(x)$', '$tan^2(x)$', '$1$'], 'Se despeja de la identidad principal.'),
        Q('Simplifica: $tan(x) · cos(x)$', ['$sen(x)$', '$cos(x)$', '1', '$frac(1)(sen(x))$'], 'El coseno se cancela: $frac(sen(x))(cos(x)) · cos(x)$.')
      ]],
      ['Ecuaciones con ángulos', 'practice', [
        T('Un seno, dos respuestas', 'A la altura 0.5 hay **dos** puntos en el círculo: uno a la derecha (30°) y otro a la izquierda (150°).', { fig: { k: 'turn', start: 30 } }),
        w('$sen(x) = 0.5$. Una solución es 30°. ¿Cuál es la otra antes de completar la vuelta?', 150, 'El espejo: $180 − 30 = 150$.'),
        w('$cos(x) = 1$. ¿Cuál es la solución entre 0° y 359°?', 0, 'El punto más a la derecha.'),
        w('Resuelve entre 0° y 90°: $2 cos(x) = 1$', 60, '$cos(x) = 0.5$.'),
        T('Ángulo doble', '$sen(2x)$ **no** es $2 sen(x)$. La identidad correcta es $2 sen(x) cos(x)$.', { steps: ['$sen(60°) = sen(2 · 30°)$', '$2 · frac(1)(2) · frac(sqrt(3))(2)$', '$frac(sqrt(3))(2)$ ✓'] }),
        w('Si $sen(x) = 0.6$ y $cos(x) = 0.8$, ¿cuánto vale $sen(2x)$?', 0.96, '$2 · 0.6 · 0.8$.'),
        M('¿Cuáles se cumplen siempre?', ['$sen^2(x) + cos^2(x) = 1$', '$sen(2x) = 2 sen(x) cos(x)$'], ['$sen(x) + cos(x) = 1$', '$sen(2x) = 2 sen(x)$'], 'Prueba con 90°: $sen(180°) = 0$, pero $2 sen(90°) = 2$.')
      ]]
    ]]
  ]
});
