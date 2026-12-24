import { G, M, N, O, P, Q, T, W, build } from './kit.js';

const w = (q, ans, e, extra) => W(q, ans, e, { numeric: true, ...extra });
const geo = (fig) => ({ fig: { k: 'geo', ...fig } });

export const geometry = build({
  glossary: {
    'segmento|segmentos': ['Un pedazo de recta con principio y fin.', 'El borde de una hoja.'],
    'ángulo|ángulos': ['La abertura entre dos rectas que se tocan. Se mide en grados.', 'La esquina de un cuaderno mide 90°.'],
    'vértice|vértices': ['El punto donde se juntan dos lados.', 'Un triángulo tiene 3.'],
    'paralelas': ['Rectas que nunca se cruzan, como los rieles del tren.', 'Los lados opuestos de una puerta.'],
    'perpendiculares|perpendicular': ['Que se cruzan formando un ángulo recto.', 'La pared y el piso.'],
    'polígono|polígonos': ['Figura cerrada hecha solo con lados rectos.', 'Triángulo, cuadrado, pentágono…'],
    'perímetro': ['Lo que mide el borde completo de una figura.', 'La cerca de un terreno.'],
    'área|áreas': ['Cuánta superficie ocupa una figura. Se mide en unidades cuadradas.', 'El piso que hay que cubrir con baldosas.'],
    'volumen': ['Cuánto espacio ocupa un cuerpo. Se mide en unidades cúbicas.', 'El agua que cabe en una pecera.'],
    'radio': ['Del centro del círculo a su borde.', 'Es la mitad del diámetro.'],
    'diámetro': ['De borde a borde del círculo, pasando por el centro.', 'Mide dos radios.'],
    'circunferencia': ['El borde del círculo, y también lo que mide ese borde.', '$2 π r$'],
    'hipotenusa': ['El lado más largo de un triángulo rectángulo. Está frente al ángulo recto.', 'En un triángulo 3, 4, 5 es 5.'],
    'cateto|catetos': ['Cada lado que forma el ángulo recto.', 'En un triángulo 3, 4, 5 son 3 y 4.'],
    'semejantes': ['Que tienen la misma forma, aunque no el mismo tamaño.', 'Una foto y su ampliación.'],
    'escala': ['Cuántas veces más pequeño o más grande es el dibujo que la realidad.', '1:100 quiere decir que 1 cm son 100 cm reales.'],
    'eje de simetría': ['La línea donde puedes doblar una figura y sus dos mitades coinciden.', 'Una mariposa tiene uno.']
  },
  units: [
    ['angulos', 'Rectas y ángulos', 'Los trazos con los que se arma toda figura.', [
      ['Agudo, recto y obtuso', 'Menos de 90°, exactamente 90° y más de 90°.'],
      ['Llano y vuelta', 'Media vuelta son 180° y una vuelta completa, 360°.'],
      ['Parejas', 'Complementarios suman 90°. Suplementarios suman 180°.']
    ], [
      ['Medir aberturas', 'learn', [
        T('La abertura entre dos rectas', 'Un ángulo son dos segmentos que salen del mismo punto. No depende de qué tan largos los dibujes, sino de cuánto se abren. Se mide en grados (°).', geo({ w: 300, h: 160, s: [[40, 135, 270, 135], [40, 135, 200, 20]], a: [[40, 135, 62, 0, 36]], t: [[128, 122, '36°']] })),
        T('El ángulo recto', 'Mide 90° y es la esquina de una hoja. Se marca con un cuadradito. Es la referencia: si se abre menos es **agudo**; si se abre más, **obtuso**.', geo({ w: 300, h: 160, s: [[60, 135, 260, 135], [60, 135, 60, 15]], r: [[60, 135]], t: [[104, 104, '90°']] })),
        Q('¿Qué tipo de ángulo es?', ['Obtuso', 'Agudo', 'Recto', 'Llano'], 'Se abre más que la esquina de una hoja.', geo({ w: 300, h: 150, s: [[150, 130, 280, 130], [150, 130, 60, 30]], a: [[150, 130, 40, 0, 132]] })),
        P([['40°', 'agudo'], ['90°', 'recto'], ['130°', 'obtuso'], ['180°', 'llano']]),
        w('¿Cuántos grados tiene una vuelta completa?', 360, 'Cuatro esquinas de 90°.'),
        w('Las agujas del reloj marcan las 3 en punto. ¿Qué ángulo forman, en grados?', 90, 'Es un cuarto de vuelta: $360 ÷ 4$.')
      ]],
      ['Ángulos que se completan', 'practice', [
        T('Parejas que suman', 'Dos ángulos que juntos hacen una esquina suman 90° (complementarios). Si hacen una línea recta, suman 180° (suplementarios).', geo({ w: 300, h: 150, s: [[20, 130, 280, 130], [150, 130, 220, 20]], a: [[150, 130, 44, 0, 57], [150, 130, 34, 57, 180]], t: [[214, 116, '57°'], [116, 96, '123°']] })),
        N('anguloFalta', 3),
        T('Cuando dos rectas se cruzan', 'Los ángulos que quedan frente a frente son iguales. Los que quedan al lado suman 180°. Si no se cruzan nunca, son paralelas.', geo({ w: 300, h: 170, s: [[30, 30, 270, 140], [30, 140, 270, 30]], a: [[150, 85, 40, -24.6, 24.6], [150, 85, 40, 155.4, 204.6]], t: [[215, 92, '50°'], [86, 92, '50°'], [150, 40, '130°']] })),
        w('Dos rectas se cruzan. Un ángulo mide 70°. ¿Cuánto mide el que está justo enfrente?', 70, 'Frente a frente, iguales.'),
        w('¿Y cuánto mide el que está al lado del de 70°?', 110, '$180 − 70 = 110$.'),
        Q('Las líneas de los rieles del tren son…', ['paralelas', 'perpendiculares', 'ángulos', 'segmentos cruzados'], 'Nunca se tocan por mucho que avancen.')
      ]]
    ]],
    ['triangulos', 'Triángulos', 'La figura más fuerte de todas.', [
      ['Suman 180°', 'Los tres ángulos de cualquier triángulo siempre suman 180°.'],
      ['Por sus lados', 'Equilátero: 3 iguales. Isósceles: 2 iguales. Escaleno: ninguno.'],
      ['¿Cierra?', 'Dos lados juntos deben medir más que el tercero.']
    ], [
      ['Tres lados, tres ángulos', 'learn', [
        T('Siempre 180', 'Recorta las tres puntas de un triángulo de papel y júntalas: forman una línea recta. Por eso sus ángulos suman 180°.', geo({ w: 300, h: 180, p: [[[30, 155], [270, 155], [110, 25]]], t: [[72, 147, '58°'], [222, 147, '39°'], [118, 66, '83°']] })),
        N('anguloTriangulo', 3),
        T('Por sus lados', '**Equilátero**: los tres lados iguales. **Isósceles**: dos iguales. **Escaleno**: los tres distintos.'),
        P([['5, 5, 5', 'equilátero'], ['5, 5, 8', 'isósceles'], ['4, 6, 9', 'escaleno']], 'Une cada triángulo con su nombre'),
        w('¿Cuánto mide cada ángulo de un triángulo equilátero?', 60, 'Son tres iguales: $180 ÷ 3 = 60$.')
      ]],
      ['Más secretos', 'practice', [
        T('No todo cierra', 'Con palitos de 2, 3 y 9 no puedes armar un triángulo: los dos cortos no alcanzan a tocarse.', { steps: ['¿Cierra con 4, 5 y 8?', 'Suma los dos más cortos: $4 + 5 = 9$', '9 es más que 8', '¡Sí se puede!'] }),
        Q('¿Con cuáles medidas **no** se arma un triángulo?', ['2, 4 y 7', '3, 4 y 5', '6, 6 y 6', '5, 7 y 9'], '2 + 4 = 6, y no llega a 7.'),
        w('Un triángulo isósceles tiene dos ángulos iguales de 70°. ¿Cuánto mide el tercero?', 40, '$180 − 70 − 70 = 40$.'),
        w('Un triángulo rectángulo tiene un ángulo de 35°. ¿Cuánto mide el otro que no es recto?', 55, '$180 − 90 − 35 = 55$.'),
        Q('¿Por qué los puentes y grúas usan triángulos?', ['No se deforman al empujarlos', 'Son más baratos', 'Pesan más', 'Por adorno'], 'Un cuadrado de palitos se aplasta de lado. Un triángulo no.'),
        M('¿Cuáles pueden ser los tres ángulos de un triángulo?', ['60°, 60°, 60°', '90°, 45°, 45°'], ['90°, 90°, 10°', '80°, 80°, 30°'], 'Tienen que sumar 180°.')
      ]]
    ]],
    ['perimetro', 'Cuadriláteros y perímetro', 'Figuras de cuatro lados y lo que mide su borde.', [
      ['Perímetro', 'Suma de todos los lados. Es caminar por el borde.'],
      ['Rectángulo', 'Dos largos y dos anchos: $2(a + b)$.'],
      ['Polígonos', 'Los ángulos de cuatro lados suman 360°. Cada lado más agrega 180°.']
    ], [
      ['Caminar por el borde', 'learn', [
        T('Dar la vuelta completa', 'El perímetro es lo que caminas si recorres todo el borde. En este rectángulo: 7 + 4 + 7 + 4 = 22.', geo({ w: 300, h: 170, p: [[[50, 15], [260, 15], [260, 130], [50, 130]]], t: [[155, 160, 7], [28, 80, 4]] })),
        N('rectangulo', 2),
        w('Un cuadrado tiene lados de 9 cm. ¿Cuál es su perímetro?', 36, '$4 × 9 = 36$.'),
        P([['4 lados iguales y 4 ángulos rectos', 'cuadrado'], ['4 ángulos rectos, lados iguales de dos en dos', 'rectángulo'], ['4 lados iguales, sin ángulos rectos', 'rombo'], ['solo un par de lados paralelos', 'trapecio']]),
        w('Un corral cuadrado usó 60 metros de cerca. ¿Cuánto mide cada lado?', 15, '$60 ÷ 4 = 15$.')
      ]],
      ['Polígonos', 'practice', [
        T('Partir en triángulos', 'Todo cuadrilátero se parte en 2 triángulos. Como cada uno suma 180°, sus ángulos suman 360°.', geo({ w: 300, h: 170, p: [[[40, 140], [250, 150], [270, 30], [80, 20]]], s: [[40, 140, 270, 30, 1]] })),
        w('Un pentágono (5 lados) se parte en 3 triángulos. ¿Cuánto suman sus ángulos?', 540, '$3 × 180 = 540$.'),
        G('Completa la regla', 'Un polígono de n lados se parte en n − ___ triángulos', ['2'], ['1', '3', '4'], '4 lados: 2 triángulos. 5 lados: 3. Siempre dos menos.'),
        w('Tres ángulos de un cuadrilátero miden 90°, 90° y 110°. ¿Cuánto mide el cuarto?', 70, '$360 − 290 = 70$.'),
        w('Un hexágono regular tiene 6 lados de 8 cm. ¿Cuál es su perímetro?', 48, '$6 × 8 = 48$.'),
        Q('¿Qué figura tiene todos sus lados y todos sus ángulos iguales?', ['Un polígono regular', 'Un rombo cualquiera', 'Un rectángulo cualquiera', 'Un trapecio'], 'Como el cuadrado o el triángulo equilátero.')
      ]]
    ]],
    ['areas', 'Área', 'Cuántas baldosas hacen falta para cubrir una figura.', [
      ['Rectángulo', 'Base por altura.'],
      ['Triángulo', 'La mitad de base por altura.'],
      ['Trapecio', 'Promedio de las dos bases, por la altura.'],
      ['Figuras raras', 'Pártelas en figuras conocidas y suma.']
    ], [
      ['Cubrir con cuadritos', 'learn', [
        T('Contar cuadritos', 'El área dice cuántos cuadritos de 1 por 1 caben adentro. Con 3 filas de 6 caben 18: base por altura.', { fig: { k: 'dots', rows: 3, cols: 6 } }),
        N('rectangulo', 2),
        Q('Para pintar una pared, ¿qué necesitas saber?', ['Su área', 'Su perímetro', 'Su volumen', 'Sus ángulos'], 'La pintura cubre superficie. El perímetro sirve para el borde.'),
        T('El triángulo es medio rectángulo', 'Corta un rectángulo por la diagonal: salen dos triángulos iguales. Por eso el área es $frac(base × altura)(2)$. La altura siempre es perpendicular a la base.', geo({ w: 300, h: 180, p: [[[40, 20], [260, 20], [260, 140], [40, 140]], [[40, 140], [260, 140], [260, 20]]], t: [[150, 170, 'base'], [150, 62, '½']] })),
        N('areaTriangulo', 3)
      ]],
      ['Figuras más raras', 'practice', [
        T('Parte y suma', 'Una sala en forma de L son dos rectángulos pegados. Calcula cada uno y suma.', { ...geo({ w: 300, h: 190, p: [[[40, 15], [130, 15], [130, 90], [250, 90], [250, 165], [40, 165]]], s: [[40, 90, 130, 90, 1]], t: [[85, 60, 'A'], [145, 135, 'B'], [145, 188, 7], [270, 134, 3], [84, 12, 3], [22, 56, 3]] }), steps: ['A: $3 × 3 = 9$', 'B: $7 × 3 = 21$', 'Total: $30$'] }),
        w('Una casa dibujada es un cuadrado de lado 6 con un triángulo encima de base 6 y altura 4. ¿Cuál es el área total?', 48, '$36 + frac(6 × 4)(2) = 36 + 12$.'),
        T('El trapecio', 'Tiene dos bases distintas. Usa su promedio, como si fuera un rectángulo de ese ancho.', { steps: ['Bases 4 y 10, altura 5', 'Promedio: $frac(4 + 10)(2) = 7$', 'Área: $7 × 5 = 35$'] }),
        w('Un trapecio tiene bases de 6 y 12, y altura 4. ¿Cuál es su área?', 36, 'Promedio 9, por 4.'),
        Q('Si duplicas el lado de un cuadrado, su área…', ['se multiplica por 4', 'se duplica', 'se multiplica por 8', 'no cambia'], 'De 3 × 3 = 9 pasas a 6 × 6 = 36.'),
        w('¿Cuántas baldosas de 1 metro cuadrado cubren un patio de 8 por 12 metros?', 96, '$8 × 12 = 96$.')
      ]]
    ]],
    ['circulos', 'Círculos', 'Radio, diámetro y el famoso número π.', [
      ['π', 'Vale cerca de 3.14. Es cuántas veces cabe el diámetro en el borde.'],
      ['Borde', 'Circunferencia: $2 π r$.'],
      ['Área', '$π r^2$: el radio al cuadrado, por π.']
    ], [
      ['La vuelta al círculo', 'learn', [
        T('Radio y diámetro', 'El radio va del centro al borde. El diámetro cruza todo el círculo: son dos radios.', geo({ w: 300, h: 190, o: [[150, 95, 85]], s: [[65, 95, 235, 95, 1], [150, 95, 210, 35]], d: [[150, 95]], t: [[192, 76, 'r'], [150, 122, 'diámetro']] })),
        w('Un plato tiene 24 cm de diámetro. ¿Cuánto mide su radio?', 12, 'La mitad.'),
        T('Un número que está en todas las ruedas', 'Mide el borde de cualquier círculo y divídelo para su diámetro: siempre da un poco más de 3. Ese número es **π** (pi), cerca de 3.14.', { steps: ['Una rueda de radio 5 cm', 'Diámetro: 10 cm', 'Borde: $3.14 × 10 = 31.4$ cm'] }),
        Q('¿Qué es π?', ['Las veces que cabe el diámetro en el borde', 'El área del círculo', 'El radio al cuadrado', 'Un ángulo de 90°'], 'Vale lo mismo en una moneda y en el sol.'),
        N('circulo', 2),
        w('Una rueda mide 2 metros de borde. ¿Cuántos metros avanza en 50 vueltas?', 100, 'En cada vuelta avanza su borde: $50 × 2$.')
      ]],
      ['Área del círculo', 'practice', [
        T('Radio al cuadrado, por π', 'Dibuja un cuadrado cuyo lado sea el radio. En el círculo caben un poco más de 3 de esos cuadrados: $π r^2$.', { steps: ['Radio 4', 'Primero el cuadrado: $4^2 = 16$', 'Por π: $3.14 × 16 = 50.24$'] }),
        w('Radio 10. ¿Cuál es el área? Usa π = 3.14', 314, '$3.14 × 100 = 314$.'),
        N('circulo', 2),
        Q('Pizza de 20 cm o de 40 cm de diámetro. ¿Cuánta pizza más tiene la grande?', ['4 veces', '2 veces', '20 cm más', '3 veces'], 'El radio es el doble, y el área crece al cuadrado.'),
        w('Radio 10 y te comes un cuarto de esa pizza. ¿Qué área comiste? Usa π = 3.14', 78.5, '$314 ÷ 4 = 78.5$.'),
        P([['$2 π r$', 'borde del círculo'], ['$π r^2$', 'área del círculo'], ['$2 r$', 'diámetro']])
      ]]
    ]],
    ['pitagoras', 'Teorema de Pitágoras', 'Hallar un lado sin medirlo.', [
      ['La fórmula', '$a^2 + b^2 = c^2$, donde $c$ es la hipotenusa.'],
      ['Solo rectángulos', 'Funciona únicamente si hay un ángulo de 90°.'],
      ['Hallar un cateto', 'Resta: $c^2 − b^2$, y luego la raíz.']
    ], [
      ['Tres cuadrados', 'learn', [
        T('Los cuadrados encajan', 'En un triángulo con un ángulo recto, el cuadrado del lado largo vale lo mismo que los otros dos cuadrados juntos: $3^2 + 4^2 = 5^2$, o sea 9 + 16 = 25.', geo({ w: 300, h: 190, p: [[[60, 150], [240, 150], [60, 20]]], r: [[60, 150]], t: [[150, 178, 'cateto 4'], [30, 92, '3'], [178, 74, '5']] })),
        T('¿Cuánto mide el lado largo?', 'Eleva los dos catetos al cuadrado, suma y saca la raíz.', { steps: ['Catetos 6 y 8', '$36 + 64 = 100$', 'Hipotenusa: $sqrt(100) = 10$'] }),
        N('pitagoras', 3),
        Q('¿Cuál lado es la hipotenusa?', ['El que está frente al ángulo recto', 'El más corto', 'El de abajo', 'Cualquiera'], 'También es siempre el más largo.')
      ]],
      ['En la vida real', 'practice', [
        T('La escalera y la pared', 'La pared, el piso y la escalera forman un triángulo rectángulo. La escalera es la hipotenusa.', { steps: ['Escalera de 13 m, separada 5 m de la pared', 'Falta un cateto: $13^2 − 5^2$', '$169 − 25 = 144$', 'Llega a $sqrt(144) = 12$ m de alto'] }),
        w('Una escalera de 10 metros está separada 6 metros de la pared. ¿A qué altura llega?', 8, '$100 − 36 = 64$ y $sqrt(64) = 8$.'),
        w('Caminas 9 cuadras al norte y 12 al este. ¿A cuántas cuadras en línea recta quedas?', 15, '$81 + 144 = 225$ y $sqrt(225) = 15$.'),
        N('pitagoras', 2),
        Q('Un triángulo mide 5, 6 y 7. ¿Es rectángulo?', ['No: 25 + 36 no es 49', 'Sí', 'Solo si lo giras', 'No se puede saber'], '25 + 36 = 61. Para ser rectángulo debería dar 49.')
      ]]
    ]],
    ['semejanza', 'Semejanza y escala', 'Misma forma, otro tamaño: mapas, planos y sombras.', [
      ['Semejantes', 'Mismos ángulos y todos los lados multiplicados por el mismo número.'],
      ['Factor', 'Divide un lado grande para su pareja pequeña.'],
      ['Área y volumen', 'Si los lados crecen ×k, el área crece $×k^2$ y el volumen $×k^3$.']
    ], [
      ['Ampliar y reducir', 'learn', [
        T('Como una foto ampliada', 'Al ampliar una foto, todos los lados crecen la misma cantidad de veces y los ángulos no cambian. Son figuras **semejantes**.', geo({ w: 340, h: 180, p: [[[20, 150], [110, 150], [20, 90]], [[150, 150], [330, 150], [150, 30]]], t: [[64, 174, 3], [10, 124, 2], [240, 174, 6], [138, 94, 4]] })),
        N('semejantes', 3),
        T('Medir un árbol con su sombra', 'A la misma hora, todas las sombras están en proporción.', { steps: ['Un palo de 1 m da una sombra de 2 m', 'El árbol da una sombra de 12 m', 'La altura es la mitad de la sombra', 'El árbol mide 6 m'] }),
        w('Un niño de 1.5 m proyecta una sombra de 3 m. Un poste proyecta 8 m. ¿Cuánto mide el poste?', 4, 'La altura es la mitad de la sombra.'),
        Q('Dos triángulos tienen los mismos ángulos. Entonces son…', ['semejantes', 'iguales siempre', 'isósceles', 'rectángulos'], 'Tienen la misma forma, pero pueden ser de distinto tamaño.')
      ]],
      ['Mapas y planos', 'practice', [
        T('Leer una escala', '1:200 quiere decir que 1 cm del plano son 200 cm reales, o sea 2 metros.', { steps: ['Escala 1:200', 'Una pared mide 4 cm en el plano', '$4 × 200 = 800$ cm', 'En la realidad: 8 metros'] }),
        w('Escala 1:100. Un cuarto mide 5 cm en el plano. ¿Cuántos metros mide de verdad?', 5, '$5 × 100 = 500$ cm = 5 m.'),
        w('En un mapa 1 cm son 20 km. Dos ciudades están a 7 cm. ¿Cuántos km las separan?', 140, '$7 × 20$.'),
        w('Una maqueta 1:50 de una casa de 10 metros. ¿Cuántos centímetros mide la maqueta?', 20, '10 m = 1 000 cm, y $1 000 ÷ 50 = 20$.'),
        Q('Ampliaste un dibujo al triple. ¿Cuánta más tinta necesitas para pintarlo?', ['9 veces', '3 veces', '6 veces', '27 veces'], 'La tinta cubre área, y el área crece $3^2$.'),
        w('Dos cubos son semejantes. El grande tiene el doble de lado. ¿Cuántos pequeños caben dentro?', 8, '$2^3 = 8$.')
      ]]
    ]],
    ['volumen', 'Cuerpos y volumen', 'Cajas, cilindros, conos y pelotas.', [
      ['Caja', 'Largo × ancho × alto.'],
      ['Prisma y cilindro', 'Área de la base por la altura.'],
      ['Pirámide y cono', 'La tercera parte de lo anterior.'],
      ['Esfera', '$frac(4)(3) π r^3$']
    ], [
      ['Llenar de cubitos', 'learn', [
        T('Capas de cubitos', 'En una caja de 4 × 3 × 2, cada capa tiene 4 × 3 = 12 cubitos y hay 2 capas: 24.', { fig: { k: 'box', a: 4, b: 3, c: 2 } }),
        N('volumen', 3),
        w('Un cubo tiene 5 cm de lado. ¿Cuál es su volumen?', 125, '$5 × 5 × 5 = 125$.'),
        Q('1 litro es igual a…', ['1 000 centímetros cúbicos', '100 centímetros cúbicos', '1 metro cúbico', '10 centímetros cúbicos'], 'Un cubo de 10 cm de lado: $10 × 10 × 10$.'),
        w('Una pecera mide 50 × 20 × 30 cm. ¿Cuántos litros caben?', 30, '$50 × 20 × 30 = 30 000$ cm³, entre 1 000.'),
        P([['longitud', 'metros'], ['área', 'metros cuadrados'], ['volumen', 'metros cúbicos']])
      ]],
      ['Cilindros, conos y esferas', 'practice', [
        T('Base por altura, otra vez', 'Un cilindro es una pila de círculos. Calcula el área del círculo y multiplica por la altura.', { steps: ['Lata de radio 3 y altura 10', 'Base: $3.14 × 9 = 28.26$', 'Volumen: $28.26 × 10 = 282.6$'] }),
        w('Un cilindro tiene una base de área 20 y altura 7. ¿Cuál es su volumen?', 140, '$20 × 7$.'),
        T('El cono es un tercio', 'Llena un cono de agua y viértelo en un cilindro con la misma base y altura. Necesitas exactamente 3 conos.'),
        w('Un cilindro tiene volumen 90. ¿Cuánto cabe en un cono de igual base y altura?', 30, 'La tercera parte.'),
        w('Una pirámide tiene base de área 36 y altura 10. ¿Cuál es su volumen?', 120, '$frac(36 × 10)(3) = 120$.'),
        w('Una esfera de radio 3: calcula $frac(4)(3) × 3.14 × 27$', 113.04, '$frac(4)(3) × 27 = 36$ y $36 × 3.14 = 113.04$.'),
        Q('Quieres forrar una caja con papel. ¿Qué calculas?', ['El área de sus 6 caras', 'Su volumen', 'Su perímetro', 'Su altura'], 'El papel cubre superficie. El volumen es lo que cabe adentro.')
      ]]
    ]],
    ['plano', 'Plano cartesiano y movimientos', 'Ubicar puntos, medir distancias y mover figuras.', [
      ['Coordenadas', '$(x, y)$: primero a los lados, después arriba o abajo.'],
      ['Punto medio', 'El promedio de las x y el promedio de las y.'],
      ['Distancia', 'Es Pitágoras con las diferencias.'],
      ['Movimientos', 'Trasladar desliza, reflejar hace espejo y rotar gira.']
    ], [
      ['Ubicar y medir', 'learn', [
        T('Primero camina, después sube', 'El punto A está en (3, 2): 3 a la derecha y 2 hacia arriba. B está en (−2, −1): 2 a la izquierda y 1 hacia abajo.', { fig: { k: 'plane', pts: [[3, 2, 'A'], [-2, -1, 'B']] } }),
        N('coordenada', 2),
        T('Distancia entre dos puntos', 'Cuenta cuánto avanzas y cuánto subes. Son los catetos.', { fig: { k: 'plane', pts: [[-2, -1, 'A'], [2, 2, 'B'], [2, -1]], seg: [[0, 1], [0, 2], [2, 1]] }, steps: ['Avanzas 4 y subes 3', '$16 + 9 = 25$', 'Distancia: $sqrt(25) = 5$'] }),
        w('¿Qué distancia hay entre $(1, 1)$ y $(7, 9)$?', 10, 'Avanzas 6 y subes 8: $36 + 64 = 100$.'),
        Q('¿Cuál es el punto medio entre $(2, 4)$ y $(8, 6)$?', ['$(5, 5)$', '$(10, 10)$', '$(6, 2)$', '$(3, 1)$'], 'Promedios: $frac(2 + 8)(2) = 5$ y $frac(4 + 6)(2) = 5$.')
      ]],
      ['Mover figuras', 'practice', [
        T('Tres movimientos', '**Trasladar**: deslizar sin girar. **Reflejar**: hacer espejo sobre un eje de simetría. **Rotar**: girar alrededor de un punto. En los tres, la figura conserva su tamaño y su forma.', { fig: { k: 'plane', poly: true, pts: [[1, 1], [4, 1], [1, 3]] } }),
        Q('Trasladas $(2, 3)$ cuatro lugares a la derecha y uno abajo. ¿Dónde queda?', ['$(6, 2)$', '$(6, 4)$', '$(−2, 2)$', '$(3, 7)$'], '$2 + 4 = 6$ y $3 − 1 = 2$.'),
        Q('Reflejas $(3, 5)$ sobre el eje vertical. ¿Dónde queda?', ['$(−3, 5)$', '$(3, −5)$', '$(−3, −5)$', '$(5, 3)$'], 'El espejo es vertical: cambia de lado, pero no de altura.'),
        w('¿Cuántos ejes de simetría tiene un cuadrado?', 4, 'Dos por el medio y dos por las diagonales.'),
        P([['deslizar', 'traslación'], ['espejo', 'reflexión'], ['girar', 'rotación'], ['ampliar', 'semejanza']]),
        w('Un rectángulo tiene vértices en (1, 1), (5, 1), (5, 4) y (1, 4). ¿Cuál es su área?', 12, 'Mide 4 de ancho y 3 de alto.', { fig: { k: 'plane', poly: true, pts: [[1, 1], [5, 1], [5, 4], [1, 4]] } })
      ]]
    ]]
  ]
});
