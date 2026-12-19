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
    ]]
  ]
});
