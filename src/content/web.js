import { C, G, M, O, P, Q, T, build } from './kit.js';

// ---------- HTML y CSS ----------
const h = { lang: 'html' };
const t = (title, body, code) => T(title, body, { code, ...h });
const c = (q, start, sol, dom, e) => C('html', q, start, sol, { dom }, e);

export const web = build({
  glossary: {
    'etiqueta|etiquetas': ['Una marca entre `< >` que dice qué es cada parte de la página.', '`<p>` es un párrafo.'],
    'elemento|elementos': ['La etiqueta de apertura, su contenido y la de cierre.', '`<p>Hola</p>`'],
    'atributo|atributos': ['Información extra dentro de la etiqueta de apertura.', 'En `<a href="…">` es `href`.'],
    'enlace|enlaces': ['Texto o imagen que te lleva a otra página.', '`<a href="https://…">Ir</a>`'],
    'selector|selectores': ['Dice a qué elementos se les aplica el estilo.', '`p`, `.tarjeta`, `#menu`'],
    'clase|clases': ['Un nombre que le pones a varios elementos para darles el mismo estilo.', '`class="tarjeta"` y en CSS `.tarjeta`.'],
    'margen|margin': ['El espacio por fuera del borde: separa de los demás.', '`margin: 20px`'],
    'relleno|padding': ['El espacio por dentro, entre el borde y el contenido.', '`padding: 20px`'],
    'flexbox|flex': ['Una forma de acomodar elementos en fila o en columna.', '`display: flex`'],
    'semántico|semántica|semánticas': ['Que la etiqueta dice qué significa el contenido, no solo cómo se ve.', '`<nav>` para el menú.'],
    'lector de pantalla|lectores de pantalla': ['Programa que lee la página en voz alta a personas que no pueden verla.', 'Lee el texto de `alt` de las imágenes.']
  },
  units: [
    ['estructura', 'Estructura con HTML', 'Títulos, párrafos, imágenes, enlaces y listas.', [
      ['Etiquetas', 'Casi todas se abren y se cierran: `<p>` … `</p>`.'],
      ['Títulos', 'De `<h1>`, el principal, a `<h6>`.'],
      ['Enlaces', '`<a href="dirección">texto</a>`'],
      ['Imágenes', '`<img src="archivo" alt="descripción">`. No se cierra.']
    ], [
      ['Tu primera página', 'learn', [
        t('HTML pone los bloques', 'HTML describe **qué es** cada cosa. Cada etiqueta se abre y se cierra con una barra.', '<h1>Mi página</h1>\n<p>Hola, estoy aprendiendo.</p>'),
        c('Crea un título `h1` que diga **Punch** y debajo un párrafo con lo que quieras.', '', '<h1>Punch</h1>\n<p>Un mono que estudia.</p>', [{ sel: 'h1', text: 'Punch', label: 'Hay un h1 que dice Punch' }, { sel: 'p', text: '*', label: 'Hay un párrafo con texto' }], '¡Esa ya es una página web!'),
        G('Cierra bien la etiqueta', '<p>Hola___p>', ['</'], ['<', '/>', '<\\'], 'La de cierre lleva la barra antes del nombre.', h),
        P([['<h1>', 'título principal'], ['<p>', 'párrafo'], ['<ul>', 'lista con puntos'], ['<li>', 'elemento de una lista']]),
        c('Haz una lista `ul` con **tres** cosas que te gusten.', '<ul>\n  <li>Música</li>\n  \n</ul>', '<ul>\n  <li>Música</li>\n  <li>Fútbol</li>\n  <li>Dibujar</li>\n</ul>', [{ sel: 'ul', label: 'Hay una lista ul' }, { sel: 'ul > li', n: 3, label: 'Tiene al menos tres li' }], 'Con `<ol>` saldrían numeradas.')
      ]],
      ['Enlaces e imágenes', 'practice', [
        t('Atributos', 'Un atributo da información extra. `href` es a dónde lleva el enlace y `alt` describe la imagen para quien no puede verla.', '<a href="https://example.com">Visítanos</a>\n<img src="punch.png" alt="Punch saludando">'),
        c('Crea un enlace con el texto **Aprender** que lleve a `https://repaso-go.vercel.app`', '', '<a href="https://repaso-go.vercel.app">Aprender</a>', [{ sel: 'a', text: 'Aprender', label: 'Hay un enlace con el texto Aprender' }, { sel: 'a', attr: ['href', 'https://repaso-go.vercel.app'], label: 'El href lleva a la dirección pedida' }], 'Sin `href` solo sería texto.'),
        Q('¿Para qué sirve `alt` en una imagen?', ['Para describirla a quien no puede verla', 'Para cambiar su altura', 'Para ponerle un borde', 'Para abrirla en otra pestaña'], 'Lo leen los lectores de pantalla y aparece si la imagen no carga.'),
        O('Ordena la estructura de una página', ['<header>', '</header>', '<main>', '</main>', '<footer>', '</footer>'], 'Cabecera, contenido principal y pie.', h),
        M('¿Cuáles son etiquetas semánticas?', ['`<nav>`', '`<article>`'], ['`<div>`', '`<span>`'], '`div` y `span` son cajas sin significado.')
      ]]
    ]],
    ['estilo', 'Estilo con CSS', 'Colores, letras y espacios.', [
      ['Regla', 'Selector, llaves y pares `propiedad: valor;`'],
      ['Clases', 'En HTML `class="x"`, en CSS `.x`.'],
      ['Caja', 'Contenido, relleno (`padding`), borde y margen.']
    ], [
      ['Colores y letras', 'learn', [
        t('CSS viste la página', 'El selector dice **a quién** y las propiedades dicen **cómo**. Aquí va dentro de `<style>`.', '<style>\n  h1 {\n    color: green;\n    font-size: 40px;\n  }\n</style>\n<h1>Hola</h1>'),
        c('Pinta el título de **blue** y el párrafo de **gray**.', '<style>\n  h1 {\n    \n  }\n</style>\n<h1>Mi blog</h1>\n<p>Bienvenido</p>', '<style>\n  h1 {\n    color: blue;\n  }\n  p {\n    color: gray;\n  }\n</style>\n<h1>Mi blog</h1>\n<p>Bienvenido</p>', [{ sel: 'h1', css: ['color', 'blue'], label: 'El h1 es azul (blue)' }, { sel: 'p', css: ['color', 'gray'], label: 'El párrafo es gris (gray)' }], 'También puedes usar códigos como `#1cb0f6`.'),
        P([['color', 'color del texto'], ['background-color', 'color del fondo'], ['font-size', 'tamaño de letra'], ['border-radius', 'esquinas redondas']]),
        G('Completa la regla', '.boton ___\n  background-color___ green;\n}', ['{', ':'], ['=', '('], 'Llaves para el bloque, dos puntos entre propiedad y valor.', h),
        Q('En CSS, ¿cómo seleccionas `class="tarjeta"`?', ['`.tarjeta`', '`#tarjeta`', '`tarjeta`', '`<tarjeta>`'], 'Punto para clases, numeral para id.')
      ]],
      ['El modelo de caja', 'practice', [
        t('Todo es una caja', 'El relleno separa el contenido del borde. El margen separa la caja de las demás.', '<style>\n  .tarjeta {\n    background-color: lightyellow;\n    border: 3px solid orange;\n    padding: 24px;\n    margin: 30px;\n  }\n</style>\n<div class="tarjeta">Mírame</div>'),
        c('Dale a `.tarjeta` un relleno de **20px** y esquinas redondas de **12px**.', '<style>\n  .tarjeta {\n    background-color: gold;\n    \n  }\n</style>\n<div class="tarjeta">Nivel 5</div>', '<style>\n  .tarjeta {\n    background-color: gold;\n    padding: 20px;\n    border-radius: 12px;\n  }\n</style>\n<div class="tarjeta">Nivel 5</div>', [{ sel: '.tarjeta', css: ['padding-top', '20px'], label: 'Tiene 20px de relleno' }, { sel: '.tarjeta', css: ['border-top-left-radius', '12px'], label: 'Tiene esquinas de 12px' }], 'Ya parece una tarjeta de app.'),
        Q('Dos tarjetas están pegadas entre sí. ¿Qué propiedad las separa?', ['`margin`', '`padding`', '`color`', '`width`'], 'El margen está por fuera del borde.'),
        O('Ordena la caja desde adentro hacia afuera', ['Contenido', 'Relleno (padding)', 'Borde (border)', 'Margen (margin)'], 'Como una pintura: lienzo, espacio, marco y pared.')
      ]]
    ]],
    ['diseno', 'Acomodar elementos', 'Flexbox y páginas que se adaptan.', [
      ['flex', '`display: flex` en el contenedor pone a sus hijos en fila.'],
      ['justify-content', 'Reparte a lo largo: `center`, `space-between`…'],
      ['align-items', 'Acomoda en el otro sentido.'],
      ['gap', 'Espacio entre los elementos.'],
      ['@media', 'Cambia estilos según el ancho de la pantalla.']
    ], [
      ['Flexbox', 'learn', [
        t('En fila, por favor', 'Pon `display: flex` en el contenedor y sus hijos se acomodan en fila. Con `gap` los separas.', '<style>\n  .fila { display: flex; gap: 16px; justify-content: center; }\n  .fila div { background: skyblue; padding: 20px; }\n</style>\n<div class="fila"><div>1</div><div>2</div><div>3</div></div>'),
        c('Pon los botones en fila con **flex** y sepáralos **10px** con `gap`.', '<style>\n  .menu {\n    \n  }\n</style>\n<div class="menu">\n  <button>Inicio</button>\n  <button>Juegos</button>\n  <button>Tienda</button>\n</div>', '<style>\n  .menu {\n    display: flex;\n    gap: 10px;\n  }\n</style>\n<div class="menu">\n  <button>Inicio</button>\n  <button>Juegos</button>\n  <button>Tienda</button>\n</div>', [{ sel: '.menu', css: ['display', 'flex'], label: 'El menú usa flex' }, { sel: '.menu', css: ['column-gap', '10px'], label: 'Los separa 10px' }], 'El estilo va en el contenedor, no en los botones.'),
        P([['justify-content: center', 'centra a lo largo'], ['align-items: center', 'centra en el otro sentido'], ['flex-direction: column', 'en columna'], ['flex-wrap: wrap', 'salta de línea si no cabe']]),
        G('Centra todo en el medio', '.caja {\n  display: ___;\n  justify-content: ___;\n  align-items: center;\n}', ['flex', 'center'], ['block', 'middle'], 'El truco de centrar más usado de la web.', h)
      ]],
      ['Proyecto: tu tarjeta', 'practice', [
        t('Que se vea bien en el celular', 'Con `@media` cambias el estilo cuando la pantalla es angosta. A esto se le dice diseño adaptable.', '<style>\n  .fila { display: flex; gap: 12px; }\n  @media (max-width: 600px) {\n    .fila { flex-direction: column; }\n  }\n</style>\n<div class="fila"><p>Uno</p><p>Dos</p></div>'),
        Q('`@media (max-width: 600px)` se aplica cuando la pantalla mide…', ['600px o menos', '600px o más', 'exactamente 600px', 'cualquier tamaño'], '`max-width` es «como máximo».'),
        c('Construye tu tarjeta de perfil: un `div` con clase `perfil`, adentro un `h2` con tu nombre, un párrafo y un botón **Seguir**. Ponle color de fondo.', '<style>\n  .perfil {\n    padding: 24px;\n    \n  }\n</style>\n<div class="perfil">\n  \n</div>', '<style>\n  .perfil {\n    padding: 24px;\n    background-color: lavender;\n  }\n</style>\n<div class="perfil">\n  <h2>Ana</h2>\n  <p>Aprendo a programar.</p>\n  <button>Seguir</button>\n</div>', [{ sel: '.perfil h2', text: '*', label: 'Hay un h2 con un nombre' }, { sel: '.perfil p', text: '*', label: 'Hay un párrafo' }, { sel: '.perfil button', text: 'Seguir', label: 'Hay un botón Seguir' }, { sel: '.perfil', notCss: ['background-color', 'rgba(0, 0, 0, 0)'], label: 'La tarjeta tiene color de fondo' }], 'Acabas de hacer un componente como los de las redes sociales.'),
        M('¿Qué mejora una página para todos?', ['Texto `alt` en las imágenes', 'Buen contraste entre letra y fondo'], ['Letra muy pequeña', 'Usar solo colores para avisar errores'], 'Accesible quiere decir que todas las personas puedan usarla.')
      ]]
    ]]
  ]
});

