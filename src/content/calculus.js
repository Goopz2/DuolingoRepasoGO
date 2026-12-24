import { G, M, N, O, P, Q, T, V, W, build } from './kit.js';

const num = { numeric: true };

export const calculus = build({
  glossary: {
    'límite|límites': ['El valor al que se acerca una función cuando $x$ se acerca a un punto, aunque nunca llegue.', 'Cerca de 1, $x + 1$ se acerca a 2.'],
    'continua|continuo': ['Se puede dibujar sin levantar el lápiz: no tiene huecos ni saltos.', 'Cualquier polinomio, como $x^2 + 3x$.'],
    'indeterminada|indeterminado': ['Una forma como $frac(0)(0)$ que todavía no dice el resultado. Hay que simplificar.', '$frac(x^2 − 9)(x − 3)$ en $x = 3$.'],
    'derivada|derivadas': ['La rapidez con la que cambia una función en un instante. En la gráfica, la pendiente de la tangente.', 'La derivada de la posición es la velocidad.'],
    'derivar': ['Calcular la derivada de una función.', 'Derivar $x^2$ da $2x$.'],
    'tangente': ['La recta que roza la curva en un punto y lleva su misma dirección.', 'Como una regla apoyada sobre una pelota.'],
    'pendiente': ['Cuánto sube una recta por cada paso a la derecha.', 'Pendiente 3: avanzas 1 y subes 3.'],
    'constante|constantes': ['Un número fijo, que no cambia cuando cambia $x$.', 'La derivada de 7 es 0: no cambia.'],
    'función compuesta|compuesta': ['Una función metida dentro de otra.', 'En $(3x + 1)^5$ hay una potencia por fuera y $3x + 1$ por dentro.'],
    'punto crítico|puntos críticos': ['Donde la derivada vale cero o no existe. Ahí puede haber un máximo o un mínimo.', 'En $x^2$ está en $x = 0$.'],
    'máximo': ['El punto más alto de la curva en una zona.', 'La cima de una montaña rusa.'],
    'mínimo': ['El punto más bajo de la curva en una zona.', 'El fondo de un valle.'],
    'optimizar|optimización': ['Encontrar el mejor valor posible: más ganancia, menos material, menos tiempo.', 'La lata que gasta menos metal.'],
    'integral|integrales': ['Una suma de infinitas partes muy pequeñas. Sirve para calcular áreas y totales.', 'Sumar la velocidad en cada instante da la distancia.'],
    'primitiva|antiderivada': ['Una función cuya derivada es la que tienes.', '$x^2$ es una primitiva de $2x$.'],
    'teorema fundamental': ['Dice que derivar e integrar son operaciones contrarias.', '$∫_a^b f(x)dx = F(b) − F(a)$'],
    'asíntota|asíntotas': ['Una recta a la que la curva se acerca cada vez más.', 'El eje horizontal, para $frac(1)(x)$.'],
    'inflexión': ['El punto donde la curva cambia de forma de taza a forma de montaña, o al revés.', 'En $x^3$ está en $x = 0$.'],
    'converge': ['Una suma infinita que se acerca a un número fijo.', '$1 + frac(1)(2) + frac(1)(4) + … = 2$'],
    'diverge': ['Una suma infinita que no se acerca a ningún número.', '$1 + 1 + 1 + …$']
  },
  units: [
    ['limites', 'Límites', 'Acercarse sin llegar: la idea que hace posible el cálculo.', [
      ['La idea', 'El límite mira a dónde va la función, no cuánto vale justo ahí.'],
      ['Reemplazo directo', 'Si la función es continua en el punto, basta con reemplazar.'],
      ['Cero sobre cero', 'Es una señal para factorizar y simplificar antes de reemplazar.']
    ], [
      ['Acercarse', 'learn', [
        T('¿A dónde va?', 'Esta función tiene un hueco en $x = 1$: ahí no existe. Pero si te acercas por los dos lados, la altura se acerca a 2. Ese 2 es el límite.', { plot: { fn: 'hueco', hole: 1, start: -2, min: -3, max: 3 } }),
        Q('En la gráfica anterior, $f(1)$ no existe. ¿Y el límite cuando $x → 1$?', ['Sí existe y vale 2', 'Tampoco existe', 'Vale 0', 'Vale 1'], 'El límite no necesita que la función exista en ese punto.'),
        T('El caso fácil', 'Si la función es continua, el límite es simplemente el valor: reemplaza.', { steps: ['$lím_{x→2} (x^2 + 3x)$', 'Reemplaza: $2^2 + 3 · 2$', 'Resultado: $10$'] }),
        N('limite', 3),
        Q('Si por la izquierda la función va a 3 y por la derecha va a 5, el límite…', ['no existe', 'es 4', 'es 3', 'es 8'], 'Los dos lados tienen que llegar al mismo valor.')
      ]],
      ['Cero sobre cero', 'practice', [
        T('0/0 es una pista', '$frac(0)(0)$ es una forma indeterminada: no significa que no haya respuesta, sino que hay algo que simplificar.', { steps: ['$lím_{x→3} frac(x^2 − 9)(x − 3)$ da $frac(0)(0)$', 'Factoriza: $frac((x − 3)(x + 3))(x − 3)$', 'Simplifica: $x + 3$', 'Ahora reemplaza: $6$'] }),
        N('limiteFactor', 2),
        O('Ordena los pasos ante un $frac(0)(0)$', ['Reemplazar y ver $frac(0)(0)$', 'Factorizar arriba y abajo', 'Cancelar el factor repetido', 'Reemplazar otra vez'], 'Puedes cancelar porque $x$ se acerca al punto, pero no es igual a él.'),
        T('Hasta el infinito', 'Cuando $x$ crece sin parar, mandan las potencias más grandes. Lo demás casi no pesa.', { steps: ['$lím_{x→∞} frac(6x^2 + x)(2x^2 − 5)$', 'Mira solo las potencias mayores: $frac(6x^2)(2x^2)$', 'Resultado: $3$'] }),
        W('Calcula: $lím_{x→∞} frac(10x^3 − x)(5x^3 + 8)$', 2, 'Las potencias mayores: $frac(10)(5) = 2$.', num),
        W('Calcula: $lím_{x→∞} frac(1)(x)$', 0, 'Repartes 1 entre cada vez más: se acerca a cero.', num)
      ]]
    ]],
    ['continuidad', 'Continuidad y asíntotas', 'Dónde se rompe una función y a dónde va en los extremos.', [
      ['Límites laterales', 'Uno por la izquierda y otro por la derecha. Si no coinciden, no hay límite.'],
      ['Continua en un punto', 'Existe ahí, tiene límite y los dos valen lo mismo.'],
      ['Asíntota', 'Una recta a la que la curva se acerca sin tocarla en el infinito.']
    ], [
      ['Huecos, saltos y paredes', 'learn', [
        T('Tres formas de romperse', 'Una función puede tener un **hueco** (falta un punto), un **salto** (los lados llegan a alturas distintas) o una **pared** (se va al infinito).', { plot: { fn: 'hueco', hole: 1, start: -1, min: -3, max: 3 } }),
        P([['falta solo un punto', 'hueco'], ['un estacionamiento que cobra por hora completa', 'salto'], ['$frac(1)(x)$ cerca de 0', 'pared']]),
        T('Mirar por cada lado', 'El límite existe solo si por la izquierda y por la derecha llegas al mismo sitio.', { steps: ['$f(x) = x + 1$ si $x < 2$; $f(x) = 5$ si $x ≥ 2$', 'Por la izquierda: $2 + 1 = 3$', 'Por la derecha: 5', 'No coinciden: no hay límite'] }),
        W('$f(x) = x^2$ si $x < 3$, y $f(x) = 2x + k$ si $x ≥ 3$. ¿Qué $k$ la hace continua?', 3, 'Los dos lados deben coincidir: $9 = 6 + k$.', num),
        Q('Una función continua vale −2 en $x = 0$ y 3 en $x = 1$. En medio…', ['vale 0 en algún punto', 'nunca vale 0', 'tiene un salto', 'es una recta'], 'Para pasar de negativo a positivo sin levantar el lápiz tiene que cruzar el cero.')
      ]],
      ['En los extremos', 'practice', [
        T('Asíntotas', '$frac(1)(x − 2)$ tiene una pared en $x = 2$, donde se divide para cero. Y cuando $x$ crece mucho, se pega al 0: esa es su asíntota horizontal.'),
        Q('¿Dónde está la asíntota vertical de $frac(3)(x + 5)$?', ['$x = −5$', '$x = 5$', '$x = 3$', '$x = 0$'], 'Donde el denominador vale cero.'),
        W('¿A qué altura está la asíntota horizontal de $frac(8x + 1)(2x − 3)$?', 4, 'Mandan las x: $frac(8)(2)$.', num),
        T('Un límite famoso', '$lím_{x→0} frac(sen(x))(x) = 1$. Cerca del cero, el seno y el ángulo (en radianes) son casi iguales. Sin este límite no habría derivada del seno.'),
        W('Calcula: $lím_{x→0} frac(sen(3x))(x)$', 3, 'Multiplica y divide por 3: $3 · frac(sen(3x))(3x)$.', num),
        Q('$lím_{x→∞} (1 + frac(1)(x))^x$ es el número…', ['$e$, cerca de 2.718', '1', 'infinito', 'π'], 'Es el número del crecimiento continuo.')
      ]]
    ]],
    ['derivada', 'La idea de derivada', 'Rapidez de cambio en un instante.', [
      ['Qué mide', 'La derivada mide qué tan rápido cambia algo justo ahora.'],
      ['En la gráfica', 'Es la pendiente de la tangente: positiva si sube, negativa si baja, cero si está plana.'],
      ['Definición', "$f'(x) = lím_{h→0} frac(f(x + h) − f(x))(h)$: la pendiente entre dos puntos que se juntan."]
    ], [
      ['La recta que roza', 'learn', [
        T('La pendiente de una curva', 'Una curva cambia de inclinación en cada punto. La tangente muestra la inclinación justo donde estás. Su pendiente es la derivada.', { plot: { fn: 'parabola', mode: 'tangent', start: 2, min: -3, max: 3 } }),
        V('Busca el punto donde la pendiente es **cero**.', { fn: 'valle', mode: 'tangent', goal: 1, start: -0.5, min: -1.5, max: 3.5 }, 'En el fondo del valle la tangente queda horizontal.'),
        V('En $f(x) = frac(x^2)(2) − 2$, busca dónde la pendiente es **2**.', { fn: 'parabola', mode: 'tangent', goal: 2, start: -1, min: -3, max: 3 }, 'La derivada es $x$, así que la pendiente vale 2 cuando $x = 2$.'),
        Q('Si la derivada es negativa en un punto, ahí la función…', ['está bajando', 'está subiendo', 'vale menos que cero', 'tiene un hueco'], 'La derivada habla de dirección, no de altura.'),
        P([['Posición', 'dónde estás'], ['Velocidad', 'derivada de la posición'], ['Aceleración', 'derivada de la velocidad']]),
        Q('La derivada de la posición de un auto vale 0 en un instante. ¿Qué ocurre?', ['Está detenido', 'Va muy rápido', 'Está en el kilómetro 0', 'Está acelerando'], 'Posición que no cambia: velocidad cero.')
      ]],
      ['De dónde sale', 'practice', [
        T('Juntar dos puntos', 'Con dos puntos calculas una pendiente. Ahora acércalos hasta que casi sean uno: eso es la derivada.', { steps: ['$f(x) = x^2$', '$frac((x + h)^2 − x^2)(h)$', '$frac(2xh + h^2)(h) = 2x + h$', "Cuando $h → 0$: $f'(x) = 2x$"] }),
        O('Ordena la deducción de la derivada', ['Tomar dos puntos separados por h', 'Calcular la pendiente entre ellos', 'Simplificar la h', 'Hacer que h se acerque a 0'], 'Es un límite: por eso se estudian primero.'),
        Q('En la definición, ¿qué representa $h$?', ['La distancia entre los dos puntos', 'La altura máxima', 'La derivada', 'El tiempo total'], 'Al hacerla casi cero, los puntos se juntan.'),
        W("Si $f'(x) = 2x$, ¿cuál es la pendiente de $x^2$ en $x = 5$?", 10, '$2 · 5 = 10$.', num),
        Q('¿Cuál es la derivada de la recta $y = 4x + 1$?', ['$4$', '$1$', '$4x$', '$0$'], 'Una recta tiene la misma pendiente en todos sus puntos.')
      ]]
    ]],
    ['reglas', 'Reglas de derivación', 'Deriva rápido sin usar límites cada vez.', [
      ['Potencia', "Baja el exponente y réstale uno: $(x^n)' = n x^{n−1}$."],
      ['Constante', 'La derivada de un número solo es 0.'],
      ['Producto', "$(fg)' = f'g + fg'$"],
      ['Cadena', 'Deriva lo de fuera sin tocar lo de dentro, y multiplica por la derivada de lo de dentro.']
    ], [
      ['Regla de la potencia', 'learn', [
        T('Baja y resta', 'El exponente baja a multiplicar y luego pierde 1. Las constantes sueltas desaparecen.', { steps: ['$f(x) = 5x^3 + 7$', 'Baja el 3 a multiplicar: $5 · 3 = 15$', 'Réstale 1 al exponente: $15x^2$', "El 7 nunca cambia, su derivada es 0: $f'(x) = 15x^2$"] }),
        N('derivada', 3),
        Q('Deriva $x^3 − 4x + 9$', ['$3x^2 − 4$', '$3x^2 − 4x$', '$x^2 − 4$', '$3x^2 + 5$'], 'Parte por parte: $3x^2$, $−4$ y $0$.'),
        N('derivadaPunto', 2)
      ]],
      ['Producto y cadena', 'practice', [
        T('Funciones dentro de funciones', 'En una función compuesta derivas por capas, como una cebolla: primero la de fuera, luego multiplicas por la derivada de la de dentro.', { steps: ['$(3x + 1)^4$', 'Por fuera: $4(3x + 1)^3$', 'Por dentro, $3x + 1$ se deriva y da $3$', 'Multiplica: $12(3x + 1)^3$'] }),
        N('cadena', 2),
        T('La regla del producto', 'La derivada de un producto **no** es el producto de las derivadas. Se turnan: una se deriva mientras la otra espera.', { steps: ['$x^2 · sen(x)$', 'Deriva la primera: $2x · sen(x)$', 'Deriva la segunda: $x^2 · cos(x)$', 'Suma: $2x · sen(x) + x^2 · cos(x)$'] }),
        Q('Deriva $x · e^x$', ['$e^x + x e^x$', '$e^x$', '$x e^x$', '$x e^{x−1}$'], '$1 · e^x + x · e^x$, porque $e^x$ es su propia derivada.'),
        P([['$sen(x)$', '$cos(x)$'], ['$cos(x)$', '$−sen(x)$'], ['$e^x$', '$e^x$'], ['$ln(x)$', '$frac(1)(x)$']], 'Une cada función con su derivada'),
        Q('Deriva $sen(5x)$', ['$5 cos(5x)$', '$cos(5x)$', '$−5 cos(5x)$', '$5 sen(x)$'], 'Fuera: $cos(5x)$. Dentro: 5.')
      ]]
    ]],
    ['masreglas', 'Más reglas para derivar', 'Cocientes, funciones escondidas y logaritmos.', [
      ['Cociente', "$(frac(f)(g))' = frac(f'g − fg')(g^2)$"],
      ['Implícita', "Deriva los dos lados. Cada vez que derives una $y$, agrega $y'$."],
      ["L'Hôpital", 'Ante $frac(0)(0)$ deriva arriba y abajo por separado.']
    ], [
      ['Cociente e implícita', 'learn', [
        T('La regla del cociente', 'Baja por derivada de arriba, menos arriba por derivada de la de abajo, sobre la de abajo al cuadrado. El orden importa por la resta.', { steps: ['$frac(x^2)(x + 1)$', '$frac(2x(x + 1) − x^2 · 1)((x + 1)^2)$', '$frac(x^2 + 2x)((x + 1)^2)$'] }),
        Q('Deriva $frac(1)(x)$', ['$−frac(1)(x^2)$', '$frac(1)(x^2)$', '1', '$ln(x)$'], 'También sale con potencias: $x^{−1}$ da $−x^{−2}$.'),
        Q('La derivada de $tan(x) = frac(sen(x))(cos(x))$ es…', ['$frac(1)(cos^2(x))$', '$frac(cos(x))(sen(x))$', '$−frac(1)(sen^2(x))$', '$1$'], 'Arriba queda $cos^2(x) + sen^2(x) = 1$.'),
        T('Cuando la y está mezclada', "En $x^2 + y^2 = 25$ la y no está despejada. Deriva todo; la y también cambia con la x, por eso aparece $y'$.", { steps: ["$2x + 2y · y' = 0$", "$y' = −frac(x)(y)$", "En $(3, 4)$: $y' = −frac(3)(4)$"] }),
        W("En $x^2 + y^2 = 100$, ¿cuál es la pendiente en $(6, 8)$?", '-0.75', "$y' = −frac(6)(8)$.", num)
      ]],
      ['Derivar para otras cosas', 'practice', [
        N('segunda', 2),
        T("La regla de L'Hôpital", 'Si reemplazar da $frac(0)(0)$ o $frac(∞)(∞)$, deriva arriba y abajo **por separado** e inténtalo otra vez.', { steps: ['$lím_{x→0} frac(e^x − 1)(x)$ da $frac(0)(0)$', 'Deriva arriba: $e^x$. Abajo: 1', 'Reemplaza: $frac(1)(1) = 1$'] }),
        W("Usa L'Hôpital: $lím_{x→1} frac(x^5 − 1)(x − 1)$", 5, 'Arriba $5x^4$, abajo 1.', num),
        T('Cosas que cambian juntas', 'Un globo se infla: crece el radio y con él el volumen. Si relacionas las dos cantidades y derivas respecto al tiempo, una rapidez te da la otra.', { steps: ['Cuadrado de lado $L$: $A = L^2$', "$A' = 2L · L'$", 'Lado 5, creciendo 3 cm por segundo', '$2 · 5 · 3 = 30$ cm² por segundo'] }),
        W('Un cuadrado de lado 10 crece 2 cm por segundo. ¿A qué ritmo crece su área?', 40, '$2 · 10 · 2$.', num),
        Q('La derivada de $ln(3x)$ es…', ['$frac(1)(x)$', '$frac(1)(3x)$', '$frac(3)(x)$', '$3 ln(x)$'], 'Cadena: $frac(1)(3x) · 3$.')
      ]]
    ]],
    ['aplicar', 'Usar la derivada', 'Máximos, mínimos y problemas reales.', [
      ['Puntos críticos', 'Iguala la derivada a cero y resuelve.'],
      ['Máximo o mínimo', 'Si la derivada pasa de positiva a negativa es un máximo; al revés, un mínimo.'],
      ['Segunda derivada', 'Positiva: la curva se abre como taza (mínimo). Negativa: como montaña (máximo).']
    ], [
      ['Cimas y valles', 'learn', [
        T('En la cima no subes ni bajas', 'En un máximo o un mínimo suave la tangente es horizontal: la derivada es cero. Mueve el punto y encuentra los dos.', { plot: { fn: 'cubica', mode: 'tangent', start: 0, min: -2.4, max: 2.4 } }),
        V('Lleva el punto a la **cima** de la curva.', { fn: 'cerro', mode: 'tangent', goal: 2, start: 0, min: -1, max: 4 }, 'Antes sube, después baja: pendiente cero en la cima.'),
        G('Completa el método', 'Para hallar una cima: ___ la función, igualar a ___ y resolver para ___', ['derivar', 'cero', 'x'], ['integrar', 'uno', 'C'], 'Ese es el corazón de la optimización.'),
        N('optimizar', 2),
        Q('La segunda derivada es positiva en un punto crítico. ¿Qué hay ahí?', ['Un mínimo', 'Un máximo', 'Un hueco', 'Una recta'], 'Curva con forma de taza: el punto está en el fondo.')
      ]],
      ['Problemas reales', 'practice', [
        T('Optimizar en 4 pasos', 'Escribe lo que quieres mejorar en función de una sola letra y deriva.', { steps: ['Tienes 20 m de cerca para un corral rectangular. ¿Qué medidas dan más área?', 'Si un lado es $x$, el otro es $10 − x$', 'Área: $A = x(10 − x) = 10x − x^2$', 'Deriva e iguala a cero: $10 − 2x = 0$', '$x = 5$: un cuadrado de 5 por 5'] }),
        W('Con 40 m de cerca para un rectángulo, ¿cuánto mide el lado que da más área?', 10, "$A = 20x − x^2$, $A' = 20 − 2x = 0$, entonces $x = 10$.", num),
        W('La altura de una pelota es $h(t) = 20t − 5t^2$. ¿En qué segundo llega a lo más alto?', 2, "$h'(t) = 20 − 10t = 0$ da $t = 2$.", num),
        W('¿Qué altura tiene esa pelota en $t = 2$? Recuerda: $h(t) = 20t − 5t^2$', 20, '$20 · 2 − 5 · 4 = 20$ metros.', num),
        O('Ordena los pasos para optimizar', ['Escribir lo que quieres mejorar', 'Dejarlo con una sola variable', 'Derivar e igualar a cero', 'Comprobar si es máximo o mínimo'], 'El último paso se olvida mucho, y a veces sale justo lo contrario de lo que buscas.'),
        N('derivadaPunto', 1)
      ]]
    ]],
    ['estudio', 'Dibujar una función', 'Con dos derivadas sabes toda su forma.', [
      ['Primera derivada', 'Positiva: sube. Negativa: baja.'],
      ['Segunda derivada', 'Positiva: forma de taza. Negativa: forma de montaña.'],
      ['Punto de inflexión', 'Donde cambia de taza a montaña o al revés.']
    ], [
      ['Subir, bajar, doblarse', 'learn', [
        T('El mapa de signos', 'Divide el eje en los puntos críticos y prueba un número en cada tramo. El signo de la derivada dice si ahí sube o baja.', { plot: { fn: 'cubica', mode: 'tangent', start: -2, min: -2.4, max: 2.4 }, steps: ['$f(x) = frac(x^3)(3) − x$', "$f'(x) = x^2 − 1$: cero en −1 y 1", 'Antes de −1 sube, en medio baja, después de 1 sube'] }),
        Q('Esa función en $x = −1$ tiene…', ['un máximo local', 'un mínimo local', 'una pared', 'un salto'], 'Pasa de subir a bajar.'),
        V('Lleva el punto al **mínimo** local de esta curva.', { fn: 'cubica', mode: 'tangent', goal: 1, start: -2, min: -2.4, max: 2.4 }, 'En $x = 1$ deja de bajar y empieza a subir.'),
        T('Punto de inflexión', 'Es donde la curva cambia de doblarse hacia abajo a doblarse hacia arriba. Ahí la segunda derivada vale cero y cambia de signo.', { steps: ['$f(x) = x^3 − 6x^2$', "$f''(x) = 6x − 12$", 'Cero en $x = 2$'] }),
        W('¿En qué $x$ tiene su punto de inflexión $x^3 − 9x^2$?', 3, '$6x − 18 = 0$.', num)
      ]],
      ['El estudio completo', 'practice', [
        O('Ordena el estudio de una función', ['Dominio y cortes con los ejes', 'Asíntotas', 'Primera derivada: dónde sube y baja', 'Segunda derivada: cómo se dobla', 'Dibujar'], 'Con eso el dibujo sale casi solo.'),
        W('$f(x) = x^3 − 12x$. ¿En qué $x$ positivo hay un mínimo?', 2, "$f'(x) = 3x^2 − 12 = 0$ da 2 y −2. En 2, $f''(2) = 12$, positiva.", num),
        P([["$f' > 0$", 'sube'], ["$f' < 0$", 'baja'], ["$f'' > 0$", 'taza'], ["$f'' < 0$", 'montaña']]),
        Q('En un intervalo cerrado, ¿dónde puede estar el máximo absoluto?', ['En los puntos críticos o en los bordes', 'Solo en los puntos críticos', 'Solo en los bordes', 'Siempre en el centro'], 'Mucha gente olvida revisar los bordes.'),
        W('¿Cuál es el valor máximo de $x^2$ entre −1 y 3?', 9, 'Está en el borde $x = 3$, no en el punto crítico.', num),
        Q('La ganancia crece, pero cada vez más despacio. Entonces…', ["$f' > 0$ y $f'' < 0$", "$f' < 0$ y $f'' < 0$", "$f' > 0$ y $f'' > 0$", "$f' < 0$ y $f'' > 0$"], 'Sube, pero se va doblando hacia abajo.')
      ]]
    ]],
    ['integrales', 'Integrales', 'Sumar pedacitos para obtener el total.', [
      ['Área', 'La integral suma rectángulos cada vez más finos bajo la curva.'],
      ['Primitiva', 'Es derivar al revés: sube el exponente y divide para el nuevo.'],
      ['+ C', 'En la integral sin límites siempre falta un número desconocido.'],
      ['Teorema fundamental', '$∫_a^b f(x)dx = F(b) − F(a)$, donde $F$ es una primitiva.']
    ], [
      ['Sumar rectángulos', 'learn', [
        T('Área con rectángulos', 'Para medir el área bajo una curva, llénala de rectángulos. Con más rectángulos la suma se acerca al valor exacto: 8. Eso es una integral.', { plot: { fn: 'linea', mode: 'bars', start: 4, min: 2, max: 40, step: 1, from: 0, to: 4 } }),
        Q('¿Qué pasa si usas rectángulos más delgados?', ['La suma se acerca más al área real', 'La suma crece sin parar', 'Nada', 'La suma se vuelve cero'], 'El error que sobra en cada esquina se hace diminuto.'),
        V('El área bajo $y = x$ desde 0 debe ser **2**. ¿Hasta dónde llegas?', { fn: 'linea', mode: 'area', goal: 2, start: 0.5, min: 0, max: 4, from: 0, tol: 0.051 }, 'Es un triángulo: $frac(2 · 2)(2) = 2$.'),
        T('Derivar al revés', 'Buscar una primitiva es preguntar: ¿qué función, al derivarla, da esta? Sube el exponente y divide.', { steps: ['$∫ 6x^2 dx$', 'Sube el exponente: $x^3$', 'Divide para 3: $frac(6x^3)(3) = 2x^3$', 'Agrega la constante: $2x^3 + C$'] }),
        N('integral', 3)
      ]],
      ['Teorema fundamental', 'practice', [
        T('El puente', 'El teorema fundamental une todo: para sumar infinitos rectángulos basta con una primitiva y una resta.', { steps: ['$∫_1^3 2x dx$', 'Primitiva: $x^2$', 'Arriba menos abajo: $3^2 − 1^2$', 'Resultado: $8$'] }),
        N('integralDefinida', 2),
        W('Calcula: $∫_1^2 3x^2 dx$', 7, 'Primitiva $x^3$: $8 − 1 = 7$.', num),
        M('¿Qué se puede calcular con una integral?', ['La distancia a partir de la velocidad', 'El área bajo una curva'], ['La pendiente en un punto', 'La velocidad a partir de la posición'], 'Las otras dos son trabajo de la derivada.'),
        Q('¿Por qué se escribe $+ C$?', ['Porque al derivar se pierden los números sueltos', 'Porque C es el área', 'Por costumbre', 'Porque el área siempre es positiva'], '$x^2$, $x^2 + 5$ y $x^2 − 1$ tienen la misma derivada.'),
        W('Vas a $v(t) = 4t$ metros por segundo. ¿Cuántos metros recorres entre $t = 0$ y $t = 3$?', 18, '$∫_0^3 4t dt = 2 · 9 = 18$ metros.', num)
      ]]
    ]],
    ['tecnicas', 'Técnicas de integración', 'Qué hacer cuando la primitiva no salta a la vista.', [
      ['Sustitución', 'La regla de la cadena al revés: llama $u$ a lo de adentro.'],
      ['Por partes', '$∫ u dv = uv − ∫ v du$. Es la regla del producto al revés.'],
      ['Tabla básica', '$∫ cos(x) dx = sen(x)$, $∫ e^x dx = e^x$, $∫ frac(1)(x) dx = ln|x|$']
    ], [
      ['Sustitución', 'learn', [
        P([['$∫ cos(x) dx$', '$sen(x) + C$'], ['$∫ sen(x) dx$', '$−cos(x) + C$'], ['$∫ e^x dx$', '$e^x + C$'], ['$∫ frac(1)(x) dx$', '$ln|x| + C$']], 'Une cada integral con su primitiva'),
        T('Cambiarle el nombre a lo complicado', 'Si ves una función y, multiplicando, la derivada de lo de adentro, llámalo $u$. Todo se vuelve fácil.', { steps: ['$∫ 2x (x^2 + 1)^3 dx$', '$u = x^2 + 1$, entonces $du = 2x dx$', '$∫ u^3 du = frac(u^4)(4)$', '$frac((x^2 + 1)^4)(4) + C$'] }),
        Q('En $∫ 3x^2 · e^{x^3} dx$, ¿qué conviene llamar $u$?', ['$x^3$', '$3x^2$', '$e^x$', '$x$'], 'Su derivada, $3x^2$, ya está ahí multiplicando.'),
        Q('$∫ cos(5x) dx$ es igual a…', ['$frac(sen(5x))(5) + C$', '$5 sen(5x) + C$', '$sen(5x) + C$', '$−sen(5x) + C$'], 'Comprueba derivando: aparece un 5 que se cancela.'),
        W('Calcula: $∫_0^1 2x (x^2 + 1) dx$', 1.5, 'Con $u = x^2 + 1$ va de 1 a 2: $frac(4)(2) − frac(1)(2)$.', num)
      ]],
      ['Por partes', 'practice', [
        T('Pasar la derivada al otro', 'Sirve para productos como $x · e^x$. Deriva lo que se simplifica (la $x$) e integra lo otro.', { steps: ['$∫ x e^x dx$', '$u = x$, $dv = e^x dx$', '$du = dx$, $v = e^x$', '$x e^x − ∫ e^x dx = x e^x − e^x + C$'] }),
        Q('En $∫ x · cos(x) dx$, ¿qué eliges como $u$?', ['$x$', '$cos(x)$', '$dx$', '$sen(x)$'], 'Al derivar x queda 1, y todo se simplifica.'),
        P([['$∫ 2x e^{x^2} dx$', 'sustitución'], ['$∫ x sen(x) dx$', 'por partes'], ['$∫ 5x^4 dx$', 'directa']], 'Une cada integral con el camino más corto'),
        O('Antes de rendirte con una integral, prueba en este orden', ['¿Está en la tabla?', '¿Se puede simplificar?', '¿Sirve una sustitución?', '¿Es un producto para hacer por partes?'], 'De lo más barato a lo más largo.'),
        Q('¿Cómo compruebas una integral?', ['Derivando el resultado', 'Integrando otra vez', 'Dividiendo para x', 'No se puede'], 'Tiene que volver a salir la función del principio.')
      ]]
    ]],
    ['usarintegral', 'Usar la integral', 'Áreas entre curvas, volúmenes y promedios.', [
      ['Entre curvas', 'La de arriba menos la de abajo.'],
      ['Valor promedio', '$frac(1)(b − a) ∫_a^b f(x) dx$'],
      ['Volumen al girar', '$π ∫_a^b f(x)^2 dx$: una pila de discos.']
    ], [
      ['Áreas', 'learn', [
        T('Arriba menos abajo', 'Para el área entre dos curvas, halla dónde se cruzan e integra la diferencia.', { steps: ['Entre $y = x$ y $y = x^2$', 'Se cruzan en 0 y en 1', '$∫_0^1 (x − x^2) dx = frac(1)(2) − frac(1)(3)$', '$frac(1)(6)$'] }),
        N('areaEntre', 2),
        T('Bajo el eje, cuenta negativo', 'Si la curva está debajo del eje, la integral sale negativa. Para un área real, cambia el signo de ese pedazo.', { plot: { fn: 'recta', mode: 'area', start: 0.5, min: 0, max: 2.5, from: 0 } }),
        Q('$∫_0^{2π} sen(x) dx$ vale 0. ¿Por qué?', ['Lo de arriba y lo de abajo se cancelan', 'El seno siempre es 0', 'Está mal calculado', 'No tiene área'], 'Una loma arriba y otra igual abajo.'),
        W('Calcula el promedio de $f(x) = 2x$ entre 0 y 6.', 6, '$frac(1)(6) · 36 = 6$.', num)
      ]],
      ['Volúmenes y totales', 'practice', [
        T('Una pila de monedas', 'Gira una curva alrededor del eje y sale un cuerpo, como en un torno. Córtalo en rodajas: cada una es un disco de radio $f(x)$.', { steps: ['Gira $y = x$ entre 0 y 3: sale un cono', '$π ∫_0^3 x^2 dx$', '$π · frac(27)(3)$', '$9π$'] }),
        W('Giras $y = 2$ entre 0 y 5: un cilindro. Su volumen es… ¿cuántas veces π?', 20, '$∫_0^5 4 dx = 20$.', num),
        W('Una llave echa $6t$ litros por minuto. ¿Cuántos litros salen entre $t = 0$ y $t = 4$?', 48, '$3t^2$ de 0 a 4: $3 · 16$.', num),
        P([['integrar la velocidad', 'distancia'], ['integrar la aceleración', 'velocidad'], ['integrar un caudal', 'litros totales']]),
        W('Un resorte pide una fuerza de $10x$. ¿Cuánto trabajo cuesta estirarlo de 0 a 2?', 20, '$5x^2$ de 0 a 2.', num)
      ]]
    ]],
    ['series', 'Series y ecuaciones diferenciales', 'Funciones como polinomios infinitos y leyes de la naturaleza.', [
      ['Taylor', 'Una función suave se parece a un polinomio cerca de un punto.'],
      ['Converge', 'La suma infinita llega a un número fijo.'],
      ['Ecuación diferencial', "La incógnita es una función: $y' = ky$ da $y = Ce^{kx}$."]
    ], [
      ['Sumas infinitas', 'learn', [
        T('Infinitos sumandos, un número', '$1 + frac(1)(2) + frac(1)(4) + frac(1)(8) + …$ llega a 2: **converge**. En cambio $1 + 1 + 1 + …$ se va al infinito: **diverge**.'),
        W('¿Cuánto suma $1 + frac(1)(3) + frac(1)(9) + frac(1)(27) + …$?', 1.5, '$frac(1)(1 − frac(1)(3)) = frac(3)(2)$.', num),
        Q('Si los términos de una serie **no** se acercan a 0, la serie…', ['diverge', 'converge', 'vale 0', 'vale 1'], 'Seguirías sumando pedazos grandes para siempre.'),
        T('Polinomios que imitan', 'Una calculadora no sabe qué es el seno, pero sí sabe multiplicar y sumar. Usa un polinomio que lo imita: el de Taylor.', { steps: ['$sen(x) ≈ x − frac(x^3)(6)$', 'Con $x = 0.5$: $0.5 − 0.0208$', '$0.479$ (el exacto es 0.4794)'] }),
        P([['$e^x$', '$1 + x + frac(x^2)(2) + …$'], ['$cos(x)$', '$1 − frac(x^2)(2) + …$'], ['$frac(1)(1 − x)$', '$1 + x + x^2 + …$']], 'Une cada función con su serie'),
        W('Usa $e^x ≈ 1 + x + frac(x^2)(2)$ para calcular $e^{0.2}$', 1.22, '$1 + 0.2 + 0.02$.', num)
      ]],
      ['Ecuaciones diferenciales', 'practice', [
        T('Leyes escritas con derivadas', "«La población crece según cuántos son» se escribe $y' = ky$. La incógnita ya no es un número: es una **función**.", { steps: ["$y' = 3y$", '¿Qué función, al derivarla, da 3 veces ella misma?', '$y = Ce^{3x}$', 'C se decide con el valor inicial'] }),
        Q("¿Cuál cumple $y' = 2y$?", ['$e^{2x}$', '$x^2$', '$2x$', '$sen(2x)$'], 'Al derivar baja el 2: $2e^{2x}$.'),
        T('Separar variables', 'Pasa todo lo de $y$ a un lado y lo de $x$ al otro. Después integra los dos.', { steps: ['$frac(dy)(dx) = frac(x)(y)$', '$y dy = x dx$', '$frac(y^2)(2) = frac(x^2)(2) + C$'] }),
        W("$y' = 4x$ y $y(0) = 3$. ¿Cuánto vale $y(2)$?", 11, '$y = 2x^2 + 3$: $8 + 3$.', num),
        P([["$y' = ky$", 'población o interés'], ["$y'' = −9.8$", 'algo que cae'], ["$y'' = −ky$", 'un resorte que oscila']]),
        Q('El café se enfría rápido al inicio y después lento. ¿Por qué?', ['Se enfría según la diferencia con el ambiente', 'Se enfría siempre igual', 'Porque es negro', 'Porque pesa menos'], 'Es la ley de enfriamiento de Newton, otra ecuación diferencial.')
      ]]
    ]]
  ]
});
