import { C, G, M, O, P, Q, R, T, W, build } from './kit.js';

const py = { lang: 'python' };
const t = (title, body, code, extra) => T(title, body, { code, ...py, ...extra });
const r = (code, o, e, q) => R('python', code, o, e, q);
const c = (q, start, sol, check, e) => C('python', q, start, sol, check, e);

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
    ]]
  ]
});

// ---------- Python ----------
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
    ['primeros', 'Primeros pasos', 'Mostrar mensajes, guardar datos y hacer cuentas.', [
      ['print', 'Muestra algo en pantalla.'],
      ['Texto y números', '`"5"` es texto y `5` es un número. No se pueden sumar entre sí.'],
      ['f-string', '`f"Hola {nombre}"` mete el valor de la variable en el texto.'],
      ['Operadores', '`+ - * /`, `//` división entera, `%` resto y `**` potencia.']
    ], [
      ['Hola, mundo', 'learn', [
        t('Habla, computadora', '`print` muestra lo que pongas entre paréntesis. El texto va entre comillas: eso es una cadena.', 'print("Hola, mundo")\nprint(2 + 3)'),
        r('print("2 + 3")', ['2 + 3', '5', '"2 + 3"', 'Error'], 'Entre comillas es texto: se muestra tal cual.'),
        c('Escribe un programa que muestre exactamente: `Hola, Punch`', '', 'print("Hola, Punch")', { out: 'Hola, Punch' }, 'Cualquier texto va entre comillas.'),
        t('Guardar datos', 'Una variable guarda un dato para usarlo después. El nombre va sin espacios ni comillas.', 'nombre = "Ana"\nedad = 17\nprint(nombre, edad)'),
        G('Guarda tu ciudad y muéstrala', 'ciudad ___ "Quito"\nprint(___)', ['=', 'ciudad'], ['==', '"ciudad"'], 'Con comillas mostraría la palabra ciudad, no su valor.', py),
        Q('¿Cuál es un nombre válido de variable?', ['`mi_edad`', '`mi edad`', '`2edad`', '`mi-edad`'], 'Sin espacios, sin guion normal y sin empezar por número.')
      ]],
      ['Textos y cuentas', 'practice', [
        t('f-strings', 'Pon una `f` antes de las comillas y mete variables entre llaves. Es más cómodo que concatenar.', 'nombre = "Luis"\npuntos = 80\nprint(f"{nombre} tiene {puntos} puntos")'),
        c('Usa las variables para mostrar: `Punch tiene 3 bananas`', 'mono = "Punch"\nbananas = 3\n', 'mono = "Punch"\nbananas = 3\nprint(f"{mono} tiene {bananas} bananas")', { out: 'Punch tiene 3 bananas', must: [['print', 'Usa `print` para mostrar el mensaje.']] }, 'También valía `print(mono, "tiene", bananas, "bananas")`.'),
        P([['7 // 2', '3'], ['7 % 2', '1'], ['7 ** 2', '49'], ['7 * 2', '14']], 'Une cada operación con su resultado'),
        r('print("3" + "4")', ['34', '7', '"34"', 'Error'], 'Son textos: se pegan, no se suman.'),
        W('¿Qué función convierte el texto `"25"` en el número 25?', ['int', 'int()', 'int("25")'], '`int("25")` da `25`. Para decimales se usa `float`.'),
        c('Calcula cuántos minutos hay en 3 horas y media y muéstralo. Usa la variable.', 'horas = 3.5\n', 'horas = 3.5\nprint(int(horas * 60))', { tests: [['horas * 60', '210.0']], must: [['print', 'Falta mostrar el resultado con `print`.'], ['\\*', 'Multiplica las horas por 60.']] }, 'Cada hora tiene 60 minutos: 210.')
      ]]
    ]],
    ['condiciones', 'Condiciones', 'Que el programa decida.', [
      ['if / elif / else', 'Se revisan en orden. Solo se ejecuta el primero que se cumple.'],
      ['Dos puntos', 'La línea del `if` termina en `:` y lo de adentro lleva 4 espacios.'],
      ['Comparar', '`==` compara y `=` guarda.']
    ], [
      ['if y else', 'learn', [
        t('Los espacios mandan', 'En Python la indentación dice qué está **adentro** del `if`. Son 4 espacios.', 'nota = 8\nif nota >= 7:\n    print("Aprobado")\nelse:\n    print("A repasar")'),
        r('x = 5\nif x > 5:\n    print("A")\nprint("B")', ['B', 'A B', 'A', 'Nada'], 'La B está afuera del `if`, así que siempre se muestra.'),
        G('Completa la condición', '___ edad >= 18___\n    print("Mayor")\n___:\n    print("Menor")', ['if', ':', 'else'], ['then', 'elif'], 'No olvides los dos puntos.', py),
        c('Completa `es_par(n)`: devuelve `True` si el número es par y `False` si no. Pista: el resto de dividir para 2.', 'def es_par(n):\n    ', 'def es_par(n):\n    return n % 2 == 0', { tests: [['es_par(4)', 'True'], ['es_par(7)', 'False'], ['es_par(0)', 'True']] }, 'Si al dividir para 2 no sobra nada, es par.'),
        O('Ordena el código', ['temperatura = 30', 'if temperatura > 25:', '    print("Calor")', 'else:', '    print("Fresco")'], 'Primero la variable, luego la pregunta.', py)
      ]],
      ['Varios caminos', 'practice', [
        t('elif', '`elif` significa «si no, pero si…». Python se queda con la primera condición verdadera.', 'nota = 9\nif nota >= 9:\n    print("Excelente")\nelif nota >= 7:\n    print("Bien")\nelse:\n    print("Repasa")'),
        r('n = 12\nif n > 5:\n    print("mediano")\nelif n > 10:\n    print("grande")', ['mediano', 'grande', 'mediano grande', 'Nada'], 'La primera ya se cumplió. El orden de las preguntas importa.'),
        c('Escribe `tarifa(edad)`: menores de 12 pagan 0, desde 65 pagan 5 y los demás pagan 10.', 'def tarifa(edad):\n    ', 'def tarifa(edad):\n    if edad < 12:\n        return 0\n    elif edad >= 65:\n        return 5\n    else:\n        return 10', { tests: [['tarifa(8)', 0], ['tarifa(70)', 5], ['tarifa(30)', 10], ['tarifa(65)', 5], ['tarifa(12)', 10]] }, 'Prueba siempre los bordes: 12 y 65.'),
        Q('¿Qué condición comprueba que `x` está entre 1 y 10?', ['`1 <= x <= 10`', '`x => 1 and 10`', '`1 < x or x < 10`', '`x == 1..10`'], 'Python permite encadenar comparaciones, como en matemáticas.'),
        Q('¿Qué error tiene este código?', ['Usa `=` en vez de `==`', 'Le falta un `else`', 'La variable está mal nombrada', 'Ninguno'], 'Un solo `=` guarda. Para preguntar se usan dos.', { code: 'clave = "sol"\nif clave = "sol":\n    print("Entra")', ...py })
      ]]
    ]],
    ['bucles', 'Bucles', 'Repetir sin copiar y pegar.', [
      ['for', 'Recorre una lista, un texto o un `range`.'],
      ['range', '`range(5)` da 0, 1, 2, 3, 4. El último no se incluye.'],
      ['while', 'Repite mientras la condición sea verdadera.'],
      ['Acumulador', 'Una variable que empieza en 0 y va sumando en cada vuelta.']
    ], [
      ['for', 'learn', [
        t('Una vuelta por cada elemento', '`range(1, 4)` da 1, 2 y 3: el último número nunca se incluye.', 'for i in range(1, 4):\n    print(i)\nfor letra in "sol":\n    print(letra)'),
        r('for i in range(3):\n    print(i)', ['0 1 2', '1 2 3', '0 1 2 3', '3 3 3'], 'Empieza en 0 y no llega al 3. Cada número sale en su línea.'),
        c('Muestra los números del 1 al 5, uno por línea, con un bucle `for`.', '', 'for i in range(1, 6):\n    print(i)', { out: '1\n2\n3\n4\n5', must: [['for', 'Usa un bucle `for`.']] }, 'Para llegar a 5 hay que pedir hasta 6.'),
        t('El acumulador', 'Para sumar muchas cosas, empieza con 0 y agrega en cada vuelta.', 'total = 0\nfor n in [4, 6, 10]:\n    total += n\nprint(total)'),
        c('Escribe `suma_hasta(n)`: suma todos los números del 1 al n.', 'def suma_hasta(n):\n    total = 0\n    \n    return total', 'def suma_hasta(n):\n    total = 0\n    for i in range(1, n + 1):\n        total += i\n    return total', { tests: [['suma_hasta(3)', 6], ['suma_hasta(10)', 55], ['suma_hasta(1)', 1]] }, 'El `return` va afuera del bucle, al final.')
      ]],
      ['while y trucos', 'practice', [
        t('Mientras…', '`while` repite mientras la condición se cumpla. Algo debe cambiar adentro o no terminará nunca.', 'energia = 3\nwhile energia > 0:\n    print("Corro")\n    energia -= 1\nprint("Descanso")'),
        r('n = 1\nwhile n < 20:\n    n = n * 3\nprint(n)', ['27', '9', '20', '18'], '1, 3, 9, 27: ahí ya no es menor que 20.'),
        G('Completa para que termine', 'cuenta = 5\n___ cuenta > 0:\n    print(cuenta)\n    cuenta ___ 1', ['while', '-='], ['for', '+='], 'Si sumaras, nunca llegaría a 0.', py),
        c('Escribe `contar_a(texto)`: cuántas letras "a" hay en el texto.', 'def contar_a(texto):\n    ', 'def contar_a(texto):\n    total = 0\n    for letra in texto:\n        if letra == "a":\n            total += 1\n    return total', { tests: [['contar_a("banana")', 3], ['contar_a("sol")', 0], ['contar_a("casa")', 2]] }, 'También existe el atajo `texto.count("a")`.'),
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
        t('Contar desde cero', 'Una lista guarda datos en orden. El índice del primero es **0**, no 1.', 'frutas = ["mango", "pera", "uva"]\nprint(frutas[0])\nprint(frutas[-1])\nprint(len(frutas))'),
        r('n = [10, 20, 30]\nprint(n[1])', ['20', '10', '30', '1'], 'El índice 1 es el segundo.'),
        r('a = [1, 2]\na.append(3)\nprint(len(a))', ['3', '2', '[1, 2, 3]', '4'], '`append` agrega uno y `len` cuenta cuántos hay.'),
        P([['lista.append(x)', 'agrega al final'], ['len(lista)', 'cuenta elementos'], ['lista[0]', 'el primero'], ['lista[-1]', 'el último']]),
        c('Escribe `primero_y_ultimo(lista)`: devuelve la suma del primero y el último.', 'def primero_y_ultimo(lista):\n    ', 'def primero_y_ultimo(lista):\n    return lista[0] + lista[-1]', { tests: [['primero_y_ultimo([1, 2, 3])', 4], ['primero_y_ultimo([10, 5])', 15]] }, 'Con `-1` no necesitas saber cuántos hay.')
      ]],
      ['Recorrer y filtrar', 'practice', [
        t('Construir una lista nueva', 'Empieza con una lista vacía, recorre la original y agrega lo que te interesa.', 'notas = [4, 9, 7, 3]\nbuenas = []\nfor n in notas:\n    if n >= 7:\n        buenas.append(n)\nprint(buenas)'),
        c('Escribe `pares(numeros)`: devuelve una lista solo con los números pares.', 'def pares(numeros):\n    ', 'def pares(numeros):\n    resultado = []\n    for n in numeros:\n        if n % 2 == 0:\n            resultado.append(n)\n    return resultado', { tests: [['pares([1, 2, 3, 4])', '[2, 4]'], ['pares([5, 7])', '[]']] }, 'En una línea sería `[n for n in numeros if n % 2 == 0]`.'),
        c('Escribe `promedio(notas)`: la suma dividida para la cantidad.', 'def promedio(notas):\n    ', 'def promedio(notas):\n    return sum(notas) / len(notas)', { tests: [['promedio([8, 10])', '9.0'], ['promedio([5, 6, 10])', '7.0']] }, '`sum` y `len` te ahorran el bucle.'),
        r('x = [5, 6, 7, 8]\nprint(x[1:3])', ['[6, 7]', '[5, 6, 7]', '[6, 7, 8]', '[5, 6]'], 'Desde el índice 1 hasta antes del 3.'),
        r('x = [3, 1, 2]\nprint(sorted(x))\nprint(x)', ['[1, 2, 3] [3, 1, 2]', '[1, 2, 3] [1, 2, 3]', '[3, 2, 1] [3, 1, 2]', '[3, 1, 2] [1, 2, 3]'], '`sorted` crea una copia ordenada y no cambia la original.')
      ]]
    ]],
    ['funciones', 'Funciones', 'Escribir una vez, usar mil.', [
      ['def', 'Crea una función. Lo de adentro lleva sangría.'],
      ['return', 'Entrega el resultado y termina la función.'],
      ['Valor por defecto', '`def saludar(nombre="amigo"):` usa "amigo" si no le das nada.']
    ], [
      ['Tus propias funciones', 'learn', [
        t('def y return', '`def` crea la función y `return` entrega el resultado. Sin `return`, devuelve `None`.', 'def area(base, altura):\n    return base * altura\n\nprint(area(3, 4))'),
        r('def f(n):\n    n + 1\n\nprint(f(5))', ['None', '6', '5', 'Error'], 'Calculó, pero nunca devolvió nada: falta `return`.'),
        c('Escribe `saludar(nombre)`: devuelve `"Hola, Ana!"` si el nombre es Ana.', 'def saludar(nombre):\n    ', 'def saludar(nombre):\n    return f"Hola, {nombre}!"', { tests: [['saludar("Ana")', 'Hola, Ana!'], ['saludar("Leo")', 'Hola, Leo!']] }, 'Usa `return`, no `print`, para poder reutilizar el texto.'),
        Q('¿Qué diferencia hay entre `print` y `return`?', ['`print` muestra y `return` entrega el valor', 'Son lo mismo', '`return` muestra en pantalla', '`print` termina la función'], 'Lo que devuelves se puede guardar, sumar o comparar.'),
        r('def potencia(b, e=2):\n    return b ** e\n\nprint(potencia(5))', ['25', '10', '5', 'Error'], 'Como no diste `e`, usó el valor por defecto: 2.')
      ]],
      ['Resolver problemas', 'practice', [
        T('Divide el problema', 'Antes de escribir, contesta tres cosas: ¿qué recibe?, ¿qué devuelve? y ¿cómo lo harías a mano? Después tradúcelo a código.'),
        c('Escribe `maximo(lista)` **sin** usar `max`: devuelve el número más grande.', 'def maximo(lista):\n    mayor = lista[0]\n    \n    return mayor', 'def maximo(lista):\n    mayor = lista[0]\n    for n in lista:\n        if n > mayor:\n            mayor = n\n    return mayor', { tests: [['maximo([3, 9, 2])', 9], ['maximo([-5, -2])', -2]] }, 'Guardas el mejor hasta ahora y lo cambias si aparece otro mayor.'),
        c('Escribe `al_reves(texto)`: devuelve el texto al revés.', 'def al_reves(texto):\n    ', 'def al_reves(texto):\n    return texto[::-1]', { tests: [['al_reves("sol")', 'los'], ['al_reves("amor")', 'roma']] }, 'La rebanada `[::-1]` recorre de atrás hacia adelante. También vale un bucle.'),
        c('Escribe `fizz(n)`: devuelve "Fizz" si es múltiplo de 3, "Buzz" si lo es de 5, "FizzBuzz" si lo es de los dos, y si no, el número.', 'def fizz(n):\n    ', 'def fizz(n):\n    if n % 15 == 0:\n        return "FizzBuzz"\n    if n % 3 == 0:\n        return "Fizz"\n    if n % 5 == 0:\n        return "Buzz"\n    return n', { tests: [['fizz(9)', 'Fizz'], ['fizz(10)', 'Buzz'], ['fizz(30)', 'FizzBuzz'], ['fizz(7)', 7]] }, 'Es una pregunta clásica de entrevistas. El caso doble va primero.')
      ]]
    ]],
    ['diccionarios', 'Diccionarios y proyecto', 'Datos con nombre y un mini programa.', [
      ['Diccionario', 'Busca por clave en vez de por posición.'],
      ['get', '`d.get("x", 0)` devuelve 0 si la clave no existe.'],
      ['items', '`for clave, valor in d.items():` recorre las parejas.']
    ], [
      ['Clave y valor', 'learn', [
        t('Como una agenda', 'En un diccionario buscas por clave, igual que buscas un contacto por su nombre.', 'alumno = {"nombre": "Ana", "nota": 9}\nprint(alumno["nombre"])\nalumno["nota"] = 10\nprint(alumno["nota"])'),
        r('stock = {"pan": 3, "leche": 5}\nstock["pan"] += 2\nprint(stock["pan"])', ['5', '3', '2', '8'], 'Toma 3 y le suma 2.'),
        r('d = {"a": 1}\nprint(d.get("z", 0))', ['0', '1', 'None', 'Error'], 'La clave no existe, así que devuelve el valor de respaldo.'),
        c('Escribe `total(carrito)`: suma todos los precios del diccionario.', 'def total(carrito):\n    ', 'def total(carrito):\n    return sum(carrito.values())', { tests: [['total({"pan": 2, "queso": 5})', 7], ['total({})', 0]] }, '`.values()` te da solo los valores.'),
        G('Recorre el diccionario', 'for clave, valor ___ precios.___():\n    print(clave, valor)', ['in', 'items'], ['of', 'keys'], '`.items()` entrega las dos cosas en cada vuelta.', py)
      ]],
      ['Mini proyecto', 'practice', [
        T('Contador de palabras', 'Vas a construir algo que usan los buscadores y las redes sociales: contar cuántas veces aparece cada palabra.', { steps: ['Recibe: un texto', 'Devuelve: un diccionario {palabra: veces}', '1. Separar el texto en palabras con `.split()`', '2. Recorrerlas', '3. Sumar 1 a cada una en el diccionario'] }),
        r('print("uno dos tres".split())', ["['uno', 'dos', 'tres']", 'uno dos tres', "['uno dos tres']", '3'], '`split` corta el texto por los espacios.'),
        O('Ordena el contador', ['def contar(texto):', '    veces = {}', '    for p in texto.split():', '        veces[p] = veces.get(p, 0) + 1', '    return veces'], '`get` evita el error la primera vez que aparece una palabra.', py),
        c('Ahora escríbelo tú. `contar(texto)` devuelve cuántas veces aparece cada palabra.', 'def contar(texto):\n    ', 'def contar(texto):\n    veces = {}\n    for p in texto.split():\n        veces[p] = veces.get(p, 0) + 1\n    return veces', { tests: [['contar("sol luna sol")["sol"]', 2], ['contar("sol luna sol")["luna"]', 1], ['len(contar("a b c"))', 3]] }, 'Acabas de escribir un analizador de texto.'),
        M('¿Cuáles crean un diccionario vacío?', ['`{}`', '`dict()`'], ['`[]`', '`""`'], '`[]` es una lista vacía y `""` un texto vacío.')
      ]]
    ]]
  ]
});
