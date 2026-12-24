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
    ]],
    ['formularios', 'Formularios y tablas', 'Pedir datos y mostrarlos en orden.', [
      ['label', 'Todo campo lleva una etiqueta conectada con `for` e `id`.'],
      ['Tipos', '`email`, `number`, `date`, `password`… el celular cambia el teclado solo.'],
      ['Validar', '`required`, `min`, `maxlength`: el navegador revisa por ti.'],
      ['Tablas', '`tr` es fila, `th` encabezado y `td` dato.']
    ], [
      ['Pedir datos', 'learn', [
        t('Un campo con su etiqueta', 'El `for` de la etiqueta y el `id` del campo deben ser iguales. Así, al tocar el texto se activa el campo.', '<label for="correo">Tu correo</label>\n<input id="correo" type="email" required>\n<button>Enviar</button>'),
        c('Crea un formulario con una etiqueta y un campo para el **nombre** (`id="nombre"`), y un botón **Entrar**.', '<form>\n  \n</form>', '<form>\n  <label for="nombre">Nombre</label>\n  <input id="nombre" type="text">\n  <button>Entrar</button>\n</form>', [{ sel: 'form label', attr: ['for', 'nombre'], label: 'La etiqueta tiene for="nombre"' }, { sel: 'form input#nombre', label: 'El campo tiene id="nombre"' }, { sel: 'form button', text: 'Entrar', label: 'Hay un botón Entrar' }], 'Una etiqueta conectada ayuda a todos, y es indispensable para un lector de pantalla.'),
        P([['type="email"', 'correo'], ['type="number"', 'cantidad'], ['type="date"', 'fecha'], ['type="checkbox"', 'casilla de sí o no'], ['type="password"', 'texto oculto']], 'Une cada tipo de campo con su uso'),
        t('Elegir una opción', '`select` abre una lista. Los `radio` con el mismo `name` dejan elegir solo uno.', '<label for="pais">País</label>\n<select id="pais">\n  <option>Ecuador</option>\n  <option>Perú</option>\n</select>\n<label><input type="radio" name="talla"> S</label>\n<label><input type="radio" name="talla"> M</label>'),
        c('Crea un `select` con **tres** opciones de color.', '<select>\n  \n</select>', '<select>\n  <option>Rojo</option>\n  <option>Azul</option>\n  <option>Verde</option>\n</select>', [{ sel: 'select > option', n: 3, label: 'Hay al menos tres opciones' }, { sel: 'option', text: '*', label: 'Las opciones tienen texto' }], 'Para pocas opciones, los `radio` se ven mejor porque no hay que abrir nada.'),
        Q('¿Por qué no basta con validar en el navegador?', ['Cualquiera puede saltárselo: el servidor también revisa', 'Porque es lento', 'Porque no funciona en celulares', 'Sí basta'], 'La validación en la página ayuda a la persona. La del servidor protege los datos.')
      ]],
      ['Tablas', 'practice', [
        t('Filas y celdas', 'Usa tablas para **datos**, no para acomodar la página. `tr` es una fila, `th` un encabezado y `td` un dato.', '<table>\n  <tr><th>Fruta</th><th>Precio</th></tr>\n  <tr><td>Mango</td><td>$1</td></tr>\n</table>'),
        c('Haz una tabla con encabezados **Nombre** y **Nota**, y **dos** filas de alumnos.', '<table>\n  <tr>\n    \n  </tr>\n</table>', '<table>\n  <tr><th>Nombre</th><th>Nota</th></tr>\n  <tr><td>Ana</td><td>9</td></tr>\n  <tr><td>Leo</td><td>7</td></tr>\n</table>', [{ sel: 'th', n: 2, label: 'Hay dos encabezados th' }, { sel: 'tr', n: 3, label: 'Hay tres filas en total' }, { sel: 'td', n: 4, label: 'Hay cuatro datos td' }], 'Fila por fila, de izquierda a derecha.'),
        G('Une dos columnas en una', '<td ___="2">Total</td>', ['colspan'], ['rowspan', 'width'], '`colspan` junta columnas y `rowspan`, filas.', h),
        O('Ordena una fila completa', ['<tr>', '<td>Ana</td>', '<td>9</td>', '</tr>'], 'La fila envuelve a sus celdas.', h),
        M('¿Qué va mejor en una tabla?', ['Un horario de clases', 'Los precios de varios planes'], ['El menú de la página', 'Una foto con texto al lado'], 'Si tiene filas y columnas con sentido, es una tabla.')
      ]]
    ]],
    ['grid', 'Grid y posiciones', 'Cuadrículas, capas y elementos fijos.', [
      ['grid', '`display: grid` y `grid-template-columns: 1fr 1fr 1fr`.'],
      ['fr', 'Una parte del espacio libre.'],
      ['position', '`relative`, `absolute`, `fixed` y `sticky`.'],
      ['Flex o grid', 'Flex para una fila. Grid para filas **y** columnas.']
    ], [
      ['Cuadrículas', 'learn', [
        t('Columnas iguales', '`1fr 1fr 1fr` reparte el ancho en tres partes. Los hijos se acomodan solos, fila por fila.', '<style>\n  .fotos { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px; }\n  .fotos div { background: plum; padding: 20px; }\n</style>\n<div class="fotos"><div>1</div><div>2</div><div>3</div><div>4</div><div>5</div><div>6</div></div>'),
        c('Convierte `.galeria` en una cuadrícula con **12px** de separación.', '<style>\n  .galeria {\n    grid-template-columns: 1fr 1fr;\n    \n  }\n</style>\n<div class="galeria">\n  <p>A</p><p>B</p><p>C</p><p>D</p>\n</div>', '<style>\n  .galeria {\n    grid-template-columns: 1fr 1fr;\n    display: grid;\n    gap: 12px;\n  }\n</style>\n<div class="galeria">\n  <p>A</p><p>B</p><p>C</p><p>D</p>\n</div>', [{ sel: '.galeria', css: ['display', 'grid'], label: 'Usa display: grid' }, { sel: '.galeria', css: ['row-gap', '12px'], label: 'Tiene 12px de separación' }], 'Sin `display: grid`, las columnas no hacen nada.'),
        Q('`grid-template-columns: 2fr 1fr` hace que…', ['la primera columna mida el doble', 'haya 2 filas y 1 columna', 'haya 3 columnas', 'las dos midan igual'], 'Reparte en 3 partes: 2 para una y 1 para la otra.'),
        G('Columnas que caben solas, sin @media', 'grid-template-columns: repeat(auto-fit, ___(200px, ___));', ['minmax', '1fr'], ['max', '100%'], 'Cada columna mide mínimo 200px y se estira. En el celular queda una sola.', h),
        P([['una barra de botones en fila', 'flex'], ['una galería de fotos', 'grid'], ['texto corrido', 'ninguno']], 'Une cada caso con lo que conviene')
      ]],
      ['Posiciones y capas', 'practice', [
        t('Sacar algo de su lugar', 'Con `position: absolute` un elemento se coloca respecto al padre que tenga `position: relative`. Así se hacen las etiquetas sobre una foto.', '<style>\n  .foto { position: relative; background: skyblue; height: 120px; }\n  .nuevo { position: absolute; top: 8px; right: 8px; background: tomato; color: white; padding: 4px 8px; }\n</style>\n<div class="foto"><span class="nuevo">Nuevo</span></div>'),
        c('Pon `.precio` en la esquina: `.tarjeta` debe ser **relative** y `.precio`, **absolute** con `top` y `right` en 0.', '<style>\n  .tarjeta {\n    background: gold;\n    height: 100px;\n  }\n  .precio {\n    \n  }\n</style>\n<div class="tarjeta">Mochila <b class="precio">$25</b></div>', '<style>\n  .tarjeta {\n    background: gold;\n    height: 100px;\n    position: relative;\n  }\n  .precio {\n    position: absolute;\n    top: 0;\n    right: 0;\n  }\n</style>\n<div class="tarjeta">Mochila <b class="precio">$25</b></div>', [{ sel: '.tarjeta', css: ['position', 'relative'], label: 'La tarjeta es relative' }, { sel: '.precio', css: ['position', 'absolute'], label: 'El precio es absolute' }, { sel: '.precio', css: ['top', '0px'], label: 'Está pegado arriba' }], 'Si la tarjeta no fuera `relative`, el precio se iría a la esquina de la página.'),
        P([['fixed', 'no se mueve al bajar'], ['sticky', 'se pega al llegar arriba'], ['absolute', 'respecto a su padre'], ['z-index', 'quién va encima']]),
        Q('Un menú tapa un botón y quieres que el botón quede encima. ¿Qué usas?', ['`z-index`', '`margin`', '`gap`', '`float`'], 'Funciona en elementos con `position`.')
      ]]
    ]],
    ['selectores', 'CSS como profesional', 'Selectores finos, variables y por qué gana una regla.', [
      ['Quién gana', 'Un id pesa más que una clase, y una clase más que una etiqueta. Si empatan, gana la última.'],
      ['Estados', '`:hover`, `:focus`, `:first-child`…'],
      ['Variables', '`--marca: green;` y después `color: var(--marca);`'],
      ['Unidades', '`rem` crece con la letra del usuario. `%` y `vw`, con la pantalla.']
    ], [
      ['Elegir bien', 'learn', [
        P([['`.menu a`', 'enlaces dentro del menú'], ['`.menu > a`', 'solo hijos directos'], ['`a:hover`', 'al pasar el cursor'], ['`li:first-child`', 'el primero de la lista'], ['`input:focus`', 'el campo activo']], 'Une cada selector con lo que elige'),
        t('¿Cuál regla gana?', 'Si dos reglas pelean por el mismo elemento, gana la más **específica**: id, después clase, después etiqueta. Si empatan, la que está más abajo.', '<style>\n  p { color: red; }\n  .nota { color: green; }\n</style>\n<p class="nota">¿De qué color soy?</p>'),
        Q('`#titulo { color: blue }` y más abajo `h1 { color: red }`. ¿De qué color sale `<h1 id="titulo">`?', ['Azul', 'Rojo', 'Morado', 'Negro'], 'El id pesa más, aunque la otra regla esté después.'),
        c('Pinta de **red** solo el **primer** `li`, sin tocar el HTML.', '<style>\n  \n</style>\n<ul>\n  <li>Uno</li>\n  <li>Dos</li>\n  <li>Tres</li>\n</ul>', '<style>\n  li:first-child {\n    color: red;\n  }\n</style>\n<ul>\n  <li>Uno</li>\n  <li>Dos</li>\n  <li>Tres</li>\n</ul>', [{ sel: 'li:nth-child(1)', css: ['color', 'red'], label: 'El primero es rojo' }, { sel: 'li:nth-child(2)', notCss: ['color', 'rgb(255, 0, 0)'], label: 'El segundo no cambió' }], 'También existen `:last-child` y `:nth-child(2)`.'),
        Q('¿Por qué evitar `!important`?', ['Se salta el orden normal y después cuesta corregir', 'Es más lento', 'No funciona', 'Está prohibido'], 'Cuando todo es importante, nada lo es.')
      ]],
      ['Variables y unidades', 'practice', [
        t('Un color, un solo lugar', 'Guarda tus colores en variables de CSS. Si cambias una, cambia toda la página.', '<style>\n  :root { --marca: seagreen; }\n  h2 { color: var(--marca); }\n  button { background: var(--marca); color: white; }\n</style>\n<h2>Hola</h2>\n<button>Comprar</button>'),
        c('Crea la variable `--marca` con el color **purple** y úsala en el `h1`.', '<style>\n  :root {\n    \n  }\n  h1 {\n    \n  }\n</style>\n<h1>Mi marca</h1>', '<style>\n  :root {\n    --marca: purple;\n  }\n  h1 {\n    color: var(--marca);\n  }\n</style>\n<h1>Mi marca</h1>', [{ sel: 'h1', css: ['color', 'purple'], label: 'El h1 es morado (purple)' }], 'Con esto se hace el modo oscuro: solo cambias las variables.'),
        P([['px', 'tamaño fijo'], ['rem', 'según la letra base'], ['%', 'según el padre'], ['vh', 'según el alto de la pantalla']]),
        Q('¿Por qué usar `rem` para el tamaño de letra?', ['Respeta a quien agranda la letra en su navegador', 'Es más corto', 'Se ve igual siempre', 'Es obligatorio'], 'Mucha gente necesita letra más grande para leer.'),
        G('Un ancho que se adapta pero no crece demasiado', '.pagina {\n  width: 100%;\n  ___: 900px;\n  margin: 0 ___;\n}', ['max-width', 'auto'], ['min-width', 'center'], 'El margen automático a los lados la centra.', h)
      ]]
    ]],
    ['movimiento', 'Movimiento', 'Transiciones y animaciones con buen gusto.', [
      ['transition', 'Suaviza el cambio entre dos estados.'],
      ['transform', 'Mover, girar y agrandar sin empujar a los demás.'],
      ['@keyframes', 'Una animación con varios momentos.'],
      ['Con cuidado', 'Corto (0.2s) y respetando `prefers-reduced-motion`.']
    ], [
      ['Transiciones', 'learn', [
        t('Un botón con vida', 'La `transition` va en el estado **normal**. El cambio va en `:hover` o `:active`. ¡Pasa el cursor o tócalo!', '<style>\n  button {\n    background: seagreen; color: white; padding: 14px 24px; border: 0;\n    transition: transform 0.2s;\n  }\n  button:hover { transform: scale(1.1); }\n</style>\n<button>Pásame el cursor</button>'),
        c('Haz que el fondo de `.boton` cambie en **0.3s** y sea **orange** al pasar el cursor.', '<style>\n  .boton {\n    background-color: gold;\n    \n  }\n  \n</style>\n<button class="boton">Hola</button>', '<style>\n  .boton {\n    background-color: gold;\n    transition: background-color 0.3s;\n  }\n  .boton:hover {\n    background-color: orange;\n  }\n</style>\n<button class="boton">Hola</button>', [{ sel: '.boton', css: ['transition-duration', '0.3s'], label: 'La transición dura 0.3s' }], 'Entre 0.15 y 0.3 segundos se siente rápido y suave.'),
        P([['translateX(20px)', 'mover a un lado'], ['scale(1.2)', 'agrandar'], ['rotate(45deg)', 'girar'], ['opacity: 0', 'volver invisible']]),
        Q('¿Por qué animar `transform` y no `width` o `top`?', ['El navegador lo mueve sin recalcular toda la página', 'Se ve de otro color', 'Es más corto', '`width` no se puede animar'], 'Por eso se ve fluido hasta en celulares sencillos.')
      ]],
      ['Animaciones', 'practice', [
        t('@keyframes', 'Describe los momentos de la animación y después dale nombre, duración y cuántas veces se repite.', '<style>\n  @keyframes saltar {\n    0%, 100% { transform: translateY(0); }\n    50% { transform: translateY(-20px); }\n  }\n  .pelota { width: 50px; height: 50px; border-radius: 50%; background: tomato; margin-top: 30px; animation: saltar 1s infinite; }\n</style>\n<div class="pelota"></div>'),
        c('Haz girar la `.rueda`: usa la animación `girar` durante **2s**, sin parar.', '<style>\n  @keyframes girar {\n    to { transform: rotate(360deg); }\n  }\n  .rueda {\n    width: 60px;\n    height: 60px;\n    background: purple;\n    \n  }\n</style>\n<div class="rueda"></div>', '<style>\n  @keyframes girar {\n    to { transform: rotate(360deg); }\n  }\n  .rueda {\n    width: 60px;\n    height: 60px;\n    background: purple;\n    animation: girar 2s linear infinite;\n  }\n</style>\n<div class="rueda"></div>', [{ sel: '.rueda', css: ['animation-name', 'girar'], label: 'Usa la animación girar' }, { sel: '.rueda', css: ['animation-duration', '2s'], label: 'Dura 2 segundos' }, { sel: '.rueda', css: ['animation-iteration-count', 'infinite'], label: 'No para' }], '`linear` hace que gire siempre a la misma velocidad.'),
        Q('Hay personas a las que el movimiento les da mareo. ¿Qué haces?', ['Quitarlo con `@media (prefers-reduced-motion: reduce)`', 'Nada', 'Hacerlo más rápido', 'Avisarles con un mensaje'], 'El sistema ya sabe quién lo pidió. Solo hay que respetarlo.'),
        M('¿Qué hace que una animación moleste?', ['Que tarde demasiado', 'Que se repita junto a un texto que lees'], ['Que dure 0.2s', 'Que muestre a dónde fue algo'], 'La mejor animación ayuda a entender y no se nota.')
      ]]
    ]],
    ['publicar', 'Una página completa', 'Accesible, encontrable y publicada.', [
      ['head', 'Título, idioma, vista de celular y descripción.'],
      ['Accesible', 'Títulos en orden, contraste, teclado y textos `alt`.'],
      ['Publicar', 'Subir los archivos a un servicio gratuito.']
    ], [
      ['La página por dentro', 'learn', [
        T('Lo que no se ve', 'El `<head>` no aparece en pantalla, pero decide el título de la pestaña, cómo se ve en el celular y qué muestra Google.', { code: '<!DOCTYPE html>\n<html lang="es">\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>Panadería Sol</title>\n</head>\n<body>\n  <h1>Panadería Sol</h1>\n</body>\n</html>', ...h }),
        P([['`<title>`', 'texto de la pestaña'], ['`lang="es"`', 'idioma de la página'], ['`viewport`', 'que se adapte al celular'], ['`charset`', 'que salgan bien las tildes']]),
        O('Ordena el esqueleto de una página', ['<!DOCTYPE html>', '<html lang="es">', '<head>…</head>', '<body>…</body>', '</html>'], 'Primero se declara, después se envuelve todo.', h),
        c('Arma la estructura de una página: `header` con un `h1`, un `nav` con **dos** enlaces, un `main` con un párrafo y un `footer`.', '', '<header>\n  <h1>Panadería Sol</h1>\n  <nav>\n    <a href="#pan">Pan</a>\n    <a href="#donde">Dónde estamos</a>\n  </nav>\n</header>\n<main>\n  <p>Pan caliente desde las 6.</p>\n</main>\n<footer>Quito</footer>', [{ sel: 'header h1', text: '*', label: 'Hay un h1 dentro del header' }, { sel: 'nav a', n: 2, label: 'El nav tiene dos enlaces' }, { sel: 'main p', text: '*', label: 'El main tiene un párrafo' }, { sel: 'footer', text: '*', label: 'Hay un footer con texto' }], 'Con etiquetas semánticas, tu página se entiende hasta sin CSS.')
      ]],
      ['Para todas las personas', 'practice', [
        T('Prueba sin ratón', 'Suelta el ratón y usa solo la tecla Tab. ¿Llegas a todo? ¿Se ve dónde estás? Hay personas que navegan siempre así.', { steps: ['Usa `<button>` para acciones y `<a>` para ir a otro lugar', 'No borres el contorno del `:focus`', 'Títulos en orden: h1, h2, h3'] }),
        Q('¿Qué está mal en `<div onclick="comprar()">Comprar</div>`?', ['No se puede usar con el teclado', 'No tiene color', 'Falta el `alt`', 'Nada'], 'Un `<button>` ya funciona con teclado y con lectores de pantalla.'),
        c('Corrige: cambia el `div` por un **botón** y agrega a la imagen un texto `alt`.', '<img src="pan.jpg">\n<div class="boton">Comprar</div>', '<img src="pan.jpg" alt="Pan recién horneado">\n<button class="boton">Comprar</button>', [{ sel: 'button', text: 'Comprar', label: 'Hay un botón de verdad' }, { sel: 'img', attr: ['alt', '*'], label: 'La imagen tiene descripción' }], 'Dos cambios pequeños que le abren la puerta a mucha gente.'),
        T('Publicarla', 'Tu página son archivos. Súbelos a un servicio gratuito como GitHub Pages, Netlify o Vercel y tendrás una dirección para compartir.', { steps: ['Llama `index.html` a la página principal', 'Nombres sin espacios ni tildes', 'Pruébala en un celular de verdad'] }),
        Q('En tu computadora la foto se ve, pero publicada no. La ruta es `C:/Users/Ana/pan.jpg`. ¿Qué pasó?', ['Esa ruta solo existe en tu computadora', 'La foto pesa mucho', 'Falta el alt', 'El servidor está caído'], 'Usa una ruta relativa, como `fotos/pan.jpg`, y sube también la foto.'),
        O('Ordena cómo se hace una página', ['Contenido: qué vas a decir', 'HTML: la estructura', 'CSS: cómo se ve', 'Probar en celular y con teclado', 'Publicar'], 'Diseñar sin contenido es como comprar el marco antes que el cuadro.')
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
    ]],
    ['filtros', 'Filtros finos', 'Rangos, listas, textos y datos que faltan.', [
      ['IN y BETWEEN', '`IN` es una lista de valores y `BETWEEN` un rango con los extremos incluidos.'],
      ['LIKE', '`%` es cualquier cosa y `_` es una sola letra.'],
      ['DISTINCT', 'Quita los repetidos.'],
      ['AS', 'Le pone un nombre a la columna del resultado.']
    ], [
      ['Listas y rangos', 'learn', [
        ts('IN y BETWEEN', '`IN` reemplaza a muchos `OR`. `BETWEEN` toma un rango e **incluye** los dos extremos.', "SELECT nombre, precio\nFROM productos\nWHERE precio BETWEEN 5 AND 20;"),
        q("Muestra el `nombre` de los clientes de **Quito** o **Cuenca**, usando `IN`.", 'SELECT nombre\nFROM clientes\n', "SELECT nombre FROM clientes WHERE ciudad IN ('Quito', 'Cuenca');", 'Se lee: «ciudad está en esta lista».', [['\\bin\\b', 'Usa `IN`.']]),
        q('Muestra `nombre` y `stock` de los productos con stock entre **15 y 60**.', '', 'SELECT nombre, stock FROM productos WHERE stock BETWEEN 15 AND 60;', 'La mochila tiene justo 15 y la botella justo 60: los dos entran.'),
        ts('Buscar en un texto', '`LIKE` busca patrones. `%` acepta cualquier cosa, incluso nada.', "SELECT nombre\nFROM productos\nWHERE nombre LIKE '%o%';"),
        q('Muestra el `nombre` de los productos que **terminan** en `a`.', '', "SELECT nombre FROM productos WHERE nombre LIKE '%a';", 'Mochila y Botella.', [['like', 'Usa `LIKE`.']]),
        P([["LIKE 'A%'", 'empieza con A'], ["LIKE '%a'", 'termina en a'], ["LIKE '%an%'", 'contiene an'], ["LIKE '_a%'", 'la segunda letra es a']])
      ]],
      ['Únicos, nombres y vacíos', 'practice', [
        ts('Sin repetidos y con buen nombre', '`DISTINCT` muestra cada valor una sola vez. `AS` cambia el nombre de la columna en el resultado.', 'SELECT DISTINCT categoria AS tipo\nFROM productos;'),
        q('Muestra las **ciudades** de los clientes, sin repetir.', '', 'SELECT DISTINCT ciudad FROM clientes;', 'Quito aparecía dos veces.', [['distinct', 'Usa `DISTINCT`.']]),
        ts('Hacer cuentas', 'También puedes calcular columnas nuevas. Aquí, cuánto dinero hay guardado en cada producto.', 'SELECT nombre, precio * stock AS valor\nFROM productos;'),
        q('Muestra el `nombre` y el precio con **10% de descuento** (`precio * 0.9`) llamado `oferta`.', '', 'SELECT nombre, precio * 0.9 AS oferta FROM productos;', 'La tabla no cambia: solo cambia lo que ves.', [['oferta', 'Ponle el nombre `oferta` con `AS`.']]),
        T('NULL: no se sabe', '`NULL` no es cero ni texto vacío: es «no hay dato». Como no se sabe, tampoco es igual a nada, ni a otro NULL. Por eso se pregunta con `IS NULL`.', s),
        Q('¿Cuál encuentra a los clientes sin teléfono?', ['`WHERE telefono IS NULL`', '`WHERE telefono = NULL`', "`WHERE telefono = 0`", "`WHERE telefono = 'NULL'`"], 'Con `=` nunca devuelve nada.')
      ]]
    ]],
    ['grupos', 'Grupos a fondo', 'HAVING, varias cuentas y reportes.', [
      ['HAVING', 'Filtra **grupos**. `WHERE` filtra filas, antes de agrupar.'],
      ['Regla', 'Lo que está en `SELECT` y no es una cuenta debe ir en `GROUP BY`.'],
      ['CASE', 'Un «si… entonces» dentro de la consulta.']
    ], [
      ['Filtrar grupos', 'learn', [
        ts('HAVING', '`WHERE` trabaja con filas y `HAVING` con grupos ya armados. Por eso las cuentas van en `HAVING`.', 'SELECT categoria, COUNT(*) AS cuantos\nFROM productos\nGROUP BY categoria\nHAVING COUNT(*) >= 2;'),
        q('¿En qué `ciudad` hay **más de un** cliente? Muestra la ciudad y la cantidad.', '', 'SELECT ciudad, COUNT(*) FROM clientes GROUP BY ciudad HAVING COUNT(*) > 1;', 'Solo Quito.', [['having', 'Usa `HAVING` para filtrar grupos.']]),
        O('Ordena la consulta completa', ['SELECT categoria, AVG(precio)', 'FROM productos', 'WHERE stock > 0', 'GROUP BY categoria', 'HAVING AVG(precio) > 5', 'ORDER BY categoria'], 'WHERE antes de agrupar y HAVING después.', s),
        q('Muestra cada `producto_id` y la suma de `cantidad` en `ventas`, solo si vendió **3 o más** unidades.', '', 'SELECT producto_id, SUM(cantidad) FROM ventas GROUP BY producto_id HAVING SUM(cantidad) >= 3;', 'Cuadernos, lápices y botellas.', [['having', 'Usa `HAVING`.']]),
        Q('¿Por qué falla `WHERE COUNT(*) > 1`?', ['`WHERE` se ejecuta antes de que existan los grupos', '`COUNT` no existe', 'Falta un punto y coma', 'Debe ir en minúsculas'], 'Todavía no hay nada que contar.')
      ]],
      ['Reportes', 'practice', [
        ts('Todo el resumen en una fila', 'Puedes pedir varias cuentas a la vez y redondear con `ROUND`.', 'SELECT COUNT(*) AS productos,\n       MIN(precio) AS barato,\n       MAX(precio) AS caro,\n       ROUND(AVG(precio), 2) AS promedio\nFROM productos;'),
        q('¿Cuánto **dinero** vale todo el inventario? Suma `precio * stock` de todos los productos.', '', 'SELECT SUM(precio * stock) FROM productos;', 'Puedes calcular dentro de la suma.', [['sum', 'Usa `SUM`.']]),
        ts('CASE: poner etiquetas', '`CASE` revisa condiciones en orden, como un `if`, y devuelve un texto o número.', "SELECT nombre,\n  CASE\n    WHEN stock = 0 THEN 'agotado'\n    WHEN stock < 50 THEN 'poco'\n    ELSE 'bien'\n  END AS estado\nFROM productos;"),
        q("Muestra el `nombre` y una columna que diga `'caro'` si el precio es **mayor que 15** y `'barato'` si no.", "SELECT nombre,\n  CASE\n    \n  END AS tipo\nFROM productos;", "SELECT nombre, CASE WHEN precio > 15 THEN 'caro' ELSE 'barato' END AS tipo FROM productos;", 'Así se clasifican clientes, notas o edades.', [['case', 'Usa `CASE`.']]),
        P([['WHERE', 'filtra filas'], ['HAVING', 'filtra grupos'], ['ORDER BY', 'ordena el resultado'], ['LIMIT', 'corta la cantidad']])
      ]]
    ]],
    ['masuniones', 'Uniones y subconsultas', 'Encontrar lo que falta y preguntar dentro de una pregunta.', [
      ['LEFT JOIN', 'Conserva todas las filas de la primera tabla, aunque no tengan pareja.'],
      ['Alias', '`FROM ventas v` permite escribir `v.cantidad`.'],
      ['Subconsulta', 'Una consulta dentro de otra, entre paréntesis.']
    ], [
      ['LEFT JOIN', 'learn', [
        ts('Los que no tienen pareja', 'Con `JOIN` normal desaparecen los clientes sin compras. `LEFT JOIN` los conserva y rellena con `NULL`.', 'SELECT c.nombre, v.cantidad\nFROM clientes c\nLEFT JOIN ventas v ON v.cliente_id = c.id;'),
        q('¿Qué clientes **nunca** han comprado? Muestra su `nombre`.', 'SELECT c.nombre\nFROM clientes c\n', 'SELECT c.nombre FROM clientes c LEFT JOIN ventas v ON v.cliente_id = c.id WHERE v.id IS NULL;', 'Los que quedaron sin pareja: Pedro.', [['left\\s+join', 'Usa `LEFT JOIN`.']]),
        q('Muestra el `nombre` de **cada** cliente y cuántas ventas tiene, incluso si son 0. Pista: `COUNT(v.id)`.', '', 'SELECT c.nombre, COUNT(v.id) FROM clientes c LEFT JOIN ventas v ON v.cliente_id = c.id GROUP BY c.nombre;', '`COUNT(v.id)` no cuenta los NULL. `COUNT(*)` le habría puesto 1 a Pedro.', [['left\\s+join', 'Usa `LEFT JOIN`.']]),
        ts('Tres tablas a la vez', 'Encadena los `JOIN`: ventas sabe el cliente y sabe el producto.', 'SELECT c.nombre, p.nombre, v.cantidad\nFROM ventas v\nJOIN clientes c ON v.cliente_id = c.id\nJOIN productos p ON v.producto_id = p.id;'),
        q('¿Cuánto **dinero** gastó cada cliente? Muestra `c.nombre` y la suma de `v.cantidad * p.precio`.', '', 'SELECT c.nombre, SUM(v.cantidad * p.precio) FROM ventas v JOIN clientes c ON v.cliente_id = c.id JOIN productos p ON v.producto_id = p.id GROUP BY c.nombre;', 'Tres tablas, una cuenta y un grupo: esto ya es trabajo de analista.')
      ]],
      ['Subconsultas', 'practice', [
        ts('Una pregunta dentro de otra', '¿Qué productos cuestan más que el promedio? Primero hay que saber el promedio. La consulta de adentro se resuelve antes.', 'SELECT nombre, precio\nFROM productos\nWHERE precio > (SELECT AVG(precio) FROM productos);'),
        q('Muestra el `nombre` del producto con el precio **más alto**, usando una subconsulta con `MAX`.', '', 'SELECT nombre FROM productos WHERE precio = (SELECT MAX(precio) FROM productos);', 'Mejor que `LIMIT 1`: si hay empate, muestra todos.', [['max', 'Usa `MAX` dentro de los paréntesis.']]),
        q('Muestra el `nombre` de los productos que **nunca** se han vendido. Pista: `NOT IN`.', '', 'SELECT nombre FROM productos WHERE id NOT IN (SELECT producto_id FROM ventas);', 'Solo el teclado, que está agotado.'),
        ts('WITH: por pasos', 'Con `WITH` le pones nombre a una consulta y la usas como si fuera una tabla. Se lee mucho mejor.', 'WITH totales AS (\n  SELECT cliente_id, SUM(cantidad) AS unidades\n  FROM ventas\n  GROUP BY cliente_id\n)\nSELECT *\nFROM totales\nWHERE unidades > 3;'),
        Q('¿Qué se ejecuta primero en una consulta con subconsulta simple?', ['La de adentro', 'La de afuera', 'Las dos a la vez', 'La más larga'], 'La de afuera necesita su resultado.')
      ]]
    ]],
    ['crear', 'Crear y cambiar datos', 'Diseñar tablas y modificarlas sin desastres.', [
      ['CREATE TABLE', 'Columnas, tipos y reglas.'],
      ['Reglas', '`PRIMARY KEY`, `NOT NULL`, `UNIQUE`, `DEFAULT`, `CHECK`.'],
      ['Antes de borrar', 'Prueba el mismo `WHERE` con un `SELECT`.'],
      ['Transacción', 'Todo o nada: `BEGIN`, `COMMIT`, `ROLLBACK`.']
    ], [
      ['Agregar, cambiar, borrar', 'learn', [
        ts('INSERT, UPDATE, DELETE', 'Aquí puedes practicar sin miedo: la tienda vuelve a su estado original en cada intento.', "INSERT INTO clientes (id, nombre, ciudad)\nVALUES (5, 'Sol', 'Loja');\nSELECT * FROM clientes;"),
        q("Agrega el producto `7`, `'Regla'`, `'papelería'`, precio `1`, stock `80`. Después muestra **todo** de `productos`.", 'INSERT INTO productos (id, nombre, categoria, precio, stock)\n', "INSERT INTO productos (id, nombre, categoria, precio, stock) VALUES (7, 'Regla', 'papelería', 1, 80); SELECT * FROM productos;", 'Los valores van en el mismo orden que las columnas.', [['insert', 'Usa `INSERT INTO`.']]),
        q('Sube a **20** el precio de la **Botella** (id 6). Después muestra `nombre` y `precio` de todos.', '', 'UPDATE productos SET precio = 20 WHERE id = 6; SELECT nombre, precio FROM productos;', 'Sin `WHERE`, todos los productos costarían 20.', [['update', 'Usa `UPDATE`.'], ['where', 'No olvides el `WHERE`.']]),
        q('Borra la venta con id **4** y muestra todo lo que queda en `ventas`.', '', 'DELETE FROM ventas WHERE id = 4; SELECT * FROM ventas;', 'Quedan 5 ventas.', [['delete', 'Usa `DELETE FROM`.']]),
        O('Ordena la forma segura de borrar', ['SELECT * FROM ventas WHERE id = 4;', 'Revisar que salga solo lo que quieres', 'DELETE FROM ventas WHERE id = 4;'], 'Mirar primero no cuesta nada. Recuperar datos, sí.', s)
      ]],
      ['Diseñar tablas', 'practice', [
        ts('Una tabla nueva', 'Cada columna tiene un nombre, un tipo y sus reglas. La clave primaria no se repite nunca.', "CREATE TABLE notas (\n  id INTEGER PRIMARY KEY,\n  alumno TEXT NOT NULL,\n  nota REAL CHECK (nota BETWEEN 0 AND 10)\n);\nINSERT INTO notas VALUES (1, 'Ana', 9.5);\nSELECT * FROM notas;"),
        P([['PRIMARY KEY', 'identifica cada fila'], ['NOT NULL', 'dato obligatorio'], ['UNIQUE', 'no se puede repetir'], ['DEFAULT', 'valor si no das ninguno'], ['REFERENCES', 'apunta a otra tabla']]),
        q("Crea la tabla `mascotas` con `id` (INTEGER PRIMARY KEY) y `nombre` (TEXT). Agrega `1, 'Punch'` y muéstrala.", '', "CREATE TABLE mascotas (id INTEGER PRIMARY KEY, nombre TEXT); INSERT INTO mascotas VALUES (1, 'Punch'); SELECT * FROM mascotas;", '¡Diseñaste tu primera tabla!', [['create\\s+table', 'Empieza con `CREATE TABLE`.']]),
        T('Cada dato en un solo lugar', 'Si guardas la ciudad del cliente en cada venta, el día que se mude tendrás que cambiar cien filas, y alguna se te va a olvidar. Se guarda **una vez** en `clientes` y las ventas apuntan ahí. Eso es normalizar.', s),
        Q('Un alumno toma muchos cursos y un curso tiene muchos alumnos. ¿Cómo lo guardas?', ['Con una tercera tabla: inscripciones', 'Con los cursos separados por comas', 'Con una columna por curso', 'Con una tabla por alumno'], 'Cada fila de `inscripciones` une un alumno con un curso.'),
        Q('Una transferencia resta en una cuenta y suma en otra, y a la mitad se va la luz. ¿Qué lo salva?', ['Una transacción', 'Un índice', 'Un `JOIN`', 'Un `LIMIT`'], 'O se hacen los dos pasos, o ninguno.')
      ]]
    ]],
    ['analista', 'Trabajo de analista', 'Ventanas, velocidad y un caso completo.', [
      ['OVER', 'Hace una cuenta sin juntar las filas.'],
      ['Índice', 'Como el de un libro: encuentra sin leer todo.'],
      ['Inyección SQL', 'Nunca pegues texto del usuario dentro de una consulta.']
    ], [
      ['Funciones de ventana', 'learn', [
        ts('Comparar sin agrupar', '`GROUP BY` junta filas. `OVER` hace la cuenta y **conserva** cada fila. `RANK` pone puestos.', 'SELECT nombre, precio,\n  RANK() OVER (ORDER BY precio DESC) AS puesto\nFROM productos;'),
        q('Muestra `nombre`, `stock` y su puesto con `RANK()`, del **mayor** stock al menor.', 'SELECT nombre, stock,\n  \nFROM productos;', 'SELECT nombre, stock, RANK() OVER (ORDER BY stock DESC) FROM productos;', 'El lápiz queda primero.', [['over', 'Usa `OVER (…)`.']]),
        ts('Una ventana por grupo', '`PARTITION BY` reinicia la cuenta en cada grupo: el más caro **de cada categoría**, por ejemplo.', 'SELECT categoria, nombre,\n  RANK() OVER (PARTITION BY categoria ORDER BY precio DESC) AS puesto\nFROM productos;'),
        G('Total acumulado', 'SELECT id, SUM(cantidad) ___ (ORDER ___ id) AS acumulado\nFROM ventas;', ['OVER', 'BY'], ['GROUP', 'IN'], 'Cada fila suma todo lo que va hasta ella.', s),
        Q('¿Qué diferencia hay entre `GROUP BY` y `OVER`?', ['`OVER` conserva todas las filas', '`OVER` es más viejo', 'Ninguna', '`GROUP BY` no puede sumar'], 'Por eso puedes ver cada venta junto con el total.')
      ]],
      ['Un caso completo', 'practice', [
        T('El encargo', 'La dueña quiere un reporte: por categoría, cuántas **unidades** se vendieron y cuánto **dinero** entró, de mayor a menor. Vamos por partes.', { steps: ['¿Qué tablas? `ventas` y `productos`', '¿Se agrupa? Sí, por categoría', '¿Qué cuentas? Dos `SUM`', '¿Se ordena? Por dinero, descendente'], ...s }),
        q('Escríbelo: `categoria`, suma de `cantidad` y suma de `cantidad * precio`, ordenado por el dinero de mayor a menor.', '', 'SELECT p.categoria, SUM(v.cantidad), SUM(v.cantidad * p.precio) AS dinero FROM ventas v JOIN productos p ON v.producto_id = p.id GROUP BY p.categoria ORDER BY dinero DESC;', '¡Un reporte de verdad, de principio a fin!'),
        T('Índices', 'Buscar un cliente entre un millón leyendo fila por fila es lento. Un **índice** funciona como el de un libro: va directo.', { code: 'CREATE INDEX por_ciudad ON clientes (ciudad);\nSELECT nombre FROM clientes WHERE ciudad = \'Quito\';', ...s }),
        Q('¿Por qué no ponerle índice a todas las columnas?', ['Ocupan espacio y hacen más lento guardar', 'Está prohibido', 'Se borran los datos', 'No sirven para textos'], 'Cada vez que agregas una fila hay que actualizar todos los índices.'),
        Q("Una página arma `\"SELECT * FROM usuarios WHERE nombre = '\" + texto + \"'\"`. ¿Qué peligro hay?", ['Alguien puede escribir SQL en ese texto', 'Es muy larga', 'Falta un `LIMIT`', 'Ninguno'], 'Se llama inyección SQL. Se evita con consultas con parámetros, que tratan el texto solo como texto.')
      ]]
    ]]
  ]
});
