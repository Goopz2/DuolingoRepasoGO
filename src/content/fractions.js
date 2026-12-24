import { G, M, N, O, P, Q, T, W, build } from './kit.js';

const w = (q, ans, e, extra) => W(q, ans, e, { numeric: true, ...extra });
const f = { hint: 'Escribe la fracción así: 3/4' };

export const fractions = build({
  glossary: {
    'fracción|fracciones': ['Una o varias partes iguales de algo entero.', 'Media pizza es $frac(1)(2)$.'],
    'numerador|numeradores': ['El número de arriba: cuántas partes tomas.', 'En $frac(3)(4)$ es 3.'],
    'denominador|denominadores': ['El número de abajo: en cuántas partes iguales se cortó.', 'En $frac(3)(4)$ es 4.'],
    'equivalente|equivalentes': ['Que se escribe distinto pero vale lo mismo.', '$frac(1)(2) = frac(2)(4)$'],
    'simplificar': ['Escribir la misma fracción con números más pequeños.', '$frac(6)(8) = frac(3)(4)$'],
    'número mixto|números mixtos': ['Un entero junto con una fracción.', '2 pizzas y media: $2 frac(1)(2)$.'],
    'inverso|inversa': ['La fracción volteada. Un número por su inverso da 1.', 'El inverso de $frac(2)(3)$ es $frac(3)(2)$.'],
    'décima|décimas': ['Una de diez partes iguales. Es la primera cifra después del punto.', '0.3 son 3 décimas.'],
    'centésima|centésimas': ['Una de cien partes iguales. Es la segunda cifra después del punto.', '0.25 son 25 centésimas.'],
    'porcentaje|porcentajes': ['Cuántas partes de cada 100.', '25% son 25 de cada 100.'],
    'descuento|descuentos': ['Lo que te rebajan del precio.', '20% de descuento en 50 dólares: pagas 40.'],
    'IVA': ['Un impuesto que se suma al precio de lo que compras. El porcentaje lo fija cada país.', 'Con 15%, algo de 100 dólares cuesta 115.'],
    'razón|razones': ['Una comparación entre dos cantidades, dividiéndolas.', '2 limones por cada 3 vasos: razón 2 a 3.'],
    'proporción|proporciones': ['Dos razones que valen lo mismo.', '$frac(2)(3) = frac(4)(6)$'],
    'regla de tres': ['Una forma de hallar un dato que falta cuando dos cantidades crecen al mismo ritmo.', 'Si 2 cuestan 6, 5 cuestan 15.']
  },
  units: [
    ['partes', 'Qué es una fracción', 'Partes iguales de un entero.', [
      ['Abajo y arriba', 'Abajo: en cuántas partes iguales se cortó. Arriba: cuántas tomas.'],
      ['Partes iguales', 'Si los pedazos no son del mismo tamaño, no puedes usar una fracción.'],
      ['Un entero', 'Cuando arriba y abajo son iguales tienes todo: $frac(4)(4) = 1$.']
    ], [
      ['Cortar en partes iguales', 'learn', [
        T('Una pizza para cuatro', 'Cortas la pizza en 4 partes iguales y te comes 3. Comiste **tres cuartos**: $frac(3)(4)$. El de abajo es el denominador (4 partes) y el de arriba, el numerador (3 tuyas).', { fig: { k: 'pie', list: [[3, 4]] } }),
        N('leerFraccion', 2),
        Q('En $frac(2)(5)$, ¿qué dice el 5?', ['En cuántas partes iguales se cortó', 'Cuántas partes tomas', 'Cuántas pizzas hay', 'Cuántas sobran'], 'El de abajo cuenta los cortes y el de arriba, lo que tomas.'),
        P([['$frac(1)(2)$', 'un medio'], ['$frac(1)(3)$', 'un tercio'], ['$frac(1)(4)$', 'un cuarto'], ['$frac(1)(5)$', 'un quinto']]),
        T('Más cortes, pedazos más pequeños', 'Mira las barras: un medio es más grande que un cuarto, aunque 4 sea mayor que 2. Mientras más partes haces, más pequeña es cada una.', { fig: { k: 'bars', list: [[1, 2, '1/2'], [1, 4, '1/4'], [1, 8, '1/8']] } }),
        Q('¿Qué pedazo es más grande?', ['$frac(1)(3)$', '$frac(1)(6)$', '$frac(1)(8)$', '$frac(1)(10)$'], 'Es el que se cortó en menos partes.')
      ]],
      ['Parte de una cantidad', 'practice', [
        T('Tres cuartos de 20', 'Una fracción también dice qué parte tomas de una cantidad: divides para el de abajo y multiplicas por el de arriba.', { steps: ['$frac(3)(4)$ de 20', 'Un cuarto: $20 ÷ 4 = 5$', 'Tres cuartos: $5 × 3 = 15$'], fig: { k: 'groups', n: 4, each: 5 } }),
        N('parteDe', 3),
        T('Más de un entero', 'Con 5 medias pizzas tienes 2 pizzas enteras y una mitad. $frac(5)(2)$ y el número mixto $2 frac(1)(2)$ son lo mismo.', { fig: { k: 'pie', list: [[2, 2], [2, 2], [1, 2]] } }),
        Q('$frac(7)(3)$ es igual a…', ['$2 frac(1)(3)$', '$3 frac(1)(7)$', '$1 frac(2)(3)$', '$7 frac(1)(3)$'], '7 entre 3 da 2 enteros y sobra 1 tercio.'),
        w('Escribe $1 frac(3)(4)$ como una sola fracción.', '7/4', 'Un entero son 4 cuartos, más 3: 7 cuartos.', f),
        w('Una hora tiene 60 minutos. ¿Cuántos minutos son tres cuartos de hora?', 45, '$60 ÷ 4 = 15$ y $15 × 3 = 45$.')
      ]]
    ]],
    ['iguales', 'Equivalentes y comparar', 'Fracciones distintas que valen lo mismo.', [
      ['La regla de oro', 'Si multiplicas o divides arriba y abajo por lo mismo, la fracción no cambia.'],
      ['Simplificar', 'Divide arriba y abajo hasta que no se pueda más.'],
      ['Comparar', 'Con el mismo denominador, gana el numerador mayor.']
    ], [
      ['Vale lo mismo', 'learn', [
        T('Mismo pedazo, más cortes', 'La parte pintada mide igual en las tres barras. $frac(1)(2)$, $frac(2)(4)$ y $frac(4)(8)$ son equivalentes.', { fig: { k: 'bars', list: [[1, 2, '1/2'], [2, 4, '2/4'], [4, 8, '4/8']] } }),
        T('Arriba y abajo por lo mismo', 'Si cortas cada pedazo en 3, tienes el triple de partes y tomas el triple.', { steps: ['$frac(2)(5)$', 'Por 3 arriba y abajo', '$frac(6)(15)$: vale lo mismo'] }),
        N('equivalente', 2),
        T('Simplificar', 'Es el camino de vuelta: divides arriba y abajo por el mismo número.', { steps: ['$frac(12)(18)$', 'Los dos se dividen para 6', '$frac(12 ÷ 6)(18 ÷ 6) = frac(2)(3)$'] }),
        N('simplificar', 2),
        Q('¿Cuál **no** es equivalente a $frac(1)(3)$?', ['$frac(3)(6)$', '$frac(2)(6)$', '$frac(3)(9)$', '$frac(5)(15)$'], '$frac(3)(6)$ es la mitad.')
      ]],
      ['¿Cuál es mayor?', 'practice', [
        T('Mismo denominador', 'Si los pedazos son del mismo tamaño, solo cuenta cuántos tienes. Si no, busca primero un denominador común.', { steps: ['¿$frac(2)(3)$ o $frac(3)(5)$?', 'Denominador común 15', '$frac(10)(15)$ contra $frac(9)(15)$', 'Gana $frac(2)(3)$'], fig: { k: 'bars', list: [[2, 3, '2/3'], [3, 5, '3/5']] } }),
        Q('¿Cuál es mayor?', ['$frac(5)(8)$', '$frac(3)(8)$', '$frac(1)(8)$', '$frac(4)(8)$'], 'Son octavos todos: gana el que tiene más.'),
        Q('¿Cuál es mayor que un medio?', ['$frac(4)(7)$', '$frac(3)(7)$', '$frac(2)(5)$', '$frac(4)(9)$'], 'La mitad de 7 es 3.5, y 4 la pasa.'),
        O('Ordena de menor a mayor', ['$frac(1)(4)$', '$frac(1)(2)$', '$frac(3)(4)$', '$frac(4)(4)$'], 'En cuartos: 1, 2, 3 y 4.'),
        Q('Ana comió $frac(3)(4)$ de su pizza y Leo $frac(5)(8)$ de una igual. ¿Quién comió más?', ['Ana', 'Leo', 'Igual', 'No se puede saber'], '$frac(3)(4) = frac(6)(8)$, que es más que $frac(5)(8)$.'),
        M('¿Cuáles valen exactamente 1?', ['$frac(5)(5)$', '$frac(12)(12)$'], ['$frac(1)(5)$', '$frac(5)(1)$'], '$frac(5)(1)$ son cinco enteros.')
      ]]
    ]],
    ['sumarfracciones', 'Sumar y restar fracciones', 'Primero pedazos del mismo tamaño.', [
      ['Mismo denominador', 'Suma los de arriba y deja el de abajo igual.'],
      ['Distinto denominador', 'Cámbialas a un denominador común antes de sumar.'],
      ['El error típico', 'Nunca sumes los denominadores: $frac(1)(2) + frac(1)(2)$ es 1, no $frac(2)(4)$.']
    ], [
      ['Mismo tamaño', 'learn', [
        T('Quintos con quintos', '2 quintos más 1 quinto son 3 quintos, igual que 2 manzanas y 1 manzana. El de abajo es solo el tamaño del pedazo: no se suma.', { fig: { k: 'bars', list: [[2, 5, '2/5'], [1, 5, '1/5'], [3, 5, '3/5']] } }),
        w('Suma: $frac(3)(8) + frac(2)(8)$', '5/8', '3 octavos y 2 octavos son 5 octavos.', f),
        w('Resta: $frac(6)(7) − frac(2)(7)$', '4/7', '6 séptimos menos 2 séptimos.', f),
        w('Suma: $frac(3)(4) + frac(1)(4)$', 1, 'Cuatro cuartos hacen un entero.'),
        Q('Leo dice que $frac(1)(3) + frac(1)(3) = frac(2)(6)$. ¿Qué pasó?', ['Sumó también los de abajo', 'Está bien', 'Debía restar', 'Debía multiplicar'], 'Dos tercios son $frac(2)(3)$. $frac(2)(6)$ sería otra vez un tercio.'),
        w('Te quedaban $frac(5)(6)$ de una torta y comieron $frac(4)(6)$. ¿Qué parte queda?', '1/6', '5 sextos menos 4 sextos.', f)
      ]],
      ['Distinto tamaño', 'practice', [
        T('Primero, el mismo pedazo', 'No puedes sumar medios con tercios directamente. Los conviertes en sextos, que sirven para los dos.', { steps: ['$frac(1)(2) + frac(1)(3)$', 'Denominador común: 6', '$frac(3)(6) + frac(2)(6)$', 'Resultado: $frac(5)(6)$'], fig: { k: 'bars', list: [[3, 6, '1/2'], [2, 6, '1/3']] } }),
        N('fracciones', 2),
        N('restaFracciones', 2),
        O('Ordena los pasos para sumar $frac(1)(4) + frac(2)(3)$', ['Buscar un denominador común: 12', 'Convertir: $frac(3)(12)$ y $frac(8)(12)$', 'Sumar los de arriba: $frac(11)(12)$', 'Ver si se puede simplificar'], 'Aquí ya no se puede simplificar más.'),
        w('Caminas $frac(1)(2)$ kilómetro y luego $frac(3)(4)$. ¿Cuánto caminaste?', '5/4', '$frac(2)(4) + frac(3)(4) = frac(5)(4)$: más de un kilómetro.', f)
      ]]
    ]],
    ['porfracciones', 'Multiplicar y dividir fracciones', 'La mitad de un tercio, y cuántos tercios caben.', [
      ['Multiplicar', 'Arriba por arriba, abajo por abajo.'],
      ['«De» es por', 'La mitad **de** un tercio es $frac(1)(2) × frac(1)(3)$.'],
      ['Dividir', 'Voltea la segunda y multiplica.']
    ], [
      ['La parte de una parte', 'learn', [
        T('La mitad de un tercio', 'Queda un tercio de pizza y te comes la mitad. ¿Cuánto comiste de la pizza entera? Un sexto.', { steps: ['$frac(1)(2) × frac(1)(3)$', 'Arriba: $1 × 1 = 1$', 'Abajo: $2 × 3 = 6$', 'Resultado: $frac(1)(6)$'], fig: { k: 'bars', list: [[2, 6, '1/3'], [1, 6, '1/6']] } }),
        N('porFracciones', 3),
        w('Calcula: $5 × frac(2)(3)$', '10/3', '5 es $frac(5)(1)$. Arriba: $5 × 2 = 10$. Abajo: 3.', f),
        Q('Multiplicas un número por $frac(1)(2)$. El resultado es…', ['más pequeño', 'más grande', 'igual', 'siempre 1'], 'Tomas solo la mitad. Multiplicar no siempre agranda.'),
        w('Una receta usa $frac(3)(4)$ de taza. Haces la mitad. ¿Cuánta taza usas?', '3/8', '$frac(1)(2) × frac(3)(4) = frac(3)(8)$.', f)
      ]],
      ['¿Cuántas veces cabe?', 'practice', [
        T('Dividir es contar cuántos caben', '¿Cuántos cuartos caben en 2 pizzas? En cada una caben 4: en total 8. Por eso $2 ÷ frac(1)(4) = 2 × 4 = 8$. Dividir es multiplicar por la fracción volteada, su inverso.', { fig: { k: 'pie', list: [[4, 4], [4, 4]] } }),
        T('Voltear y multiplicar', 'Solo se voltea la **segunda**.', { steps: ['$frac(2)(3) ÷ frac(4)(5)$', 'Voltea la segunda: $frac(2)(3) × frac(5)(4)$', '$frac(10)(12)$', 'Simplifica: $frac(5)(6)$'] }),
        N('entreFracciones', 3),
        Q('¿Cuál es el inverso de $frac(5)(9)$?', ['$frac(9)(5)$', '$−frac(5)(9)$', '$frac(4)(9)$', '$frac(5)(5)$'], 'Se cambia arriba por abajo.'),
        w('Tienes 3 litros de jugo y vasos de $frac(1)(4)$ de litro. ¿Cuántos llenas?', 12, '$3 × 4 = 12$.')
      ]]
    ]],
    ['decimales', 'Números decimales', 'Fracciones de 10, 100 y 1000 escritas con punto.', [
      ['El punto', 'Separa los enteros de los pedacitos. En algunos países se usa coma.'],
      ['Lugares', 'Décimas, centésimas, milésimas: cada una es 10 veces más pequeña.'],
      ['Ceros al final', '0.5 y 0.50 valen lo mismo.'],
      ['De fracción a decimal', 'Divide el de arriba para el de abajo.']
    ], [
      ['Después del punto', 'learn', [
        T('Décimas', 'Si divides un entero en 10 partes, cada una es una décima: 0.1. Aquí el punto está en **0.7**.', { fig: { k: 'line', from: 0, to: 1, step: 0.1, mark: 0.7, every: 5 } }),
        w('¿Qué decimal marca el punto?', 0.3, 'Tres décimas.', { fig: { k: 'line', from: 0, to: 1, step: 0.1, mark: 0.3, every: 5 } }),
        P([['0.5', '$frac(1)(2)$'], ['0.25', '$frac(1)(4)$'], ['0.1', '$frac(1)(10)$'], ['0.75', '$frac(3)(4)$']]),
        T('Más cifras no es más grande', 'Compara lugar por lugar, empezando después del punto. Puedes completar con ceros.', { steps: ['¿0.6 o 0.45?', 'Completa: 0.60 y 0.45', '60 centésimas contra 45', 'Gana 0.6'] }),
        Q('¿Cuál es el mayor?', ['0.8', '0.79', '0.125', '0.7'], '80 centésimas es más que 79.'),
        O('Ordena de menor a mayor', ['0.05', '0.4', '0.45', '0.5'], 'En centésimas: 5, 40, 45 y 50.'),
        w('Escribe $frac(3)(10)$ como decimal.', 0.3, 'Tres décimas.')
      ]],
      ['De fracción a decimal', 'practice', [
        T('La raya es una división', '$frac(3)(4)$ también quiere decir 3 ÷ 4.', { steps: ['$3 ÷ 4$: no alcanza, escribe 0 y punto', '30 décimas entre 4: 7 y sobran 2', '20 centésimas entre 4: 5', '$frac(3)(4) = 0.75$'] }),
        w('Escribe $frac(2)(5)$ como decimal.', 0.4, '$2 ÷ 5 = 0.4$. También: $frac(4)(10)$.'),
        w('Escribe $frac(1)(8)$ como decimal.', 0.125, '$1 ÷ 8 = 0.125$.'),
        Q('$frac(1)(3)$ en decimal es…', ['0.333… sin fin', '0.3 exacto', '1.3', '0.13'], 'Siempre sobra 1: el 3 se repite para siempre.'),
        w('Escribe 0.6 como fracción simplificada.', '3/5', '$frac(6)(10) = frac(3)(5)$.', f),
        w('Redondea 3.47 a una décima.', 3.5, 'La cifra que sigue es 7: sube.')
      ]]
    ]],
    ['operardecimales', 'Operar con decimales', 'Cuentas con dinero, medidas y calculadora mental.', [
      ['Sumar y restar', 'Punto debajo de punto.'],
      ['Por 10, 100…', 'El punto corre a la derecha. Al dividir, a la izquierda.'],
      ['Multiplicar', 'Olvida el punto, multiplica y al final devuelve los decimales que había.']
    ], [
      ['Sumar y restar', 'learn', [
        T('Punto debajo de punto', 'Así sumas décimas con décimas y centésimas con centésimas. Completa con ceros si falta alguna cifra.', { steps: ['$3.5 + 1.25$', 'Completa: $3.50 + 1.25$', '$4.75$'] }),
        N('sumaDecimales', 2),
        w('Calcula: $5 − 1.3$', 3.7, '$5.0 − 1.3 = 3.7$.'),
        w('Compras algo de 3.75 dólares y pagas con 5. ¿Cuánto te devuelven?', 1.25, '$5.00 − 3.75 = 1.25$.'),
        T('Correr el punto', 'Por 10, cada cifra vale diez veces más. Se ve como si el punto diera un paso a la derecha.', { steps: ['$2.45 × 10 = 24.5$', '$2.45 × 100 = 245$', '$245 ÷ 10 = 24.5$'] }),
        N('porDiez', 2)
      ]],
      ['Multiplicar y dividir', 'practice', [
        T('Quita el punto y después devuélvelo', 'Multiplica como si fueran enteros. Cuenta cuántas cifras decimales había en total y sepáralas al final.', { steps: ['$1.2 × 0.3$', '$12 × 3 = 36$', 'Había 2 cifras decimales en total', 'Resultado: $0.36$'] }),
        N('porDecimales', 2),
        w('Calcula: $0.5 × 0.4$', 0.2, '$5 × 4 = 20$ con dos decimales: 0.20.'),
        T('Dividir para un decimal', 'Corre el punto en los dos hasta que el segundo sea entero. El resultado no cambia.', { steps: ['$6 ÷ 0.5$', 'Por 10 los dos: $60 ÷ 5$', 'Resultado: $12$'] }),
        w('Calcula: $8 ÷ 0.2$', 40, '$80 ÷ 2 = 40$.'),
        w('La libra de queso cuesta 2.50 dólares. ¿Cuánto cuestan 3 libras?', 7.5, '$2.5 × 3 = 7.5$.')
      ]]
    ]],
    ['porcentajes', 'Porcentajes', 'Descuentos, impuestos y baterías al 20%.', [
      ['Por ciento', 'Quiere decir «de cada 100».'],
      ['Atajos', '50% es la mitad, 25% la cuarta parte y 10% la décima parte.'],
      ['Subir y bajar', 'Un descuento se resta del precio. Un impuesto se suma.']
    ], [
      ['De cada cien', 'learn', [
        T('Partes de 100', '25% son 25 de cada 100, o sea la cuarta parte. Fracción, decimal y porcentaje son tres formas de decir lo mismo.', { fig: { k: 'bars', list: [[1, 4, '25%'], [2, 4, '50%'], [3, 4, '75%']] } }),
        P([['50%', '0.5'], ['25%', '0.25'], ['10%', '0.1'], ['100%', '1']], 'Une cada porcentaje con su decimal'),
        T('El 10% es tu mejor amigo', 'Se saca corriendo el punto un lugar. Con él sacas casi todos los demás.', { steps: ['¿30% de 80?', '10% de 80 es 8', '30% es tres veces eso', '$8 × 3 = 24$'] }),
        N('porcentaje', 3),
        Q('El 5% de 60 es…', ['3', '5', '6', '30'], '10% es 6, y 5% es la mitad.')
      ]],
      ['Descuentos e impuestos', 'practice', [
        T('Cuánto pagas al final', 'Con 20% de descuento pagas el 80%. Puedes restar o ir directo.', { steps: ['Zapatos de 50 dólares con 20% de descuento', '20% de 50 es 10', '$50 − 10 = 40$', 'Directo: $50 × 0.8 = 40$'] }),
        N('descuento', 2),
        w('Algo cuesta 40 dólares más 15% de IVA. ¿Cuánto pagas?', 46, '10% es 4 y 5% es 2: el 15% es 6. $40 + 6 = 46$.'),
        T('¿Qué porcentaje es?', 'Divide la parte para el total y multiplica por 100.', { steps: ['Acertaste 18 de 24', '$18 ÷ 24 = 0.75$', '$0.75 × 100 = 75$%'] }),
        w('Acertaste 9 de 12 preguntas. ¿Qué porcentaje es?', 75, '$9 ÷ 12 = 0.75$.'),
        Q('Un precio de 100 sube 10% y después baja 10%. ¿Cuánto queda?', ['99', '100', '110', '90'], 'Sube a 110. El 10% de 110 es 11: queda 99. El segundo porcentaje se calcula sobre otro número.')
      ]]
    ]],
    ['proporciones', 'Razones y proporciones', 'Recetas, mapas y la famosa regla de tres.', [
      ['Directa', 'Más de uno, más del otro: el doble de panes cuesta el doble.'],
      ['Inversa', 'Más de uno, menos del otro: el doble de obreros tarda la mitad.'],
      ['Pasar por uno', 'Averigua cuánto vale uno y después multiplica.']
    ], [
      ['Al mismo ritmo', 'learn', [
        T('Todo crece igual', 'Para 2 personas usas 3 huevos. Para 4 personas, 6. Las dos cantidades se multiplican por lo mismo: están en **proporción**.', { fig: { k: 'table', rows: [['Personas', 'Huevos'], ['2', '3'], ['4', '6'], ['6', '9']] } }),
        w('Con esa receta (2 personas, 3 huevos), ¿cuántos huevos usas para 10 personas?', 15, '10 es 5 veces 2, y $3 × 5 = 15$.'),
        T('Pasar por uno', 'Si no sale directo, averigua primero cuánto corresponde a **uno**. Así funciona la regla de tres.', { steps: ['4 cuadernos cuestan 10 dólares. ¿Y 7?', 'Uno cuesta $10 ÷ 4 = 2.50$', 'Siete: $2.50 × 7 = 17.50$'] }),
        N('reglaDeTres', 3),
        G('Completa la proporción', '3/5 = ___/20', ['12'], ['15', '18', '8'], '5 por 4 da 20, y 3 por 4 da 12.'),
        w('En un mapa, 1 cm son 5 km. ¿Cuántos km hay entre dos ciudades separadas 8 cm?', 40, '$8 × 5 = 40$.')
      ]],
      ['Cuando una sube y la otra baja', 'practice', [
        T('Proporción inversa', '2 pintores tardan 6 días. ¿Y 4? El doble de gente, la **mitad** del tiempo. Lo que no cambia es el trabajo total.', { steps: ['Trabajo total: $2 × 6 = 12$ días de pintor', 'Con 4 pintores: $12 ÷ 4$', 'Tardan 3 días'] }),
        Q('¿Cuál es una proporción **inversa**?', ['Velocidad y tiempo de viaje', 'Panes y precio', 'Litros y peso', 'Horas trabajadas y sueldo'], 'Más rápido, menos tiempo.'),
        w('3 llaves llenan un tanque en 8 horas. ¿Cuántas horas tardan 6 llaves?', 4, 'El doble de llaves, la mitad del tiempo.'),
        w('Vas a 60 km por hora y llegas en 2 horas. ¿Cuántas horas tardas a 40 km por hora?', 3, 'Son 120 km: $120 ÷ 40 = 3$.'),
        P([['Más boletos, más dinero', 'directa'], ['Más obreros, menos días', 'inversa'], ['Edad y número de zapato de un adulto', 'ninguna']], 'Une cada caso con su tipo'),
        w('Repartes 30 dólares entre Ana y Leo en razón 2 a 1. ¿Cuánto recibe Ana?', 20, 'Son 3 partes de 10. Ana recibe 2 partes.')
      ]]
    ]]
  ]
});
