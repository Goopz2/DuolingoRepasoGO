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
    'teorema fundamental': ['Dice que derivar e integrar son operaciones contrarias.', '$∫_a^b f(x)dx = F(b) − F(a)$']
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
    ]]
  ]
});
