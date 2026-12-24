import { C, G, M, O, P, Q, R, T, W, build } from './kit.js';

const py = { lang: 'python' };
const t = (title, body, code, extra) => T(title, body, { code, ...py, ...extra });
const r = (code, o, e, q) => R('python', code, o, e, q);
const c = (q, start, sol, check, e, extra) => C('python', q, start, sol, check, e, extra);

// ---------- Fundamentos: pensar como programador, sin teclear todavía ----------
export const logic = build({
  glossary: {
    'algoritmo|algoritmos': ['Una lista de pasos claros y ordenados para resolver algo.', 'Una receta de cocina es un algoritmo.'],
    'programa|programas': ['Un algoritmo escrito en un lenguaje que la computadora entiende.', 'Una app del celular es un programa.'],
    'instrucción|instrucciones': ['Una orden que la computadora ejecuta.', '`print("Hola")` es una instrucción.'],
    'variable|variables': ['Una caja con nombre donde guardas un dato.', '`edad = 17` guarda 17 en la caja `edad`.'],
    'condición|condiciones': ['Una pregunta que solo puede responderse con verdadero o falso.', '`edad >= 18`'],
    'bucle|bucles': ['Repite un grupo de instrucciones varias veces.', 'Como poner una canción en repetir.'],
    'función|funciones': ['Un grupo de instrucciones con nombre que puedes usar cuando quieras.', 'Como un botón que hace varias cosas.'],
    'parámetro|parámetros': ['El dato que le entregas a una función para que trabaje.', 'En `saludar(nombre)` es `nombre`.'],
    'bug|bugs': ['Un error en el programa que hace que no funcione como esperabas.', 'La palabra significa «bicho» en inglés.'],
    'depurar': ['Buscar y arreglar los errores de un programa.', 'En inglés se dice debug.'],
    'lenguaje|lenguajes': ['La forma de escribir instrucciones para la computadora.', 'Python, JavaScript y SQL son lenguajes.']
  },
  units: [
    ['pasos', 'Pensar en pasos', 'Qué es un algoritmo y por qué el orden importa.', [
      ['Algoritmo', 'Pasos claros, en orden y que terminan.'],
      ['La computadora es literal', 'Hace exactamente lo que escribes, no lo que querías decir.'],
      ['Entrada, proceso, salida', 'Casi todo programa recibe datos, hace algo con ellos y muestra un resultado.']
    ], [
      ['Algoritmos', 'learn', [
        T('Una receta para la computadora', 'Un algoritmo es una lista de pasos. La computadora los sigue al pie de la letra: si falta uno, no lo adivina.', { steps: ['Receta: hacer un té', '1. Hervir agua', '2. Poner la bolsita en la taza', '3. Echar el agua', 'Si cambias el orden, no sale té.'] }),
        O('Ordena el algoritmo para enviar un mensaje', ['Abrir el chat', 'Escribir el texto', 'Revisar que esté bien', 'Tocar enviar'], 'Un paso fuera de lugar cambia el resultado.'),
        Q('¿Cuál instrucción es más clara para una computadora?', ['Avanza 3 pasos', 'Avanza un poco', 'Ve por allá', 'Muévete cuando puedas'], 'Las instrucciones deben ser exactas.'),
        P([['Entrada', 'los datos que recibes'], ['Proceso', 'lo que haces con ellos'], ['Salida', 'el resultado que muestras']]),
        Q('Una calculadora suma 2 + 3 y muestra 5. ¿Cuál es la salida?', ['5', '2 + 3', 'La suma', 'El botón ='], 'Entrada: 2 y 3. Proceso: sumar. Salida: 5.')
      ]],
      ['Cajas con nombre', 'practice', [
        t('Variables', 'Una variable es una caja con etiqueta. El signo `=` **guarda**: lo de la derecha entra en la caja de la izquierda.', 'puntos = 10\npuntos = puntos + 5\nprint(puntos)'),
        r('vidas = 3\nvidas = vidas - 1\nprint(vidas)', ['2', '3', 'vidas', '-1'], 'Se toma lo que había (3), se resta 1 y se vuelve a guardar.'),
        r('a = 1\nb = a\na = 5\nprint(b)', ['1', '5', 'a', '6'], '`b` copió el 1 antes de que `a` cambiara. No quedan conectadas.'),
        G('Completa para que muestre 20', 'precio = ___\ntotal = precio * ___\nprint(total)', ['10', '2'], ['precio', '5'], '10 · 2 = 20.', { ...py, either: true }),
        O('Ordena para intercambiar lo que hay en `a` y `b`', ['guardado = a', 'a = b', 'b = guardado'], 'Sin la caja extra, perderías el valor de `a`.', py)
      ]]
    ]],
    ['decidir', 'Decidir', 'Programas que eligen qué hacer.', [
      ['Condición', 'Una pregunta de sí o no.'],
      ['Si… si no…', 'Con `if` haces algo solo cuando la condición se cumple; con `else`, lo contrario.'],
      ['y / o', 'Con `and` deben cumplirse las dos; con `or` basta una.']
    ], [
      ['Si… entonces', 'learn', [
        t('Elegir un camino', 'Si la condición es verdadera se ejecuta lo de adentro. Si no, se ejecuta el `else`. Nunca los dos.', 'lluvia = True\nif lluvia:\n    print("Lleva paraguas")\nelse:\n    print("Ve tranquilo")'),
        r('edad = 15\nif edad >= 18:\n    print("Pasa")\nelse:\n    print("Espera")', ['Espera', 'Pasa', 'PasaEspera', '15'], '15 no es mayor o igual que 18.'),
        P([['==', 'igual a'], ['!=', 'distinto de'], ['>=', 'mayor o igual'], ['<', 'menor que']], 'Une cada símbolo con su significado'),
        Q('Para comparar si dos valores son iguales se usa…', ['`==`', '`=`', '`=>`', '`!=`'], 'Un solo `=` guarda; dos comparan. Es el error más común al empezar.'),
        r('hora = 14\nif hora < 12:\n    print("mañana")\nelif hora < 19:\n    print("tarde")\nelse:\n    print("noche")', ['tarde', 'mañana', 'noche', 'tardenoche'], 'Se revisan en orden y se queda con la primera que se cumple.')
      ]],
      ['Combinar condiciones', 'practice', [
        T('and, or, not', 'Con `and` deben cumplirse **las dos**. Con `or` basta **una**. `not` le da la vuelta.'),
        r('tiene_boleto = True\nedad = 10\nprint(tiene_boleto and edad >= 12)', ['False', 'True', '10', 'and'], 'Una de las dos falla, así que `and` da falso.'),
        r('es_feriado = False\nes_domingo = True\nprint(es_feriado or es_domingo)', ['True', 'False', 'or', 'es_domingo'], 'Con `or` basta que una sea verdadera.'),
        Q('Puedes entrar si tienes invitación y no estás en la lista negra. ¿Qué condición usas?', ['`invitacion and not bloqueado`', '`invitacion or bloqueado`', '`not invitacion and bloqueado`', '`invitacion and bloqueado`'], 'Las dos cosas a la vez, y la segunda negada.'),
        M('Si `x = 7`, ¿cuáles son verdaderas?', ['`x > 5 and x < 10`', '`x == 7 or x == 0`'], ['`x > 7`', '`not x == 7`'], '7 no es mayor que 7.')
      ]]
    ]],
    ['repetir', 'Repetir y reutilizar', 'Bucles, funciones y caza de bugs.', [
      ['Bucle', 'Repite instrucciones. Con `for` un número conocido de veces; con `while` mientras algo se cumpla.'],
      ['Función', 'Escribes una vez, usas muchas.'],
      ['Depurar', 'Sigue el código línea por línea anotando cuánto vale cada variable.']
    ], [
      ['Bucles', 'learn', [
        t('Que repita la máquina', 'Un bucle repite lo que tiene adentro. `range(3)` da tres vueltas: 0, 1 y 2.', 'for vuelta in range(3):\n    print("Vuelta", vuelta)'),
        r('total = 0\nfor n in range(4):\n    total = total + n\nprint(total)', ['6', '4', '10', '0'], 'Suma 0 + 1 + 2 + 3.'),
        r('n = 3\nwhile n > 0:\n    print(n)\n    n = n - 1', ['3 2 1', '3 2 1 0', '3 3 3', '1 2 3'], 'Cuando `n` llega a 0 la condición deja de cumplirse. Cada número sale en su línea.'),
        Q('¿Qué pasa si en un `while` la condición nunca deja de cumplirse?', ['El programa se queda repitiendo para siempre', 'Se ejecuta una sola vez', 'La computadora lo corrige', 'No se ejecuta nunca'], 'Se llama bucle infinito.'),
        O('Ordena el código que cuenta del 1 al 3', ['n = 1', 'while n <= 3:', '    print(n)', '    n = n + 1'], 'Si olvidas la última línea, nunca termina.', py)
      ]],
      ['Funciones y bugs', 'practice', [
        t('Un botón que tú inventas', 'Una función guarda pasos con un nombre. El parámetro es lo que le entregas y `return` lo que te devuelve.', 'def doble(numero):\n    return numero * 2\n\nprint(doble(4))\nprint(doble(10))'),
        r('def saludo(nombre):\n    return "Hola " + nombre\n\nprint(saludo("Ana"))', ['Hola Ana', 'Hola nombre', 'saludo Ana', 'Hola'], 'El parámetro `nombre` recibe "Ana".'),
        T('Cazar bugs', 'Un **bug** casi nunca está donde crees. Ve línea por línea y anota cuánto vale cada variable: ahí aparece.'),
        Q('Este código debía sumar 2 y 3. ¿Cuál es el bug?', ['Resta en vez de sumar', 'Falta el `return`', 'Los números van entre comillas', 'No tiene ningún error'], 'Depurar es leer lo que dice, no lo que querías decir.', { code: 'def sumar(a, b):\n    return a - b\n\nprint(sumar(2, 3))', ...py }),
        O('Ordena los pasos para depurar', ['Repetir el error para verlo', 'Encontrar la línea donde algo sale mal', 'Cambiar una sola cosa', 'Probar otra vez'], 'Si cambias varias cosas a la vez, no sabrás cuál lo arregló.'),
        c('Tu primer código de verdad. Completa la función `triple` para que devuelva el número multiplicado por 3.', 'def triple(n):\n    return n', 'def triple(n):\n    return n * 3', { tests: [['triple(2)', 6], ['triple(10)', 30]] }, '¡Ya programaste! Ahora elige el lenguaje que más te llame la atención.')
      ]]
    ]],
    ['verdad', 'Verdadero y falso a fondo', 'Tablas de verdad, negar bien y razonar sin equivocarse.', [
      ['Tabla de verdad', 'Lista todos los casos posibles y su resultado.'],
      ['Negar', 'Lo contrario de «y» es «o», y al revés.'],
      ['Si… entonces', 'Solo falla cuando lo primero se cumple y lo segundo no.']
    ], [
      ['Tablas de verdad', 'learn', [
        T('Todos los casos en una tabla', 'Con dos condiciones hay solo 4 casos. Si los escribes todos, ya no hay dudas.', { fig: { k: 'table', rows: [['A', 'B', 'A and B', 'A or B'], ['sí', 'sí', 'sí', 'sí'], ['sí', 'no', 'no', 'sí'], ['no', 'sí', 'no', 'sí'], ['no', 'no', 'no', 'no']] } }),
        W('Con 3 condiciones, ¿cuántos casos distintos hay?', 8, 'Cada una duplica los casos: 2 × 2 × 2.', { numeric: true }),
        r('a = True\nb = False\nprint(not a or b)', ['False', 'True', 'a', 'Error'], '`not` va primero: `False or False`.'),
        r('print(True or False and False)', ['True', 'False', 'Error', 'None'], '`and` se resuelve antes que `or`: queda `True or False`.'),
        P([['and', 'las dos'], ['or', 'al menos una'], ['not', 'lo contrario']], 'Une cada palabra con lo que exige'),
        Q('«Si llueve, llevo paraguas». ¿Cuándo es mentira?', ['Llueve y no lo llevo', 'No llueve y lo llevo', 'No llueve y no lo llevo', 'Llueve y lo llevo'], 'Si no llueve, no prometí nada.')
      ]],
      ['Negar sin equivocarse', 'practice', [
        T('Lo contrario de «y»', 'Lo contrario de «tengo boleto **y** soy mayor» no es «no tengo boleto y no soy mayor». Basta con que falle **una**: «no tengo boleto **o** no soy mayor».', { steps: ['`not (A and B)` es `not A or not B`', '`not (A or B)` es `not A and not B`'] }),
        Q('Lo contrario de `edad >= 18` es…', ['`edad < 18`', '`edad <= 18`', '`edad > 18`', '`edad != 18`'], 'Con 18 justos la primera se cumple, así que la contraria no debe cumplirse.'),
        r('edad = 10\npase = True\nprint(not (edad > 5 and pase))', ['False', 'True', '10', 'Error'], 'Las dos se cumplen y `not` le da la vuelta.'),
        Q('Lo contrario de «todos aprobaron» es…', ['al menos uno no aprobó', 'nadie aprobó', 'todos reprobaron', 'casi todos aprobaron'], 'Un solo caso basta para romper un «todos».'),
        Q('Ana, Leo y Sol: uno rompió el vaso. Ana dice «fue Leo». Leo dice «yo no fui». Solo uno de los dos dice la verdad y Sol estaba de viaje. ¿Quién fue?', ['No se puede saber', 'Ana', 'Leo', 'Sol'], 'Si fue Leo, Ana dice la verdad y Leo miente. Si fue Ana, Leo dice la verdad y Ana miente. Los dos casos cumplen la pista: hace falta otra.'),
        M('¿Cuáles son equivalentes a `not (x > 3)`?', ['`x <= 3`', '`x < 4` si x es entero'], ['`x < 3`', '`x >= 3`'], 'El 3 sí debe estar incluido.')
      ]]
    ]],
    ['datos', 'Guardar muchos datos', 'Listas, tablas y cómo buscar dentro.', [
      ['Lista', 'Datos en orden. Se cuenta desde el 0.'],
      ['Recorrer', 'Pasar por cada dato una vez.'],
      ['Buscar', 'Uno por uno, o partiendo a la mitad si está ordenado.']
    ], [
      ['Listas', 'learn', [
        t('Una caja con compartimentos', 'Una lista guarda muchos datos bajo un solo nombre. Cada uno tiene un número de posición, y se empieza a contar desde **0**.', 'notas = [8, 10, 6]\nprint(notas[0])\nprint(notas[2])'),
        r('colores = ["rojo", "azul", "verde"]\nprint(colores[1])', ['azul', 'rojo', 'verde', '1'], 'Posición 0: rojo. Posición 1: azul.'),
        W('Una lista tiene 10 elementos. ¿Qué posición tiene el último?', 9, 'Se empieza en 0, así que el último es uno menos.', { numeric: true }),
        t('Pasar por cada uno', 'Recorrer es el gesto más usado al programar: para cada dato, haz algo.', 'total = 0\nfor precio in [5, 3, 2]:\n    total = total + precio\nprint(total)'),
        r('mayor = 0\nfor n in [4, 9, 2]:\n    if n > mayor:\n        mayor = n\nprint(mayor)', ['9', '4', '2', '15'], 'Se queda con cada número que supere al mejor de antes.'),
        O('Ordena los pasos para contar cuántos aprobaron', ['Empezar un contador en 0', 'Mirar cada nota de la lista', 'Si es 7 o más, sumar 1 al contador', 'Mostrar el contador'], 'Contar, sumar y buscar el mayor siguen el mismo patrón.')
      ]],
      ['Buscar rápido', 'practice', [
        T('Adivina el número', 'Pienso un número del 1 al 100 y te digo «más» o «menos». ¿Preguntas 1, 2, 3…? No: preguntas 50, y descartas la mitad de un golpe. Eso es la **búsqueda binaria**.', { steps: ['100 posibles', '50 → 25 → 13 → 7 → 4 → 2 → 1', '7 preguntas bastan'] }),
        W('Buscas en una lista ordenada de 8 nombres partiendo a la mitad. ¿Cuántos pasos necesitas para quedarte con uno?', 3, '8 → 4 → 2 → 1.', { numeric: true }),
        Q('¿Qué necesita la búsqueda binaria?', ['Que la lista esté ordenada', 'Que la lista sea corta', 'Que haya solo números', 'Nada especial'], 'Si no está ordenada, no sabes qué mitad descartar.'),
        T('¿Cuánto crece el trabajo?', 'Si duplicas los datos, buscar uno por uno cuesta el doble. La búsqueda binaria solo cuesta **un paso más**. Comparar así es medir la eficiencia de un algoritmo.', { fig: { k: 'table', rows: [['Datos', 'Uno por uno', 'A la mitad'], ['16', '16', '4'], ['1 024', '1 024', '10'], ['1 000 000', '1 000 000', '20']] } }),
        Q('Comparas a cada alumno con todos los demás. Si hay el doble de alumnos, el trabajo…', ['se multiplica por 4', 'se duplica', 'no cambia', 'aumenta en 1'], 'El doble de personas, cada una con el doble de comparaciones.'),
        P([['mirar uno por uno', 'crece igual que los datos'], ['partir a la mitad', 'crece muy poco'], ['todos contra todos', 'crece al cuadrado']])
      ]]
    ]],
    ['disenar', 'Resolver problemas', 'De una idea a un programa, sin atascarse.', [
      ['Descomponer', 'Parte el problema en pedazos que sepas resolver.'],
      ['Patrones', '¿Se parece a algo que ya hiciste?'],
      ['Casos raros', 'Lista vacía, cero, negativos, repetidos.'],
      ['Probar', 'Primero con ejemplos pequeños que puedas hacer a mano.']
    ], [
      ['Partir el problema', 'learn', [
        T('Un elefante, de a mordiscos', '«Hacer un juego» asusta. «Dibujar un círculo», «moverlo con una tecla» y «contar puntos» ya no. Descomponer es lo primero que hace alguien con experiencia.', { steps: ['App para dividir la cuenta', '1. Pedir el total', '2. Pedir cuántas personas son', '3. Dividir', '4. Mostrar cuánto pone cada una'] }),
        O('Ordena cómo atacar un problema nuevo', ['Entender qué piden, con un ejemplo', 'Partirlo en pasos', 'Escribir el código', 'Probarlo con casos raros'], 'Escribir código de una vez suele salir más lento.'),
        Q('En la app para dividir la cuenta, ¿qué caso raro la haría fallar?', ['0 personas', '4 personas', 'un total de 20', '2 personas'], 'No se puede dividir para cero.'),
        r('def por_persona(total, personas):\n    if personas == 0:\n        return 0\n    return total / personas\n\nprint(por_persona(20, 0))', ['0', '20', 'Error', '20.0'], 'El `if` atrapa el caso raro antes de dividir.'),
        c('Completa `por_persona`: divide el total, pero si hay 0 personas devuelve 0.', 'def por_persona(total, personas):\n    return total / personas', 'def por_persona(total, personas):\n    if personas == 0:\n        return 0\n    return total / personas', { tests: [['por_persona(20, 4)', '5.0'], ['por_persona(9, 0)', 0]] }, 'Pensar en los casos raros separa un programa que funciona de uno que funciona siempre.')
      ]],
      ['Seguir el rastro', 'practice', [
        T('La tabla de seguimiento', 'Cuando un programa hace algo extraño, anota cuánto vale cada variable en cada vuelta. Parece lento, pero es lo más rápido.', { code: 'x = 1\nfor i in range(3):\n    x = x * 2 + 1\nprint(x)', lang: 'python', fig: { k: 'table', rows: [['vuelta', 'x'], ['antes', '1'], ['1', '3'], ['2', '7'], ['3', '15']] } }),
        r('a = 2\nb = 3\na = a + b\nb = a - b\na = a - b\nprint(a, b)', ['3 2', '2 3', '5 3', '5 2'], 'a = 5, b = 2, a = 3: ¡se intercambiaron!'),
        r('s = ""\nfor x in "abc":\n    s = x + s\nprint(s)', ['cba', 'abc', 'c', 'a'], 'Cada letra entra por delante, así que queda al revés.'),
        Q('Un bucle `while` que nunca termina suele deberse a que…', ['nada cambia la condición adentro', 'tiene muchas líneas', 'la computadora es lenta', 'usa un `if`'], 'Si la condición no puede volverse falsa, sigue para siempre.'),
        Q('Tu programa da un error en la línea 40. ¿Qué haces primero?', ['Leer el mensaje de error completo', 'Borrar todo', 'Cambiar cosas al azar', 'Reiniciar la computadora'], 'Casi siempre dice qué pasó y dónde.'),
        c('Este código debería sumar del 1 al `n`, pero tiene un bug. Arréglalo.', 'def sumar(n):\n    total = 0\n    for i in range(n):\n        total = total + i\n    return total', 'def sumar(n):\n    total = 0\n    for i in range(n + 1):\n        total = total + i\n    return total', { tests: [['sumar(3)', 6], ['sumar(10)', 55]] }, '`range(n)` se queda en n − 1. Se llama error por uno, y le pasa a todo el mundo.')
      ]]
    ]],
    ['maquina', 'Cómo piensa la máquina', 'Binario, recursión y cómo se conecta todo.', [
      ['Binario', 'Todo dato termina siendo ceros y unos.'],
      ['Recursión', 'Una función que se llama a sí misma con un caso más pequeño.'],
      ['Pila y cola', 'Pila: sale el último en entrar. Cola: sale el primero.']
    ], [
      ['Ceros y unos', 'learn', [
        T('Contar con dos dedos', 'Una computadora está hecha de interruptores: encendido (1) o apagado (0). Como solo hay dos cifras, cada lugar vale el doble del anterior: 1, 2, 4, 8, 16…', { fig: { k: 'table', rows: [['8', '4', '2', '1', 'número'], ['0', '1', '0', '1', '5'], ['1', '0', '1', '0', '10'], ['1', '1', '1', '1', '15']] } }),
        W('¿Qué número es `110` en binario?', 6, '4 + 2 + 0.', { numeric: true }),
        W('¿Y `1001`?', 9, '8 + 0 + 0 + 1.', { numeric: true }),
        r('print(bin(5))', ['0b101', '101.0', '5', 'Error'], 'El `0b` avisa que lo que sigue está en binario.'),
        T('Todo es un número', 'Las letras también: la A es el 65. Una foto son millones de números, tres por cada punto: rojo, verde y azul.', { code: 'print(ord("A"))\nprint(chr(66))', lang: 'python' }),
        W('Un byte tiene 8 bits. ¿Cuántos valores distintos puede guardar?', 256, '$2^8 = 256$: del 0 al 255.', { numeric: true })
      ]],
      ['Funciones que se llaman a sí mismas', 'practice', [
        T('Muñecas rusas', 'Para abrir una muñeca rusa: ábrela, y si adentro hay otra, haz **lo mismo** con esa. Eso es recursión. Siempre necesita un final: la más pequeña, que ya no se abre.', { code: 'def cuenta(n):\n    if n == 0:\n        print("¡Ya!")\n        return\n    print(n)\n    cuenta(n - 1)\n\ncuenta(3)', lang: 'python' }),
        r('def f(n):\n    if n == 0:\n        return 0\n    return n + f(n - 1)\n\nprint(f(3))', ['6', '3', '0', 'Error'], '3 + 2 + 1 + 0.'),
        Q('¿Qué pasa si olvidas el caso final?', ['Se llama sin parar hasta dar error', 'Devuelve 0', 'Se salta la función', 'Funciona igual'], 'Python corta cuando hay demasiadas llamadas.'),
        c('Escribe `factorial(n)` con recursión. Recuerda: el factorial de 0 es 1.', 'def factorial(n):\n    ', 'def factorial(n):\n    if n == 0:\n        return 1\n    return n * factorial(n - 1)', { tests: [['factorial(0)', 1], ['factorial(5)', 120]] }, '5 × 4 × 3 × 2 × 1.'),
        T('Pila y cola', 'Una **pila** es como los platos: usas el último que pusiste. El botón «deshacer» funciona así. Una **cola** es como la del banco: atienden al primero que llegó.'),
        P([['botón deshacer', 'pila'], ['impresora con varios documentos', 'cola'], ['contactos por nombre', 'diccionario']], 'Une cada caso con la forma de guardar sus datos')
      ]]
    ]]
  ]
});

