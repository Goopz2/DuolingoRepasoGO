import { C, G, M, O, P, Q, R, T, build } from './kit.js';

const js = { lang: 'js' };
const t = (title, body, code, extra) => T(title, body, { code, ...js, ...extra });
const r = (code, o, e, q) => R('js', code, o, e, q);
const c = (q, start, sol, check, e, extra) => C('js', q, start, sol, check, e, extra);

export const javascript = build({
  glossary: {
    'consola': ['Donde el programa muestra mensajes para quien programa.', '`console.log("hola")`'],
    'variable|variables': ['Un nombre que guarda un dato.', '`let puntos = 0;`'],
    'constante|constantes': ['Una variable que no se puede volver a asignar.', '`const IVA = 0.15;`'],
    'cadena|cadenas|string': ['Texto entre comillas.', '`"hola"`'],
    'plantilla|plantillas': ['Texto entre acentos graves que acepta variables.', 'Con `nombre = "Ana"`, la plantilla Hola ${nombre} da «Hola Ana».'],
    'booleano|booleanos': ['Solo puede ser `true` o `false`.', '`5 > 3` da `true`.'],
    'arreglo|arreglos|array': ['Una lista ordenada de datos.', '`[4, 8, 15]`'],
    'índice|índices': ['La posición en un arreglo. Empieza en 0.', '`lista[0]` es el primero.'],
    'objeto|objetos': ['Datos con nombre, agrupados entre llaves.', '`{ nombre: "Ana", edad: 17 }`'],
    'propiedad|propiedades': ['Cada dato con nombre dentro de un objeto.', 'En `{ edad: 17 }` es `edad`.'],
    'función|funciones': ['Un bloque de código con nombre que puedes reutilizar.', '`function doble(n) { return n * 2; }`'],
    'función flecha|funciones flecha': ['Forma corta de escribir una función.', '`const doble = (n) => n * 2;`'],
    'método|métodos': ['Una función que pertenece a un dato. Se usa con un punto.', '`"hola".toUpperCase()`'],
    'callback': ['Una función que le entregas a otra para que la use.', '`lista.map(doble)`'],
    'DOM': ['La página web vista como un árbol de elementos que JavaScript puede cambiar.', '`document.querySelector("h1")`'],
    'evento|eventos': ['Algo que ocurre en la página: un clic, una tecla, un envío.', '`boton.addEventListener("click", …)`']
  },
  units: [
    ['base', 'Primeros pasos', 'Variables, textos y números.', [
      ['console.log', 'Muestra algo en la consola.'],
      ['let y const', 'Usa `const` por defecto y `let` solo si el valor va a cambiar.'],
      ['Plantillas', 'Entre acentos graves puedes meter variables con `${}`.'],
      ['===', 'Compara valor y tipo. Prefiérelo siempre a `==`.']
    ], [
      ['Hola, navegador', 'learn', [
        T('Bienvenido a JavaScript', ['JavaScript es el lenguaje que da vida a las páginas web: botones, juegos, mensajes. Se ejecuta **de arriba hacia abajo**, una instrucción a la vez.', 'En cada lección lees una explicación corta, escribes en el editor, tocas **Ejecutar** y revisas los casos de prueba. Puedes ejecutar todas las veces que quieras.']),
        t('Tu primera instrucción', '`console.log` muestra en la consola lo que pongas entre paréntesis. El texto va entre comillas.', 'console.log("Hola, mundo");'),
        c('Este código ya está escrito. Solo toca **Ejecutar** y mira la consola.', 'console.log("Hola, mundo");', 'console.log("Hola, mundo");', { out: 'Hola, mundo' }, '¡Tu primer programa en JavaScript!', { free: true }),
        t('Texto y números', 'El texto va entre comillas (es una cadena) y se muestra tal cual. Los números van sin comillas y JavaScript hace la cuenta.', 'console.log("Hola, mundo");\nconsole.log(2 + 3);'),
        c('Muestra en la consola: `Hola, Punch`', 'console.log("Hola, mundo");', 'console.log("Hola, Punch");', { out: 'Hola, Punch' }, 'El punto y coma final es una buena costumbre.'),
        t('let y const', 'Con `const` creas una constante: no se puede reasignar. Con `let`, una variable que sí cambia.', 'const nombre = "Ana";\nlet puntos = 10;\npuntos = puntos + 5;\nconsole.log(nombre, puntos);'),
        c('Crea una variable `puntos` con `let` que empiece en 10, súmale 5 y muéstrala.', 'let puntos = 10;\n', 'let puntos = 10;\npuntos = puntos + 5;\nconsole.log(puntos);', { out: '15', must: [['puntos\\s*=\\s*puntos|puntos\\s*\\+=', 'Cambia la variable: `puntos = puntos + 5;`']] }, 'Con `const` la segunda línea daría error, porque no se puede reasignar.'),
        G('Guarda un valor que sí va a cambiar', '___ vidas = 3;\nvidas = vidas ___ 1;', ['let', '-'], ['const', '='], 'Con `const` la segunda línea daría error.', js),
        r('const a = 5;\nlet b = a;\nb = 9;\nconsole.log(a);', ['5', '9', 'a', 'Error'], '`b` recibió una copia del número.'),
        Q('¿Cuál conviene usar por defecto?', ['`const`', '`let`', '`var`', 'Ninguna'], 'Evita cambios por accidente. `var` es la forma antigua.')
      ]],
      ['Textos y comparaciones', 'practice', [
        t('Plantillas', 'Con acentos graves metes variables dentro del texto usando `${}`.', 'const mono = "Punch";\nconst n = 3;\nconsole.log(`${mono} tiene ${n} bananas`);'),
        c('Usa las dos constantes para mostrar `Leo tiene 20 años` con una plantilla.', 'const nombre = "Leo";\nconst edad = 20;\n', 'const nombre = "Leo";\nconst edad = 20;\nconsole.log(`${nombre} tiene ${edad} años`);', { out: 'Leo tiene 20 años', must: [['\\$\\{\\s*nombre', 'Mete la constante en el texto con `${nombre}`.']] }, 'Las plantillas van entre acentos graves, no entre comillas.'),
        t('Funciones: tu propio comando', ['`function` crea un comando nuevo con nombre. Lo que recibe entre paréntesis son sus **parámetros** y `return` entrega el resultado.', 'Desde ahora, los casos de prueba **llaman a tu función** con distintos datos y revisan lo que devuelve.'], 'function doble(n) {\n  return n * 2;\n}\nconsole.log(doble(4));\nconsole.log(doble(10));'),
        c('Escribe `presentar(nombre, edad)` que devuelva `"Ana tiene 17 años"`.', 'function presentar(nombre, edad) {\n  \n}', 'function presentar(nombre, edad) {\n  return `${nombre} tiene ${edad} años`;\n}', { tests: [['presentar("Ana", 17)', 'Ana tiene 17 años'], ['presentar("Leo", 20)', 'Leo tiene 20 años']] }, 'También funciona pegando con `+`.'),
        r('console.log("5" + 2);', ['52', '7', '"5"2', 'Error'], 'Con un texto de por medio, `+` pega en vez de sumar.'),
        r('console.log(5 === "5");', ['false', 'true', '5', 'Error'], 'Uno es número y el otro texto: `===` mira también el tipo.'),
        P([['"sol".length', '3'], ['"sol".toUpperCase()', '"SOL"'], ['10 % 3', '1'], ['Number("8")', '8']], 'Une cada expresión con su resultado')
      ]]
    ]],
    ['decisiones', 'Decisiones y bucles', 'Elegir caminos y repetir.', [
      ['if / else', 'La condición va entre paréntesis y el bloque entre llaves.'],
      ['Operadores', '`&&` es y, `||` es o, `!` es no.'],
      ['for', '`for (let i = 0; i < 5; i++)`: inicio, condición y paso.']
    ], [
      ['if y else', 'learn', [
        t('Elegir', 'La condición va entre paréntesis. Las llaves dicen qué se ejecuta. `else` es el «si no».', 'const edad = 15;\nif (edad >= 18) {\n  console.log("Pasa");\n} else {\n  console.log("Espera");\n}'),
        c('`temperatura` vale 30. Si es mayor que 25 muestra `Calor`; si no, `Fresco`.', 'const temperatura = 30;\n', 'const temperatura = 30;\nif (temperatura > 25) {\n  console.log("Calor");\n} else {\n  console.log("Fresco");\n}', { out: 'Calor', must: [['if', 'Usa `if` para preguntar.'], ['else', 'Agrega un `else` para el otro caso.']] }, 'Cambia el número y ejecuta otra vez para ver el otro camino.'),
        r('const n = 0;\nif (n) {\n  console.log("sí");\n} else {\n  console.log("no");\n}', ['no', 'sí', '0', 'Error'], 'El 0, el texto vacío y `null` cuentan como falso.'),
        P([['&&', 'y'], ['||', 'o'], ['!', 'no'], ['!==', 'distinto de']], 'Une cada símbolo con su significado'),
        t('Y, o', 'Con `&&` deben cumplirse las dos condiciones; con `||` basta una. El resultado es un booleano: `true` o `false`.', 'const edad = 16;\nconst permiso = true;\nconsole.log(edad >= 16 && permiso);'),
        c('Escribe `puedeEntrar(edad, boleto)`: `true` solo si tiene 12 o más **y** tiene boleto.', 'function puedeEntrar(edad, boleto) {\n  \n}', 'function puedeEntrar(edad, boleto) {\n  return edad >= 12 && boleto;\n}', { tests: [['puedeEntrar(15, true)', 'true'], ['puedeEntrar(10, true)', 'false'], ['puedeEntrar(20, false)', 'false'], ['puedeEntrar(12, true)', 'true']] }, 'No necesitas `if`: la comparación ya da `true` o `false`.'),
        r('const x = 7;\nconsole.log(x > 5 ? "grande" : "chico");', ['grande', 'chico', 'true', '7'], 'El operador `? :` es un if en una línea.')
      ]],
      ['Bucles', 'practice', [
        t('for', 'Un bucle repite lo de adentro. Tiene tres partes: dónde empieza, hasta cuándo sigue y cuánto avanza (`i++` suma 1).', 'for (let i = 1; i <= 3; i++) {\n  console.log("Vuelta " + i);\n}'),
        c('Muestra los números del 1 al 5, uno por línea, con un bucle `for`.', '', 'for (let i = 1; i <= 5; i++) {\n  console.log(i);\n}', { out: '1\n2\n3\n4\n5', must: [['for', 'Usa un bucle `for`.']] }, 'Con `i <= 5` el 5 sí se incluye.'),
        r('let s = 0;\nfor (let i = 1; i <= 4; i++) {\n  s += i;\n}\nconsole.log(s);', ['10', '4', '6', '15'], '1 + 2 + 3 + 4.'),
        O('Ordena el bucle que cuenta hacia atrás', ['let n = 3;', 'while (n > 0) {', '  console.log(n);', '  n--;', '}'], '`n--` resta 1 en cada vuelta.', js),
        c('Escribe `sumaHasta(n)`: la suma de 1 a n.', 'function sumaHasta(n) {\n  let total = 0;\n  \n  return total;\n}', 'function sumaHasta(n) {\n  let total = 0;\n  for (let i = 1; i <= n; i++) {\n    total += i;\n  }\n  return total;\n}', { tests: [['sumaHasta(3)', 6], ['sumaHasta(10)', 55]] }, 'Empieza en 0 y acumula en cada vuelta.'),
        Q('¿Qué imprime `for (const x of ["a","b"])` en cada vuelta si escribes `console.log(x)`?', ['Cada elemento: a y b', 'Las posiciones: 0 y 1', 'La lista completa', 'Nada'], 'Con `for…of` recorres los elementos directamente.')
      ]]
    ]],
    ['arreglos', 'Arreglos', 'Listas y sus superpoderes.', [
      ['Leer', 'El primero está en `[0]` y la cantidad en `.length`.'],
      ['push', 'Agrega al final.'],
      ['map', 'Transforma cada elemento y devuelve una lista nueva.'],
      ['filter', 'Se queda solo con los que cumplen.']
    ], [
      ['Listas', 'learn', [
        t('Un arreglo', 'Guarda varios datos en orden. El índice del primero es 0. `push` es un método: se usa con un punto y agrega al final.', 'const frutas = ["mango", "pera"];\nfrutas.push("uva");\nconsole.log(frutas[0]);\nconsole.log(frutas.length);'),
        c('Escribe `ultimo(lista)`: devuelve el último elemento. Pista: está en la posición `lista.length - 1`.', 'function ultimo(lista) {\n  \n}', 'function ultimo(lista) {\n  return lista[lista.length - 1];\n}', { tests: [['ultimo([1, 2, 3])', 3], ['ultimo(["sol"])', 'sol']] }, 'También existe `lista.at(-1)`.'),
        r('const n = [5, 6, 7];\nconsole.log(n[n.length - 1]);', ['7', '5', '3', 'undefined'], 'El último está en la posición largo − 1.'),
        r('const a = [1, 2];\nconsole.log(a[5]);', ['undefined', 'Error', '0', 'null'], 'JavaScript no se queja: te da `undefined`.'),
        P([['push', 'agrega al final'], ['pop', 'quita el último'], ['length', 'cantidad'], ['includes', 'pregunta si contiene']])
      ]],
      ['map y filter', 'practice', [
        t('map transforma', '`map` recibe una función flecha, la aplica a cada elemento y te da una lista **nueva**.', 'const precios = [10, 20, 30];\nconst dobles = precios.map((p) => p * 2);\nconsole.log(dobles.join(", "));'),
        c('Escribe `cuadrados(lista)`: cada número al cuadrado.', 'function cuadrados(lista) {\n  \n}', 'function cuadrados(lista) {\n  return lista.map((n) => n * n);\n}', { tests: [['cuadrados([1, 2, 3])', '[1,4,9]'], ['cuadrados([])', '[]']] }, 'Lo mismo con `for` te tomaría cinco líneas.'),
        t('filter elige', '`filter` se queda con los que dan `true`.', 'const edades = [12, 20, 17, 35];\nconst adultos = edades.filter((e) => e >= 18);\nconsole.log(adultos.join(", "));'),
        c('Escribe `largas(palabras)`: solo las que tienen más de 4 letras.', 'function largas(palabras) {\n  \n}', 'function largas(palabras) {\n  return palabras.filter((p) => p.length > 4);\n}', { tests: [['largas(["sol", "planeta", "luna", "marte"])', '["planeta","marte"]']] }, 'La función debe devolver `true` para los que se quedan.'),
        r('const r = [1, 2, 3, 4]\n  .filter((n) => n % 2 === 0)\n  .map((n) => n * 10);\nconsole.log(r.join(" "));', ['20 40', '10 20 30 40', '2 4', '10 30'], 'Primero elige los pares y luego los multiplica.')
      ]]
    ]],
    ['objetos', 'Objetos y funciones', 'Agrupar datos con sentido.', [
      ['Objeto', 'Parejas de propiedad y valor entre llaves.'],
      ['Leer', '`persona.nombre` o `persona["nombre"]`.'],
      ['Función flecha', '`(x) => x * 2` devuelve sin escribir `return`.']
    ], [
      ['Objetos', 'learn', [
        t('Datos con nombre', 'Un objeto junta todo lo que describe una cosa. Cada dato es una propiedad.', 'const jugador = { nombre: "Ana", nivel: 4 };\njugador.nivel = 5;\nconsole.log(jugador.nombre, jugador.nivel);'),
        c('Escribe `describir(p)`: devuelve `"Mochila: $25"` usando las propiedades del objeto.', 'function describir(p) {\n  \n}', 'function describir(p) {\n  return p.nombre + ": $" + p.precio;\n}', { tests: [['describir({ nombre: "Mochila", precio: 25 })', 'Mochila: $25'], ['describir({ nombre: "Lápiz", precio: 1 })', 'Lápiz: $1']] }, 'Con plantilla sería `${p.nombre}: $${p.precio}`.'),
        r('const p = { x: 1, y: 2 };\np.x = p.x + p.y;\nconsole.log(p.x);', ['3', '1', '2', '12'], '1 + 2, guardado otra vez en `x`.'),
        G('Lee el precio del producto', 'const producto = { nombre: "Mochila", precio: 25 };\nconsole.log(producto___precio);', ['.'], ['->', ':', '['], 'Con un punto llegas a cada propiedad.', js),
        r('const { nombre } = { nombre: "Leo", edad: 20 };\nconsole.log(nombre);', ['Leo', 'nombre', '20', 'undefined'], 'Se llama desestructurar: saca la propiedad a una variable.')
      ]],
      ['Listas de objetos', 'practice', [
        T('Así llegan los datos reales', 'Casi todo lo que recibe una app (productos, mensajes, publicaciones) es un **arreglo de objetos**. Con `map`, `filter` y `reduce` lo transformas.'),
        c('Escribe `total(carrito)`: suma `precio * cantidad` de cada producto.', 'function total(carrito) {\n  let suma = 0;\n  \n  return suma;\n}', 'function total(carrito) {\n  let suma = 0;\n  for (const p of carrito) {\n    suma += p.precio * p.cantidad;\n  }\n  return suma;\n}', { tests: [['total([{ precio: 2, cantidad: 3 }, { precio: 5, cantidad: 1 }])', 11], ['total([])', 0]] }, 'Así calcula el total cualquier tienda en línea.'),
        c('Escribe `nombres(usuarios)`: lista con solo los nombres.', 'function nombres(usuarios) {\n  \n}', 'function nombres(usuarios) {\n  return usuarios.map((u) => u.nombre);\n}', { tests: [['nombres([{ nombre: "Ana" }, { nombre: "Leo" }])', '["Ana","Leo"]']] }, 'Un `map` que saca una propiedad: lo usarás todos los días.'),
        r('const t = [4, 6].reduce((a, b) => a + b, 0);\nconsole.log(t);', ['10', '46', '0', '[4,6]'], '`reduce` junta toda la lista en un solo valor.'),
        M('¿Cuáles devuelven una lista nueva?', ['map', 'filter'], ['push', 'forEach'], '`push` cambia la original y `forEach` no devuelve nada.')
      ]]
    ]],
    ['pagina', 'Páginas vivas', 'Conectar el código con la página.', [
      ['DOM', 'La página como árbol de elementos.'],
      ['querySelector', 'Encuentra un elemento usando un selector de CSS.'],
      ['Eventos', '`addEventListener` ejecuta tu función cuando ocurre algo.']
    ], [
      ['Cambiar la página', 'learn', [
        t('El DOM', 'El navegador convierte el HTML en un árbol llamado DOM. Con JavaScript buscas un elemento y lo cambias.', 'const titulo = document.querySelector("h1");\ntitulo.textContent = "¡Ganaste!";\ntitulo.style.color = "green";'),
        P([['querySelector', 'buscar un elemento'], ['textContent', 'cambiar el texto'], ['addEventListener', 'escuchar un evento'], ['classList.add', 'agregar una clase']]),
        Q('¿Qué selector encuentra `<button id="jugar">`?', ['`document.querySelector("#jugar")`', '`document.querySelector(".jugar")`', '`document.querySelector("jugar")`', '`document.button("jugar")`'], 'El `#` es para id y el `.` para clases.'),
        O('Ordena el código de un contador de clics', ['let clics = 0;', 'const boton = document.querySelector("button");', 'boton.addEventListener("click", () => {', '  clics++;', '  boton.textContent = clics;', '});'], 'La función flecha es un callback: se ejecuta en cada clic.', js),
        G('Escucha el clic', 'boton.___("___", () => {\n  console.log("clic");\n});', ['addEventListener', 'click'], ['onclick', 'press'], 'Primero el nombre del evento, después qué hacer.', js)
      ]],
      ['Mini proyecto', 'practice', [
        T('La lógica de un juego', 'Vas a escribir el cerebro de «piedra, papel o tijera». Una vez que la lógica funciona, ponerle botones es lo fácil.', { steps: ['Recibe: lo que elige cada jugador', 'Devuelve: "empate", "ganas" o "pierdes"', 'Primero el empate: ¿son iguales?', 'Después, las tres formas de ganar', 'Si nada se cumplió, pierdes'] }),
        c('Escribe `jugar(tu, rival)` con las opciones "piedra", "papel" y "tijera".', 'function jugar(tu, rival) {\n  if (tu === rival) return "empate";\n  \n  return "pierdes";\n}', 'function jugar(tu, rival) {\n  if (tu === rival) return "empate";\n  const gana = { piedra: "tijera", papel: "piedra", tijera: "papel" };\n  if (gana[tu] === rival) return "ganas";\n  return "pierdes";\n}', { tests: [['jugar("piedra", "piedra")', 'empate'], ['jugar("piedra", "tijera")', 'ganas'], ['jugar("papel", "piedra")', 'ganas'], ['jugar("tijera", "papel")', 'ganas'], ['jugar("tijera", "piedra")', 'pierdes']] }, 'Un objeto con «quién vence a quién» evita una fila de `if`.'),
        Q('¿Cómo elegirías al azar una posición de una lista `l`?', ['`Math.floor(Math.random() * l.length)`', '`Math.random(l)`', '`l.random()`', '`Math.round(l.length)`'], '`random` da un decimal de 0 a casi 1. Lo estiras y quitas los decimales.'),
        c('Escribe `mejor(puntajes)`: devuelve el puntaje más alto de la lista.', 'function mejor(puntajes) {\n  \n}', 'function mejor(puntajes) {\n  return Math.max(...puntajes);\n}', { tests: [['mejor([3, 12, 7])', 12], ['mejor([5])', 5]] }, 'Los tres puntos reparten la lista como valores sueltos.')
      ]]
    ]],
    ['textosjs', 'Textos, números y fechas', 'Lo que manejas en cualquier página.', [
      ['Métodos de texto', '`trim`, `split`, `slice`, `replace`, `includes`.'],
      ['Convertir', '`Number("5")` da 5. `String(5)` da "5".'],
      ['NaN', '«No es un número»: sale al convertir algo que no se puede.'],
      ['toFixed', '`(3.5).toFixed(2)` da "3.50".']
    ], [
      ['Trabajar con textos', 'learn', [
        t('Métodos de cadenas', 'Un texto trae sus herramientas. Todas devuelven uno nuevo: el original no cambia.', 'const t = "  Hola Mundo ";\nconsole.log(t.trim());\nconsole.log(t.trim().toLowerCase());\nconsole.log(t.includes("Mundo"));'),
        c('Escribe `usuario(nombre)`: sin espacios a los lados, en minúsculas y con los espacios de en medio cambiados por `_`.', 'function usuario(nombre) {\n  \n}', 'function usuario(nombre) {\n  return nombre.trim().toLowerCase().split(" ").join("_");\n}', { tests: [['usuario(" Ana Mora ")', 'ana_mora'], ['usuario("LEO")', 'leo']] }, 'Los métodos se encadenan: cada uno trabaja con lo que dejó el anterior.'),
        r('console.log("programar".slice(0, 4));', ['prog', 'progr', 'pro', 'ramar'], 'Desde 0 hasta antes de 4.'),
        r('console.log("5" + 3);\nconsole.log("5" - 3);', ['53 2', '8 2', '53 53', 'Error'], 'El `+` con un texto pega; el `-` obliga a convertir a número. Por eso conviene convertir tú.'),
        t('Convertir bien', 'Lo que se escribe en un formulario llega como texto. Conviértelo con `Number` y revisa con `Number.isNaN`.', 'const edad = Number("15");\nconsole.log(edad + 1);\nconsole.log(Number.isNaN(Number("hola")));'),
        c('Escribe `sumar(a, b)`: recibe dos **textos** con números y devuelve la suma. Si alguno no es número, devuelve 0.', 'function sumar(a, b) {\n  return a + b;\n}', 'function sumar(a, b) {\n  const r = Number(a) + Number(b);\n  return Number.isNaN(r) ? 0 : r;\n}', { tests: [['sumar("2", "3")', 5], ['sumar("2", "hola")', 0]] }, 'Un NaN contagia toda la cuenta, así que basta revisar el resultado.')
      ]],
      ['Números y azar', 'practice', [
        t('Math', '`Math` trae lo que falta: redondear, potencias, el mayor, el azar.', 'console.log(Math.round(4.6));\nconsole.log(Math.floor(4.6));\nconsole.log(Math.max(3, 9, 2));\nconsole.log((3.14159).toFixed(2));'),
        c('Escribe `precio(n)`: devuelve el texto con dólar y dos decimales, como `$4.50`.', 'function precio(n) {\n  \n}', 'function precio(n) {\n  return "$" + n.toFixed(2);\n}', { tests: [['precio(4.5)', '$4.50'], ['precio(10)', '$10.00']] }, 'Cuidado: `toFixed` devuelve texto, úsalo solo al final.'),
        Q('¿Cómo sacas un número al azar del 1 al 6?', ['`Math.floor(Math.random() * 6) + 1`', '`Math.random(1, 6)`', '`Math.floor(Math.random() * 7)`', '`Math.round(6)`'], '`random` da de 0 a casi 1. Por 6, sin decimales, da 0 a 5. Sumas 1.'),
        r('console.log(0.1 + 0.2 === 0.3);', ['false', 'true', 'NaN', 'Error'], 'Los decimales se guardan en binario con un error diminuto: da 0.30000000000000004.'),
        t('Fechas', '`new Date()` da el momento actual. Ojo: los meses se cuentan desde **0**, así que enero es 0.', 'const f = new Date(2026, 0, 15);\nconsole.log(f.getFullYear());\nconsole.log(f.getMonth() + 1);\nconsole.log(f.getDate());'),
        r('const d = new Date(2026, 11, 25);\nconsole.log(d.getMonth());', ['11', '12', '25', '0'], 'Diciembre es el mes 11.')
      ]]
    ]],
    ['listaspro', 'Listas como profesional', 'find, some, sort, reduce y copiar sin romper nada.', [
      ['find', 'Devuelve el primero que cumple.'],
      ['some / every', '¿Alguno cumple? ¿Todos cumplen?'],
      ['sort', '`lista.sort((a, b) => a - b)` ordena números.'],
      ['...', 'Copia o junta listas y objetos.']
    ], [
      ['Buscar y ordenar', 'learn', [
        t('find, some y every', '`filter` da una lista; `find` da **uno**. `some` y `every` responden sí o no.', 'const notas = [6, 9, 4];\nconsole.log(notas.find((n) => n > 5));\nconsole.log(notas.some((n) => n < 5));\nconsole.log(notas.every((n) => n > 5));'),
        c('Escribe `buscar(usuarios, id)`: devuelve el **nombre** del usuario con ese id.', 'function buscar(usuarios, id) {\n  \n}', 'function buscar(usuarios, id) {\n  return usuarios.find((u) => u.id === id).nombre;\n}', { tests: [['buscar([{ id: 1, nombre: "Ana" }, { id: 2, nombre: "Leo" }], 2)', 'Leo']] }, 'Buscar por id es de lo que más vas a hacer.'),
        r('console.log([10, 9, 1].sort().join(" "));', ['1 10 9', '1 9 10', '10 9 1', 'Error'], 'Sin decirle cómo, `sort` compara como **texto**: "10" va antes que "9".'),
        t('Ordenar números', 'Dale una función que compare. Si devuelve negativo, `a` va primero.', 'const n = [10, 9, 1];\nn.sort((a, b) => a - b);\nconsole.log(n.join(" "));\nn.sort((a, b) => b - a);\nconsole.log(n.join(" "));'),
        c('Escribe `podio(puntajes)`: los tres más altos, de mayor a menor.', 'function podio(puntajes) {\n  \n}', 'function podio(puntajes) {\n  return [...puntajes].sort((a, b) => b - a).slice(0, 3);\n}', { tests: [['podio([5, 20, 9, 14])', '[20,14,9]'], ['podio([1])', '[1]']] }, 'Los tres puntos copian la lista, para no desordenar la original.')
      ]],
      ['Copiar y resumir', 'practice', [
        t('Copiar de verdad', '`const b = a` no copia: son dos nombres para la misma lista. `[...a]` sí crea otra.', 'const a = [1, 2];\nconst b = [...a, 3];\nconsole.log(a.length, b.length);\nconst p = { nombre: "Ana", nivel: 1 };\nconst q = { ...p, nivel: 2 };\nconsole.log(p.nivel, q.nivel);'),
        r('const a = [1];\nconst b = a;\nb.push(2);\nconsole.log(a.length);', ['2', '1', '3', 'undefined'], 'Son la misma lista con dos nombres.'),
        c('Escribe `subir(jugador)`: devuelve una **copia** del jugador con `nivel` uno más alto.', 'function subir(jugador) {\n  \n}\nfunction probar() {\n  const j = { nombre: "Ana", nivel: 1 };\n  const n = subir(j);\n  return j.nivel + "," + n.nivel + "," + n.nombre;\n}', 'function subir(jugador) {\n  return { ...jugador, nivel: jugador.nivel + 1 };\n}\nfunction probar() {\n  const j = { nombre: "Ana", nivel: 1 };\n  const n = subir(j);\n  return j.nivel + "," + n.nivel + "," + n.nombre;\n}', { tests: [['probar()', '1,2,Ana']] }, 'No cambiar el original evita muchísimos bugs. React funciona así.'),
        t('reduce, con calma', '`reduce` lleva un acumulador de vuelta en vuelta. Sirve para sumar, y también para agrupar.', 'const votos = ["sí", "no", "sí"];\nconst cuenta = votos.reduce((acc, v) => {\n  acc[v] = (acc[v] || 0) + 1;\n  return acc;\n}, {});\nconsole.log(cuenta["sí"]);'),
        c('Escribe `contar(palabras)`: devuelve un objeto con cuántas veces aparece cada una.', 'function contar(palabras) {\n  \n}', 'function contar(palabras) {\n  return palabras.reduce((acc, p) => {\n    acc[p] = (acc[p] || 0) + 1;\n    return acc;\n  }, {});\n}', { tests: [['contar(["a", "b", "a"]).a', 2], ['contar(["a"]).a', 1]] }, 'También vale con un `for...of`: lo importante es la idea de agrupar.'),
        P([['find', 'el primero que cumple'], ['some', '¿alguno cumple?'], ['every', '¿todos cumplen?'], ['reduce', 'todo en un solo valor']])
      ]]
    ]],
    ['modernojs', 'Clases, errores y módulos', 'Organizar un proyecto que crece.', [
      ['class', 'Un molde para crear objetos parecidos.'],
      ['try / catch', 'Atrapa el error para que la página no se detenga.'],
      ['`?.` y `??`', 'Leer sin miedo y dar un valor de respaldo.'],
      ['import / export', 'Repartir el código en varios archivos.']
    ], [
      ['Clases', 'learn', [
        t('Un molde para objetos', 'Si vas a crear muchos objetos parecidos, haz una **clase**. `constructor` guarda los datos y `this` es el propio objeto.', 'class Jugador {\n  constructor(nombre) {\n    this.nombre = nombre;\n    this.vidas = 3;\n  }\n  golpe() {\n    this.vidas -= 1;\n  }\n}\nconst ana = new Jugador("Ana");\nana.golpe();\nconsole.log(ana.nombre, ana.vidas);'),
        G('Completa', 'class Auto {\n  ___(color) {\n    ___.color = color;\n  }\n}\nconst a = ___ Auto("rojo");', ['constructor', 'this', 'new'], ['init', 'self', 'create'], '`new` crea el objeto y llama al constructor.', js),
        c('Completa la clase `Carrito`: `agregar(precio)` guarda el precio y `total()` devuelve la suma.', 'class Carrito {\n  constructor() {\n    this.precios = [];\n  }\n  agregar(precio) {\n  }\n  total() {\n  }\n}\nfunction probar(...p) {\n  const c = new Carrito();\n  p.forEach((x) => c.agregar(x));\n  return c.total();\n}', 'class Carrito {\n  constructor() {\n    this.precios = [];\n  }\n  agregar(precio) {\n    this.precios.push(precio);\n  }\n  total() {\n    return this.precios.reduce((a, b) => a + b, 0);\n  }\n}\nfunction probar(...p) {\n  const c = new Carrito();\n  p.forEach((x) => c.agregar(x));\n  return c.total();\n}', { tests: [['probar(5, 3)', 8], ['probar()', 0]] }, 'El `0` del final de `reduce` salva al carrito vacío.'),
        r('class A {\n  hola() { return "A"; }\n}\nclass B extends A {\n  hola() { return super.hola() + "B"; }\n}\nconsole.log(new B().hola());', ['AB', 'B', 'A', 'BA'], '`super` llama a la versión de la clase de arriba.')
      ]],
      ['Código que no se cae', 'practice', [
        t('try y catch', 'Si algo falla dentro de `try`, salta a `catch` en vez de romper la página.', 'try {\n  JSON.parse("esto no es json");\n  console.log("bien");\n} catch (error) {\n  console.log("Datos dañados");\n}\nconsole.log("Sigo");'),
        t('Leer sin miedo', '`?.` se detiene si no hay nada antes. `??` da un respaldo cuando el valor es `null` o `undefined`.', 'const u = { nombre: "Ana" };\nconsole.log(u.direccion?.ciudad);\nconsole.log(u.apodo ?? "sin apodo");'),
        c('Escribe `ciudad(u)`: devuelve la ciudad de `u.direccion`, o `"desconocida"` si no existe.', 'function ciudad(u) {\n  return u.direccion.ciudad;\n}', 'function ciudad(u) {\n  return u.direccion?.ciudad ?? "desconocida";\n}', { tests: [['ciudad({ direccion: { ciudad: "Quito" } })', 'Quito'], ['ciudad({})', 'desconocida']] }, 'El error «cannot read properties of undefined» es el más famoso de JavaScript. Así se evita.'),
        r('console.log(0 || 5);\nconsole.log(0 ?? 5);', ['5 0', '0 0', '5 5', '0 5'], '`||` reemplaza también el 0. `??` solo reemplaza lo que falta.'),
        T('Módulos', 'Un proyecto real se reparte en archivos. Uno **exporta** y otro **importa**.', { steps: ['En `cuentas.js`: `export const doble = (n) => n * 2;`', "En `app.js`: `import { doble } from './cuentas.js';`", 'En el HTML: `<script type="module" src="app.js">`'] }),
        P([['export', 'comparte algo de un archivo'], ['import', 'lo trae a otro'], ['throw', 'lanza un error a propósito'], ['JSON.parse', 'convierte texto en objeto']])
      ]]
    ]],
    ['asincrono', 'Esperar datos', 'Promesas, async/await y pedir información a internet.', [
      ['Asíncrono', 'Algo que tarda no detiene al resto del programa.'],
      ['Promesa', 'Un «te aviso cuando esté listo».'],
      ['await', 'Espera el resultado de una promesa. Solo dentro de `async`.'],
      ['fetch', 'Pide datos a una dirección de internet.']
    ], [
      ['Lo que tarda', 'learn', [
        T('Como pedir comida', 'Pides en el restaurante y no te quedas inmóvil: conversas mientras la preparan. JavaScript hace igual: deja un encargo (la **promesa**) y sigue con lo demás.', { steps: ['`console.log("Pido")`', '`setTimeout(() => console.log("Llega"), 1000)`', '`console.log("Converso")`', 'Sale: Pido, Converso, Llega'] }),
        Q('¿Qué sale primero? `setTimeout(() => console.log("A"), 0); console.log("B");`', ['B y después A', 'A y después B', 'Solo B', 'Las dos a la vez'], 'Aunque espere 0, el encargo va al final de la fila.'),
        T('async y await', '`await` espera una promesa sin detener la página. La función que lo usa lleva `async`.', { steps: ['`async function cargar() {`', '`  const r = await fetch("/productos.json");`', '`  const datos = await r.json();`', '`  return datos;`', '`}`'] }),
        O('Ordena el código para mostrar datos de internet', ['async function cargar() {', '  const r = await fetch("/notas.json");', '  const notas = await r.json();', '  mostrar(notas);', '}', 'cargar();'], 'Primero llega la respuesta, después se lee como JSON.', js),
        G('Completa', '___ function cargar() {\n  const r = ___ fetch("/datos.json");\n  return r.json();\n}', ['async', 'await'], ['wait', 'then', 'sync'], 'Sin `async` no puedes usar `await`.', js)
      ]],
      ['Servidores y errores', 'practice', [
        T('Hablar con un servidor', 'Una **API** es una puerta por la que un programa le pide datos a otro. Cada petición tiene un verbo y cada respuesta, un número.', { fig: { k: 'table', rows: [['Código', 'Significa'], ['200', 'todo bien'], ['404', 'no existe'], ['401', 'no has entrado'], ['500', 'falló el servidor']] } }),
        P([['GET', 'leer'], ['POST', 'crear'], ['PUT', 'reemplazar'], ['DELETE', 'borrar']]),
        Q('`fetch` recibe un 404. ¿Qué hace?', ['No da error: tienes que revisar `r.ok`', 'Lanza un error', 'Vuelve a intentar', 'Devuelve null'], '`fetch` solo falla si no hay conexión. Por eso se escribe `if (!r.ok) …`.'),
        M('¿Qué deberías mostrar mientras llegan los datos y si fallan?', ['Un aviso de «Cargando…»', 'Un mensaje claro con botón para reintentar'], ['Una pantalla en blanco', 'El error técnico completo'], 'La red falla. Una buena app lo espera.'),
        r('const texto = JSON.stringify({ a: 1 });\nconsole.log(texto);', ['{"a":1}', '{ a: 1 }', '[object Object]', 'a: 1'], 'Convierte un objeto en texto para poder enviarlo.'),
        Q('¿Dónde **nunca** debes escribir una clave secreta?', ['En el JavaScript de la página', 'En una variable del servidor', 'En un gestor de contraseñas', 'En tu cabeza'], 'Cualquiera puede abrir el código de una página y leerla.')
      ]]
    ]],
    ['proyectojs', 'Proyecto: lista de tareas', 'El proyecto clásico, por partes: datos, dibujo y memoria.', [
      ['Estado', 'Los datos mandan. La página solo los muestra.'],
      ['Dibujar', 'Una función que convierte los datos en HTML.'],
      ['Guardar', '`localStorage` recuerda datos en el navegador.']
    ], [
      ['Los datos primero', 'learn', [
        T('El estado manda', 'En vez de cambiar la página por todos lados, guarda todo en una lista (el **estado**) y ten **una** función que la dibuje. React y todos los demás nacieron de esta idea.', { steps: ['Cambia el estado', 'Vuelve a dibujar', 'Repite'] }),
        c('Escribe `agregar(tareas, texto)`: devuelve una lista **nueva** con `{ texto, hecha: false }` al final.', 'function agregar(tareas, texto) {\n  \n}', 'function agregar(tareas, texto) {\n  return [...tareas, { texto, hecha: false }];\n}', { tests: [['agregar([], "leer").length', 1], ['agregar([], "leer")[0].texto', 'leer'], ['agregar([], "leer")[0].hecha', 'false']] }, '`{ texto }` es la forma corta de `{ texto: texto }`.'),
        c('Escribe `marcar(tareas, i)`: devuelve la lista con la tarea `i` cambiada (hecha ↔ no hecha).', 'function marcar(tareas, i) {\n  \n}', 'function marcar(tareas, i) {\n  return tareas.map((t, k) => (k === i ? { ...t, hecha: !t.hecha } : t));\n}', { tests: [['marcar([{ hecha: false }, { hecha: false }], 1)[1].hecha', 'true'], ['marcar([{ hecha: false }, { hecha: false }], 1)[0].hecha', 'false']] }, '`map` también te da la posición como segundo dato.'),
        c('Escribe `pendientes(tareas)`: cuántas faltan.', 'function pendientes(tareas) {\n  \n}', 'function pendientes(tareas) {\n  return tareas.filter((t) => !t.hecha).length;\n}', { tests: [['pendientes([{ hecha: true }, { hecha: false }])', 1], ['pendientes([])', 0]] }, 'Ya tienes toda la lógica.')
      ]],
      ['Dibujar y recordar', 'practice', [
        t('De datos a HTML', 'Con `map` y plantillas conviertes cada tarea en una línea de HTML, y `join` las pega.', 'const tareas = [{ texto: "leer" }, { texto: "correr" }];\nconst html = tareas.map((t) => `<li>${t.texto}</li>`).join("");\nconsole.log(html);'),
        c('Escribe `dibujar(tareas)`: devuelve un `<li>` por tarea; si está hecha, con ✓ delante. Ejemplo: `<li>✓ leer</li>`.', 'function dibujar(tareas) {\n  \n}', 'function dibujar(tareas) {\n  return tareas.map((t) => `<li>${t.hecha ? "✓ " : ""}${t.texto}</li>`).join("");\n}', { tests: [['dibujar([{ texto: "leer", hecha: true }])', '<li>✓ leer</li>'], ['dibujar([])', '']] }, 'Datos que entran, página que sale.'),
        Q('Un usuario escribe `<img onerror=…>` como tarea y la metes con `innerHTML`. ¿Qué pasa?', ['Podría ejecutar código en la página', 'Nada', 'Se ve una foto', 'Se borra la lista'], 'Se llama XSS. Para textos de personas usa `textContent`, que nunca ejecuta nada.'),
        T('Que no se pierda', '`localStorage` guarda textos en el navegador, aunque cierres la página.', { steps: ['Guardar: `localStorage.setItem("tareas", JSON.stringify(tareas))`', 'Leer: `JSON.parse(localStorage.getItem("tareas") ?? "[]")`'] }),
        Q('¿Por qué hace falta `JSON.stringify` para guardar?', ['`localStorage` solo guarda textos', 'Para que sea secreto', 'Para que ocupe menos', 'No hace falta'], 'Sin convertir, guardarías "[object Object]".'),
        O('Ordena lo que pasa al agregar una tarea', ['La persona pulsa «Agregar»', 'Se crea la lista nueva', 'Se guarda en localStorage', 'Se vuelve a dibujar'], 'Este ciclo mueve casi todas las apps que usas.')
      ]]
    ]]
  ]
});
