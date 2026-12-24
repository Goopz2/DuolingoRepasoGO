import { G, M, N, O, P, Q, T, W, build } from './kit.js';

const w = (q, ans, e, extra) => W(q, ans, e, { numeric: true, ...extra });
const f = { hint: 'Escribe la fracción así: 3/4' };

export const statistics = build({
  glossary: {
    'dato|datos': ['Cada respuesta o medida que recoges.', 'La edad de cada alumno.'],
    'frecuencia': ['Cuántas veces aparece un dato.', 'Si 5 personas dicen «azul», la frecuencia de azul es 5.'],
    'media|promedio': ['La suma de los datos dividida para cuántos son.', 'De 4, 6 y 8 es 6.'],
    'mediana': ['El dato del medio cuando están ordenados.', 'De 1, 3 y 20 es 3.'],
    'moda': ['El dato que más se repite.', 'De 2, 5, 5 y 9 es 5.'],
    'rango': ['El mayor menos el menor.', 'De 3 a 10 es 7.'],
    'valor atípico|valores atípicos': ['Un dato muy distinto de los demás.', 'Un sueldo de un millón en un grupo que gana 500.'],
    'desviación estándar': ['Cuánto se alejan los datos de la media, en promedio.', 'Pequeña: todos se parecen.'],
    'probabilidad': ['Qué tan posible es algo, de 0 (imposible) a 1 (seguro).', 'Cara en una moneda: $frac(1)(2)$.'],
    'evento|eventos': ['Algo que puede pasar o no.', 'Sacar un 6 con un dado.'],
    'independientes': ['Que uno no cambia la probabilidad del otro.', 'Dos lanzamientos de una moneda.'],
    'muestra|muestras': ['El grupo pequeño que estudias para saber de uno grande.', 'Encuestar a 1 000 personas de un país.'],
    'población': ['Todo el grupo del que quieres saber algo.', 'Todos los habitantes de un país.'],
    'factorial': ['Multiplicar un número por todos los que van antes hasta el 1.', '$4! = 4 · 3 · 2 · 1 = 24$'],
    'correlación': ['Cuando dos cosas suben o bajan juntas.', 'Estatura y peso.']
  },
  units: [
    ['ordenar', 'Datos y tablas', 'Recoger información y ponerla en orden.', [
      ['Dos tipos', 'Cualidades (color, ciudad) y cantidades (edad, notas).'],
      ['Frecuencia', 'Cuántas veces aparece cada respuesta.'],
      ['Relativa', 'La frecuencia dividida para el total. Se puede pasar a porcentaje.']
    ], [
      ['Contar respuestas', 'learn', [
        T('De un montón a una tabla', 'Preguntaste a 20 compañeros su fruta favorita. Sueltas, las respuestas no dicen nada. En una tabla se ve al instante.', { fig: { k: 'table', rows: [['Fruta', 'Frecuencia'], ['Mango', '9'], ['Banano', '6'], ['Uva', '5']] } }),
        w('Según esa tabla (mango 9, banano 6, uva 5), ¿cuántas personas respondieron?', 20, '$9 + 6 + 5 = 20$.'),
        Q('¿Qué dato es una **cantidad**?', ['La estatura', 'El color favorito', 'La ciudad', 'El nombre'], 'Se puede medir y sumar. Los otros son cualidades.'),
        T('¿Qué parte del total?', 'La frecuencia relativa dice qué fracción eligió cada respuesta. Sirve para comparar grupos de distinto tamaño.', { steps: ['Mango: 9 de 20', '$9 ÷ 20 = 0.45$', 'Es el 45%'] }),
        w('Banano: 6 de 20. ¿Qué porcentaje es?', 30, '$6 ÷ 20 = 0.3$.'),
        Q('En el curso A, 10 de 20 aprobaron. En el B, 12 de 40. ¿A cuál le fue mejor?', ['Al A: 50%', 'Al B: 12 es más que 10', 'Igual', 'No se puede comparar'], 'El B tiene 30%. Con grupos distintos se comparan porcentajes.')
      ]],
      ['Tablas con más datos', 'practice', [
        T('Agrupar en intervalos', 'Si hay muchas edades distintas, se juntan por tramos. Todos del mismo ancho y sin que se pisen.', { fig: { k: 'table', rows: [['Edad', 'Personas'], ['10 a 19', '8'], ['20 a 29', '14'], ['30 a 39', '6']] } }),
        w('Según esa tabla, ¿cuántas personas tienen menos de 30 años?', 22, '$8 + 14 = 22$.'),
        O('Ordena los pasos de un estudio', ['Hacer una pregunta clara', 'Recoger los datos', 'Organizarlos en una tabla', 'Sacar conclusiones'], 'Sin una buena pregunta, los datos no sirven de mucho.'),
        Q('¿Qué está mal con los tramos «0 a 10» y «10 a 20»?', ['El 10 cae en los dos', 'Son muy pocos', 'Están al revés', 'Nada'], 'Cada dato debe tener un solo lugar.'),
        w('En una encuesta de 50 personas, el 24% prefiere el tren. ¿Cuántas son?', 12, '$50 × 0.24 = 12$.')
      ]]
    ]],
    ['graficos', 'Gráficos', 'Elegir el correcto y descubrir los que engañan.', [
      ['Barras', 'Para comparar categorías.'],
      ['Líneas', 'Para ver cómo cambia algo con el tiempo.'],
      ['Circular', 'Para ver partes de un total.'],
      ['Ojo con el eje', 'Si no empieza en cero, exagera las diferencias.']
    ], [
      ['Leer un gráfico', 'learn', [
        T('Barras para comparar', 'La altura dice cuánto. Este muestra los libros leídos por cuatro amigos.', { fig: { k: 'chart', list: [['Ana', 7], ['Leo', 4], ['Sara', 9], ['Iván', 5]] } }),
        w('¿Cuántos libros más que Leo leyó Sara?', 5, '$9 − 4 = 5$.', { fig: { k: 'chart', list: [['Ana', 7], ['Leo', 4], ['Sara', 9], ['Iván', 5]] } }),
        w('¿Cuántos libros leyeron entre todos?', 25, '$7 + 4 + 9 + 5 = 25$.', { fig: { k: 'chart', list: [['Ana', 7], ['Leo', 4], ['Sara', 9], ['Iván', 5]] } }),
        P([['comparar ventas de 5 tiendas', 'barras'], ['temperatura durante un año', 'líneas'], ['en qué se va tu sueldo', 'circular'], ['estatura y peso de cada persona', 'puntos']], 'Une cada caso con el gráfico que le queda mejor'),
        Q('En un gráfico circular, una parte ocupa un cuarto del círculo. ¿Qué porcentaje es?', ['25%', '4%', '40%', '14%'], '$100 ÷ 4 = 25$.')
      ]],
      ['Gráficos tramposos', 'practice', [
        T('El eje cortado', 'Dos productos venden 98 y 100. Si el eje empieza en 97, uno se ve el triple que el otro. Con el eje desde 0 son casi iguales.', { fig: { k: 'chart', list: [['A', 98], ['B', 100]] } }),
        Q('¿Qué revisas primero para saber si un gráfico de barras exagera?', ['Si el eje empieza en cero', 'El color de las barras', 'El título', 'El tipo de letra'], 'Es el truco más común en noticias y publicidad.'),
        Q('Un circular muestra 60%, 50% y 30%. ¿Qué pasa?', ['Está mal: suman 140%', 'Está bien', 'Le falta color', 'Debe ser de barras'], 'Las partes de un total suman 100%.'),
        M('¿Qué puede hacer engañoso un gráfico?', ['No decir de dónde salen los datos', 'Usar un eje que no empieza en cero'], ['Tener título', 'Mostrar los valores'], 'Un buen gráfico dice su fuente y no esconde la escala.'),
        w('Las ventas pasan de 200 a 250. ¿Qué porcentaje subieron?', 25, 'Subieron 50, y $50 ÷ 200 = 0.25$.')
      ]]
    ]],
    ['centro', 'Media, mediana y moda', 'Un número que resume a muchos.', [
      ['Media', 'Suma todo y divide para cuántos son.'],
      ['Mediana', 'Ordena y toma el del medio. Si hay dos, su promedio.'],
      ['Moda', 'El que más se repite.'],
      ['Cuál usar', 'Con valores extremos, la mediana engaña menos que la media.']
    ], [
      ['La media', 'learn', [
        T('Repartir por igual', 'La media es lo que le tocaría a cada uno si repartes todo por igual.', { steps: ['Ana tiene 3 caramelos, Leo 5 y Sara 10', 'Juntan: $3 + 5 + 10 = 18$', 'Reparten entre 3: $18 ÷ 3 = 6$', 'La media es 6'] }),
        N('media', 3),
        w('Tus notas son 8, 7 y 9. ¿Cuál es tu promedio?', 8, '$24 ÷ 3 = 8$.'),
        T('¿Qué nota necesito?', 'Usa el total. Para un promedio de 8 en 4 pruebas necesitas 32 puntos.', { steps: ['Llevas 7, 8 y 8: suman 23', 'Necesitas $8 × 4 = 32$', '$32 − 23 = 9$', 'Tienes que sacar 9'] }),
        w('Llevas 6 y 8. ¿Cuánto necesitas en la tercera prueba para promediar 8?', 10, '$8 × 3 = 24$ y $24 − 14 = 10$.')
      ]],
      ['Mediana y moda', 'practice', [
        T('El del medio', 'Primero **ordena**. Después busca el que tiene la misma cantidad a cada lado.', { steps: ['9, 2, 7, 4, 5', 'Ordenados: 2, 4, **5**, 7, 9', 'Mediana: 5', 'Si son pares, promedia los dos del medio'] }),
        N('mediana', 2),
        N('moda', 1),
        w('¿Cuál es la mediana de 4, 6, 10 y 12?', 8, 'Los dos del medio son 6 y 10: su promedio es 8.'),
        T('Cuando la media engaña', 'Cinco personas ganan 400, 450, 500, 550 y 10 000. La media es 2 380, pero casi nadie gana eso. La mediana, 500, lo cuenta mejor. El 10 000 es un valor atípico.'),
        Q('Para el «precio típico» de las casas de una ciudad conviene…', ['la mediana', 'la media', 'el rango', 'la suma'], 'Unas pocas mansiones suben mucho la media.')
      ]]
    ]],
    ['dispersion', 'Qué tan distintos son', 'Rango, cuartiles y desviación estándar.', [
      ['Rango', 'Mayor menos menor. Rápido, pero sensible a un solo dato raro.'],
      ['Cuartiles', 'Parten los datos ordenados en cuatro grupos iguales.'],
      ['Desviación estándar', 'Qué tan lejos de la media está un dato, en promedio.']
    ], [
      ['Rango y cuartiles', 'learn', [
        T('Misma media, historias distintas', 'Ana sacó 7, 7 y 7. Leo sacó 4, 7 y 10. Los dos promedian 7, pero Ana es constante y Leo no. Hace falta medir esa diferencia.'),
        N('rango', 2),
        T('Los cuartiles', 'La mediana parte los datos en dos mitades. La mediana de cada mitad da los cuartiles Q1 y Q3. Entre ellos está la mitad central de los datos.', { steps: ['2, 4, 5, 7, 8, 10, 13', 'Mediana: 7', 'Mitad de abajo 2, 4, 5: Q1 = 4', 'Mitad de arriba 8, 10, 13: Q3 = 10'] }),
        w('Datos: 1, 3, 6, 8, 9, 12, 20. ¿Cuánto vale Q1?', 3, 'La mitad de abajo es 1, 3, 6.'),
        w('¿Y cuánto vale Q3? Datos: 1, 3, 6, 8, 9, 12, 20', 12, 'La mitad de arriba es 9, 12, 20.'),
        Q('Q1 = 3 y Q3 = 12. Entre 3 y 12 está…', ['la mitad de los datos', 'todos los datos', 'la cuarta parte', 'solo la mediana'], 'Un cuarto queda por debajo y otro por encima.')
      ]],
      ['Desviación estándar', 'practice', [
        T('La distancia típica a la media', 'Se elevan al cuadrado las distancias para que no se cancelen, se promedian y se saca la raíz.', { steps: ['Datos 2, 4, 6. Media: 4', 'Distancias: −2, 0, 2', 'Al cuadrado: 4, 0, 4. Promedio: $frac(8)(3) = 2.67$', 'Raíz: 1.63'] }),
        O('Ordena los pasos', ['Hallar la media', 'Restar la media a cada dato', 'Elevar al cuadrado y promediar', 'Sacar la raíz cuadrada'], 'Antes de la raíz, ese número se llama varianza.'),
        Q('Todos sacaron 8. ¿Cuánto vale la desviación estándar?', ['0', '8', '1', 'No existe'], 'Nadie se aleja de la media.'),
        w('La varianza es 25. ¿Cuánto vale la desviación estándar?', 5, '$sqrt(25) = 5$.'),
        Q('Dos máquinas llenan botellas de 500 ml en promedio. Desviación: A 2 ml, B 30 ml. ¿Cuál es mejor?', ['A, porque falla menos', 'B, porque llena más', 'Son iguales', 'Ninguna'], 'Menor desviación: todas las botellas se parecen.'),
        T('La campana', 'Muchas cosas (estaturas, errores de medida) se amontonan en el centro. En esa forma de campana, cerca del 68% está a una desviación de la media y el 95% a dos.'),
        w('Estatura media 170 cm, desviación 6, con forma de campana. El 95% mide entre 158 y… ¿cuánto?', 182, 'Dos desviaciones arriba: $170 + 12$.')
      ]]
    ]],
    ['azar', 'Probabilidad', 'Medir la suerte con números.', [
      ['La fórmula', 'Casos que te sirven divididos para todos los casos posibles.'],
      ['De 0 a 1', '0 es imposible y 1 es seguro. Nunca sale más.'],
      ['Lo contrario', 'Probabilidad de que no pase: 1 menos la de que pase.']
    ], [
      ['¿Qué tan posible es?', 'learn', [
        T('Los que sirven, entre todos', 'Un dado tiene 6 caras igual de posibles. El evento «sacar un 5» solo tiene una cara a favor: la probabilidad es $frac(1)(6)$.', { steps: ['¿Sacar un número par?', 'Sirven: 2, 4 y 6, son 3', 'Posibles: 6', '$frac(3)(6) = frac(1)(2)$'] }),
        N('bolsa', 2),
        O('Ordena de menos a más probable', ['Sacar un 7 con un dado', 'Sacar un 6 con un dado', 'Cara en una moneda', 'Que mañana salga el sol'], 'De 0 a casi 1.'),
        w('¿Qué probabilidad hay de sacar más de 4 con un dado?', '1/3', 'Sirven 5 y 6: $frac(2)(6) = frac(1)(3)$.', f),
        T('Lo contrario', 'A veces es más fácil calcular que algo **no** pase.', { steps: ['Hay 30% de probabilidad de lluvia', 'Que no llueva: $100 − 30$', '70%'] }),
        w('La probabilidad de ganar es 0.15. ¿Cuál es la de **no** ganar?', 0.85, '$1 − 0.15$.')
      ]],
      ['La moneda no tiene memoria', 'practice', [
        T('El error más famoso', 'Salieron 5 caras seguidas. ¿Ahora «toca» sello? No. La moneda no recuerda: sigue siendo $frac(1)(2)$. Los lanzamientos son independientes.'),
        Q('Han salido 8 rojos seguidos en una ruleta justa. El siguiente rojo es…', ['igual de probable que siempre', 'menos probable', 'más probable', 'imposible'], 'Cada giro empieza de cero.'),
        T('Entre más intentos, más parecido', 'Con 10 lanzamientos pueden salir 7 caras. Con 10 000 saldrá muy cerca de la mitad. Eso se llama ley de los grandes números.'),
        Q('¿Qué es más raro?', ['70 caras en 100 lanzamientos', '7 caras en 10 lanzamientos', 'Son igual de raros', '1 cara en 2 lanzamientos'], 'Con más lanzamientos cuesta más alejarse de la mitad.'),
        w('Lanzas un dado 600 veces. ¿Cuántos 3 esperas, más o menos?', 100, '$600 × frac(1)(6)$.'),
        N('bolsa', 1)
      ]]
    ]],
    ['combinar', 'Combinar eventos', 'Dos cosas a la vez, una u otra, y lo que ya sabes.', [
      ['«Y»', 'Si son independientes, multiplica.'],
      ['«O»', 'Si no pueden pasar juntos, suma.'],
      ['Al menos uno', '1 menos la probabilidad de que no pase ninguno.'],
      ['Condicional', 'Si ya sabes algo, los casos posibles cambian.']
    ], [
      ['Y, o', 'learn', [
        T('Las dos cosas: multiplica', '¿Dos caras seguidas? La mitad de las veces sale la primera, y la mitad de **esas** sale la segunda.', { steps: ['$frac(1)(2) × frac(1)(2)$', '$frac(1)(4)$', 'De 4 casos (CC, CS, SC, SS) solo uno sirve'] }),
        w('¿Qué probabilidad hay de sacar dos 6 seguidos con un dado?', '1/36', '$frac(1)(6) × frac(1)(6)$.', f),
        T('Una u otra: suma', 'Si no pueden pasar a la vez, se suman.', { steps: ['¿Sacar 1 o 2 con un dado?', '$frac(1)(6) + frac(1)(6)$', '$frac(2)(6) = frac(1)(3)$'] }),
        w('En una bolsa hay 3 rojas, 2 azules y 5 verdes. ¿Probabilidad de roja **o** azul?', '1/2', '$frac(3)(10) + frac(2)(10) = frac(5)(10)$.', f),
        T('Al menos una vez', '¿Al menos una cara en 3 lanzamientos? Calcula lo contrario: que no salga ninguna.', { steps: ['Ninguna cara: $frac(1)(2) × frac(1)(2) × frac(1)(2) = frac(1)(8)$', 'Al menos una: $1 − frac(1)(8)$', '$frac(7)(8)$'] }),
        w('¿Probabilidad de al menos una cara en 2 lanzamientos?', '3/4', '$1 − frac(1)(4)$.', f)
      ]],
      ['Cuando ya sabes algo', 'practice', [
        T('Sin devolver', 'En una bolsa hay 3 rojas y 2 azules. Sacas una roja y **no** la devuelves. Quedan 4, y 2 son rojas: la probabilidad cambió.', { steps: ['Primera roja: $frac(3)(5)$', 'Segunda roja: $frac(2)(4)$', 'Las dos: $frac(3)(5) × frac(2)(4) = frac(6)(20) = frac(3)(10)$'] }),
        w('Hay 4 rojas y 1 azul. Sacas una roja y no la devuelves. ¿Probabilidad de que la siguiente sea roja?', '3/4', 'Quedan 4 bolas, 3 de ellas rojas.', f),
        w('Lanzo un dado y te digo que salió par. ¿Probabilidad de que sea un 2?', '1/3', 'Ahora solo son posibles 2, 4 y 6.', f),
        T('Una prueba médica', 'Una enfermedad afecta a 1 de cada 100. La prueba acierta el 90% de las veces. Si te sale positivo, ¿estás enfermo? Mira 1 000 personas.', { steps: ['Enfermos: 10. La prueba detecta 9', 'Sanos: 990. Se equivoca en 99', 'Positivos en total: $9 + 99 = 108$', 'Enfermos de verdad: $9 ÷ 108$, cerca del 8%'] }),
        Q('¿Por qué tan pocos positivos están enfermos?', ['Porque hay muchísimos más sanos', 'Porque la prueba no sirve', 'Porque está mal calculado', 'Porque 90% es poco'], 'Un error pequeño sobre un grupo enorme da muchos falsos positivos. Por eso se repite la prueba.'),
        P([['A **y** B, independientes', 'multiplicar'], ['A **o** B, no pueden juntos', 'sumar'], ['que **no** pase A', 'restar de 1']])
      ]]
    ]],
    ['contar', 'Contar sin contar', 'Cuántas formas hay, sin escribirlas todas.', [
      ['Multiplicar opciones', '3 camisetas y 4 pantalones: 12 conjuntos.'],
      ['Factorial', 'Formas de ordenar n cosas: $n!$'],
      ['Permutación', 'El orden importa: podio, clave.'],
      ['Combinación', 'El orden no importa: un equipo, una mano de cartas.']
    ], [
      ['Multiplicar opciones', 'learn', [
        T('Cada elección multiplica', 'Con 3 camisetas y 2 pantalones, cada camiseta va con cada pantalón: 3 × 2 = 6 conjuntos.', { fig: { k: 'dots', rows: 3, cols: 2 } }),
        N('opciones', 2),
        w('¿Cuántas claves de 3 dígitos hay, del 000 al 999?', 1000, '$10 × 10 × 10 = 1 000$.'),
        T('Ordenar cosas', '4 amigos en una fila: 4 opciones para el primero, 3 para el segundo, 2 y 1. Eso es 4! (cuatro factorial).', { steps: ['$4! = 4 × 3 × 2 × 1$', '$24$ formas'] }),
        w('¿De cuántas formas puedes ordenar 5 libros en un estante?', 120, '$5 × 4 × 3 × 2 × 1$.'),
        P([['$2!$', '2'], ['$3!$', '6'], ['$4!$', '24'], ['$1!$', '1']])
      ]],
      ['¿Importa el orden?', 'practice', [
        T('Podio o equipo', 'En un **podio** no es lo mismo ser primero que tercero: importa el orden. En un **equipo** da igual a quién nombras primero, así que hay que quitar las repetidas.', { steps: ['5 personas, podio de 3: $5 × 4 × 3 = 60$', 'Equipo de 3: cada trío se contó $3! = 6$ veces', '$60 ÷ 6 = 10$ equipos'] }),
        N('combinar', 3),
        w('8 corredores. ¿De cuántas formas pueden quedar el oro y la plata?', 56, 'Importa el orden: $8 × 7$.'),
        M('¿En cuáles **importa** el orden?', ['Una clave de cajero', 'Un podio'], ['Una ensalada de 3 frutas', 'Un equipo de fútbol'], 'La ensalada es la misma en cualquier orden.'),
        w('6 personas se saludan todas con todas. ¿Cuántos apretones de mano hay?', 15, 'Parejas de 6: $frac(6 × 5)(2) = 15$.')
      ]]
    ]],
    ['muestras', 'Encuestas y engaños', 'Sacar conclusiones sin que te mientan (ni mentir).', [
      ['Muestra', 'Debe parecerse a la población, no solo ser grande.'],
      ['Sesgo', 'Cuando la forma de preguntar o elegir empuja el resultado.'],
      ['Correlación', 'Que dos cosas suban juntas no prueba que una cause la otra.']
    ], [
      ['Elegir bien a quién preguntar', 'learn', [
        T('Una cucharada de sopa', 'Para saber si la sopa tiene sal no te la tomas toda: pruebas una cucharada, pero **revuelves antes**. Una muestra es esa cucharada, y elegir al azar es revolver.'),
        Q('Quieres saber cuánto deporte hace tu ciudad. ¿A quién preguntas?', ['A personas elegidas al azar', 'A la gente del gimnasio', 'A tus amigos', 'A quien quiera responder'], 'Los demás grupos están inclinados hacia un lado: tienen sesgo.'),
        Q('¿Qué encuesta es más confiable?', ['1 000 personas al azar', '50 000 seguidores de un equipo', '10 personas al azar', '1 000 personas de un mismo barrio'], 'Una muestra enorme pero sesgada sigue estando equivocada.'),
        P([['población', 'todos los que te interesan'], ['muestra', 'los que encuestas'], ['sesgo', 'inclinación que falsea el resultado']]),
        Q('¿Qué pregunta está mejor hecha?', ['¿Cuántas horas duermes al día?', '¿No crees que duermes muy poco?', '¿Duermes mal como todos?', '¿Verdad que dormir es bueno?'], 'Las otras empujan hacia una respuesta.'),
        w('En una muestra de 200 personas, 50 usan bicicleta. En una ciudad de 10 000, ¿cuántas esperas?', 2500, 'Es el 25%: un cuarto de 10 000.')
      ]],
      ['¿Causa o casualidad?', 'practice', [
        T('Los helados y los ahogados', 'Cuando se venden más helados hay más ahogados. ¿El helado ahoga? No: las dos cosas suben con el **calor**. Que vayan juntas es correlación, no causa.'),
        Q('Los niños con zapatos más grandes leen mejor. ¿Por qué?', ['Son mayores', 'El zapato ayuda a leer', 'Leer hace crecer los pies', 'Es pura suerte'], 'La edad explica las dos cosas.'),
        O('Ordena un buen experimento', ['Dividir a la gente al azar en dos grupos', 'Dar el tratamiento solo a uno', 'Medir a los dos por igual', 'Comparar los resultados'], 'El azar reparte todo lo demás por igual. Así sí puedes hablar de causa.'),
        Q('«9 de cada 10 dentistas lo recomiendan». ¿Qué preguntas primero?', ['¿A cuántos les preguntaron y cómo los eligieron?', '¿Qué color tiene la caja?', '¿Es caro?', '¿Son buenos dentistas?'], 'Pudieron ser 10 dentistas que trabajan para la marca.'),
        Q('Un riesgo pasa de 1 en 10 000 a 2 en 10 000. Un titular honesto diría…', ['«Sube de 1 a 2 casos por cada 10 000»', '«¡El riesgo se duplica!»', '«Peligro extremo»', '«No cambió nada»'], '«Se duplica» es cierto, pero asusta sin contar que sigue siendo muy raro.'),
        M('¿Qué señales te hacen dudar de una estadística?', ['No dice cuántas personas participaron', 'La pagó quien vende el producto'], ['Explica cómo se hizo', 'Muestra sus límites'], 'Lo que se esconde suele ser lo importante.')
      ]]
    ]]
  ]
});