// ---------- SQL ----------
const s = { lang: 'sql' };
const ts = (title, body, code) => T(title, body, { code, ...s });
const q = (text, start, sol, e, must, extra) => C('sql', text, start, sol, { sql: true, ...(must ? { must } : {}) }, e, extra);

export const sql = build({
  glossary: {
    'base de datos': ['Un lugar organizado para guardar mucha información y encontrarla rápido.', 'Tus chats y tus compras viven en una.'],
    'tabla|tablas': ['Datos en filas y columnas, como una hoja de cálculo.', 'La tabla `productos`.'],
    'fila|filas|registro|registros': ['Un elemento de la tabla: un producto, un cliente.', 'Cada venta es una fila.'],
    'columna|columnas': ['Un dato que tienen todas las filas.', '`nombre`, `precio`'],
    'consulta|consultas': ['Una pregunta que le haces a la base de datos.', '`SELECT nombre FROM clientes`'],
    'clave primaria': ['La columna que identifica a cada fila sin repetirse.', 'El `id` de un cliente.'],
    'clave foránea': ['Una columna que apunta a la clave primaria de otra tabla.', '`ventas.cliente_id` apunta a `clientes.id`.'],
    'agrupar': ['Juntar las filas que comparten un valor para hacer una cuenta por grupo.', 'Ventas por ciudad.'],
    'función de agregado|funciones de agregado': ['Resume muchas filas en un número.', '`COUNT`, `SUM`, `AVG`, `MAX`, `MIN`'],
    'NULL': ['Ausencia de dato. No es cero ni texto vacío.', 'Se pregunta con `IS NULL`.']
  },
  units: [
    ['consultas', 'Pedir datos', 'SELECT, FROM y WHERE.', [
      ['SELECT', 'Qué columnas quieres. Con `*` pides todas.'],
      ['FROM', 'De qué tabla.'],
      ['WHERE', 'Qué filas. Los textos van entre comillas simples.'],
      ['La base de práctica', 'Una tienda con tres tablas: `productos` (id, nombre, categoria, precio, stock), `clientes` (id, nombre, ciudad) y `ventas` (id, cliente_id, producto_id, cantidad).']
    ], [
      ['SELECT y FROM', 'learn', [
        ts('Pregúntale a la tabla', ['Con SQL haces preguntas a una base de datos. Dices **qué columnas** quieres con `SELECT` y **de qué tabla** con `FROM`. La consulta termina en punto y coma.', 'Practicarás con una tienda de verdad que tiene productos, clientes y ventas.'], 'SELECT nombre, precio\nFROM productos;'),
        q('Esta consulta ya está escrita. Toca **Ejecutar** y mira la tabla que te devuelve la tienda.', 'SELECT nombre, precio\nFROM productos;', 'SELECT nombre, precio FROM productos;', '¡Tu primera consulta! Cada fila es un producto.', null, { free: true }),
        ts('Todas las columnas', 'Con un asterisco `*` pides todas las columnas de la tabla, sin escribirlas una por una.', 'SELECT *\nFROM clientes;'),
        q('Muestra **todas** las columnas de la tabla `productos`.', 'SELECT ', 'SELECT * FROM productos;', 'El asterisco significa «todas las columnas».'),
        q('Muestra solo el `nombre` y la `ciudad` de los `clientes`.', '', 'SELECT nombre, ciudad FROM clientes;', 'Pide solo lo que necesitas: es más rápido y más claro.'),
        G('Completa la consulta', '___ nombre ___ clientes;', ['SELECT', 'FROM'], ['WHERE', 'GET'], 'Qué quieres y de dónde.', s),
        P([['tabla', 'productos'], ['columna', 'precio'], ['fila', 'un producto completo'], ['clave primaria', 'id']], 'Une cada idea con su ejemplo en la tienda')
      ]],
      ['Filtrar con WHERE', 'practice', [
        ts('Solo las que cumplen', '`WHERE` deja pasar únicamente las filas que cumplen la condición. El texto va entre comillas simples.', "SELECT nombre, precio\nFROM productos\nWHERE precio < 10;"),
        q('¿Qué productos cuestan **más de 15**? Muestra `nombre` y `precio`.', 'SELECT nombre, precio\nFROM productos\n', 'SELECT nombre, precio FROM productos WHERE precio > 15;', 'Son tres: mochila, audífonos y teclado.'),
        q("Muestra el `nombre` de los clientes de **Quito**.", '', "SELECT nombre FROM clientes WHERE ciudad = 'Quito';", "En SQL se compara con un solo `=`."),
        q("Muestra el `nombre` de los productos de **tecnología** que tengan `stock` mayor que 0.", '', "SELECT nombre FROM productos WHERE categoria = 'tecnología' AND stock > 0;", 'El teclado está agotado, así que no aparece.'),
        Q("¿Qué encuentra `WHERE nombre LIKE 'M%'`?", ['Nombres que empiezan con M', 'Nombres que terminan con M', 'Nombres de una sola letra', 'Nombres que son exactamente M%'], '`%` significa «cualquier cosa».')
      ]]
    ]],
    ['resumir', 'Ordenar y resumir', 'ORDER BY, LIMIT y cuentas.', [
      ['ORDER BY', 'Ordena. `DESC` de mayor a menor.'],
      ['LIMIT', 'Muestra solo las primeras filas.'],
      ['Funciones de agregado', '`COUNT`, `SUM`, `AVG`, `MAX`, `MIN`'],
      ['GROUP BY', 'Una cuenta por cada grupo.']
    ], [
      ['Ordenar', 'learn', [
        ts('De mayor a menor', '`ORDER BY` ordena de menor a mayor. Con `DESC` lo volteas y con `LIMIT` te quedas con los primeros.', 'SELECT nombre, precio\nFROM productos\nORDER BY precio DESC\nLIMIT 3;'),
        q('Muestra `nombre` y `stock` de los productos, del que tiene **menos** al que tiene **más**.', '', 'SELECT nombre, stock FROM productos ORDER BY stock;', 'Sin `DESC` va de menor a mayor.', [['order\\s+by', 'Necesitas `ORDER BY`.']]),
        q('¿Cuál es el producto **más barato**? Muestra solo su `nombre`.', '', 'SELECT nombre FROM productos ORDER BY precio LIMIT 1;', 'Ordenas y te quedas con el primero.'),
        O('Ordena las partes de una consulta', ['SELECT nombre', 'FROM productos', 'WHERE stock > 0', 'ORDER BY precio', 'LIMIT 5'], 'Siempre en este orden.', s)
      ]],
      ['Contar y agrupar', 'practice', [
        ts('Muchas filas, un número', 'Las funciones de agregado resumen. Con `GROUP BY` haces la cuenta **por cada grupo**.', 'SELECT categoria, COUNT(*)\nFROM productos\nGROUP BY categoria;'),
        q('¿Cuántos clientes hay en total? Usa `COUNT(*)`.', 'SELECT ', 'SELECT COUNT(*) FROM clientes;', 'Son 4.', [['count', 'Usa `COUNT(*)`.']]),
        q('¿Cuántos clientes hay por ciudad? Muestra `ciudad` y la cantidad.', '', 'SELECT ciudad, COUNT(*) FROM clientes GROUP BY ciudad;', 'Quito tiene 2 y las demás 1.', [['group\\s+by', 'Necesitas `GROUP BY`.']]),
        P([['COUNT', 'cuántos hay'], ['SUM', 'suma'], ['AVG', 'promedio'], ['MAX', 'el mayor']]),
        q('¿Cuál es el **precio promedio** de cada `categoria`? Muestra `categoria` y el promedio.', '', 'SELECT categoria, AVG(precio) FROM productos GROUP BY categoria;', '`AVG` viene de average, promedio.')
      ]]
    ]],
    ['unir', 'Unir tablas', 'JOIN y cambios en los datos.', [
      ['JOIN', 'Une filas de dos tablas que tienen algo en común.'],
      ['ON', 'Dice qué columnas deben coincidir.'],
      ['Cambiar datos', '`INSERT` agrega, `UPDATE` cambia y `DELETE` borra. Los dos últimos, siempre con `WHERE`.']
    ], [
      ['JOIN', 'learn', [
        ts('Juntar las piezas', 'La tabla `ventas` solo guarda el número del cliente: una clave foránea. Con `JOIN` buscas su nombre en la otra tabla.', 'SELECT clientes.nombre, ventas.cantidad\nFROM ventas\nJOIN clientes ON ventas.cliente_id = clientes.id;'),
        q('Muestra el nombre de cada **producto** vendido y la `cantidad`, uniendo `ventas` con `productos`.', 'SELECT productos.nombre, ventas.cantidad\nFROM ventas\n', 'SELECT productos.nombre, ventas.cantidad FROM ventas JOIN productos ON ventas.producto_id = productos.id;', 'Cada venta encontró su producto.', [['join', 'Usa `JOIN`.']]),
        G('Une ventas con productos', 'SELECT productos.nombre, ventas.cantidad\nFROM ventas\n___ productos ___ ventas.producto_id = productos.id;', ['JOIN', 'ON'], ['WITH', 'GROUP'], 'JOIN dice con qué tabla, ON dice cómo se conectan.', s),
        Q('¿Por qué no se guarda el nombre del cliente en cada venta?', ['Para no repetir datos que luego se contradicen', 'Porque SQL no admite textos', 'Para que sea secreto', 'Porque ocupa una fila más'], 'Si Ana cambia de nombre, se corrige en un solo lugar.')
      ]],
      ['Preguntas de negocio', 'practice', [
        T('De la pregunta a la consulta', 'Una dueña pregunta: «¿cuánto me compró cada cliente?». Así se traduce:', { code: 'SELECT clientes.nombre, SUM(ventas.cantidad)\nFROM ventas\nJOIN clientes ON ventas.cliente_id = clientes.id\nGROUP BY clientes.nombre;', ...s }),
        q('¿Cuántas **unidades** se vendieron de cada producto? Muestra `productos.nombre` y la suma de `cantidad`.', '', 'SELECT productos.nombre, SUM(ventas.cantidad) FROM ventas JOIN productos ON ventas.producto_id = productos.id GROUP BY productos.nombre;', 'JOIN + SUM + GROUP BY: la combinación más pedida en el trabajo.'),
        P([['INSERT', 'agrega filas'], ['UPDATE', 'cambia filas'], ['DELETE', 'borra filas'], ['SELECT', 'solo lee']]),
        Q('¿Qué pasa con `DELETE FROM clientes;` sin `WHERE`?', ['Borra todos los clientes', 'Borra solo el primero', 'Da un error', 'No hace nada'], 'Antes de borrar, prueba la misma condición con `SELECT`.'),
        M('¿Cuáles modifican los datos?', ['UPDATE', 'DELETE'], ['SELECT', 'ORDER BY'], 'SELECT solo mira.')
      ]]
    ]]
  ]
});