// ---------- Python ----------
// Cada lección sigue el método de Coddy: explicación corta y reto de código en la misma pantalla,
// casos de prueba a la vista y preguntas rápidas entre reto y reto. Nunca se pide algo que no se explicó antes.
export const python = build({
  glossary: {
    'variable|variables': ['Un nombre que guarda un dato.', '`edad = 17`'],
    'cadena|cadenas|string': ['Texto entre comillas.', '`"hola"` y `\'hola\'` son iguales.'],
    'entero|enteros|int': ['Un número sin decimales.', '`42`'],
    'decimal|decimales|float': ['Un número con punto.', '`3.14`'],
    'booleano|booleanos': ['Solo puede ser `True` o `False`.', '`5 > 3` da `True`.'],
    'concatenar': ['Pegar textos uno detrás de otro con `+`.', '`"sol" + "eado"` da `"soleado"`.'],
    'f-string|f-strings': ['Texto con una `f` delante, para meter variables entre llaves.', '`f"Tengo {edad} años"`'],
    'indentación|sangría': ['Los espacios al inicio de la línea. En Python dicen qué está adentro de qué.', 'Se usan 4 espacios.'],
    'condición': ['Una expresión que da `True` o `False`.', '`edad >= 18`'],
    'bucle|bucles': ['Repite instrucciones.', '`for` y `while`'],
    'iterar': ['Recorrer los elementos uno por uno.', '`for x in lista:`'],
    'lista|listas': ['Varios datos ordenados dentro de corchetes.', '`[3, 7, 9]`'],
    'índice|índices': ['La posición de un elemento. Empieza en 0.', 'En `["a", "b"]`, el índice de "b" es 1.'],
    'diccionario|diccionarios': ['Guarda parejas de clave y valor.', '`{"nombre": "Ana", "edad": 17}`'],
    'clave|claves': ['El nombre con el que buscas un dato en un diccionario.', 'En `{"edad": 17}` es `"edad"`.'],
    'función|funciones': ['Un bloque con nombre que puedes usar muchas veces.', '`def saludar():`'],
    'parámetro|parámetros': ['El dato que recibe una función.', 'En `def doble(n):` es `n`.'],
    'método|métodos': ['Una función que pertenece a un dato. Se usa con un punto.', '`"hola".upper()`'],
    'módulo|resto': ['El operador `%`: lo que sobra de una división.', '`7 % 3` da `1`.']
  },
  units: [
    ['primeros', 'Primeros pasos', 'Mostrar mensajes, hacer cuentas y guardar datos.', [
      ['print', 'Muestra algo en la consola. Lo que va entre comillas sale tal cual.'],
      ['Texto y números', '`"5"` es texto y `5` es un número. No se pueden sumar entre sí.'],
      ['Variable', 'Una caja con nombre: `edad = 17`. El `=` guarda.'],
      ['f-string', '`f"Hola {nombre}"` mete el valor de la variable en el texto.'],
      ['Operadores', '`+ - * /`, `//` división entera, `%` resto y `**` potencia.']
    ], [
      ['Tu primer programa', 'learn', [
        T('Bienvenido a Python', ['Programar es escribir instrucciones para que la computadora las haga. Python las lee **de arriba hacia abajo**, una línea a la vez.', 'Así funciona cada lección: lees una explicación corta, escribes código en el editor, tocas **Ejecutar** y revisas los casos de prueba. Puedes ejecutar todas las veces que quieras: no pierdes vidas.']),
        t('Tu primera instrucción', '`print` muestra en la consola lo que pongas entre paréntesis. El texto va entre comillas: eso es una cadena.', 'print("Hola, mundo")'),
        c('Este código ya está escrito. Solo toca **Ejecutar** y mira lo que aparece en la consola.', 'print("Hola, mundo")', 'print("Hola, mundo")', { out: 'Hola, mundo' }, '¡Acabas de ejecutar tu primer programa!', { free: true }),
        t('Cambia el mensaje', 'Lo que está entre comillas se muestra **tal cual**. Si cambias el texto, cambia lo que aparece.', 'print("Hola, mundo")\nprint("Me llamo Punch")'),
        c('Cambia el texto para que la consola muestre exactamente: `Hola, Punch`', 'print("Hola, mundo")', 'print("Hola, Punch")', { out: 'Hola, Punch' }, 'Las mayúsculas y la coma cuentan: la computadora compara letra por letra.'),
        r('print("Hola")\nprint("Chao")', ['Hola Chao', 'Chao Hola', 'HolaChao', 'Hola'], 'Cada `print` escribe en su propia línea, de arriba hacia abajo.'),
        t('Una instrucción por línea', 'Puedes escribir varios `print`. Python los ejecuta en orden y cada uno escribe una línea nueva.', 'print("Primero esto")\nprint("Después esto")'),
        c('Escribe un programa que muestre dos líneas: primero `Me llamo Punch` y debajo `Me gustan las bananas`.', '', 'print("Me llamo Punch")\nprint("Me gustan las bananas")', { out: 'Me llamo Punch\nMe gustan las bananas' }, 'Una instrucción por línea, en el orden en que quieres que salgan.'),
        Q('¿Qué le falta a `print(Hola)` para que muestre la palabra Hola?', ['Las comillas: `print("Hola")`', 'Un punto al final', 'Nada, está bien', 'Escribir PRINT en mayúsculas'], 'Sin comillas, Python cree que `Hola` es el nombre de algo y da error.')
      ]],
      ['Números y variables', 'practice', [
        t('Python como calculadora', 'Los números van **sin comillas**: pueden ser enteros como `7` o decimales como `3.5`. Python hace la cuenta y muestra el resultado.', 'print(2 + 3)\nprint(10 * 4)\nprint(7 / 2)'),
        c('Muestra el resultado de `7 * 6`. Deja que Python haga la cuenta: no escribas el resultado a mano.', '', 'print(7 * 6)', { out: '42', must: [['\\*', 'Usa el signo `*` para multiplicar.']] }, 'La computadora hizo la cuenta por ti.'),
        r('print("2 + 3")\nprint(2 + 3)', ['2 + 3 5', '5 5', '2 + 3 2 + 3', 'Error'], 'Con comillas es texto y sale tal cual; sin comillas, Python calcula.'),
        t('Variables: cajas con nombre', 'Una variable guarda un dato para usarlo después. El `=` **guarda** lo de la derecha en la caja de la izquierda. El nombre va sin espacios ni comillas.', 'nombre = "Ana"\nedad = 17\nprint(nombre)\nprint(edad)'),
        c('Crea una variable `ciudad` con el texto `"Quito"` y muéstrala con `print`.', 'ciudad = ', 'ciudad = "Quito"\nprint(ciudad)', { out: 'Quito', must: [['ciudad\\s*=\\s*"', 'Guarda el texto en la variable: `ciudad = "Quito"`.'], ['print\\(\\s*ciudad\\s*\\)', 'Muestra la variable sin comillas: `print(ciudad)`.']] }, 'Con `print("ciudad")` saldría la palabra ciudad, no lo que guarda la caja.'),
        G('Completa para que muestre 20', 'precio = ___\ntotal = precio * ___\nprint(total)', ['10', '2'], ['precio', '5'], '10 · 2 = 20.', { ...py, either: true }),
        Q('¿Cuál es un nombre válido de variable?', ['`mi_edad`', '`mi edad`', '`2edad`', '`mi-edad`'], 'Sin espacios, sin guion normal y sin empezar por número.'),
        t('f-strings', 'Pon una `f` antes de las comillas y mete variables entre llaves `{}`. Así armas frases con datos, más cómodo que concatenar con `+`.', 'nombre = "Luis"\npuntos = 80\nprint(f"{nombre} tiene {puntos} puntos")'),
        c('Usa las dos variables para mostrar: `Punch tiene 3 bananas`', 'mono = "Punch"\nbananas = 3\n', 'mono = "Punch"\nbananas = 3\nprint(f"{mono} tiene {bananas} bananas")', { out: 'Punch tiene 3 bananas', must: [['\\{\\s*mono\\s*\\}|mono\\s*,|mono\\s*\\+', 'Usa la variable `mono` en vez de escribir Punch a mano.']] }, 'También valía `print(mono, "tiene", bananas, "bananas")`.'),
        P([['7 // 2', '3'], ['7 % 2', '1'], ['7 ** 2', '49'], ['7 * 2', '14']], 'Une cada operación con su resultado')
      ]]
    ]],
    ['condiciones', 'Condiciones', 'Que el programa decida.', [
      ['if / elif / else', 'Se revisan en orden. Solo se ejecuta el primero que se cumple.'],
      ['Dos puntos', 'La línea del `if` termina en `:` y lo de adentro lleva 4 espacios.'],
      ['Comparar', '`==` compara y `=` guarda.'],
      ['and / or', 'Con `and` deben cumplirse las dos; con `or` basta una.']
    ], [
      ['if y else', 'learn', [
        t('Que el programa decida', 'Con `if` el programa hace algo **solo si** se cumple una condición. La línea termina en `:` y lo de adentro lleva **4 espacios** de indentación.', 'edad = 20\nif edad >= 18:\n    print("Puedes votar")'),
        c('Completa el código: si `nota` es 7 o más, muestra `Aprobado`.', 'nota = 8\n', 'nota = 8\nif nota >= 7:\n    print("Aprobado")', { out: 'Aprobado', must: [['if', 'Usa `if` para hacer la pregunta.']] }, 'Prueba a cambiar la nota a 5 y ejecutar: ya no se muestra nada.'),
        r('x = 5\nif x > 5:\n    print("A")\nprint("B")', ['B', 'A B', 'A', 'Nada'], 'La B está afuera del `if` (sin espacios), así que siempre se muestra.'),
        P([['==', 'igual a'], ['!=', 'distinto de'], ['>=', 'mayor o igual'], ['<', 'menor que']], 'Une cada símbolo con su significado'),
        t('Si no: else', '`else` es el «si no»: se ejecuta cuando la condición **no** se cumple. Nunca se ejecutan los dos.', 'lluvia = False\nif lluvia:\n    print("Lleva paraguas")\nelse:\n    print("Ve tranquilo")'),
        c('`temperatura` vale 30. Si es mayor que 25 muestra `Calor`; si no, muestra `Fresco`.', 'temperatura = 30\n', 'temperatura = 30\nif temperatura > 25:\n    print("Calor")\nelse:\n    print("Fresco")', { out: 'Calor', must: [['if', 'Usa `if` para preguntar.'], ['else', 'Agrega un `else` para el otro caso.']] }, 'Cambia la temperatura a 18 y verás el otro camino.'),
        G('Completa la condición', '___ edad >= 18___\n    print("Mayor")\n___:\n    print("Menor")', ['if', ':', 'else'], ['then', 'elif'], 'No olvides los dos puntos.', py)
      ]],
      ['Varios caminos', 'practice', [
        t('elif: otra pregunta más', '`elif` significa «si no, pero si…». Python revisa en orden y se queda con la **primera** condición verdadera.', 'nota = 9\nif nota >= 9:\n    print("Excelente")\nelif nota >= 7:\n    print("Bien")\nelse:\n    print("Repasa")'),
        c('`nota` vale 8. Muestra `Excelente` si es 9 o más, `Bien` si es 7 o más, y `Repasa` en otro caso.', 'nota = 8\n', 'nota = 8\nif nota >= 9:\n    print("Excelente")\nelif nota >= 7:\n    print("Bien")\nelse:\n    print("Repasa")', { out: 'Bien', must: [['elif', 'Usa `elif` para el segundo caso.']] }, 'El orden importa: primero la condición más exigente.'),
        r('n = 12\nif n > 5:\n    print("mediano")\nelif n > 10:\n    print("grande")', ['mediano', 'grande', 'mediano grande', 'Nada'], 'La primera ya se cumplió, así que las demás ni se revisan.'),
        Q('¿Qué error tiene este código?', ['Usa `=` en vez de `==`', 'Le falta un `else`', 'La variable está mal nombrada', 'Ninguno'], 'Un solo `=` guarda. Para preguntar se usan dos.', { code: 'clave = "sol"\nif clave = "sol":\n    print("Entra")', ...py }),
        t('Combinar condiciones', 'Toda condición da un booleano: `True` o `False`. Con `and` deben cumplirse **las dos**; con `or` basta **una**, y `not` le da la vuelta.', 'edad = 16\ntiene_permiso = True\nif edad >= 16 and tiene_permiso:\n    print("Puede conducir")'),
        c('`hora` vale 22. Si la hora es menor que 8 **o** mayor que 21, muestra `Cerrado`; si no, `Abierto`.', 'hora = 22\n', 'hora = 22\nif hora < 8 or hora > 21:\n    print("Cerrado")\nelse:\n    print("Abierto")', { out: 'Cerrado', must: [['\\bor\\b', 'Usa `or`: basta con que se cumpla una de las dos.']] }, 'Con `and` nunca se cumpliría: una hora no puede ser menor que 8 y mayor que 21 a la vez.'),
        Q('¿Qué condición comprueba que `x` está entre 1 y 10?', ['`1 <= x <= 10`', '`x => 1 and 10`', '`1 < x or x < 10`', '`x == 1..10`'], 'Python permite encadenar comparaciones, como en matemáticas.')
      ]]
    ]],
    ['bucles', 'Bucles', 'Repetir sin copiar y pegar.', [
      ['for', 'Recorre una lista, un texto o un `range`.'],
      ['range', '`range(1, 6)` da 1, 2, 3, 4 y 5. El último no se incluye.'],
      ['while', 'Repite mientras la condición sea verdadera.'],
      ['Acumulador', 'Una variable que empieza en 0 y va sumando en cada vuelta.']
    ], [
      ['for', 'learn', [
        t('Repetir con for', 'Un bucle `for` repite lo que tiene adentro. `range(1, 4)` da 1, 2 y 3: el último número **nunca** se incluye.', 'for i in range(1, 4):\n    print(i)'),
        c('Muestra los números del 1 al 5, uno por línea, con un bucle `for`.', '', 'for i in range(1, 6):\n    print(i)', { out: '1\n2\n3\n4\n5', must: [['for', 'Usa un bucle `for`.']] }, 'Para llegar a 5 hay que pedir hasta 6.'),
        r('for i in range(3):\n    print(i)', ['0 1 2', '1 2 3', '0 1 2 3', '3 3 3'], 'Si das un solo número, empieza en 0 y no llega a ese número.'),
        t('El acumulador', 'Para sumar muchas cosas, empieza con una variable en 0 y agrégale algo en cada vuelta. `total += n` es lo mismo que `total = total + n`.', 'total = 0\nfor n in [4, 6, 10]:\n    total += n\nprint(total)'),
        c('Suma todos los números del 1 al 10 con un bucle y muestra el total.', 'total = 0\n', 'total = 0\nfor i in range(1, 11):\n    total += i\nprint(total)', { out: '55', must: [['for', 'Usa un bucle `for` para ir sumando.']] }, 'El `print` va afuera del bucle (sin espacios): así se muestra una sola vez, al final.'),
        c('Muestra la tabla del 3, del `3 x 1 = 3` al `3 x 5 = 15`, una línea por cada una.', '', 'for i in range(1, 6):\n    print(f"3 x {i} = {3 * i}")', { out: '3 x 1 = 3\n3 x 2 = 6\n3 x 3 = 9\n3 x 4 = 12\n3 x 5 = 15', must: [['for', 'Usa un bucle `for`.']] }, 'Con un f-string mezclas el número de la vuelta con el resultado.')
      ]],
      ['while y trucos', 'practice', [
        t('Mientras…', '`while` repite **mientras** la condición se cumpla. Algo debe cambiar adentro, o no terminará nunca.', 'energia = 3\nwhile energia > 0:\n    print("Corro")\n    energia -= 1\nprint("Descanso")'),
        c('Haz una cuenta regresiva con `while`: muestra 5, 4, 3, 2, 1 (uno por línea) y al final `¡Despegue!`.', 'n = 5\n', 'n = 5\nwhile n > 0:\n    print(n)\n    n -= 1\nprint("¡Despegue!")', { out: '5\n4\n3\n2\n1\n¡Despegue!', must: [['while', 'Usa `while`.']] }, 'Si olvidas restar 1, el bucle no termina nunca.'),
        r('n = 1\nwhile n < 20:\n    n = n * 3\nprint(n)', ['27', '9', '20', '18'], '1, 3, 9, 27: ahí ya no es menor que 20.'),
        Q('¿Qué pasa si en un `while` la condición nunca deja de cumplirse?', ['El programa se repite para siempre', 'Se ejecuta una sola vez', 'Python lo corrige solo', 'No se ejecuta nunca'], 'Se llama bucle infinito. Aquí la app lo corta a los pocos segundos.'),
        t('Recorrer un texto', 'Un `for` también recorre un texto, **letra por letra**.', 'for letra in "sol":\n    print(letra)'),
        c('Cuenta cuántas letras "a" tiene `palabra` y muestra el número.', 'palabra = "banana"\ntotal = 0\n', 'palabra = "banana"\ntotal = 0\nfor letra in palabra:\n    if letra == "a":\n        total += 1\nprint(total)', { out: '3', must: [['for', 'Recorre la palabra con un `for`.']] }, 'Un `if` dentro del `for`: cada vez que la letra es "a", sumas 1.'),
        Q('¿Qué hace `break` dentro de un bucle?', ['Sale del bucle de inmediato', 'Pasa a la siguiente vuelta', 'Reinicia el bucle', 'Cierra el programa'], 'Para saltar a la siguiente vuelta existe `continue`.')
      ]]
    ]],
    ['listas', 'Listas', 'Guardar muchos datos juntos.', [
      ['Índice', 'El primero es el 0. El último es el -1.'],
      ['Agregar', '`lista.append(x)` agrega al final.'],
      ['Útiles', '`len`, `sum`, `max`, `min`, `sorted`.'],
      ['Rebanadas', '`lista[1:3]` toma desde el 1 hasta antes del 3.']
    ], [
      ['Crear y leer', 'learn', [
        t('Contar desde cero', 'Una lista guarda varios datos en orden, entre corchetes. Para pedir uno usas su índice, y el primero es el **0**, no el 1. Con `-1` pides el último.', 'frutas = ["mango", "pera", "uva"]\nprint(frutas[0])\nprint(frutas[-1])'),
        c('Muestra el **primer** y el **último** elemento de `frutas`, cada uno en su línea.', 'frutas = ["mango", "pera", "uva", "kiwi"]\n', 'frutas = ["mango", "pera", "uva", "kiwi"]\nprint(frutas[0])\nprint(frutas[-1])', { out: 'mango\nkiwi', must: [['frutas\\[', 'Pide cada elemento con corchetes, por ejemplo `frutas[0]`.']] }, 'Con `-1` no necesitas saber cuántos hay.'),
        r('n = [10, 20, 30]\nprint(n[1])', ['20', '10', '30', '1'], 'El índice 1 es el segundo.'),
        t('Agregar y contar', '`append` es un método de las listas (se usa con un punto) y agrega un elemento al final. `len` cuenta cuántos hay.', 'amigos = ["Ana"]\namigos.append("Sol")\nprint(amigos)\nprint(len(amigos))'),
        c('Agrega `"Leo"` a la lista `amigos` con `append` y después muestra cuántos amigos hay con `len`.', 'amigos = ["Ana", "Sol"]\n', 'amigos = ["Ana", "Sol"]\namigos.append("Leo")\nprint(len(amigos))', { out: '3', must: [['append', 'Usa `amigos.append("Leo")` para agregar.'], ['len', 'Usa `len(amigos)` para contar.']] }, 'Las listas pueden crecer mientras el programa corre.'),
        P([['lista.append(x)', 'agrega al final'], ['len(lista)', 'cuenta elementos'], ['lista[0]', 'el primero'], ['lista[-1]', 'el último']])
      ]],
      ['Recorrer y filtrar', 'practice', [
        t('Recorrer una lista', 'Un `for` recorre la lista elemento por elemento: a eso se le dice iterar. Con un `if` adentro eliges cuáles te interesan.', 'notas = [4, 9, 7]\nfor n in notas:\n    if n >= 7:\n        print(n, "aprobada")'),
        c('Muestra solo las notas aprobadas (7 o más), una por línea.', 'notas = [4, 9, 7, 3, 10]\n', 'notas = [4, 9, 7, 3, 10]\nfor n in notas:\n    if n >= 7:\n        print(n)', { out: '9\n7\n10', must: [['for', 'Recorre la lista con `for`.'], ['if', 'Usa `if` para elegir las aprobadas.']] }, 'Este patrón (recorrer y elegir) se llama filtrar.'),
        r('x = [5, 6, 7, 8]\nprint(x[1:3])', ['[6, 7]', '[5, 6, 7]', '[6, 7, 8]', '[5, 6]'], 'Desde el índice 1 hasta antes del 3.'),
        t('sum, max y min', 'Python ya trae funciones para listas de números: `sum` suma todo, `max` da el mayor y `min` el menor.', 'precios = [3, 8, 5]\nprint(sum(precios))\nprint(max(precios))\nprint(min(precios))'),
        c('Muestra el promedio de `notas`: la suma dividida para la cantidad de notas.', 'notas = [8, 10, 9]\n', 'notas = [8, 10, 9]\nprint(sum(notas) / len(notas))', { out: '9.0', must: [['sum', 'Suma las notas con `sum(notas)`.'], ['len', 'Divide para la cantidad: `len(notas)`.']] }, 'La división `/` siempre da un decimal: 9.0.'),
        r('x = [3, 1, 2]\nprint(sorted(x))\nprint(x)', ['[1, 2, 3] [3, 1, 2]', '[1, 2, 3] [1, 2, 3]', '[3, 2, 1] [3, 1, 2]', '[3, 1, 2] [1, 2, 3]'], '`sorted` crea una copia ordenada y no cambia la original.')
      ]]
    ]],
    ['funciones', 'Funciones', 'Escribir una vez, usar mil.', [
      ['def', 'Crea una función. Lo de adentro lleva sangría.'],
      ['return', 'Entrega el resultado y termina la función.'],
      ['Casos de prueba', 'La app llama a tu función con varios datos y revisa lo que devuelve.'],
      ['Valor por defecto', '`def saludar(nombre="amigo"):` usa "amigo" si no le das nada.']
    ], [
      ['Tus propias funciones', 'learn', [
        t('Un comando que tú inventas', ['`def` crea una función: un comando nuevo con nombre. Lo que recibe entre paréntesis es su **parámetro**, y `return` entrega el resultado.', 'Desde ahora, los casos de prueba **llaman a tu función** con distintos datos y revisan lo que devuelve.'], 'def doble(numero):\n    return numero * 2\n\nprint(doble(4))\nprint(doble(10))'),
        c('Completa la función `triple(n)` para que devuelva el número multiplicado por 3.', 'def triple(n):\n    return n', 'def triple(n):\n    return n * 3', { tests: [['triple(2)', 6], ['triple(10)', 30], ['triple(0)', 0]] }, 'Una sola función sirve para cualquier número.'),
        r('def f(n):\n    n + 1\n\nprint(f(5))', ['None', '6', '5', 'Error'], 'Calculó, pero nunca devolvió nada: falta `return`.'),
        t('Devolver texto', 'Una función también puede devolver texto. Con un f-string armas la frase con el parámetro.', 'def presentar(nombre):\n    return f"Soy {nombre}"\n\nprint(presentar("Punch"))'),
        c('Escribe `saludar(nombre)`: debe devolver `Hola, Ana!` si el nombre es Ana.', 'def saludar(nombre):\n    ', 'def saludar(nombre):\n    return f"Hola, {nombre}!"', { tests: [['saludar("Ana")', 'Hola, Ana!'], ['saludar("Leo")', 'Hola, Leo!']] }, 'Usa `return`, no `print`, para que el texto se pueda reutilizar.'),
        Q('¿Qué diferencia hay entre `print` y `return`?', ['`print` muestra y `return` entrega el valor', 'Son lo mismo', '`return` muestra en pantalla', '`print` termina la función'], 'Lo que devuelves se puede guardar, sumar o comparar.'),
        r('def potencia(b, e=2):\n    return b ** e\n\nprint(potencia(5))', ['25', '10', '5', 'Error'], 'Como no diste `e`, usó el valor por defecto: 2.')
      ]],
      ['Resolver problemas', 'practice', [
        T('Divide el problema', 'Antes de escribir, contesta tres cosas: ¿qué recibe?, ¿qué devuelve? y ¿cómo lo harías a mano? Después tradúcelo a código. Aquí juntas todo lo que ya sabes: condiciones, bucles y listas.'),
        c('Escribe `es_par(n)`: devuelve `True` si el número es par y `False` si no. Pista: el resto de dividir para 2 (`n % 2`).', 'def es_par(n):\n    ', 'def es_par(n):\n    return n % 2 == 0', { tests: [['es_par(4)', 'True'], ['es_par(7)', 'False'], ['es_par(0)', 'True']] }, 'La comparación `==` ya da `True` o `False`: no hace falta un `if`.'),
        c('Escribe `tarifa(edad)`: menores de 12 pagan 0, desde 65 pagan 5 y los demás pagan 10.', 'def tarifa(edad):\n    ', 'def tarifa(edad):\n    if edad < 12:\n        return 0\n    elif edad >= 65:\n        return 5\n    else:\n        return 10', { tests: [['tarifa(8)', 0], ['tarifa(70)', 5], ['tarifa(30)', 10], ['tarifa(65)', 5], ['tarifa(12)', 10]] }, 'Prueba siempre los bordes: 12 y 65.'),
        c('Escribe `maximo(lista)` **sin** usar `max`: devuelve el número más grande.', 'def maximo(lista):\n    mayor = lista[0]\n    \n    return mayor', 'def maximo(lista):\n    mayor = lista[0]\n    for n in lista:\n        if n > mayor:\n            mayor = n\n    return mayor', { tests: [['maximo([3, 9, 2])', 9], ['maximo([-5, -2])', -2]] }, 'Guardas el mejor hasta ahora y lo cambias si aparece otro mayor.'),
        c('Escribe `fizz(n)`: devuelve "Fizz" si es múltiplo de 3, "Buzz" si lo es de 5, "FizzBuzz" si lo es de los dos, y si no, el número.', 'def fizz(n):\n    ', 'def fizz(n):\n    if n % 15 == 0:\n        return "FizzBuzz"\n    if n % 3 == 0:\n        return "Fizz"\n    if n % 5 == 0:\n        return "Buzz"\n    return n', { tests: [['fizz(9)', 'Fizz'], ['fizz(10)', 'Buzz'], ['fizz(30)', 'FizzBuzz'], ['fizz(7)', 7]] }, 'Es una pregunta clásica de entrevistas. El caso doble va primero.')
      ]]
    ]],
    ['diccionarios', 'Diccionarios y proyecto', 'Datos con nombre y un mini programa.', [
      ['Diccionario', 'Busca por clave en vez de por posición.'],
      ['get', '`d.get("x", 0)` devuelve 0 si la clave no existe.'],
      ['items', '`for clave, valor in d.items():` recorre las parejas.']
    ], [
      ['Clave y valor', 'learn', [
        t('Como una agenda', 'En un diccionario buscas por **clave**, igual que buscas un contacto por su nombre. Con la misma clave también cambias el valor.', 'alumno = {"nombre": "Ana", "nota": 9}\nprint(alumno["nombre"])\nalumno["nota"] = 10\nprint(alumno["nota"])'),
        c('Cambia la nota de Ana a 10 y luego muéstrala.', 'alumno = {"nombre": "Ana", "nota": 9}\n', 'alumno = {"nombre": "Ana", "nota": 9}\nalumno["nota"] = 10\nprint(alumno["nota"])', { out: '10', must: [['alumno\\[\\s*"nota"\\s*\\]\\s*=', 'Guarda el valor nuevo con la clave: `alumno["nota"] = 10`.']] }, 'Si la clave no existiera, se crearía una nueva.'),
        r('stock = {"pan": 3, "leche": 5}\nstock["pan"] += 2\nprint(stock["pan"])', ['5', '3', '2', '8'], 'Toma 3 y le suma 2.'),
        r('d = {"a": 1}\nprint(d.get("z", 0))', ['0', '1', 'None', 'Error'], 'La clave no existe, así que devuelve el valor de respaldo.'),
        t('Solo los valores', '`.values()` te da todos los valores del diccionario, y `sum` los puede sumar.', 'carrito = {"pan": 2, "queso": 5}\nprint(sum(carrito.values()))'),
        c('Escribe `total(carrito)`: suma todos los precios del diccionario.', 'def total(carrito):\n    ', 'def total(carrito):\n    return sum(carrito.values())', { tests: [['total({"pan": 2, "queso": 5})', 7], ['total({})', 0]] }, 'Un carrito vacío suma 0.'),
        G('Recorre el diccionario', 'for clave, valor ___ precios.___():\n    print(clave, valor)', ['in', 'items'], ['of', 'keys'], '`.items()` entrega las dos cosas en cada vuelta.', py)
      ]],
      ['Mini proyecto', 'practice', [
        T('Contador de palabras', 'Vas a construir algo que usan los buscadores y las redes sociales: contar cuántas veces aparece cada palabra.', { steps: ['Recibe: un texto', 'Devuelve: un diccionario {palabra: veces}', '1. Separar el texto en palabras con `.split()`', '2. Recorrerlas', '3. Sumar 1 a cada una en el diccionario'] }),
        r('print("uno dos tres".split())', ["['uno', 'dos', 'tres']", 'uno dos tres', "['uno dos tres']", '3'], '`split` corta el texto por los espacios.'),
        O('Ordena el contador', ['def contar(texto):', '    veces = {}', '    for p in texto.split():', '        veces[p] = veces.get(p, 0) + 1', '    return veces'], '`get` evita el error la primera vez que aparece una palabra.', py),
        c('Ahora escríbelo tú. `contar(texto)` devuelve cuántas veces aparece cada palabra.', 'def contar(texto):\n    ', 'def contar(texto):\n    veces = {}\n    for p in texto.split():\n        veces[p] = veces.get(p, 0) + 1\n    return veces', { tests: [['contar("sol luna sol")["sol"]', 2], ['contar("sol luna sol")["luna"]', 1], ['len(contar("a b c"))', 3]] }, 'Acabas de escribir un analizador de texto.'),
        M('¿Cuáles crean un diccionario vacío?', ['`{}`', '`dict()`'], ['`[]`', '`""`'], '`[]` es una lista vacía y `""` un texto vacío.')
      ]]
    ]],
    ['textos', 'Textos a fondo', 'Cortar, limpiar, buscar y dar formato.', [
      ['Métodos', '`upper`, `lower`, `strip`, `replace`, `split`, `join`.'],
      ['Rebanadas', '`texto[0:3]` toma las tres primeras letras.'],
      ['Formato', '`f"{precio:.2f}"` muestra dos decimales.']
    ], [
      ['Transformar textos', 'learn', [
        t('Métodos de texto', 'Un texto trae sus propias herramientas, que se usan con un punto. Ninguna cambia el original: todas devuelven uno **nuevo**.', 'nombre = "  ana LÓPEZ "\nprint(nombre.strip())\nprint(nombre.strip().title())\nprint("hola".upper())'),
        c('Escribe `limpiar(texto)`: quita los espacios de los lados y pásalo a minúsculas.', 'def limpiar(texto):\n    ', 'def limpiar(texto):\n    return texto.strip().lower()', { tests: [['limpiar("  HOLA ")', 'hola'], ['limpiar("Quito")', 'quito']] }, 'Así comparan las apps los correos y nombres de usuario.'),
        r('t = "hola"\nt.upper()\nprint(t)', ['hola', 'HOLA', 'Hola', 'Error'], '`upper` devolvió una copia, pero nadie la guardó.'),
        t('Rebanadas', 'Igual que con las listas: `[inicio:fin]`, sin incluir el fin. Y `[::-1]` lo recorre al revés.', 'p = "programar"\nprint(p[0:4])\nprint(p[-3:])\nprint(p[::-1])'),
        c('Escribe `es_palindromo(p)`: `True` si se lee igual al derecho y al revés.', 'def es_palindromo(p):\n    ', 'def es_palindromo(p):\n    return p == p[::-1]', { tests: [['es_palindromo("reconocer")', 'True'], ['es_palindromo("hola")', 'False']] }, 'La rebanada `[::-1]` lo resuelve en una línea.'),
        r('print("banana".replace("a", "o"))', ['bonono', 'bonana', 'banana', 'bnn'], 'Cambia todas las que encuentre.')
      ]],
      ['Separar, unir y dar formato', 'practice', [
        t('split y join', '`split` corta un texto en una lista. `join` hace lo contrario: une una lista usando un separador.', 'fecha = "24-05-2026"\npartes = fecha.split("-")\nprint(partes)\nprint("/".join(partes))'),
        c('Escribe `iniciales(nombre)`: de `"Ana Mora"` devuelve `"AM"`.', 'def iniciales(nombre):\n    r = ""\n    \n    return r', 'def iniciales(nombre):\n    r = ""\n    for p in nombre.split():\n        r += p[0].upper()\n    return r', { tests: [['iniciales("Ana Mora")', 'AM'], ['iniciales("leo paz ruiz")', 'LPR']] }, 'Separar, tomar la primera letra y pegar.'),
        t('Dos decimales', 'En un f-string, después de `:` va el formato. `.2f` son dos decimales, ideal para dinero.', 'precio = 3.5\nprint(f"Total: ${precio:.2f}")\nprint(f"{2 / 3:.3f}")'),
        c('Escribe `precio(n)`: devuelve el texto con signo de dólar y dos decimales, como `$4.50`.', 'def precio(n):\n    ', 'def precio(n):\n    return f"${n:.2f}"', { tests: [['precio(4.5)', '$4.50'], ['precio(10)', '$10.00']] }, 'Nunca muestres 4.499999 a un cliente.'),
        r('print("na" * 3 + "!")', ['nanana!', 'na3!', 'Error', 'na na na!'], 'Un texto por un número se repite.'),
        M('¿Cuáles dan `True`?', ['`"a" in "casa"`', '`"casa".startswith("ca")`'], ['`"A" in "casa"`', '`"casa" == "Casa"`'], 'Mayúsculas y minúsculas son letras distintas.')
      ]]
    ]],
    ['colecciones', 'Tuplas, conjuntos y más listas', 'Elegir la caja correcta para cada dato.', [
      ['Tupla', '`(3, 5)`: como una lista que no se puede cambiar.'],
      ['Conjunto', '`{1, 2, 3}`: sin repetidos y sin orden.'],
      ['Comprensión', '`[n * 2 for n in lista]`: una lista en una línea.']
    ], [
      ['Listas en una línea', 'learn', [
        t('Comprensión de listas', 'Este patrón es tan común (recorrer, transformar, guardar) que Python lo escribe en una línea.', 'nums = [1, 2, 3, 4]\ndobles = [n * 2 for n in nums]\npares = [n for n in nums if n % 2 == 0]\nprint(dobles)\nprint(pares)'),
        c('Escribe `cuadrados(lista)` con una comprensión: cada número al cuadrado.', 'def cuadrados(lista):\n    ', 'def cuadrados(lista):\n    return [n ** 2 for n in lista]', { tests: [['cuadrados([1, 2, 3])', '[1, 4, 9]'], ['cuadrados([])', '[]']] }, 'Se lee casi como una frase: n al cuadrado para cada n de la lista.'),
        r('print([x for x in range(6) if x > 2])', ['[3, 4, 5]', '[2, 3, 4, 5]', '[3, 4, 5, 6]', '[0, 1, 2]'], 'range(6) llega hasta 5.'),
        t('Quitar y ordenar', '`pop` saca el último, `remove` quita un valor e `insert` mete en una posición. `sort` ordena **la misma** lista.', 'cola = ["Ana", "Leo", "Sol"]\ncola.remove("Leo")\ncola.insert(0, "Eva")\ncola.sort(reverse=True)\nprint(cola)'),
        r('a = [1, 2]\nb = a\nb.append(3)\nprint(a)', ['[1, 2, 3]', '[1, 2]', '[3]', 'Error'], '`b = a` no copia la lista: son dos nombres para la misma. Para copiar: `a.copy()`.'),
        c('Escribe `aprobadas(notas)`: las notas de 7 o más, de mayor a menor.', 'def aprobadas(notas):\n    ', 'def aprobadas(notas):\n    return sorted([n for n in notas if n >= 7], reverse=True)', { tests: [['aprobadas([5, 9, 7, 3])', '[9, 7]'], ['aprobadas([1])', '[]']] }, 'Filtrar y ordenar en una sola línea.')
      ]],
      ['Tuplas y conjuntos', 'practice', [
        t('Tuplas', 'Una tupla agrupa datos que van juntos y no deben cambiar, como una coordenada. Puedes repartirla en variables de una vez.', 'punto = (3, 5)\nx, y = punto\nprint(x)\nprint(y)'),
        r('def extremos(l):\n    return min(l), max(l)\n\na, b = extremos([4, 9, 2])\nprint(b)', ['9', '2', '4', '(2, 9)'], 'Así una función devuelve dos cosas a la vez.'),
        t('Conjuntos', 'Un `set` borra los repetidos solo. También sabe comparar grupos: `&` es lo que tienen en común.', 'visitas = ["Ana", "Leo", "Ana", "Sol"]\nprint(len(set(visitas)))\nprint({1, 2, 3} & {2, 3, 4})'),
        c('Escribe `sin_repetir(lista)`: devuelve los valores sin repetir y ordenados.', 'def sin_repetir(lista):\n    ', 'def sin_repetir(lista):\n    return sorted(set(lista))', { tests: [['sin_repetir([3, 1, 3, 2, 1])', '[1, 2, 3]'], ['sin_repetir([])', '[]']] }, 'El conjunto quita los repetidos y `sorted` devuelve una lista ordenada.'),
        P([['lista `[ ]`', 'en orden y se puede cambiar'], ['tupla `( )`', 'en orden y fija'], ['conjunto `{ }`', 'sin repetidos'], ['diccionario `{clave: valor}`', 'se busca por nombre']]),
        t('enumerate y zip', '`enumerate` te da la posición junto con el dato. `zip` recorre dos listas a la vez.', 'nombres = ["Ana", "Leo"]\npuntos = [90, 75]\nfor i, n in enumerate(nombres):\n    print(i + 1, n)\nfor n, p in zip(nombres, puntos):\n    print(n, p)'),
        c('Escribe `unir(nombres, puntos)`: devuelve un diccionario como `{"Ana": 90}`.', 'def unir(nombres, puntos):\n    r = {}\n    \n    return r', 'def unir(nombres, puntos):\n    r = {}\n    for n, p in zip(nombres, puntos):\n        r[n] = p\n    return r', { tests: [['unir(["Ana", "Leo"], [90, 75])["Leo"]', 75], ['len(unir([], []))', 0]] }, 'Dos listas paralelas se convierten en un solo dato con sentido.')
      ]]
    ]],
    ['errores', 'Errores y módulos', 'Que tu programa no se caiga y use lo que otros ya hicieron.', [
      ['Tipos de error', '`TypeError`, `ValueError`, `IndexError`, `KeyError`, `ZeroDivisionError`.'],
      ['try / except', 'Intenta algo y, si falla, haz otra cosa.'],
      ['import', 'Trae herramientas ya hechas: `math`, `random`…']
    ], [
      ['Atrapar errores', 'learn', [
        T('Los errores son pistas', 'Python te dice el **tipo** de error y la línea. Con cinco tipos entiendes casi todos.', { fig: { k: 'table', rows: [['Error', 'Qué pasó'], ['TypeError', 'mezclaste tipos'], ['ValueError', 'el valor no sirve'], ['IndexError', 'esa posición no existe'], ['KeyError', 'esa clave no existe']] } }),
        P([['`"5" + 2`', 'TypeError'], ['`int("hola")`', 'ValueError'], ['`[1, 2][9]`', 'IndexError'], ['`{"a": 1}["b"]`', 'KeyError']], 'Une cada código con el error que da'),
        t('try y except', 'Lo que puede fallar va en `try`. Si falla, Python salta a `except` y el programa **sigue vivo**.', 'try:\n    edad = int("quince")\n    print(edad)\nexcept ValueError:\n    print("Escribe un número")\nprint("Sigo aquí")'),
        r('try:\n    print("A")\n    print(1 / 0)\n    print("B")\nexcept ZeroDivisionError:\n    print("C")', ['A C', 'A B C', 'C', 'A'], 'Salta en cuanto falla: la B nunca se muestra.'),
        c('Escribe `a_numero(texto)`: devuelve el entero, o `0` si el texto no es un número.', 'def a_numero(texto):\n    return int(texto)', 'def a_numero(texto):\n    try:\n        return int(texto)\n    except ValueError:\n        return 0', { tests: [['a_numero("42")', 42], ['a_numero("hola")', 0]] }, 'Lo que escribe una persona siempre puede venir mal.')
      ]],
      ['Usar módulos', 'practice', [
        t('import', 'Un **módulo** es código ya listo. `math` trae raíces y pi, y `random` trae el azar.', 'import math\nimport random\nprint(math.sqrt(81))\nprint(math.floor(3.9))\ndado = random.randint(1, 6)\nprint(1 <= dado <= 6)'),
        c('Escribe `hipotenusa(a, b)` usando `math.sqrt`.', 'import math\n\ndef hipotenusa(a, b):\n    ', 'import math\n\ndef hipotenusa(a, b):\n    return math.sqrt(a ** 2 + b ** 2)', { tests: [['hipotenusa(3, 4)', '5.0'], ['hipotenusa(6, 8)', '10.0']] }, 'Pitágoras en una línea.'),
        r('from math import ceil\nprint(ceil(4.1))', ['5', '4', '4.1', 'Error'], '`ceil` redondea siempre hacia arriba.'),
        Q('¿Qué hace `random.choice(["a", "b", "c"])`?', ['Elige uno al azar', 'Los mezcla todos', 'Devuelve el primero', 'Los cuenta'], 'Para mezclar existe `random.shuffle`.'),
        Q('Quieres instalar un módulo que no viene con Python. ¿Qué usas en tu computadora?', ['`pip install nombre`', '`import install`', '`python get nombre`', '`print(nombre)`'], '`pip` descarga paquetes hechos por otras personas, como `pandas` o `flask`.'),
        c('Escribe `cajas(cosas, por_caja)`: cuántas cajas hacen falta para guardar todo. Pista: `math.ceil`.', 'import math\n\ndef cajas(cosas, por_caja):\n    ', 'import math\n\ndef cajas(cosas, por_caja):\n    return math.ceil(cosas / por_caja)', { tests: [['cajas(10, 4)', 3], ['cajas(8, 4)', 2]] }, 'Las que sobran también necesitan una caja.')
      ]]
    ]],
    ['clases', 'Clases y objetos', 'Crear tus propios tipos de datos.', [
      ['Clase', 'El molde. Por ejemplo, «Mascota».'],
      ['Objeto', 'Algo hecho con ese molde: tu perro Max.'],
      ['`__init__`', 'Se ejecuta al crear el objeto y guarda sus datos.'],
      ['self', 'El objeto mismo.']
    ], [
      ['Tu primer molde', 'learn', [
        t('Datos y acciones juntos', 'Una **clase** es un molde. Cada objeto tiene sus propios datos (atributos) y sabe hacer cosas (métodos). `self` quiere decir «yo mismo».', 'class Mascota:\n    def __init__(self, nombre):\n        self.nombre = nombre\n        self.hambre = 5\n\n    def comer(self):\n        self.hambre -= 1\n\nmax = Mascota("Max")\nmax.comer()\nprint(max.nombre, max.hambre)'),
        r('class Caja:\n    def __init__(self, n):\n        self.n = n\n\na = Caja(1)\nb = Caja(7)\na.n = 3\nprint(a.n, b.n)', ['3 7', '3 3', '1 7', '7 7'], 'Cada objeto guarda lo suyo.'),
        G('Completa la clase', 'class Auto:\n    def ___(self, color):\n        ___.color = color', ['__init__', 'self'], ['init', 'Auto', 'color'], '`__init__` lleva dos guiones bajos a cada lado.', py),
        c('Completa la clase `Cuenta`: el método `depositar(monto)` suma al `saldo`.', 'class Cuenta:\n    def __init__(self):\n        self.saldo = 0\n\n    def depositar(self, monto):\n        pass\n\ndef probar(a, b):\n    c = Cuenta()\n    c.depositar(a)\n    c.depositar(b)\n    return c.saldo', 'class Cuenta:\n    def __init__(self):\n        self.saldo = 0\n\n    def depositar(self, monto):\n        self.saldo += monto\n\ndef probar(a, b):\n    c = Cuenta()\n    c.depositar(a)\n    c.depositar(b)\n    return c.saldo', { tests: [['probar(10, 5)', 15], ['probar(0, 0)', 0]] }, 'El saldo vive dentro del objeto y solo cambia con sus métodos.'),
        P([['clase', 'el molde'], ['objeto', 'lo hecho con el molde'], ['atributo', 'un dato del objeto'], ['método', 'algo que sabe hacer']])
      ]],
      ['Herencia', 'practice', [
        t('Un molde a partir de otro', 'Una clase puede **heredar** de otra: recibe todo lo que tenía y cambia solo lo que quiera.', 'class Animal:\n    def __init__(self, nombre):\n        self.nombre = nombre\n    def hablar(self):\n        return "..."\n\nclass Perro(Animal):\n    def hablar(self):\n        return "¡Guau!"\n\nprint(Perro("Max").nombre)\nprint(Perro("Max").hablar())'),
        r('class A:\n    def hola(self):\n        return "A"\n\nclass B(A):\n    pass\n\nprint(B().hola())', ['A', 'B', 'None', 'Error'], 'B no define `hola`, así que usa la que heredó.'),
        c('Crea la clase `Gato` que herede de `Animal` y cuyo `hablar` devuelva `¡Miau!`', 'class Animal:\n    def hablar(self):\n        return "..."\n\n', 'class Animal:\n    def hablar(self):\n        return "..."\n\nclass Gato(Animal):\n    def hablar(self):\n        return "¡Miau!"', { tests: [['Gato().hablar()', '¡Miau!'], ['isinstance(Gato(), Animal)', 'True']] }, 'Un gato **es** un animal: por eso tiene sentido heredar.'),
        t('Que se muestre bonito', 'Si defines `__str__`, `print` sabrá cómo mostrar tu objeto.', 'class Libro:\n    def __init__(self, titulo):\n        self.titulo = titulo\n    def __str__(self):\n        return f"Libro: {self.titulo}"\n\nprint(Libro("Python fácil"))'),
        Q('¿Cuándo conviene una clase en vez de un diccionario?', ['Cuando los datos tienen acciones propias', 'Siempre', 'Cuando hay un solo dato', 'Nunca'], 'Un personaje de juego se mueve, ataca y sube de nivel. Una lista de precios no.')
      ]]
    ]],
    ['archivos', 'Archivos y datos', 'Leer, guardar y resumir información de verdad.', [
      ['with open', 'Abre un archivo y lo cierra solo.'],
      ['CSV', 'Una tabla en texto: cada línea es una fila, separada por comas.'],
      ['JSON', 'Diccionarios y listas escritos como texto. Así hablan las apps.']
    ], [
      ['Leer datos', 'learn', [
        T('Abrir un archivo', 'En tu computadora, `with open("notas.txt") as f:` abre el archivo y lo cierra al terminar. Aquí no hay archivos, así que practicarás con el **texto** que saldría de ellos: el trabajo es el mismo.', { steps: ['`"r"` lee', '`"w"` escribe y borra lo que había', '`"a"` agrega al final'] }),
        Q('Quieres agregar una línea sin perder lo anterior. ¿Qué modo usas?', ['`"a"`', '`"w"`', '`"r"`', '`"x"`'], 'Con `"w"` empiezas el archivo de cero.'),
        t('De texto a filas', 'Un CSV es texto con comas. Cortas por líneas y después por comas.', 'csv = "Ana,9\\nLeo,6"\nfor linea in csv.split("\\n"):\n    nombre, nota = linea.split(",")\n    print(nombre, int(nota) + 1)'),
        c('Escribe `promedio(csv)`: recibe líneas `nombre,nota` y devuelve el promedio de las notas.', 'def promedio(csv):\n    total = 0\n    lineas = csv.split("\\n")\n    \n    return total / len(lineas)', 'def promedio(csv):\n    total = 0\n    lineas = csv.split("\\n")\n    for linea in lineas:\n        total += int(linea.split(",")[1])\n    return total / len(lineas)', { tests: [['promedio("Ana,9\\nLeo,6")', '7.5'], ['promedio("Sol,10")', '10.0']] }, 'Acabas de procesar un archivo de datos.'),
        Q('¿Por qué hace falta `int(...)` en ese código?', ['Porque todo lo que se lee llega como texto', 'Porque Python lo pide siempre', 'Para redondear', 'Para borrar la coma'], 'El 9 llega como "9". Sin convertir, no se puede sumar.')
      ]],
      ['Datos anidados', 'practice', [
        t('Listas de diccionarios', 'Así llegan los datos de internet (JSON). Cada elemento es un diccionario con sus claves.', 'ventas = [\n    {"producto": "pan", "total": 5},\n    {"producto": "leche", "total": 3},\n]\nfor v in ventas:\n    print(v["producto"], v["total"])'),
        c('Escribe `total(ventas)`: suma la clave `"total"` de todos los diccionarios.', 'def total(ventas):\n    ', 'def total(ventas):\n    return sum(v["total"] for v in ventas)', { tests: [['total([{"total": 5}, {"total": 3}])', 8], ['total([])', 0]] }, 'Una comprensión dentro de `sum`: muy Python.'),
        t('Agrupar', 'Agrupar es lo que más se hace con datos: un diccionario que va acumulando por clave.', 'gastos = [("comida", 5), ("bus", 1), ("comida", 7)]\ngrupos = {}\nfor tipo, valor in gastos:\n    grupos[tipo] = grupos.get(tipo, 0) + valor\nprint(grupos["comida"])'),
        c('Escribe `mas_vendido(ventas)`: recibe parejas `(producto, cantidad)` y devuelve el producto con más unidades en total.', 'def mas_vendido(ventas):\n    grupos = {}\n    for p, c in ventas:\n        grupos[p] = grupos.get(p, 0) + c\n    ', 'def mas_vendido(ventas):\n    grupos = {}\n    for p, c in ventas:\n        grupos[p] = grupos.get(p, 0) + c\n    mejor = None\n    for p in grupos:\n        if mejor is None or grupos[p] > grupos[mejor]:\n            mejor = p\n    return mejor', { tests: [['mas_vendido([("pan", 2), ("té", 5), ("pan", 4)])', 'pan'], ['mas_vendido([("té", 1)])', 'té']] }, 'Agrupar y después buscar el mayor.'),
        r('d = {"a": [1, 2], "b": [3]}\nprint(len(d["a"]) + d["b"][0])', ['5', '3', '4', 'Error'], 'Dos elementos en "a", más el 3.')
      ]]
    ]],
    ['proyectos', 'Proyectos', 'Tres programas completos, de los que se muestran.', [
      ['Empieza simple', 'Una versión que funcione hoy vale más que una perfecta que nunca llega.'],
      ['Funciones pequeñas', 'Cada una hace una sola cosa y se prueba sola.'],
      ['Sigue tú', 'Instala Python en tu computadora y cambia estos proyectos a tu gusto.']
    ], [
      ['Contraseñas y cifrado', 'learn', [
        T('Proyecto 1: ¿es segura tu contraseña?', 'Las páginas revisan reglas una por una. Tú también puedes.', { steps: ['Al menos 8 caracteres', 'Al menos un número', 'Al menos una mayúscula'] }),
        r('print(any(c.isdigit() for c in "clave7"))', ['True', 'False', '7', 'Error'], '`any` pregunta si **al menos uno** cumple. `all`, si cumplen todos.'),
        c('Escribe `segura(clave)`: `True` si tiene 8 o más caracteres, un número y una mayúscula.', 'def segura(clave):\n    ', 'def segura(clave):\n    return len(clave) >= 8 and any(c.isdigit() for c in clave) and any(c.isupper() for c in clave)', { tests: [['segura("Banana2026")', 'True'], ['segura("banana")', 'False'], ['segura("bananas123")', 'False']] }, 'Tres reglas unidas con `and`.'),
        t('Proyecto 2: mensajes secretos', 'Julio César movía cada letra 3 lugares. `ord` da el número de una letra y `chr` la letra de un número. El `% 26` hace que después de la z venga la a.', 'def mover(letra, n):\n    return chr((ord(letra) - 97 + n) % 26 + 97)\n\nprint(mover("a", 3))\nprint(mover("z", 1))'),
        c('Usa `mover` para escribir `cifrar(texto, n)`: mueve todas las letras y deja los espacios igual.', 'def mover(letra, n):\n    return chr((ord(letra) - 97 + n) % 26 + 97)\n\ndef cifrar(texto, n):\n    r = ""\n    \n    return r', 'def mover(letra, n):\n    return chr((ord(letra) - 97 + n) % 26 + 97)\n\ndef cifrar(texto, n):\n    r = ""\n    for c in texto:\n        r += c if c == " " else mover(c, n)\n    return r', { tests: [['cifrar("hola", 3)', 'krod'], ['cifrar("a z", 1)', 'b a']] }, 'Para descifrar, usa el mismo número en negativo.')
      ]],
      ['Tu juego', 'practice', [
        T('Proyecto 3: ahorcado', 'El corazón del juego es mostrar la palabra con guiones y destapar las letras acertadas.', { steps: ['`mostrar` arma la palabra con guiones', '`gano` revisa si ya no quedan guiones', 'Un `while` pide letras hasta ganar o perder'] }),
        c('Escribe `mostrar(palabra, letras)`: cada letra acertada se ve y las demás son `_`. Ejemplo: `mostrar("mono", ["o"])` da `_o_o`.', 'def mostrar(palabra, letras):\n    r = ""\n    \n    return r', 'def mostrar(palabra, letras):\n    r = ""\n    for c in palabra:\n        r += c if c in letras else "_"\n    return r', { tests: [['mostrar("mono", ["o"])', '_o_o'], ['mostrar("sol", ["s", "o", "l"])', 'sol'], ['mostrar("pan", [])', '___']] }, 'Una función pequeña que hace una sola cosa.'),
        c('Ahora `gano(palabra, letras)`: `True` si todas las letras de la palabra ya fueron acertadas.', 'def gano(palabra, letras):\n    ', 'def gano(palabra, letras):\n    return all(c in letras for c in palabra)', { tests: [['gano("sol", ["s", "o", "l", "x"])', 'True'], ['gano("sol", ["s"])', 'False']] }, '¡Ya tienes la lógica completa del juego!'),
        r('intentos = 3\nfor letra in ["x", "s", "z"]:\n    if letra not in "sol":\n        intentos -= 1\nprint(intentos)', ['1', '3', '0', '2'], 'Falla con la x y con la z.'),
        Q('Tu programa ya funciona. ¿Cuál es el siguiente paso que más enseña?', ['Cambiarlo y agregarle algo tuyo', 'Borrarlo', 'Copiar otro igual', 'No tocarlo nunca más'], 'Se aprende a programar programando.')
      ]]
    ]]
  ]
});
