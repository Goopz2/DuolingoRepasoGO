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
    'vértice': ['El punto más bajo o más alto de una parábola.', 'En $x^2$ está en $(0, 0)$.'],
    'evaluar': ['Cambiar la letra por un número y calcular.', '$2x + 1$ con $x = 3$ da 7.'],
    'polinomio|polinomios': ['Una suma de términos con potencias de una letra.', '$3x^2 − 5x + 7$'],
    'dominio': ['Los números que una función acepta como entrada.', 'En $sqrt(x)$, desde 0 en adelante.'],
    'valor absoluto': ['La distancia de un número al cero.', '$|−6| = 6$'],
    'exponencial': ['Que crece multiplicándose por lo mismo en cada paso.', '$2^x$: 1, 2, 4, 8…'],
    'matriz|matrices': ['Una tabla de números en filas y columnas.', 'Una foto es una matriz de colores.'],
    'determinante': ['Un número que resume una matriz cuadrada.', 'En la de 2 × 2: $ad − bc$.']
  },
  units: [
    ['numeros', 'Números sin miedo', 'Signos, orden de las operaciones, fracciones y porcentajes.', [
      ['Restar un negativo', 'Restar es sumar el opuesto: $5 − (−3) = 5 + 3 = 8$.'],
      ['Orden de las operaciones', 'Paréntesis, potencias, multiplicación y división, y al final suma y resta.'],
      ['Sumar fracciones', 'Necesitas el mismo denominador. Multiplica cada fracción por lo que le falta.'],
      ['Porcentaje', '$p%$ de $n$ es $n · frac(p)(100)$. El 10% se saca corriendo el punto un lugar.']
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
    ['expresiones', 'El idioma de las letras', 'Qué significa una letra y cómo se simplifica una expresión.', [
      ['Una letra es un número', 'No sabes cuál, o puede cambiar. Nada más.'],
      ['Signos que se esconden', '$3x$ es $3 · x$, y $x$ sola es $1x$.'],
      ['Términos semejantes', 'Solo se juntan los que tienen la misma letra con el mismo exponente.']
    ], [
      ['De palabras a letras', 'learn', [
        T('¿Para qué sirve una letra?', 'Un taxi cobra 2 dólares al subir y 1 por kilómetro. ¿Cuánto pagas? Depende. En vez de hacer mil cuentas, escribes una sola que sirve para todas: $2 + 1 · k$, donde $k$ son los kilómetros. Esa letra es una variable.', { fig: { k: 'table', rows: [['Kilómetros (k)', 'Pagas (2 + k)'], ['3', '5'], ['8', '10'], ['20', '22']] } }),
        P([['un número más 5', '$x + 5$'], ['el doble de un número', '$2x$'], ['la mitad de un número', '$frac(x)(2)$'], ['un número al cuadrado', '$x^2$']], 'Une cada frase con su expresión'),
        T('Poner un número en lugar de la letra', 'Eso es **evaluar**. Donde veas la letra, escribe el número. Usa paréntesis si es negativo.', { steps: ['$3x + 2$ cuando $x = 4$', '$3 · 4 + 2$', '$14$'] }),
        W('¿Cuánto vale $5x − 3$ cuando $x = 2$?', 7, '$5 · 2 − 3 = 7$.', num),
        W('¿Cuánto vale $x^2 + 1$ cuando $x = −3$?', 10, '$(−3)^2 = 9$, más 1.', num),
        Q('«El triple de un número, menos 4» se escribe…', ['$3x − 4$', '$3(x − 4)$', '$x − 12$', '$4 − 3x$'], 'Primero se triplica el número y después se quita 4.')
      ]],
      ['Juntar lo que se parece', 'practice', [
        T('Manzanas con manzanas', '3 manzanas más 2 manzanas son 5 manzanas. Pero 3 manzanas más 2 peras siguen siendo eso. Igual con las letras: $3x + 2x = 5x$, y $3x + 2y$ se queda así.', { steps: ['$4x + 7 + 2x − 3$', 'Las x juntas: $4x + 2x = 6x$', 'Los números juntos: $7 − 3 = 4$', 'Queda $6x + 4$'] }),
        N('semejantesAlgebra', 3),
        M('¿Cuáles se pueden juntar con $5x$?', ['$−2x$', '$x$'], ['$5x^2$', '$5y$'], 'Misma letra y mismo exponente. $x^2$ es otra cosa.'),
        T('Reparte a todos', 'Con la propiedad distributiva, lo de afuera multiplica a **cada** parte del paréntesis.', { steps: ['$2(3x + 5) − x$', 'Reparte: $6x + 10 − x$', 'Junta: $5x + 10$'] }),
        Q('Simplifica: $3(x + 2) + 4x$', ['$7x + 6$', '$7x + 2$', '$13x$', '$3x + 6$'], '$3x + 6 + 4x$.'),
        Q('Simplifica: $5x − (2x − 1)$', ['$3x + 1$', '$3x − 1$', '$7x − 1$', '$3x$'], 'El menos cambia el signo de todo el paréntesis: $5x − 2x + 1$.')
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
    ['polinomios', 'Polinomios', 'Sumar, multiplicar y dividir expresiones largas.', [
      ['Grado', 'El exponente más alto. $4x^3 + x$ es de grado 3.'],
      ['Multiplicar', 'Cada término del primero por cada término del segundo.'],
      ['Cuadrado de una suma', '$(a + b)^2 = a^2 + 2ab + b^2$. ¡No olvides el del medio!'],
      ['Factor común', 'Saca afuera lo que se repite: $6x^2 + 9x = 3x(2x + 3)$.']
    ], [
      ['Sumar y multiplicar', 'learn', [
        T('Cada cosa en su casilla', 'Un polinomio es una suma de términos como $3x^2$, $−5x$ y $7$. Para sumar dos, junta los que tienen el mismo exponente.', { steps: ['$(3x^2 + 2x − 1) + (x^2 − 5x + 4)$', '$x^2$: $3 + 1 = 4$', '$x$: $2 − 5 = −3$', 'Números: $−1 + 4 = 3$', '$4x^2 − 3x + 3$'] }),
        W('¿Cuál es el grado de $5x^2 − 2x^4 + 1$?', 4, 'El exponente más alto, aunque no esté primero.', num),
        T('Todos contra todos', 'Para multiplicar dos paréntesis, cada término del primero saluda a cada término del segundo.', { fig: { k: 'table', rows: [['·', 'x', '+3'], ['x', 'x²', '3x'], ['+2', '2x', '6']] }, steps: ['$(x + 2)(x + 3)$', '$x^2 + 3x + 2x + 6$', '$x^2 + 5x + 6$'] }),
        N('producto', 3),
        Q('$2x(3x − 5)$ es igual a…', ['$6x^2 − 10x$', '$6x − 10$', '$6x^2 − 5$', '$5x^2 − 10x$'], '$2x · 3x = 6x^2$ y $2x · (−5) = −10x$.')
      ]],
      ['Productos notables', 'practice', [
        T('El término que todos olvidan', '$(a + b)^2$ **no** es $a^2 + b^2$. Un cuadrado de lado $a + b$ se parte en cuatro pedazos: $a^2$, $b^2$ y **dos** rectángulos $ab$.', { fig: { k: 'geo', w: 240, h: 230, p: [[[40, 20], [220, 20], [220, 200], [40, 200]], [[40, 20], [160, 20], [160, 140], [40, 140]]], s: [[160, 140, 220, 140], [160, 140, 160, 200]], t: [[100, 88, 'a²'], [190, 88, 'ab'], [100, 178, 'ab'], [190, 178, 'b²']] } }),
        Q('$(x + 4)^2$ es igual a…', ['$x^2 + 8x + 16$', '$x^2 + 16$', '$x^2 + 4x + 16$', '$2x + 8$'], 'El doble de $4 · x$ va en el medio.'),
        Q('$(x − 3)^2$ es igual a…', ['$x^2 − 6x + 9$', '$x^2 − 9$', '$x^2 + 9$', '$x^2 − 6x − 9$'], 'El último siempre es positivo: $(−3)^2 = 9$.'),
        P([['$(x + 1)^2$', '$x^2 + 2x + 1$'], ['$(x − 1)^2$', '$x^2 − 2x + 1$'], ['$(x + 1)(x − 1)$', '$x^2 − 1$']]),
        T('Sacar el factor común', 'Es la distributiva al revés. Busca el número y la letra que dividen a todos.', { steps: ['$8x^3 + 12x$', 'A los dos los divide $4x$', '$4x(2x^2 + 3)$'] }),
        Q('Factoriza: $10x^2 − 15x$', ['$5x(2x − 3)$', '$5(2x − 3)$', '$10x(x − 15)$', '$x(10x − 5)$'], '$5x · 2x = 10x^2$ y $5x · 3 = 15x$.')
      ]],
      ['Dividir polinomios', 'practice', [
        T('Como dividir números', 'Preguntas cuántas veces cabe el primer término, multiplicas, restas y bajas.', { steps: ['$frac(x^2 + 5x + 6)(x + 2)$', '$x^2 ÷ x = x$. Multiplica: $x^2 + 2x$. Resta: queda $3x + 6$', '$3x ÷ x = 3$. Multiplica: $3x + 6$. Resta: queda 0', 'Resultado: $x + 3$'] }),
        T('Teorema del resto', 'Para saber si $x − 2$ divide a un polinomio no hace falta dividir: reemplaza $x = 2$. Lo que salga es el resto.', { steps: ['$p(x) = x^3 − 3x^2 + 4$', '$p(2) = 8 − 12 + 4 = 0$', 'Resto 0: $x − 2$ sí lo divide'] }),
        W('¿Cuál es el resto de dividir $x^2 + 3x − 1$ para $x − 1$?', 3, 'Reemplaza $x = 1$: $1 + 3 − 1$.', num),
        Q('Si $p(5) = 0$, entonces $p(x)$ se divide exacto para…', ['$x − 5$', '$x + 5$', '$5x$', '$x^5$'], 'La raíz 5 da el factor $x − 5$.'),
        Q('$frac(x^2 − 9)(x − 3)$ es igual a…', ['$x + 3$', '$x − 3$', '$x^2 − 3$', '$x − 6$'], '$x^2 − 9 = (x − 3)(x + 3)$.')
      ]]
    ]],
    ['cuadraticas', 'Ecuaciones cuadráticas', 'Tres caminos para resolver las que tienen x al cuadrado.', [
      ['Factorizar', 'El más rápido, si salen números enteros.'],
      ['Raíz directa', 'Si no hay término con x: $x^2 = 49$ da 7 y −7.'],
      ['Fórmula general', 'Funciona siempre: $x = frac(−b ± sqrt(b^2 − 4ac))(2a)$.']
    ], [
      ['Dos respuestas', 'learn', [
        T('¿Por qué hay dos?', '$x^2 = 25$ la cumplen 5 y también −5, porque $(−5)(−5) = 25$. Una cuadrática puede tener dos soluciones, una o ninguna real.', { plot: { fn: 'parabola', start: 2, min: -3, max: 3 } }),
        W('$x^2 = 49$. ¿Cuál es la solución **positiva**?', 7, 'La otra es −7.', num),
        T('Si el producto es cero', 'Pasa todo a un lado y factoriza. Si dos cosas multiplicadas dan 0, una de las dos es 0.', { steps: ['$x^2 + 2x = 15$', '$x^2 + 2x − 15 = 0$', '$(x + 5)(x − 3) = 0$', '$x = −5$ o $x = 3$'] }),
        N('raices', 2),
        Q('Resuelve: $x^2 = 6x$', ['0 y 6', 'solo 6', 'solo 0', '6 y −6'], '$x(x − 6) = 0$. Si divides para x pierdes la solución 0.')
      ]],
      ['La fórmula general', 'practice', [
        T('Funciona siempre', 'Identifica $a$, $b$ y $c$, y reemplaza con cuidado de los signos.', { steps: ['$2x^2 + 3x − 2 = 0$: $a = 2$, $b = 3$, $c = −2$', '$b^2 − 4ac = 9 + 16 = 25$', '$x = frac(−3 ± 5)(4)$', '$x = frac(1)(2)$ o $x = −2$'] }),
        O('Ordena los pasos', ['Dejar un lado en cero', 'Identificar a, b y c', 'Calcular el discriminante', 'Reemplazar en la fórmula'], 'El discriminante te avisa si vale la pena seguir.'),
        W('$x^2 − 10x + 25 = 0$ tiene una sola solución. ¿Cuál es?', 5, 'Es $(x − 5)^2 = 0$.', num),
        P([['discriminante positivo', 'dos soluciones'], ['discriminante cero', 'una solución'], ['discriminante negativo', 'ninguna real']]),
        W('Un rectángulo mide $x$ de ancho y $x + 3$ de largo. Su área es 40. ¿Cuánto mide el ancho?', 5, '$x^2 + 3x − 40 = 0$ da 5 y −8. Un ancho no puede ser negativo.', num),
        W('El producto de dos números seguidos positivos es 56. ¿Cuál es el menor?', 7, '$x(x + 1) = 56$, y $7 · 8 = 56$.', num)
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
    ['sistemas', 'Sistemas de ecuaciones', 'Dos desconocidas, dos pistas.', [
      ['La idea', 'Buscas la pareja $(x, y)$ que cumple las dos ecuaciones a la vez.'],
      ['Sustitución', 'Despeja una letra y métela en la otra ecuación.'],
      ['Eliminación', 'Suma o resta las ecuaciones para que una letra desaparezca.'],
      ['En la gráfica', 'La solución es el punto donde se cruzan las dos rectas.']
    ], [
      ['Dos pistas', 'learn', [
        T('Una pista no alcanza', 'Dos números suman 10: pueden ser 1 y 9, 4 y 6… Si además uno es 2 más que el otro, solo queda una opción: 6 y 4. Cada ecuación es una pista.', { fig: { k: 'plane', max: 8, pts: [[2, 8, 0], [8, 2, 0], [0, -2, 0], [8, 6, 0], [6, 4, 'aquí']], seg: [[0, 1], [2, 3]] } }),
        T('Sustitución', 'Si ya sabes que una letra vale «algo», cambia la letra por ese algo.', { steps: ['$y = x + 2$, $x + y = 10$', 'Cambia la y: $x + (x + 2) = 10$', '$2x = 8$, entonces $x = 4$', '$y = 4 + 2 = 6$'] }),
        W('$y = 2x$ y $x + y = 12$. ¿Cuánto vale $x$?', 4, '$x + 2x = 12$, entonces $3x = 12$.', num),
        T('Eliminación', 'Si una letra aparece con signos contrarios, súmalas: se va.', { steps: ['$x + y = 11$', '$x − y = 3$', 'Suma: $2x = 14$, entonces $x = 7$', '$7 + y = 11$, entonces $y = 4$'] }),
        N('sistema', 3)
      ]],
      ['Preparar y resolver', 'practice', [
        T('Cuando no se cancelan solas', 'Multiplica una ecuación completa para que coincidan.', { steps: ['$2x + 3y = 13$', '$x + y = 5$', 'La segunda por −2: $−2x − 2y = −10$', 'Suma: $y = 3$, y entonces $x = 2$'] }),
        W('$3x + y = 14$ y $x + y = 6$. ¿Cuánto vale $x$?', 4, 'Resta: $2x = 8$.', num),
        W('En ese mismo sistema, ¿cuánto vale $y$?', 2, '$4 + y = 6$.', num),
        Q('Las dos rectas son paralelas. ¿Cuántas soluciones hay?', ['Ninguna', 'Una', 'Dos', 'Infinitas'], 'Nunca se cruzan.'),
        W('2 cafés y 1 pan cuestan 5 dólares. 1 café y 1 pan cuestan 3. ¿Cuánto cuesta un café?', 2, 'La diferencia entre las dos compras es justo un café.', num),
        W('En una granja hay gallinas y conejos: 10 cabezas y 28 patas. ¿Cuántos conejos hay?', 4, '$g + c = 10$ y $2g + 4c = 28$. Si todas fueran gallinas habría 20 patas; sobran 8, y cada conejo agrega 2.', num)
      ]]
    ]],
    ['inecuaciones', 'Desigualdades y valor absoluto', 'Cuando la respuesta no es un número, sino un tramo entero.', [
      ['Se resuelve igual', 'Como una ecuación, con una sola trampa.'],
      ['La trampa', 'Si multiplicas o divides para un **negativo**, la señal se voltea.'],
      ['Valor absoluto', '$|x|$ es la distancia al cero. Nunca es negativa.']
    ], [
      ['Mayor, menor', 'learn', [
        T('Muchas respuestas a la vez', '«Para subir debes medir más de 120 cm» no dice un número: dice todos los que pasan de 120. Se escribe $x > 120$.', { fig: { k: 'line', from: 0, to: 10, mark: 4, hops: [[4, 10, 'x > 4']], every: 2 } }),
        N('inecuacion', 3),
        P([['$x > 3$', 'mayor que 3'], ['$x < 3$', 'menor que 3'], ['$x ≥ 3$', '3 o más'], ['$x ≤ 3$', '3 o menos']]),
        T('La señal que se voltea', '2 es menor que 5. Multiplica por −1: −2 es **mayor** que −5. Al cambiar de lado del cero, todo se invierte.', { steps: ['$−3x > 12$', 'Divide para −3 y voltea la señal', '$x < −4$'] }),
        Q('Resuelve: $−2x < 10$', ['$x > −5$', '$x < −5$', '$x > 5$', '$x < 5$'], 'Divides para −2, así que la señal se voltea.')
      ]],
      ['Distancias', 'practice', [
        T('Valor absoluto', 'La distancia no tiene signo: −6 y 6 están a la misma distancia del cero. Por eso $|−6| = 6$.', { fig: { k: 'line', from: -8, to: 8, step: 2, hops: [[0, -6, '6'], [0, 6, '6']] } }),
        W('Calcula: $|−9| + |4|$', 13, '$9 + 4$.', num),
        T('Dos caminos', '$|x − 3| = 5$ pregunta: ¿qué números están a distancia 5 del 3?', { steps: ['A la derecha: $3 + 5 = 8$', 'A la izquierda: $3 − 5 = −2$', 'Soluciones: 8 y −2'] }),
        W('$|x − 4| = 6$. ¿Cuál es la solución mayor?', 10, '$4 + 6$. La otra es −2.', num),
        Q('$|x| < 3$ quiere decir…', ['$x$ está entre −3 y 3', '$x$ es menor que −3', '$x$ es mayor que 3', 'no tiene solución'], 'A menos de 3 pasos del cero, por los dos lados.'),
        Q('$|x| = −2$ tiene…', ['ninguna solución', 'una solución', 'dos soluciones', 'infinitas'], 'Una distancia no puede ser negativa.')
      ]]
    ]],
    ['racionales', 'Radicales y fracciones con letras', 'Raíces, exponentes en fracción y fracciones algebraicas.', [
      ['Raíz de un producto', '$sqrt(ab) = sqrt(a) · sqrt(b)$. Con la suma **no** funciona.'],
      ['Raíz como exponente', '$sqrt(x) = x^{frac(1)(2)}$'],
      ['Fracciones con letras', 'Factoriza primero y cancela factores, nunca sumandos.']
    ], [
      ['Raíces', 'learn', [
        T('Sacar lo que se pueda', 'Busca dentro de la raíz un cuadrado perfecto y sácalo.', { steps: ['$sqrt(50)$', '$sqrt(25 · 2)$', '$sqrt(25) · sqrt(2)$', '$5 sqrt(2)$'] }),
        Q('Simplifica: $sqrt(12)$', ['$2 sqrt(3)$', '$3 sqrt(2)$', '$4 sqrt(3)$', '6'], '$12 = 4 · 3$.'),
        Q('$sqrt(9 + 16)$ es igual a…', ['5', '7', '25', '12'], 'Primero la suma: $sqrt(25)$. No es $3 + 4$.'),
        Q('$2 sqrt(5) + 3 sqrt(5)$ es igual a…', ['$5 sqrt(5)$', '$5 sqrt(10)$', '$6 sqrt(5)$', '$sqrt(50)$'], 'Se juntan como si $sqrt(5)$ fuera una letra.'),
        T('Una raíz es un exponente', '¿Qué exponente, al cuadrado, da 1? La mitad: $x^{frac(1)(2)} · x^{frac(1)(2)} = x^1$.', { steps: ['$8^{frac(2)(3)}$', 'El de abajo es la raíz cúbica: 2', 'El de arriba es la potencia: $2^2$', '$4$'] }),
        W('Calcula: $25^{frac(1)(2)}$', 5, 'Es $sqrt(25)$.', num)
      ]],
      ['Fracciones con letras', 'practice', [
        T('Factoriza y cancela', 'Solo se cancela lo que **multiplica** a todo.', { steps: ['$frac(x^2 + 3x)(x)$', '$frac(x(x + 3))(x)$', '$x + 3$'] }),
        Q('Simplifica: $frac(x^2 − 4)(x + 2)$', ['$x − 2$', '$x + 2$', '$x − 4$', '$x^2 − 2$'], '$(x − 2)(x + 2)$ arriba.'),
        Q('¿Qué valor de $x$ está prohibido en $frac(5)(x − 7)$?', ['7', '0', '−7', '5'], 'El denominador valdría 0.'),
        T('Ecuaciones con fracciones', 'Multiplica todo por el denominador y desaparecen.', { steps: ['$frac(12)(x) = 3$', 'Por x: $12 = 3x$', '$x = 4$'] }),
        W('Resuelve: $frac(20)(x + 1) = 4$', 4, '$20 = 4(x + 1)$, entonces $x + 1 = 5$.', num),
        W('Resuelve: $sqrt(x − 2) = 3$', 11, 'Eleva al cuadrado: $x − 2 = 9$.', num)
      ]]
    ]],
    ['transformar', 'Todo sobre funciones', 'Dominio, moverlas, combinarlas y deshacerlas.', [
      ['Dominio', 'Los números que puedes meter. Prohibido dividir para 0 y sacar raíz de un negativo.'],
      ['Mover', '$f(x) + 3$ sube. $f(x − 3)$ va a la **derecha**.'],
      ['Componer', '$f(g(x))$: primero $g$, después $f$.'],
      ['Inversa', 'Deshace lo que hizo la función.']
    ], [
      ['Dominio y movimientos', 'learn', [
        T('Lo que se puede meter', 'No toda máquina acepta todo. $frac(1)(x)$ no acepta el 0, y $sqrt(x)$ no acepta negativos. El dominio es la lista de lo permitido.'),
        Q('¿Cuál es el dominio de $sqrt(x − 5)$?', ['$x ≥ 5$', '$x > 0$', '$x ≤ 5$', 'todos'], 'Lo de adentro no puede ser negativo.'),
        T('Mover la gráfica', 'Esta es $(x − 1)^2 − 3$. Es la parábola de siempre, movida 1 a la derecha y 3 hacia abajo.', { plot: { fn: 'valle', start: 1, min: -1.5, max: 3.5 } }),
        P([['$f(x) + 2$', 'sube 2'], ['$f(x) − 2$', 'baja 2'], ['$f(x − 2)$', '2 a la derecha'], ['$f(x + 2)$', '2 a la izquierda']]),
        Q('¿Dónde está el vértice de $(x + 4)^2 + 1$?', ['$(−4, 1)$', '$(4, 1)$', '$(−4, −1)$', '$(1, −4)$'], 'Se movió 4 a la izquierda y 1 hacia arriba.')
      ]],
      ['Combinar y deshacer', 'practice', [
        T('Una máquina tras otra', 'En $f(g(2))$ empieza por adentro: mete el 2 en $g$, y lo que salga, en $f$.', { steps: ['$g(x) = x + 3$, $f(x) = x^2$', '$g(2) = 5$', '$f(5) = 25$'] }),
        W('$f(x) = 2x$ y $g(x) = x + 1$. ¿Cuánto vale $f(g(4))$?', 10, '$g(4) = 5$ y $f(5) = 10$.', num),
        W('Con esas mismas funciones, ¿cuánto vale $g(f(4))$?', 9, '$f(4) = 8$ y $g(8) = 9$. El orden sí importa.', num),
        T('La función inversa', 'Si $f$ duplica y suma 1, la inversa resta 1 y divide para 2. Para hallarla, cambia $x$ por $y$ y despeja.', { steps: ['$y = 2x + 1$', 'Intercambia: $x = 2y + 1$', '$y = frac(x − 1)(2)$'] }),
        Q('¿Cuál es la inversa de $f(x) = x − 8$?', ['$x + 8$', '$8 − x$', '$frac(x)(8)$', '$x − 8$'], 'Lo contrario de restar 8.'),
        Q('Una recta tiene pendiente 2 y pasa por $(0, 5)$. ¿Cuál es?', ['$y = 2x + 5$', '$y = 5x + 2$', '$y = 2x − 5$', '$y = x + 5$'], 'La pendiente acompaña a la x; el 5 es la altura en $x = 0$.')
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
    ]],
    ['crecimiento', 'Crecimiento exponencial', 'Intereses, virus y todo lo que se multiplica.', [
      ['Exponencial', 'Cada paso **multiplica** en vez de sumar.'],
      ['Interés compuesto', '$C(1 + r)^t$: la ganancia también gana.'],
      ['Ecuaciones', 'Usa logaritmos para bajar la letra que está en el exponente.']
    ], [
      ['Multiplicar cada vez', 'learn', [
        T('El papel doblado', 'Dobla un papel: 2 capas. Otra vez: 4. Luego 8, 16… En 10 dobleces hay 1024 capas. Eso es $2^n$: empieza lento y después explota.', { plot: { fn: 'exp', start: 0, min: -3, max: 2.8 } }),
        W('Una bacteria se duplica cada hora. Empiezas con 1. ¿Cuántas hay en 6 horas?', 64, '$2^6 = 64$.', num),
        T('Porcentajes que se repiten', 'Subir 10% es multiplicar por 1.1. Si pasa 3 años seguidos, multiplicas tres veces.', { steps: ['100 dólares al 10% anual, 2 años', 'Año 1: $100 × 1.1 = 110$', 'Año 2: $110 × 1.1 = 121$', 'Fórmula: $100 × 1.1^2 = 121$'] }),
        W('Pones 200 dólares al 10% anual compuesto. ¿Cuánto hay en 2 años?', 242, '$200 × 1.1 × 1.1$.', num),
        Q('Bajar 20% es multiplicar por…', ['0.8', '0.2', '1.2', '−20'], 'Te queda el 80%.'),
        P([['suma 5 cada año', 'lineal'], ['se duplica cada año', 'exponencial'], ['no cambia', 'constante']])
      ]],
      ['La letra en el exponente', 'practice', [
        T('Misma base', 'Si escribes los dos lados con la misma base, los exponentes son iguales.', { steps: ['$3^{x + 1} = 81$', '$3^{x + 1} = 3^4$', '$x + 1 = 4$', '$x = 3$'] }),
        W('Resuelve: $2^x = 32$', 5, '$2^5 = 32$.', num),
        W('Resuelve: $5^{x − 1} = 25$', 3, '$x − 1 = 2$.', num),
        T('Cuando no sale exacto', 'Toma logaritmo a los dos lados: el exponente baja a multiplicar.', { steps: ['$2^x = 10$', '$x · log(2) = log(10)$', '$x = frac(1)(0.301)$', '$x$ es casi 3.32'] }),
        Q('$log(x^5)$ es igual a…', ['$5 log(x)$', '$log(5x)$', '$(log x)^5$', '$log(x) + 5$'], 'El exponente baja a multiplicar.'),
        W('Resuelve: $log_2(x) = 6$', 64, 'Dalo vuelta: $x = 2^6$.', num)
      ]]
    ]],
    ['sucesiones', 'Sucesiones y sumas', 'Listas de números con un patrón, y cómo sumarlas de golpe.', [
      ['Aritmética', 'Suma siempre lo mismo: $a_n = a_1 + (n − 1)d$'],
      ['Geométrica', 'Multiplica siempre por lo mismo: $a_n = a_1 · r^{n − 1}$'],
      ['Suma aritmética', 'Primero más último, por la mitad de cuántos son.']
    ], [
      ['Encontrar el patrón', 'learn', [
        T('Sumar siempre lo mismo', '4, 7, 10, 13… sube de 3 en 3. Para llegar al término 20 das 19 saltos, no 20: el primero ya lo tienes.', { fig: { k: 'line', from: 4, to: 16, every: 3, hops: [[4, 7, '+3'], [7, 10, '+3'], [10, 13, '+3']] }, steps: ['$a_{20} = 4 + 19 · 3$', '$61$'] }),
        N('sucesion', 3),
        T('Multiplicar siempre por lo mismo', '3, 6, 12, 24… cada uno es el doble del anterior.', { steps: ['$a_n = 3 · 2^{n − 1}$', '$a_6 = 3 · 2^5$', '$96$'] }),
        N('geometrica', 2),
        P([['2, 5, 8, 11', 'aritmética'], ['2, 6, 18, 54', 'geométrica'], ['1, 1, 2, 3, 5, 8', 'Fibonacci']])
      ]],
      ['Sumar muchos', 'practice', [
        T('El truco del niño Gauss', '¿Cuánto suman los números del 1 al 100? Junta el primero con el último: 101. El segundo con el penúltimo: 101. Hay 50 parejas.', { steps: ['$S = frac(n (a_1 + a_n))(2)$', '$frac(100 · 101)(2)$', '$5 050$'] }),
        W('¿Cuánto suman los números del 1 al 20?', 210, '$frac(20 · 21)(2)$.', num),
        W('Suma: 3 + 6 + 9 + … + 30', 165, 'Son 10 números: $frac(10 · 33)(2)$.', num),
        T('Infinitos que suman poco', 'Camina la mitad de lo que falta, y otra vez, y otra: $frac(1)(2) + frac(1)(4) + frac(1)(8) + …$ Nunca pasas de 1. Si $r$ está entre −1 y 1, la suma es $frac(a_1)(1 − r)$.', { fig: { k: 'line', from: 0, to: 1, step: 0.125, every: 8, hops: [[0, 0.5, '½'], [0.5, 0.75, '¼'], [0.75, 0.875, '⅛']] } }),
        W('¿Cuánto suma $6 + 3 + 1.5 + 0.75 + …$ sin parar?', 12, '$frac(6)(1 − 0.5)$.', num),
        W('Ahorras 1 dólar el primer día, 2 el segundo, 3 el tercero… ¿Cuánto tienes el día 30?', 465, '$frac(30 · 31)(2)$.', num)
      ]]
    ]],
    ['complejos', 'Matrices y números complejos', 'Dos ideas nuevas que abren la puerta a la universidad.', [
      ['Matriz', 'Una tabla de números. Se suma casilla con casilla.'],
      ['Multiplicar matrices', 'Fila por columna.'],
      ['El número i', '$i^2 = −1$. Con él toda ecuación cuadrática tiene solución.']
    ], [
      ['Matrices', 'learn', [
        T('Tablas que hacen cuentas', 'Una matriz guarda datos en filas y columnas: ventas por tienda, píxeles de una foto. Para sumar dos, suma cada casilla con su pareja.', { fig: { k: 'table', rows: [['', 'Pan', 'Leche'], ['Lunes', '5', '2'], ['Martes', '3', '4']] } }),
        Q('Una matriz de 2 × 3 tiene…', ['2 filas y 3 columnas', '3 filas y 2 columnas', '5 casillas', '2 columnas y 2 filas'], 'Primero filas, después columnas. Son 6 casillas.'),
        T('Fila por columna', 'Multiplica cada número de la fila por su pareja de la columna y suma. Es como calcular una cuenta: cantidades por precios.', { steps: ['Fila (2, 3), columna (4, 5)', '$2 · 4 + 3 · 5$', '$23$'] }),
        W('Fila (1, 6) por columna (5, 2). ¿Cuánto da?', 17, '$1 · 5 + 6 · 2$.', num),
        T('El determinante', 'En una de 2 × 2, multiplica en cruz y resta: $ad − bc$. Si da 0, el sistema de ecuaciones que representa no tiene solución única.', { fig: { k: 'table', rows: [['a', 'b'], ['c', 'd']] } }),
        W('Primera fila: 3, 2. Segunda fila: 4, 5. ¿Cuál es el determinante?', 7, '$3 · 5 − 2 · 4$.', num)
      ]],
      ['Números complejos', 'practice', [
        T('Un número que faltaba', 'Ningún número real al cuadrado da −1. Así que se inventó uno: $i$, con $i^2 = −1$. Parece raro, pero hoy se usa para diseñar circuitos y procesar sonido.', { steps: ['$sqrt(−9)$', '$sqrt(9) · sqrt(−1)$', '$3i$'] }),
        Q('$sqrt(−16)$ es igual a…', ['$4i$', '−4', '4', '$16i$'], '$sqrt(16) · i$.'),
        T('Sumar y multiplicar', 'Junta reales con reales e imaginarios con imaginarios. Al multiplicar, cambia $i^2$ por −1.', { steps: ['$(2 + 3i)(1 + i)$', '$2 + 2i + 3i + 3i^2$', '$2 + 5i − 3$', '$−1 + 5i$'] }),
        Q('$(4 + 2i) + (1 − 5i)$ es igual a…', ['$5 − 3i$', '$5 + 7i$', '$3 − 3i$', '$2i$'], '$4 + 1 = 5$ y $2i − 5i = −3i$.'),
        Q('$i^4$ es igual a…', ['1', '−1', '$i$', '$−i$'], '$(i^2)(i^2) = (−1)(−1)$.'),
        Q('Las soluciones de $x^2 + 4 = 0$ son…', ['$2i$ y $−2i$', '2 y −2', 'solo 2', 'no hay ni con complejos'], '$x^2 = −4$.')
      ]]
    ]]
  ]
});
