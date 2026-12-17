import { G, M, N, O, P, Q, T, V, W, build } from './kit.js';

const num = { numeric: true };

export const algebra = build({
  glossary: {
    'variable|variables': ['Una letra que guarda el lugar de un número que no conoces o que puede cambiar.', 'En $3x = 12$, la variable es $x$ y vale 4.'],
    'coeficiente|coeficientes': ['El número que multiplica a la letra.', 'En $5x$ el coeficiente es 5. En $x$ es 1, aunque no se escriba.'],
    'ecuación|ecuaciones': ['Una igualdad con algo desconocido. Resolverla es hallar el valor que la hace cierta.', '$x + 2 = 9$ se cumple solo si $x = 7$.'],
    'denominador|denominadores': ['El número de abajo de una fracción: en cuántas partes iguales se dividió el entero.', 'En $frac(3)(4)$ es 4.'],
    'numerador|numeradores': ['El número de arriba de una fracción: cuántas partes tomas.', 'En $frac(3)(4)$ es 3.'],
    'exponente|exponentes': ['El número pequeño de arriba. Dice cuántas veces se multiplica la base.', '$2^3 = 2 · 2 · 2 = 8$'],
    'opuesto|opuestos': ['El mismo número con el signo contrario.', 'El opuesto de 6 es −6.'],
    'factorizar|factorización': ['Escribir una expresión como una multiplicación.', '$x^2 + 5x + 6 = (x + 2)(x + 3)$'],
    'distributiva': ['Multiplicar lo de afuera por cada parte de adentro del paréntesis.', '$3(x + 2) = 3x + 6$'],
    'raíz|raíces': ['El valor de $x$ que hace que la expresión valga cero. En la gráfica, donde toca el eje horizontal.', 'Las raíces de $x^2 − 4$ son 2 y −2.'],
    'discriminante': ['La parte $b^2 − 4ac$. Avisa cuántas soluciones reales hay antes de resolver.', 'Positivo: dos. Cero: una. Negativo: ninguna real.'],
    'función|funciones': ['Una regla que a cada entrada le da una sola salida.', '$f(x) = 2x$ convierte 3 en 6.'],
    'pendiente': ['Cuánto sube la recta por cada paso a la derecha.', 'Pendiente 2: avanzas 1 y subes 2.'],
    'logaritmo|logaritmos': ['Responde a qué exponente hay que elevar la base para llegar a un número.', '$log_2(8) = 3$ porque $2^3 = 8$'],
    'hipotenusa': ['El lado más largo de un triángulo rectángulo. Está frente al ángulo de 90°.', 'En un triángulo 3, 4, 5 es 5.'],
    'cateto|catetos': ['Cada uno de los dos lados que forman el ángulo recto.', 'En un triángulo 3, 4, 5 son 3 y 4.'],
    'seno': ['Cateto opuesto dividido para la hipotenusa.', '$sen(30°) = 0.5$'],
    'coseno': ['Cateto adyacente dividido para la hipotenusa.', '$cos(60°) = 0.5$'],
    'parábola': ['La curva en forma de U que dibuja una función con $x^2$.', 'El chorro de una fuente dibuja una.'],
    'vértice': ['El punto más bajo o más alto de una parábola.', 'En $x^2$ está en $(0, 0)$.']
  },
  units: [
    ['numeros', 'Números sin miedo', 'Signos, orden de las operaciones, fracciones y porcentajes.', [
      ['Restar un negativo', 'Restar es sumar el opuesto: $5 − (−3) = 5 + 3 = 8$.'],
      ['Orden de las operaciones', 'Paréntesis, potencias, multiplicación y división, y al final suma y resta.'],
      ['Sumar fracciones', 'Necesitas el mismo denominador. Multiplica cada fracción por lo que le falta.'],
      ['Porcentaje', '$p%$ de $n$ es $n · frac(p)(100)$. El 10% se saca corriendo la coma un lugar.']
    ], [
      ['Signos y orden', 'learn', [
        T('Restar es sumar el opuesto', 'Piensa en una deuda. Si te **quitan** una deuda de 3, es como si te **dieran** 3. El opuesto de −3 es 3.', { steps: ['$5 − (−3)$', 'Cambia la resta por suma y toma el opuesto: $5 + 3$', 'Resultado: $8$'] }),
        N('signos', 2),
        Q('¿Qué número es mayor?', ['$−2$', '$−9$', '$−15$', '$−7$'], 'Mientras más cerca del cero, mayor es el negativo: deber 2 es mejor que deber 15.'),
        T('¿Qué va primero?', 'Si cada persona resolviera en otro orden, saldrían respuestas distintas. Por eso hay un acuerdo: la multiplicación va antes que la suma.', { steps: ['$4 + 3 · 5$', 'Primero la multiplicación: $4 + 15$', 'Después la suma: $19$ (y no 35)'] }),
        N('jerarquia', 2),
        O('Ordena lo que se resuelve primero', ['Paréntesis', 'Potencias', 'Multiplicación y división', 'Suma y resta'], 'Así todos obtienen el mismo resultado.')
      ]],
      ['Fracciones y porcentajes', 'practice', [
        T('Pedazos del mismo tamaño', 'No puedes sumar tercios con cuartos: son pedazos distintos. Busca un **denominador** común.', { steps: ['$frac(1)(3) + frac(1)(4)$', 'Denominador común 12: $frac(4)(12) + frac(3)(12)$', 'Suma solo los numeradores: $frac(7)(12)$'] }),
        N('fracciones', 2),
        Q('¿Cuál es mayor?', ['$frac(3)(4)$', '$frac(2)(3)$', '$frac(1)(2)$', '$frac(3)(5)$'], 'En decimales: 0.75, 0.67, 0.5 y 0.6.'),
        P([['$frac(1)(2)$', '50%'], ['$frac(1)(4)$', '25%'], ['$frac(3)(4)$', '75%'], ['$frac(1)(5)$', '20%']], 'Une cada fracción con su porcentaje'),
        N('porcentaje', 2),
        W('Una camiseta de 40 dólares tiene 25% de descuento. ¿Cuánto pagas?', 30, 'El 25% de 40 es 10. Pagas $40 − 10 = 30$.', num)
      ]]
    ]],
    ['ecuaciones', 'Ecuaciones', 'Encuentra lo desconocido manteniendo el equilibrio.', [
      ['La balanza', 'Lo que haces a un lado lo haces al otro. Así la igualdad sigue siendo cierta.'],
      ['Despejar', 'Deshaz las operaciones al revés: primero quita lo que suma o resta, luego lo que multiplica.'],
      ['Comprobar', 'Cambia la letra por tu respuesta. Si los dos lados dan lo mismo, está bien.']
    ], [
      ['La balanza', 'learn', [
        T('Una ecuación es una balanza', 'Los dos lados de una ecuación pesan lo mismo. Si quitas 4 de un lado, quitas 4 del otro y sigue en equilibrio. La variable es la caja cerrada.', { steps: ['$3x + 4 = 19$', 'Quita 4 a cada lado: $3x = 15$', 'Divide cada lado para 3: $x = 5$', 'Comprueba: $3 · 5 + 4 = 19$ ✓'] }),
        O('Ordena los pasos para resolver $2x − 6 = 10$', ['Sumar 6 a ambos lados', 'Queda $2x = 16$', 'Dividir ambos lados para 2', 'Queda $x = 8$'], 'Se deshace primero la resta y al final la multiplicación.'),
        N('lineal', 3),
        Q('En $7x − 2 = 12$, ¿qué número es el coeficiente de $x$?', ['7', '−2', '12', '2'], 'Es el número que multiplica a la letra.'),
        W('Pienso un número, lo duplico y le sumo 5. Me da 21. ¿Qué número es?', 8, '$2x + 5 = 21$, entonces $2x = 16$ y $x = 8$.', num)
      ]],
      ['Equis en los dos lados', 'practice', [
        T('Junta las x', 'Si hay x a ambos lados, pasa la menor al otro lado restando.', { steps: ['$5x − 3 = 2x + 9$', 'Resta $2x$ a cada lado: $3x − 3 = 9$', 'Suma 3: $3x = 12$', 'Divide para 3: $x = 4$'] }),
        N('lineal2', 2),
        T('Abre los paréntesis', 'La propiedad distributiva reparte lo de afuera a **cada** parte de adentro. El error típico es repartirlo solo a la primera.', { steps: ['$3(x − 2) = 12$', 'Reparte el 3: $3x − 6 = 12$', 'Suma 6 y divide: $x = 6$'] }),
        Q('$−2(x − 5)$ es igual a…', ['$−2x + 10$', '$−2x − 10$', '$−2x − 5$', '$2x + 10$'], 'Menos por menos da más: $−2 · (−5) = 10$.'),
        W('Resuelve: $4(x + 1) = 28$', 6, '$x + 1 = 7$, entonces $x = 6$.', num),
        N('lineal2', 1)
      ]]
    ]],
    ['potencias', 'Potencias y factorización', 'Reglas de exponentes y cómo desarmar una cuadrática.', [
      ['Multiplicar', 'Con la misma base, los exponentes se suman: $x^2 · x^3 = x^5$.'],
      ['Potencia de potencia', 'Los exponentes se multiplican: $(x^2)^3 = x^6$.'],
      ['Factorizar', 'En $x^2 + bx + c$ busca dos números que sumen $b$ y multiplicados den $c$.'],
      ['Producto cero', 'Si una multiplicación da cero, alguno de sus factores es cero.']
    ], [
      ['Exponentes', 'learn', [
        T('Cuenta las equis', 'Un exponente solo cuenta repeticiones. Escríbelas y la regla aparece sola.', { steps: ['$x^2 · x^3$', '$(x · x) · (x · x · x)$', 'Son 5 equis: $x^5$. Los exponentes se suman.'] }),
        N('potencias', 3),
        Q('¿Cuánto vale $7^0$?', ['1', '0', '7', 'No existe'], '$frac(7^2)(7^2) = 7^0$, y algo dividido para sí mismo da 1.'),
        Q('$2^{−3}$ es igual a…', ['$frac(1)(8)$', '$−8$', '$−6$', '$frac(1)(6)$'], 'El exponente negativo manda la potencia abajo: $frac(1)(2^3)$.'),
        P([['$x^2 · x^4$', '$x^6$'], ['$(x^4)^2$', '$x^8$'], ['$frac(x^7)(x^2)$', '$x^5$'], ['$x^0$', '1']])
      ]],
      ['Desarmar cuadráticas', 'practice', [
        T('Dos números misteriosos', 'Para factorizar $x^2 + 7x + 12$ busca dos números que **sumen 7** y **multiplicados den 12**.', { steps: ['Parejas que dan 12: 1 y 12, 2 y 6, 3 y 4', '¿Cuál suma 7? 3 y 4', '$x^2 + 7x + 12 = (x + 3)(x + 4)$'] }),
        G('Factoriza', '$x^2 + 8x + 15 =$ (x + ___)(x + ___)', ['3', '5'], ['8', '15', '2'], '3 + 5 = 8 y 3 · 5 = 15.', { either: true }),
        Q('Factoriza $x^2 − x − 6$', ['$(x − 3)(x + 2)$', '$(x + 3)(x − 2)$', '$(x − 6)(x + 1)$', '$(x − 3)(x − 2)$'], '−3 + 2 = −1 y −3 · 2 = −6.'),
        Q('$x^2 − 25$ es igual a…', ['$(x − 5)(x + 5)$', '$(x − 5)^2$', '$(x + 5)^2$', '$(x − 25)(x + 1)$'], 'Diferencia de cuadrados: $a^2 − b^2 = (a − b)(a + b)$.'),
        N('raices', 3)
      ]]
    ]],
    ['funciones', 'Funciones y gráficas', 'Máquinas de entrada y salida, rectas y parábolas.', [
      ['Función', 'Cada entrada tiene una sola salida. $f(3)$ significa: mete un 3.'],
      ['Recta', 'En $y = mx + b$, $m$ es la pendiente y $b$ la altura donde corta el eje vertical.'],
      ['Parábola', 'Sus raíces son los cortes con el eje horizontal y su vértice es el extremo.'],
      ['Fórmula general', '$x = frac(−b ± sqrt(b^2 − 4ac))(2a)$ sirve para cualquier cuadrática.']
    ], [
      ['Rectas', 'learn', [
        T('Una máquina de números', 'Una función recibe un número y devuelve otro. $f(x) = 2x − 1$ dice: duplica y quita 1. Mueve el punto y mira cómo la altura es la salida.', { plot: { fn: 'recta', start: 1, min: -1.5, max: 2.5 } }),
        N('evaluar', 2),
        V('Esta es $f(x) = 2x − 1$. Lleva el punto a donde $f(x) = 3$.', { fn: 'recta', goal: 2, start: -1, min: -1.5, max: 2.5 }, '$2 · 2 − 1 = 3$.'),
        T('La pendiente', 'Dice cuánto subes por cada paso a la derecha. En $y = mx + b$ es el número que acompaña a la x.', { steps: ['Puntos $(1, 2)$ y $(3, 8)$', 'Subes $8 − 2 = 6$, avanzas $3 − 1 = 2$', 'Pendiente: $frac(6)(2) = 3$'] }),
        N('pendiente', 2),
        Q('¿Qué recta baja de izquierda a derecha?', ['$y = −2x + 5$', '$y = 2x − 5$', '$y = 5$', '$y = x$'], 'Pendiente negativa: por cada paso a la derecha, baja.')
      ]],
      ['Parábolas', 'practice', [
        T('La curva de x²', 'Una parábola tiene un vértice y, si cruza el eje, dos raíces. Busca dónde la altura es cero.', { plot: { fn: 'parabola', start: -3, min: -3.5, max: 3.5 } }),
        V('Lleva el punto a la raíz **positiva** de $f(x) = frac(x^2)(2) − 2$.', { fn: 'parabola', goal: 2, start: -1, min: -3.5, max: 3.5 }, '$frac(4)(2) − 2 = 0$.'),
        V('Lleva el punto al vértice de $f(x) = (x − 1)^2 − 3$.', { fn: 'valle', goal: 1, start: 3, min: -1.5, max: 3.5 }, 'El cuadrado vale cero cuando $x = 1$: ahí está lo más bajo.'),
        Q('Si el discriminante $b^2 − 4ac$ es negativo, la parábola…', ['no toca el eje horizontal', 'lo toca una vez', 'lo cruza dos veces', 'es una recta'], 'No hay raíz cuadrada real de un negativo, así que no hay cortes.'),
        W('¿Cuánto vale el discriminante de $x^2 + 2x − 3 = 0$?', 16, '$2^2 − 4 · 1 · (−3) = 4 + 12 = 16$. Habrá dos soluciones.', num),
        N('raices', 1)
      ]]
    ]],
    ['trigo', 'Triángulos y logaritmos', 'Las herramientas que vas a necesitar en cálculo.', [
      ['Pitágoras', '$a^2 + b^2 = c^2$, con $c$ la hipotenusa. Solo en triángulos rectángulos.'],
      ['Seno y coseno', 'Seno es opuesto entre hipotenusa. Coseno es adyacente entre hipotenusa.'],
      ['Logaritmo', '$log_b(n)$ pregunta: ¿a qué exponente elevo $b$ para llegar a $n$?']
    ], [
      ['Triángulos', 'learn', [
        T('El triángulo rectángulo', 'Los catetos forman el ángulo recto y la hipotenusa está enfrente. Se cumple $a^2 + b^2 = c^2$.', { steps: ['Catetos 3 y 4', '$3^2 + 4^2 = 9 + 16 = 25$', 'Hipotenusa: $sqrt(25) = 5$'] }),
        W('Catetos de 6 y 8. ¿Cuánto mide la hipotenusa?', 10, '$36 + 64 = 100$ y $sqrt(100) = 10$.', num),
        W('Hipotenusa 13 y un cateto 5. ¿Cuánto mide el otro?', 12, '$169 − 25 = 144$ y $sqrt(144) = 12$.', num),
        T('Seno y coseno', 'Comparan lados. El seno usa el cateto que está **enfrente** del ángulo y el coseno el que está **pegado**. Los dos se dividen para la hipotenusa.'),
        Q('Opuesto 3, adyacente 4, hipotenusa 5. ¿Cuánto vale el seno?', ['$frac(3)(5)$', '$frac(4)(5)$', '$frac(3)(4)$', '$frac(5)(3)$'], 'Opuesto entre hipotenusa.'),
        P([['seno', 'opuesto ÷ hipotenusa'], ['coseno', 'adyacente ÷ hipotenusa'], ['tangente', 'opuesto ÷ adyacente']])
      ]],
      ['Logaritmos', 'practice', [
        T('La pregunta al revés', 'La potencia pregunta: ¿cuánto es $2^3$? El logaritmo pregunta: ¿a qué exponente elevo 2 para obtener 8?', { steps: ['$log_2(8) = ?$', 'Busca el exponente que convierte 2 en 8', '$2^3 = 8$, así que $log_2(8) = 3$'] }),
        N('logaritmo', 3),
        Q('¿Cuánto vale $log_5(1)$?', ['0', '1', '5', 'No existe'], '$5^0 = 1$.'),
        Q('$log(a) + log(b)$ es igual a…', ['$log(a · b)$', '$log(a + b)$', '$log(a) · log(b)$', '$log(a^b)$'], 'Los logaritmos son exponentes, y al multiplicar se suman.'),
        M('¿Cuáles son verdaderas?', ['$log_{10}(100) = 2$', '$log_3(9) = 2$'], ['$log_2(6) = 3$', '$log_{10}(0) = 1$'], '$2^3$ es 8, no 6; y ninguna potencia de 10 da 0.')
      ]]
    ]]
  ]
});
