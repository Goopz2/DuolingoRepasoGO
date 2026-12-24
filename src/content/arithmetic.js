import { G, M, N, O, P, Q, T, W, build } from './kit.js';

const num = { numeric: true };
const w = (q, ans, e, extra) => W(q, ans, e, { ...num, ...extra });

export const arithmetic = build({
  glossary: {
    'cifra|cifras': ['Cada uno de los símbolos del 0 al 9 con los que se escriben los números.', 'El 47 tiene dos cifras: 4 y 7.'],
    'unidad|unidades': ['Lo que va suelto, de uno en uno. Es la primera cifra de la derecha.', 'En 35 hay 5 unidades sueltas.'],
    'decena|decenas': ['Un grupo de 10.', '35 tiene 3 decenas: 30.'],
    'centena|centenas': ['Un grupo de 100, o sea 10 decenas.', '200 son 2 centenas.'],
    'redondear': ['Cambiar un número por otro cercano que termina en cero, más fácil de usar.', '48 redondeado a la decena es 50.'],
    'sumando|sumandos': ['Cada número que se suma.', 'En 4 + 3 los sumandos son 4 y 3.'],
    'factor|factores': ['Cada número que se multiplica.', 'En 4 × 3 los factores son 4 y 3.'],
    'cociente': ['El resultado de una división.', 'En 12 ÷ 3 es 4.'],
    'resto': ['Lo que sobra cuando no se puede repartir exacto.', '13 ÷ 4 da 3 y el resto es 1.'],
    'múltiplo|múltiplos': ['Un número que sale en la tabla de otro.', '12 es múltiplo de 3.'],
    'divisor|divisores': ['Un número que divide a otro sin que sobre nada.', '3 es divisor de 12.'],
    'primo|primos': ['Un número mayor que 1 que solo se divide para 1 y para sí mismo.', '2, 3, 5, 7, 11…'],
    'potencia|potencias': ['Multiplicar un número por sí mismo varias veces.', '$2^4 = 2 · 2 · 2 · 2 = 16$'],
    'raíz cuadrada': ['El número que, multiplicado por sí mismo, da el que te dan.', '$sqrt(25) = 5$'],
    'paréntesis': ['Encierran lo que se resuelve primero.', '$(2 + 3) × 4 = 20$'],
    'estimar': ['Calcular más o menos, para saber si una respuesta tiene sentido.', '19 × 5 es casi 20 × 5 = 100.']
  },
  units: [
    ['contar', 'Los números', 'Qué vale cada cifra, comparar y redondear.', [
      ['El lugar importa', 'La misma cifra vale distinto según dónde está: en 50 el 5 son cincuenta, en 5 son cinco.'],
      ['Decena y centena', '10 unidades hacen 1 decena. 10 decenas hacen 1 centena.'],
      ['Comparar', 'Gana el que tiene más cifras. Si empatan, compara desde la izquierda.'],
      ['Redondear', 'Mira la cifra que sigue: 5 o más, sube; 4 o menos, se queda.']
    ], [
      ['Unidades y decenas', 'learn', [
        T('Contar en grupos de diez', 'Contar uno por uno cansa. Por eso juntamos de 10 en 10. Cada barra azul es una decena y los cubitos naranjas son unidades sueltas. Aquí hay 2 decenas y 4 unidades: **24**.', { fig: { k: 'ten', t: 2, u: 4 } }),
        w('¿Qué número es?', 36, '3 barras de 10 son 30, más 6 sueltos: 36.', { fig: { k: 'ten', t: 3, u: 6 } }),
        w('¿Y este?', 50, '5 decenas y ninguna unidad suelta. El 0 guarda ese lugar vacío.', { fig: { k: 'ten', t: 5, u: 0 } }),
        T('Diez barras: una centena', 'Diez decenas juntas hacen una placa de 100. Se lee de izquierda a derecha: centenas, decenas, unidades.', { fig: { k: 'ten', h: 1, t: 3, u: 5 } }),
        w('Escribe el número que forman los bloques.', 243, '2 centenas, 4 decenas y 3 unidades: 200 + 40 + 3.', { fig: { k: 'ten', h: 2, t: 4, u: 3 } }),
        Q('En el número 78, ¿cuánto vale el 7?', ['70', '7', '700', '78'], 'Está en el lugar de las decenas: 7 grupos de 10.'),
        P([['3 decenas', '30'], ['3 centenas', '300'], ['3 unidades', '3'], ['3 unidades de mil', '3 000']])
      ]],
      ['Comparar y redondear', 'practice', [
        N('valor', 2),
        T('¿Cuál es mayor?', 'Mira primero cuántas cifras tienen. Si tienen las mismas, compara desde la **izquierda**, porque ahí están los grupos grandes.', { steps: ['¿487 o 512?', 'Los dos tienen 3 cifras', 'Centenas: 4 contra 5', 'Gana 512. Lo demás ya no importa.'] }),
        N('comparar', 1),
        O('Ordena de menor a mayor', ['98', '109', '190', '901'], 'Primero el de dos cifras. Después se comparan las centenas.'),
        T('Números redondos', 'Redondear es ir al número «cómodo» más cercano. El 47 está entre 40 y 50, y le queda más cerca el 50.', { fig: { k: 'line', from: 40, to: 50, step: 1, mark: 47, every: 5 } }),
        N('redondear', 2),
        Q('¿Qué signo va? $305$ __ $350$', ['<', '>', '=', '+'], 'La punta señala al menor. Empatan en centenas, pero 0 decenas es menos que 5.')
      ]]
    ]],
    ['sumar', 'Sumar', 'Juntar cantidades y llevar decenas.', [
      ['Sumar es juntar', 'También es avanzar en la recta numérica.'],
      ['El orden no importa', '3 + 8 da lo mismo que 8 + 3. Empieza por el mayor.'],
      ['Llevar', 'Si una columna pasa de 9, diez unidades se convierten en una decena.']
    ], [
      ['Juntar y avanzar', 'learn', [
        T('Sumar es avanzar', 'Para sumar 6 + 3, párate en el 6 y da 3 pasos a la derecha. Llegas al 9.', { fig: { k: 'line', from: 0, to: 12, hops: [[6, 9, '+3']], every: 2 } }),
        w('Mira el salto. ¿Cuánto es 5 + 4?', 9, 'Sales del 5 y avanzas 4: llegas a 9.', { fig: { k: 'line', from: 0, to: 12, hops: [[5, 9, '+4']], every: 5 } }),
        T('El truco del 10', 'Completa 10 primero. Para 8 + 5: al 8 le faltan 2, los tomas del 5 y quedan 3.', { steps: ['$8 + 5$', '$8 + 2 = 10$', 'Del 5 quedan 3', '$10 + 3 = 13$'], fig: { k: 'line', from: 6, to: 14, hops: [[8, 10, '+2'], [10, 13, '+3']] } }),
        w('Usa el truco del 10: $9 + 6$', 15, 'Al 9 le falta 1. Quedan 5: 10 + 5 = 15.'),
        w('Usa el truco del 10: $7 + 8$', 15, 'Al 8 le faltan 2. Del 7 quedan 5: 15.'),
        Q('¿Cuál da lo mismo que $4 + 9$?', ['$9 + 4$', '$9 − 4$', '$4 × 9$', '$5 + 9$'], 'Al sumar, puedes cambiar el orden de los sumandos.'),
        w('En el bus van 12 personas y suben 7. ¿Cuántas van ahora?', 19, '$12 + 7 = 19$.')
      ]],
      ['Llevar a la siguiente columna', 'practice', [
        T('Cuando la columna se llena', 'Suma primero las unidades. Si salen 10 o más, diez de ellas se cambian por una decena: eso es **llevar 1**.', { steps: ['$47 + 25$', 'Unidades: $7 + 5 = 12$. Escribes 2 y llevas 1', 'Decenas: $4 + 2 + 1 = 7$', 'Resultado: $72$'] }),
        N('suma', 3),
        T('Con tres cifras es igual', 'Vas columna por columna, siempre de derecha a izquierda.', { steps: ['$368 + 157$', 'Unidades: $8 + 7 = 15$. Escribes 5, llevas 1', 'Decenas: $6 + 5 + 1 = 12$. Escribes 2, llevas 1', 'Centenas: $3 + 1 + 1 = 5$', 'Resultado: $525$'] }),
        N('sumaGrande', 2),
        Q('¿Cuál es una buena estimación de $198 + 305$?', ['500', '400', '5 000', '603'], '200 + 300 = 500. Estimar te avisa si te equivocaste por mucho.')
      ]]
    ]],
    ['restar', 'Restar', 'Quitar, comparar y pedir prestado.', [
      ['Restar es quitar', 'También sirve para saber cuánto falta o cuánta diferencia hay.'],
      ['Pedir prestado', 'Si arriba no alcanza, cambia una decena por 10 unidades.'],
      ['Comprobar', 'Lo que quedó más lo que quitaste debe dar el número inicial.']
    ], [
      ['Quitar y comparar', 'learn', [
        T('Restar es retroceder', 'Para 9 − 4, párate en el 9 y camina 4 pasos a la izquierda.', { fig: { k: 'line', from: 0, to: 12, hops: [[9, 5, '−4']], every: 3 } }),
        w('Calcula: $11 − 3$', 8, 'Desde 11 retrocedes 3.', { fig: { k: 'line', from: 0, to: 12, mark: 11, every: 3 } }),
        w('Tienes 15 dólares y gastas 6. ¿Cuánto te queda?', 9, '$15 − 6 = 9$.'),
        T('¿Cuánto falta?', 'La resta también responde «¿cuánto le falta para llegar?» o «¿cuántos más tiene?». Es la distancia entre dos números.', { fig: { k: 'line', from: 0, to: 20, step: 1, every: 5, hops: [[12, 18, '¿cuánto?']] } }),
        w('Ana tiene 18 años y Leo 12. ¿Cuántos años más tiene Ana?', 6, 'De 12 a 18 hay 6.'),
        Q('Hiciste $20 − 8 = 12$. ¿Cómo lo compruebas?', ['$12 + 8 = 20$', '$20 + 8 = 28$', '$12 − 8 = 4$', '$20 + 12 = 32$'], 'Lo que quedó más lo que quitaste vuelve a dar el total.')
      ]],
      ['Pedir prestado', 'practice', [
        T('Cuando arriba no alcanza', 'En 52 − 27 no puedes quitar 7 de 2. Abres una decena: 52 se convierte en 4 decenas y 12 unidades. Vale lo mismo.', { steps: ['$52 − 27$', 'Abre una decena: 4 decenas y 12 unidades', 'Unidades: $12 − 7 = 5$', 'Decenas: $4 − 2 = 2$', 'Resultado: $25$'] }),
        N('resta', 3),
        w('Calcula: $300 − 45$', 255, '300 − 40 = 260 y 260 − 5 = 255. Quitar por partes evita los ceros.'),
        Q('¿Dónde está el error? $63 − 28 = 45$', ['No se descontó la decena prestada', 'Se sumó en vez de restar', 'Está bien', 'Las unidades están mal'], '13 − 8 = 5 está bien. Pero quedan 5 decenas, no 6: 5 − 2 = 3. Da 35.'),
        w('Un libro tiene 240 páginas. Leíste 85. ¿Cuántas faltan?', 155, '$240 − 85 = 155$. Comprueba: 155 + 85 = 240.')
      ]]
    ]],
    ['multiplicar', 'Multiplicar', 'Sumar muchas veces lo mismo, pero rápido.', [
      ['Grupos iguales', '4 × 3 son 4 grupos de 3: 3 + 3 + 3 + 3.'],
      ['El orden no importa', '4 × 3 = 3 × 4. Con eso te ahorras media tabla.'],
      ['Separar', '14 × 6 es 10 × 6 más 4 × 6.'],
      ['Por 10 y por 100', 'Agrega uno o dos ceros al final.']
    ], [
      ['Grupos iguales', 'learn', [
        T('Sumar lo mismo varias veces', 'Tres canastas con 4 frutas cada una son 4 + 4 + 4. En vez de escribir tanto, decimos **3 × 4 = 12**. El 3 y el 4 se llaman factores.', { fig: { k: 'groups', n: 3, each: 4 } }),
        w('¿Cuántas hay en total?', 10, '2 grupos de 5: $2 × 5 = 10$.', { fig: { k: 'groups', n: 2, each: 5 } }),
        T('Filas y columnas', '3 filas de 5 puntos son 15. Si giras la hoja son 5 filas de 3, y siguen siendo 15. Por eso 3 × 5 = 5 × 3.', { fig: { k: 'dots', rows: 3, cols: 5 } }),
        w('Cuenta por filas.', 24, '4 filas de 6: $4 × 6 = 24$.', { fig: { k: 'dots', rows: 4, cols: 6 } }),
        Q('$5 + 5 + 5 + 5$ es lo mismo que…', ['$4 × 5$', '$5 × 5$', '$4 + 5$', '$5 × 3$'], 'El 5 aparece 4 veces.'),
        N('tabla', 2),
        P([['$7 × 1$', '7'], ['$7 × 0$', '0'], ['$7 × 10$', '70'], ['$7 × 2$', '14']], 'Une cada multiplicación con su resultado')
      ]],
      ['Trucos para las tablas', 'practice', [
        T('No memorices todo', 'Con pocas tablas sacas las demás.', { steps: ['×2: el doble. $2 × 7 = 14$', '×4: el doble del doble. $4 × 7 = 28$', '×5: la mitad de ×10. $5 × 8 = 40$', '×9: por 10 menos una vez. $9 × 6 = 60 − 6 = 54$'] }),
        N('tabla', 3),
        w('Usa el truco del 9: $9 × 8$', 72, '$80 − 8 = 72$.'),
        T('Números de dos cifras', 'Separa el número grande en decenas y unidades, multiplica cada parte y suma.', { steps: ['$23 × 4$', '$20 × 4 = 80$', '$3 × 4 = 12$', '$80 + 12 = 92$'] }),
        N('multiplicar', 2),
        w('Una caja trae 12 huevos. ¿Cuántos hay en 6 cajas?', 72, '$12 × 6 = 60 + 12 = 72$.')
      ]],
      ['Dos cifras por dos cifras', 'practice', [
        T('Primero las unidades, después las decenas', 'Multiplica por cada cifra de abajo por separado. La segunda es una decena, por eso su resultado lleva un cero.', { steps: ['$34 × 12$', 'Por las unidades: $34 × 2 = 68$', 'Por la decena: $34 × 10 = 340$', 'Suma: $68 + 340 = 408$'] }),
        w('Calcula: $25 × 12$', 300, '$25 × 2 = 50$ y $25 × 10 = 250$.'),
        w('Calcula: $31 × 23$', 713, '$31 × 3 = 93$ y $31 × 20 = 620$.'),
        w('Calcula: $46 × 100$', 4600, 'Dos ceros más: 4 600.'),
        Q('Estima: $49 × 21$ es más o menos…', ['1 000', '100', '700', '10 000'], '50 × 20 = 1 000. El exacto es 1 029.'),
        w('Un teatro tiene 18 filas de 25 asientos. ¿Cuántos asientos hay?', 450, '$25 × 18 = 25 × 20 − 25 × 2 = 500 − 50$.')
      ]]
    ]],
    ['dividir', 'Dividir', 'Repartir en partes iguales y saber qué sobra.', [
      ['Repartir', '12 ÷ 3: reparto 12 cosas entre 3. ¿Cuántas le tocan a cada uno?'],
      ['Al revés de multiplicar', 'Si 3 × 4 = 12, entonces 12 ÷ 3 = 4.'],
      ['Resto', 'Lo que sobra. Siempre es menor que el número entre el que repartes.'],
      ['Nunca para cero', 'No se puede repartir entre nadie: esa división no existe.']
    ], [
      ['Repartir', 'learn', [
        T('Partes iguales', '12 galletas para 3 personas: a cada una le tocan 4. Se escribe **12 ÷ 3 = 4** y el resultado se llama cociente.', { fig: { k: 'groups', n: 3, each: 4 } }),
        w('Repartes 15 lápices entre 5 niños. ¿Cuántos le tocan a cada uno?', 3, '$5 × 3 = 15$.', { fig: { k: 'groups', n: 5, each: 3 } }),
        T('Pregúntale a la tabla', 'Dividir es buscar el número que falta en una multiplicación.', { steps: ['$42 ÷ 6 = ?$', 'Piensa: ¿6 por cuánto da 42?', '$6 × 7 = 42$', 'Entonces $42 ÷ 6 = 7$'] }),
        N('dividir', 3),
        Q('Si $8 × 9 = 72$, ¿cuánto es $72 ÷ 9$?', ['8', '9', '63', '81'], 'Multiplicar y dividir se deshacen.'),
        Q('¿Cuánto es $5 ÷ 0$?', ['No se puede', '0', '5', '1'], 'Ningún número multiplicado por 0 da 5.')
      ]],
      ['Lo que sobra', 'practice', [
        T('No siempre es exacto', 'Si repartes 13 entre 4, a cada uno le tocan 3 y sobra 1. Ese 1 es el resto.', { fig: { k: 'groups', n: 4, each: 3, rest: 1 } }),
        N('resto', 2),
        Q('Divides un número para 5. ¿Qué resto es **imposible**?', ['5', '4', '0', '1'], 'Si sobraran 5, alcanzaría para darle uno más a cada uno.'),
        T('Dividir números grandes', 'Ve cifra por cifra, de izquierda a derecha. Lo que sobra de una pasa a la siguiente.', { steps: ['$84 ÷ 6$', '8 decenas entre 6: toca 1 y sobran 2 decenas', 'Esas 2 decenas y el 4 hacen 24', '$24 ÷ 6 = 4$', 'Resultado: $14$'] }),
        w('Calcula: $96 ÷ 4$', 24, '9 entre 4 da 2 y sobra 1. Queda 16, y 16 entre 4 da 4.'),
        w('Calcula: $135 ÷ 5$', 27, '13 entre 5 da 2 y sobran 3. Queda 35, y 35 entre 5 da 7.'),
        w('Van 50 personas y en cada auto caben 4. ¿Cuántos autos hacen falta?', 13, '50 ÷ 4 da 12 y sobran 2 personas. No las dejas: hace falta uno más.')
      ]]
    ]],
    ['orden', 'Problemas y orden', 'Elegir la operación y resolver en el orden correcto.', [
      ['Pistas', 'Juntar: suma. Quitar o comparar: resta. Repetir: multiplica. Repartir: divide.'],
      ['Orden', 'Paréntesis, después × y ÷, al final + y −.'],
      ['Empates', 'Si hay varias del mismo nivel, ve de izquierda a derecha.']
    ], [
      ['¿Qué operación uso?', 'learn', [
        T('Primero entiende, después calcula', 'Antes de tocar los números, cuéntate la historia con tus palabras: ¿qué tengo?, ¿qué me preguntan?, ¿se junta, se quita, se repite o se reparte?'),
        P([['«en total»', 'sumar'], ['«cuánto queda»', 'restar'], ['«cada caja trae 6, hay 8»', 'multiplicar'], ['«en partes iguales»', 'dividir']], 'Une cada frase con la operación que suele pedir'),
        w('Compras 3 jugos de 2 dólares y un pan de 1 dólar. ¿Cuánto pagas?', 7, 'Jugos: $3 × 2 = 6$. Más el pan: 7.'),
        w('Pagas esa cuenta de 7 dólares con un billete de 20. ¿Cuánto te devuelven?', 13, '$20 − 7 = 13$.'),
        O('Ordena los pasos para resolver un problema', ['Leer y contarlo con tus palabras', 'Decidir qué operación sirve', 'Calcular', 'Revisar si la respuesta tiene sentido'], 'El último paso atrapa casi todos los errores.'),
        w('4 amigos juntan 60 dólares en partes iguales. Uno ya puso 9. ¿Cuánto le falta poner?', 6, 'A cada uno le toca $60 ÷ 4 = 15$. Le faltan $15 − 9 = 6$.')
      ]],
      ['El orden importa', 'practice', [
        T('No siempre de izquierda a derecha', 'En 2 + 3 × 4, el 3 × 4 son grupos: hay que armarlos antes de sumar.', { steps: ['$2 + 3 × 4$', 'Primero la multiplicación: $2 + 12$', 'Después la suma: $14$', 'Con paréntesis cambia: $(2 + 3) × 4 = 20$'] }),
        N('jerarquia', 2),
        O('¿Qué se resuelve primero?', ['Paréntesis', 'Multiplicación y división', 'Suma y resta'], 'Es un acuerdo para que a todos nos dé lo mismo.'),
        w('Calcula: $(10 − 4) × 3$', 18, 'Primero el paréntesis: $6 × 3$.'),
        w('Calcula: $20 − 12 ÷ 4$', 17, 'Primero $12 ÷ 4 = 3$. Luego $20 − 3$.'),
        w('Calcula: $24 ÷ 4 × 2$', 12, 'Mismo nivel: de izquierda a derecha. $6 × 2 = 12$.'),
        Q('¿Dónde van los paréntesis para que dé 21? $3 × 2 + 5$', ['$3 × (2 + 5)$', '$(3 × 2) + 5$', '$3 × 2 + (5)$', '$(3) × 2 + 5$'], '$3 × 7 = 21$. Sin ellos daría 11.')
      ]]
    ]],
    ['divisores', 'Múltiplos y divisores', 'Los números por dentro: primos, MCD y mcm.', [
      ['Múltiplos', 'Los de 4: 4, 8, 12, 16… Nunca se acaban.'],
      ['Divisores', 'Los de 12: 1, 2, 3, 4, 6 y 12. Sí se acaban.'],
      ['Trucos', 'Para 2: termina en par. Para 5: en 0 o 5. Para 3: sus cifras suman un múltiplo de 3.'],
      ['MCD y mcm', 'MCD: el divisor más grande que comparten. mcm: el primer múltiplo que comparten.']
    ], [
      ['¿Se puede repartir exacto?', 'learn', [
        T('Múltiplos y divisores', 'Son dos formas de mirar lo mismo. Como 3 × 4 = 12, el 12 es **múltiplo** de 3, y el 3 es **divisor** de 12.', { fig: { k: 'dots', rows: 3, cols: 4 } }),
        M('¿Cuáles son múltiplos de 6?', ['12', '30'], ['16', '22'], '12 es 6 × 2 y 30 es 6 × 5.'),
        M('¿Cuáles son divisores de 20?', ['4', '10'], ['3', '40'], '20 ÷ 4 y 20 ÷ 10 son exactas. 40 es múltiplo, no divisor.'),
        T('Trucos sin dividir', 'Para saber si un número se divide para 3, suma sus cifras.', { steps: ['¿174 se divide para 3?', '$1 + 7 + 4 = 12$', '12 está en la tabla del 3', '¡Sí! $174 ÷ 3 = 58$'] }),
        N('divisible', 3),
        Q('Tienes 45 fichas. ¿Puedes hacer filas de 9 sin que sobre ninguna?', ['Sí, 5 filas', 'No, sobra 1', 'No, sobran 5', 'Sí, 9 filas'], '4 + 5 = 9, así que se divide para 9: 45 ÷ 9 = 5.')
      ]],
      ['Primos', 'practice', [
        T('Los ladrillos de los números', 'Un número primo solo se divide para 1 y para él mismo. Todos los demás se arman multiplicando primos.', { steps: ['$60 = 2 × 30$', '$30 = 2 × 15$', '$15 = 3 × 5$', '$60 = 2 × 2 × 3 × 5$'] }),
        N('primo', 2),
        Q('¿Por qué el 1 no es primo?', ['Tiene un solo divisor', 'Es impar', 'Es muy pequeño', 'Sí es primo'], 'Un primo tiene exactamente dos divisores: 1 y él mismo.'),
        Q('¿Cuál es el único primo que es par?', ['2', '4', '0', '10'], 'Los demás pares se dividen para 2.'),
        G('Descompón en primos', '18 = 2 × ___ × ___', ['3', '3'], ['9', '2', '6'], '18 = 2 × 9 y 9 = 3 × 3.'),
        w('¿Cuánto es $2 × 2 × 7$?', 28, 'Esa es la descomposición de 28.')
      ]],
      ['MCD y mcm', 'practice', [
        T('El divisor más grande en común', 'Quieres hacer bolsitas iguales con 12 caramelos y 18 chicles, sin que sobre nada. ¿Cuántas bolsitas como máximo?', { steps: ['Divisores de 12: 1, 2, 3, 4, 6, 12', 'Divisores de 18: 1, 2, 3, 6, 9, 18', 'En común: 1, 2, 3, 6', 'El mayor es 6: seis bolsitas'] }),
        N('mcd', 2),
        T('El primer encuentro', 'Un bus pasa cada 6 minutos y otro cada 8. Salen juntos. ¿Cuándo vuelven a coincidir?', { steps: ['De 6 en 6: 6, 12, 18, **24**, 30…', 'De 8 en 8: 8, 16, **24**, 32…', 'El primero en común es 24', 'Coinciden a los 24 minutos'] }),
        N('mcm', 2),
        Q('Riegas una planta cada 3 días y otra cada 5. Hoy regaste las dos. ¿En cuántos días vuelves a regar las dos?', ['15', '8', '3', '30'], 'Es el mínimo común múltiplo de 3 y 5.')
      ]]
    ]],
    ['potencias', 'Potencias y raíces', 'Multiplicar un número por sí mismo, y deshacerlo.', [
      ['Potencia', '$5^2 = 5 × 5$. El número pequeño dice cuántas veces aparece.'],
      ['Cuadrado', 'Se llama así porque cuenta los puntos de un cuadrado.'],
      ['Raíz', '$sqrt(36) = 6$ porque $6 × 6 = 36$.'],
      ['Potencias de 10', '$10^3 = 1 000$: tantos ceros como dice el exponente.']
    ], [
      ['Al cuadrado', 'learn', [
        T('Un cuadrado de puntos', '5 filas de 5 puntos forman un cuadrado: 5 × 5 = 25. Se escribe $5^2$ y se lee «cinco al cuadrado».', { fig: { k: 'dots', rows: 5, cols: 5 } }),
        Q('$4^2$ es igual a…', ['16', '8', '6', '42'], 'Es $4 × 4$, no $4 × 2$.'),
        N('cuadrado', 2),
        T('Más de dos veces', 'La potencia dice cuántas veces se repite el número en la multiplicación.', { steps: ['$2^5$', '$2 × 2 × 2 × 2 × 2$', '$4 × 2 × 2 × 2 = 8 × 2 × 2 = 16 × 2$', 'Resultado: $32$'] }),
        w('Calcula: $3^3$', 27, '$3 × 3 = 9$ y $9 × 3 = 27$.'),
        P([['$10^2$', '100'], ['$10^3$', '1 000'], ['$2^3$', '8'], ['$1^9$', '1']])
      ]],
      ['La raíz', 'practice', [
        T('¿De qué lado es el cuadrado?', 'La raíz cuadrada hace la pregunta al revés: si el cuadrado tiene 49 puntos, ¿cuántos hay en cada fila? Son 7.', { fig: { k: 'dots', rows: 7, cols: 7 } }),
        N('cuadrado', 3),
        Q('$sqrt(50)$ está entre…', ['7 y 8', '5 y 6', '24 y 26', '8 y 9'], '$7^2 = 49$ y $8^2 = 64$. Queda apenas arriba de 7.'),
        w('Un terreno cuadrado tiene 81 metros cuadrados. ¿Cuánto mide cada lado?', 9, '$sqrt(81) = 9$ metros.'),
        w('Calcula: $2 × 5^2$', 50, 'La potencia va antes que la multiplicación: $2 × 25$.')
      ]]
    ]],
    ['negativos', 'Números negativos', 'Debajo de cero: deudas, frío y sótanos.', [
      ['Debajo de cero', '−3 está tres pasos a la izquierda del cero.'],
      ['Comparar', 'Más a la derecha, mayor. −2 es mayor que −8.'],
      ['Sumar y restar', 'Sumar es ir a la derecha; restar, a la izquierda.'],
      ['Signos al multiplicar', 'Iguales dan más. Distintos dan menos.']
    ], [
      ['Al otro lado del cero', 'learn', [
        T('Hay números antes del cero', 'Si hace 3 grados bajo cero, el termómetro marca −3. El cero está en medio: a la derecha los positivos, a la izquierda los negativos.', { fig: { k: 'line', from: -5, to: 5, mark: -3 } }),
        w('¿Qué número marca el punto?', ['−4', '-4'], 'Cuatro pasos a la izquierda del cero.', { fig: { k: 'line', from: -6, to: 6, mark: -4, every: 3 } }),
        O('Ordena de menor a mayor', ['−7', '−2', '0', '3'], 'Lo más a la izquierda en la recta es lo menor.'),
        Q('¿Qué ciudad está más fría?', ['−12 grados', '−5 grados', '0 grados', '4 grados'], 'Es la que está más lejos por debajo del cero.'),
        T('Moverse por la recta', 'Hace −2 grados y sube 5. Desde −2 avanzas 5 a la derecha: llegas a 3.', { fig: { k: 'line', from: -4, to: 6, hops: [[-2, 3, '+5']] } }),
        N('negativos', 3)
      ]],
      ['Operar con signos', 'practice', [
        T('Quitar una deuda', 'Tener −4 es deber 4. Si alguien te **quita** esa deuda, estás mejor: restar un negativo es sumar.', { steps: ['$6 − (−4)$', 'Menos con menos se vuelve más: $6 + 4$', 'Resultado: $10$'] }),
        N('signos', 2),
        w('Calcula: $−5 − 3$', ['−8', '-8'], 'Debías 5 y ahora debes 3 más.'),
        T('Multiplicar con signos', 'Si debes 2 dólares a 3 personas, tienes $3 × (−2) = −6$. Con signos distintos da negativo; con signos iguales, positivo.'),
        P([['$4 × (−3)$', '−12'], ['$(−4) × (−3)$', '12'], ['$(−8) ÷ 4$', '−2'], ['$(−8) ÷ (−4)$', '2']]),
        w('Estás en el piso 4 y bajas 6 pisos. ¿En qué piso quedas?', ['−2', '-2'], '$4 − 6 = −2$: el segundo sótano.')
      ]]
    ]],
    ['medidas', 'Medidas y dinero', 'Tiempo, distancia, peso y compras del día a día.', [
      ['Longitud', '1 km = 1 000 m. 1 m = 100 cm. 1 cm = 10 mm.'],
      ['Peso', '1 kg = 1 000 g. En la calle también se usa la libra.'],
      ['Capacidad', '1 litro = 1 000 mililitros.'],
      ['Tiempo', 'Va de 60 en 60: 1 hora = 60 minutos, 1 minuto = 60 segundos.']
    ], [
      ['Convertir medidas', 'learn', [
        T('De grande a pequeño, multiplica', 'Un metro tiene 100 centímetros. Al pasar a una medida más pequeña salen **más** pedacitos, así que multiplicas. Al revés, divides.', { steps: ['3 metros en centímetros', '$3 × 100 = 300$ cm', '4 500 gramos en kilos', '$4 500 ÷ 1 000 = 4.5$ kg'] }),
        P([['1 kilómetro', '1 000 metros'], ['1 metro', '100 centímetros'], ['1 centímetro', '10 milímetros'], ['1 litro', '1 000 mililitros']]),
        w('¿Cuántos centímetros son 5 metros?', 500, '$5 × 100$.'),
        w('¿Cuántos kilos son 3 000 gramos?', 3, '$3 000 ÷ 1 000$.'),
        Q('¿Qué unidad usarías para el peso de una manzana?', ['gramos', 'kilómetros', 'litros', 'toneladas'], 'Una manzana pesa cerca de 200 gramos.'),
        w('Una botella tiene 2 litros. ¿Cuántos vasos de 250 mililitros llena?', 8, '2 litros son 2 000 ml. $2 000 ÷ 250 = 8$.')
      ]],
      ['Tiempo y compras', 'practice', [
        T('El reloj cuenta de 60 en 60', 'Al sumar horas, cuando los minutos llegan a 60 se convierten en una hora más.', { steps: ['Película: empieza 3:40 y dura 1 h 35 min', 'Horas: $3 + 1 = 4$', 'Minutos: $40 + 35 = 75$, que es 1 h 15 min', 'Termina a las 5:15'] }),
        w('¿Cuántos minutos son 2 horas y media?', 150, '$2 × 60 = 120$ más 30.'),
        Q('Una clase empieza a las 7:50 y dura 45 minutos. ¿A qué hora termina?', ['8:35', '7:95', '8:45', '8:25'], 'Faltan 10 para las 8:00 y sobran 35.'),
        w('Compras algo de 13 dólares y pagas con 20. ¿Cuánto es el vuelto?', 7, '$20 − 13 = 7$.'),
        w('Ganas 15 dólares al día y trabajas 6 días. Gastas 40. ¿Cuánto ahorras?', 50, '$15 × 6 = 90$ y $90 − 40 = 50$.'),
        Q('6 panes cuestan 90 centavos y 10 panes cuestan 1.20 dólares. ¿Qué conviene más?', ['Los 10 panes: 12 centavos cada uno', 'Los 6 panes: 15 centavos cada uno', 'Cuestan igual', 'No se puede saber'], 'Compara el precio de **uno**: 90 ÷ 6 = 15 y 120 ÷ 10 = 12.')
      ]]
    ]]
  ]
});
