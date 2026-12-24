import { B, G, O, P, Q, T, W, build } from './kit.js';

const en = { lang: 'en' };
// Traducir al inglés con fichas
const b = (es, ans, extra, e, alt) => B(es, ans, extra, e, { ...en, ...(alt ? { alt } : {}) });
// Traducir al español con fichas
const a = (text, ans, extra, e, alt) => B(text, ans, extra, e, alt ? { alt } : undefined);
// Escuchar y armar / escuchar y escribir
const la = (text, extra) => B(text, text, extra, '', { ...en, listen: text });
const lw = (text) => W(text, text, '', { listen: text });
const g = (q, text, ans, extra, e) => G(q, text, ans, extra, e, en);

export const english = build({
  hints: 'always',
  glossary: {
    "hello": ['hola', 'Hello, Ana!'], 'good morning': ['buenos días', 'Good morning, teacher.'], 'good night': ['buenas noches, al despedirse', 'Good night, mom.'],
    'please': ['por favor', 'Water, please.'], 'thank you|thanks': ['gracias', 'Thank you very much.'], 'name': ['nombre', 'My name is Leo.'], 'nice to meet you': ['mucho gusto', 'Hi, nice to meet you!'],
    "i'm": ['yo soy o yo estoy (forma corta de I am)', "I'm happy."], 'friend|friends': ['amigo o amiga', 'She is my friend.'], 'student|students': ['estudiante', 'I am a student.'], 'teacher': ['profesor o profesora', 'He is a teacher.'],
    'from': ['de (lugar de origen)', 'I am from Ecuador.'], 'happy': ['feliz', 'We are happy.'], 'tired': ['cansado', 'They are tired.'], 'my': ['mi', 'my house'], 'your': ['tu', 'your book'],
    'water': ['agua', 'a glass of water'], 'bread': ['pan', 'I eat bread.'], 'milk': ['leche', 'milk and coffee'], 'coffee': ['café', 'hot coffee'], 'apple|apples': ['manzana', 'a red apple'], 'breakfast': ['desayuno', 'I have breakfast at seven.'],
    'eat|eats': ['comer', 'She eats rice.'], 'drink|drinks': ['beber', 'I drink water.'], 'want|wants': ['querer', 'I want a coffee.'], 'like|likes': ['gustar', 'I like music.'], 'live|lives': ['vivir', 'We live in Quito.'],
    'work|works': ['trabajar', 'He works at night.'], 'study|studies': ['estudiar', 'I study English.'], 'play|plays': ['jugar o tocar un instrumento', 'They play soccer.'], 'every day': ['todos los días', 'I read every day.'], 'always': ['siempre', 'She always smiles.'], 'never': ['nunca', 'I never drink coffee.'],
    'book|books': ['libro', 'an old book'], 'house': ['casa', 'a big house'], 'dog': ['perro', 'my dog'], 'where': ['dónde', 'Where are you?'], 'what': ['qué o cuál', "What's your name?"], 'how much': ['cuánto', 'How much is it?'],
    'left': ['izquierda', 'Turn left.'], 'right': ['derecha; también «correcto»', 'Turn right.'], 'near': ['cerca', 'near the park'], 'street': ['calle', 'on this street'], 'ticket': ['boleto', 'one ticket, please'], 'station': ['estación', 'the bus station'],
    'yesterday': ['ayer', 'I worked yesterday.'], 'tomorrow': ['mañana (el día siguiente)', 'See you tomorrow.'], 'went': ['fui o fue (pasado de go)', 'We went home.'], 'saw': ['vi o vio (pasado de see)', 'I saw a movie.'], 'ate': ['comí o comió (pasado de eat)', 'I ate pizza.'], 'had': ['tuve o tuvo (pasado de have)', 'I had a dream.'],
    'movie': ['película', 'a good movie'], 'last night': ['anoche', 'I slept well last night.'], 'will': ['indica futuro', 'I will call you.'], 'going to': ['ir a (un plan)', 'I am going to study.'], 'next week': ['la próxima semana', 'See you next week.'], 'travel': ['viajar', 'I love to travel.'],
    'can': ['poder o saber hacer algo', 'I can swim.'], 'help': ['ayudar, ayuda', 'Can you help me?'], 'homework': ['tarea', 'I have homework.'],
    'years old': ['años de edad', 'I am ten years old.'], 'how old': ['qué edad', 'How old are you?'], 'half past': ['y media', 'half past two'], 'party': ['fiesta', 'a birthday party'], 'birthday': ['cumpleaños', 'Happy birthday!'], 'class': ['clase', 'The class is at seven.'], 'what time': ['qué hora', 'What time is it?'],
    'brother|brothers': ['hermano', 'my little brother'], 'sister|sisters': ['hermana', 'I have two sisters.'], 'grandmother': ['abuela', 'My grandmother cooks well.'], 'parents': ['papá y mamá', 'My parents are at home.'], 'tall|taller|tallest': ['alto', 'He is tall.'], 'hair': ['cabello', 'long hair'], 'kind': ['amable; también «tipo»', 'She is very kind.'], 'very': ['muy', 'very good'],
    'open': ['abrir, abierto', 'Open the door.'], 'window': ['ventana', 'Close the window.'], 'bathroom': ['baño', 'Where is the bathroom?'], 'clean': ['limpio, limpiar', 'a clean room'], 'key|keys': ['llave', 'my keys'], 'table': ['mesa', 'on the table'], 'bed': ['cama', 'under the bed'], 'under': ['debajo de', 'under the table'], 'phone': ['teléfono', 'my phone'],
    'now': ['ahora', 'I am busy now.'], 'today': ['hoy', 'Today is Monday.'], 'usually': ['normalmente', 'I usually walk.'], 'sleeping': ['durmiendo', 'The cat is sleeping.'], 'cooking': ['cocinando', 'He is cooking.'], 'wearing': ['llevando puesto', 'She is wearing a hat.'], 'shirt': ['camisa', 'a white shirt'], 'cold': ['frío', "It's cold."], 'raining|rains': ['llover', "It's raining."],
    'food': ['comida', 'good food'], 'bill': ['cuenta (para pagar)', 'The bill, please.'], 'menu': ['menú', 'Can I see the menu?'], 'jacket': ['chaqueta', 'a black jacket'], 'expensive': ['caro', 'It is expensive.'], 'too': ['demasiado; al final, «también»', 'too big'],
    'better': ['mejor (comparando)', 'better than me'], 'best': ['el mejor', 'the best day'], 'easier': ['más fácil', 'easier than before'], 'than': ['que (al comparar)', 'taller than you'], 'youngest': ['el o la más joven', 'the youngest of all'],
    'was': ['era o estaba', 'I was at home.'], 'were': ['eran, estaban o eras, estabas', 'They were happy.'], 'called': ['llamó, llamaste', 'You called me.'], 'when': ['cuando', 'when I was ten'], 'while': ['mientras', 'while you sleep'], 'used to': ['solía, antes hacía', 'I used to sing.'], 'arrived|arrive': ['llegar', 'We arrived late.'],
    'headache': ['dolor de cabeza', 'I have a headache.'], 'should': ['debería (consejo)', 'You should rest.'], 'have to|has to': ['tener que', 'I have to go.'], 'must': ['deber (obligación)', 'You must stop.'], 'careful': ['cuidadoso', 'Be careful!'], 'sick': ['enfermo', 'I feel sick.'], 'rest': ['descansar, descanso', 'You need rest.'],
    'ever': ['alguna vez', 'Have you ever flown?'], 'already': ['ya', 'I already ate.'], 'just': ['recién, hace un instante', 'I just arrived.'], 'since': ['desde', 'since Monday'], 'finished|finish': ['terminar', 'I finished my homework.'],
    'job': ['trabajo, empleo', 'a new job'], 'looking for': ['buscando', "I'm looking for my keys."], 'engineer': ['ingeniero o ingeniera', 'She is an engineer.'], 'learn': ['aprender', 'I learn fast.'], 'quickly': ['rápidamente', 'He runs quickly.'], 'experience': ['experiencia', 'years of experience'],
    'think': ['pensar o creer', 'I think so.'], 'agree': ['estar de acuerdo', 'I agree.'], 'because': ['porque', 'because I like it'], 'if': ['si (condición)', 'if you want'], 'would': ['convierte el verbo en «-ría»', 'I would go.'], 'money': ['dinero', 'I need money.'], 'stay': ['quedarse', 'Stay here.'], 'buy': ['comprar', 'I want to buy it.']
  },
  units: [
    ['saludos', 'Presentarte', 'Saludos, tu nombre y el verbo to be.', [
      ['To be', 'I am, you are, he/she/it is, we are, they are.'],
      ['Formas cortas', "I'm, you're, he's, she's, we're, they're."],
      ['Siempre hay sujeto', 'En español dices «soy Ana». En inglés hace falta el «yo»: I am Ana.']
    ], [
      ['Hola', 'learn', [
        T('Tus primeras palabras', 'Toca cada frase para escucharla y repítela en voz alta. Pronunciarla te ayuda a recordarla.', { say: [['Hello!', '¡Hola!'], ['Good morning', 'Buenos días'], ['My name is Ana', 'Me llamo Ana'], ['Nice to meet you', 'Mucho gusto']] }),
        P([['hello', 'hola'], ['please', 'por favor'], ['thanks', 'gracias'], ['good morning', 'buenos días']]),
        la('Good morning', ['night', 'hello', 'my']),
        a('My name is Leo', 'Mi nombre es Leo', ['soy', 'tu', 'hola'], 'También se puede decir «me llamo Leo».'),
        b('Hola, mi nombre es Ana', 'Hello my name is Ana', ['your', 'are', 'good'], 'Nunca digas «my name Ana»: falta el verbo.'),
        Q('Te presentan a alguien. ¿Qué dices?', ['Nice to meet you', 'Good night', 'You are welcome', 'See you yesterday'], 'Significa «mucho gusto».'),
        lw('Thank you')
      ]],
      ['Soy, eres, es', 'practice', [
        T('El verbo to be', 'Sirve para **ser** y para **estar**. Cambia según la persona.', { say: [['I am happy', 'Yo estoy feliz'], ['You are my friend', 'Tú eres mi amigo'], ['She is a teacher', 'Ella es profesora'], ['We are students', 'Nosotros somos estudiantes']] }),
        g('Completa', 'I ___ a student and she ___ a teacher', ['am', 'is'], ['are', 'be'], 'I am, she is.'),
        g('Completa', 'They ___ happy', ['are'], ['is', 'am'], 'We, you y they van con are.'),
        b('Nosotros somos estudiantes', 'We are students', ['is', 'student', 'am'], 'Más de uno: students, con s.'),
        a('I am from Ecuador', 'Yo soy de Ecuador', ['estoy', 'en', 'vivo'], 'From indica de dónde vienes.', ['soy de Ecuador']),
        Q('¿Cómo preguntas «¿estás cansado?»?', ['Are you tired?', 'You are tired?', 'Is you tired?', 'Do you tired?'], 'En la pregunta, el verbo pasa adelante.'),
        lw('She is my friend')
      ]]
    ]],
    ['numeros', 'Números, hora y fechas', 'Decir tu edad, la hora y qué día es.', [
      ['Números', '13 a 19 terminan en -teen. 20, 30, 40… terminan en -ty.'],
      ['La edad', 'En inglés no «tienes» años: **eres** de esa edad. I am 15.'],
      ['La hora', "It's three o'clock. It's half past six."],
      ['At, on, in', 'At + hora, on + día, in + mes o año.']
    ], [
      ['Contar y decir la edad', 'learn', [
        T('Del uno al cien', 'Con estas palabras armas todos los demás: twenty + one = twenty-one.', { say: [['one, two, three', 'uno, dos, tres'], ['ten, eleven, twelve', 'diez, once, doce'], ['thirteen, thirty', 'trece, treinta'], ['one hundred', 'cien']] }),
        P([['twelve', '12'], ['twenty', '20'], ['fifteen', '15'], ['fifty', '50'], ['eight', '8']]),
        Q('Escuchas «forty». ¿Qué número es?', ['40', '14', '4', '44'], '-ty son decenas; -teen va del 13 al 19.'),
        b('Yo tengo quince años', 'I am fifteen years old', ['have', 'fifty', 'year'], 'Nunca «I have 15 years»: en inglés eres de una edad.'),
        g('Completa', 'How old ___ you?', ['are'], ['have', 'is', 'do'], 'Es to be: How old are you? I am…'),
        a('My brother is twenty', 'Mi hermano tiene veinte', ['doce', 'años', 'soy'], 'Se puede decir sin «years old».', ['mi hermano tiene veinte años']),
        lw('I am twelve years old')
      ]],
      ['¿Qué hora es?', 'practice', [
        T('La hora', 'Con **past** pasan minutos y con **to** faltan. También puedes leer los números: seven thirty.', { say: [["It's three o'clock", 'Son las tres en punto'], ["It's half past six", 'Son las seis y media'], ["It's a quarter to nine", 'Falta un cuarto para las nueve'], ['The class is at seven thirty', 'La clase es a las siete y treinta']] }),
        Q('Son las 8:30. ¿Cómo lo dices?', ['Half past eight', 'Half to eight', 'Eight past half', 'A quarter past eight'], 'Media hora **después** de las ocho.'),
        P([['Monday', 'lunes'], ['Wednesday', 'miércoles'], ['Friday', 'viernes'], ['Saturday', 'sábado'], ['Sunday', 'domingo']]),
        g('Completa', 'The party is ___ Saturday ___ five', ['on', 'at'], ['in', 'to'], 'On con días y at con horas.'),
        g('Completa', 'My birthday is ___ May', ['in'], ['on', 'at'], 'In con meses, años y estaciones.'),
        b('La clase es a las siete', 'The class is at seven', ['on', 'in', 'are'], 'At para la hora.'),
        lw('What time is it')
      ]]
    ]],
    ['familia', 'Familia y descripciones', 'Hablar de las personas que quieres.', [
      ['De quién es', "Ana's house: la casa de Ana. La 's va en el dueño."],
      ['Posesivos', 'my, your, his, her, our, their.'],
      ['Adjetivos', 'Van **antes** y no cambian: a tall girl, two tall girls.'],
      ['Have got / have', 'She has long hair.']
    ], [
      ['Mi familia', 'learn', [
        T('La familia', 'Escucha y piensa en cada persona de tu familia.', { say: [['my mother and my father', 'mi mamá y mi papá'], ['my sister', 'mi hermana'], ['my grandparents', 'mis abuelos'], ["my uncle's car", 'el carro de mi tío']] }),
        P([['mother', 'mamá'], ['brother', 'hermano'], ['aunt', 'tía'], ['son', 'hijo'], ['grandmother', 'abuela']]),
        g('Completa', "This is Leo and this is ___ sister", ['his'], ['her', 'your', 'he'], 'La hermana de **él**: his. De ella sería her.'),
        b('El carro de Ana es rojo', "Ana's car is red", ['Ana', 'of', 'the'], "En vez de «the car of Ana» se usa 's."),
        a('Our parents work every day', 'Nuestros padres trabajan todos los días', ['parientes', 'mis', 'noche'], 'Parents son papá y mamá. Parientes se dice relatives.'),
        Q('«Tengo dos hermanas» se dice…', ['I have two sisters', 'I am two sisters', 'I has two sisters', 'I have two sister'], 'Have para tener, y sisters con s porque son dos.'),
        lw('She is my sister')
      ]],
      ['¿Cómo es?', 'practice', [
        T('Describir a alguien', 'El adjetivo va **antes** del nombre y nunca lleva s.', { say: [['He is tall and funny', 'Él es alto y divertido'], ['She has long black hair', 'Ella tiene el cabello largo y negro'], ['They have brown eyes', 'Ellos tienen ojos cafés']] }),
        P([['tall', 'alto'], ['short', 'bajo o corto'], ['young', 'joven'], ['funny', 'divertido'], ['kind', 'amable']]),
        Q('¿Cuál está bien?', ['two big dogs', 'two bigs dogs', 'two dogs big', 'two big dog'], 'El adjetivo va primero y sin s.'),
        b('Ella tiene el cabello corto', 'She has short hair', ['have', 'is', 'hairs'], 'Hair no lleva s, aunque tengas mucho.'),
        g('Completa', "He ___ tall and he ___ green eyes", ['is', 'has'], ['have', 'are'], 'Es alto: is. Tiene ojos: has.'),
        a('My grandmother is very kind', 'Mi abuela es muy amable', ['abuelo', 'tía', 'joven'], 'Kind también puede significar «tipo»: what kind of music?'),
        lw('My brother is tall')
      ]]
    ]],
    ['casa', 'La casa y las cosas', 'A, an, the, plurales y dónde está cada cosa.', [
      ['a / an / the', '**A** book, **an** apple (suena a vocal) y **the** para algo que ya sabes cuál es.'],
      ['Plurales', '-s, -es, y los raros: man/men, child/children, foot/feet.'],
      ['this / these', 'Cerca: this (uno), these (varios). Lejos: that, those.'],
      ['Lugar', 'in, on, under, next to, behind.']
    ], [
      ['A, an y the', 'learn', [
        T('Un, una, el, la', 'En inglés no hay masculino ni femenino. **An** se usa si lo que sigue **suena** a vocal: an apple, an hour.', { say: [['a chair', 'una silla'], ['an umbrella', 'un paraguas'], ['the kitchen', 'la cocina'], ['Open the window', 'Abre la ventana']] }),
        P([['kitchen', 'cocina'], ['bedroom', 'dormitorio'], ['bathroom', 'baño'], ['chair', 'silla'], ['window', 'ventana']]),
        g('Completa', 'I have ___ apple and ___ banana', ['an', 'a'], ['the', 'one'], 'Apple suena a vocal: an.'),
        Q('¿Cuál está bien?', ['Two children', 'Two childs', 'Two childrens', 'Two child'], 'Child es irregular: children.'),
        P([['man', 'men'], ['woman', 'women'], ['foot', 'feet'], ['box', 'boxes']], 'Une cada palabra con su plural'),
        a('The bathroom is clean', 'El baño está limpio', ['cocina', 'sucio', 'una'], 'Clean es limpio; dirty es sucio.'),
        lw('Open the window please')
      ]],
      ['¿Dónde están mis llaves?', 'practice', [
        T('Dónde está cada cosa', 'On es **encima y tocando**. In es **adentro**.', { say: [['The keys are on the table', 'Las llaves están sobre la mesa'], ['The cat is under the bed', 'El gato está debajo de la cama'], ['The phone is in my bag', 'El teléfono está en mi bolso'], ['next to the door', 'al lado de la puerta']] }),
        P([['on', 'sobre'], ['under', 'debajo'], ['in', 'dentro'], ['behind', 'detrás'], ['next to', 'al lado de']]),
        b('El gato está debajo de la mesa', 'The cat is under the table', ['on', 'in', 'a'], 'Under = debajo.'),
        g('Completa', '___ book here is new, but ___ books there are old', ['This', 'those'], ['These', 'that'], 'Uno y cerca: this. Varios y lejos: those.'),
        Q('Hay leche en la mesa. ¿Cómo lo dices?', ['There is milk on the table', 'There are milk on the table', 'It has milk on the table', 'Have milk on the table'], 'La leche no se cuenta por unidades, por eso va con is.'),
        a('Where are my keys', 'Dónde están mis llaves', ['es', 'tus', 'mesa'], 'Keys es plural: are.'),
        lw('The phone is on the bed')
      ]]
    ]],
    ['rutina', 'Comida y rutina', 'Hablar de lo que haces todos los días.', [
      ['Presente', 'I eat, you eat, he eat**s**. Con he, she o it se agrega una s.'],
      ['Preguntas', 'Do you like…? / Does she like…?'],
      ['Negar', "I don't like… / She doesn't like…"]
    ], [
      ['En la mesa', 'learn', [
        T('Comida y bebida', 'Escucha, repite e imagina cada cosa mientras la dices.', { say: [['I drink water', 'Bebo agua'], ['I eat bread', 'Como pan'], ['I want a coffee, please', 'Quiero un café, por favor'], ['I like apples', 'Me gustan las manzanas']] }),
        P([['water', 'agua'], ['bread', 'pan'], ['milk', 'leche'], ['apple', 'manzana'], ['breakfast', 'desayuno']]),
        a('I drink milk', 'Yo bebo leche', ['agua', 'como', 'pan'], 'Drink es beber.', ['bebo leche', 'yo tomo leche']),
        b('Quiero un café, por favor', 'I want a coffee please', ['drink', 'water', 'like'], 'Más amable todavía: I would like a coffee.'),
        la('I eat bread and apples', ['drink', 'milk', 'apple']),
        Q('«Me gusta el pan» se dice…', ['I like bread', 'Me like bread', 'I am like bread', 'Bread likes me'], 'En inglés es «yo gusto pan»: el sujeto es I.'),
        lw('I want water')
      ]],
      ['La s de he y she', 'practice', [
        T('Una s que se olvida', 'Con **he**, **she** o **it** el verbo lleva una s al final. Es el error más común de quien habla español.', { say: [['I work', 'Yo trabajo'], ['He works', 'Él trabaja'], ['We live in Quito', 'Vivimos en Quito'], ['She lives in Quito', 'Ella vive en Quito']] }),
        g('Completa', 'She ___ English every day', ['studies'], ['study', 'studys'], 'Study termina en consonante + y: cambia a studies.'),
        Q('¿Cuál está bien escrita?', ['He plays soccer', 'He play soccer', 'He is play soccer', 'He plays soccers'], 'He + verbo con s.'),
        b('Ella siempre bebe café', 'She always drinks coffee', ['drink', 'never', 'coffees'], 'Always va antes del verbo.'),
        g('Pregunta', '___ you like music?', ['Do'], ['Are', 'Does', 'Is'], 'Para preguntar en presente se usa do. Con she sería does.'),
        a('They never eat breakfast', 'Ellos nunca comen desayuno', ['siempre', 'cena', 'comer'], 'Con never el verbo no se niega otra vez.', ['ellos nunca desayunan']),
        lw('He works every day')
      ]]
    ]],
    ['ciudad', 'En la ciudad', 'Preguntar, comprar y ubicarte.', [
      ['Palabras para preguntar', 'What, where, when, who, how much.'],
      ['There is / there are', 'Hay uno / hay varios.'],
      ['Can', 'Can you help me? Pide algo con amabilidad.']
    ], [
      ['¿Dónde está?', 'learn', [
        T('Frases que salvan viajes', 'Apréndelas completas, como una canción.', { say: [['Where is the station?', '¿Dónde está la estación?'], ['Turn left', 'Gira a la izquierda'], ['It is near the park', 'Está cerca del parque'], ['How much is it?', '¿Cuánto cuesta?']] }),
        P([['left', 'izquierda'], ['right', 'derecha'], ['near', 'cerca'], ['street', 'calle'], ['ticket', 'boleto']]),
        b('¿Dónde está la estación?', 'Where is the station', ['are', 'what', 'street'], 'Primero la palabra de pregunta, luego el verbo.'),
        Q('Quieres saber el precio. ¿Qué dices?', ['How much is it?', 'Where is it?', 'What is it?', 'How are you?'], 'How much = cuánto.'),
        la('Turn right on this street', ['left', 'near', 'the']),
        a('My house is near the park', 'Mi casa está cerca del parque', ['lejos', 'calle', 'es'], 'Near es cerca; far es lejos.'),
        lw('One ticket please')
      ]],
      ['Pedir ayuda', 'practice', [
        T('Can: poder', 'Va pegado al verbo, sin «to» y sin s: she can swim. Para preguntar, se adelanta.', { say: [['Can you help me?', '¿Puedes ayudarme?'], ['I can speak English', 'Puedo hablar inglés'], ["I can't see", 'No puedo ver']] }),
        b('¿Puedes ayudarme?', 'Can you help me', ['do', 'I', 'helps'], 'Can va adelante para preguntar.'),
        g('Completa', 'She can ___ the guitar', ['play'], ['plays', 'to play'], 'Después de can, el verbo va sin s y sin to.'),
        g('Completa', 'There ___ two books and there ___ a dog', ['are', 'is'], ['be', 'have'], 'Varios: there are. Uno: there is.'),
        Q('Alguien te dice: «Can you help me?». ¿Qué respondes?', ['Yes, of course', 'Yes, I do', 'I am fine', 'Good night'], 'Of course = por supuesto.'),
        a('Can I have the book please', 'Puedo tener el libro por favor', ['quiero', 'casa', 'ayudar'], 'Es la manera educada de pedir algo.'),
        lw('Where are you')
      ]]
    ]],
    ['ahora', 'Lo que pasa ahora', 'Present continuous, ropa y clima.', [
      ['Ahora mismo', 'Am/is/are + verbo con -ing: I am reading.'],
      ['Siempre o ahora', 'I work (siempre) / I am working (ahora).'],
      ['Sin -ing', 'Like, want, know, need casi nunca lo llevan.']
    ], [
      ['Estoy haciendo', 'learn', [
        T('-ing es -ando', 'Trabajando, comiendo, leyendo: working, eating, reading. No olvides el am, is o are.', { say: [["I'm reading a book", 'Estoy leyendo un libro'], ['She is cooking', 'Ella está cocinando'], ['What are you doing?', '¿Qué estás haciendo?'], ["It's raining", 'Está lloviendo']] }),
        g('Completa', 'They ___ playing soccer now', ['are'], ['is', 'do', 'be'], 'They con are.'),
        b('Estoy estudiando inglés', 'I am studying English', ['study', 'is', 'studies'], 'Sin am quedaría incompleto.'),
        Q('Alguien toca la puerta mientras cocinas. ¿Qué dices?', ["I'm cooking!", 'I cook!', 'I cooked!', 'I cooking!'], 'Está pasando en este momento.'),
        g('Siempre o ahora', 'I usually ___ coffee, but today I am ___ tea', ['drink', 'drinking'], ['drinks', 'drank'], 'Usually: costumbre. Today: excepción de ahora.'),
        a('The baby is sleeping', 'El bebé está durmiendo', ['duerme', 'niña', 'comiendo'], 'Sleep: dormir.'),
        lw('What are you doing')
      ]],
      ['Ropa y clima', 'practice', [
        T('¿Qué llevas puesto?', 'Wear es llevar puesto. Pants y shoes siempre van en plural.', { say: [["I'm wearing a jacket", 'Llevo una chaqueta'], ['She is wearing blue shoes', 'Ella lleva zapatos azules'], ["It's cold and windy", 'Hace frío y viento'], ["It's sunny today", 'Hoy hace sol']] }),
        P([['shirt', 'camisa'], ['shoes', 'zapatos'], ['dress', 'vestido'], ['hat', 'sombrero'], ['pants', 'pantalón']]),
        P([['hot', 'caliente'], ['cold', 'frío'], ['rain', 'lluvia'], ['sunny', 'soleado']]),
        b('Hoy hace frío', 'It is cold today', ['makes', 'has', 'the'], 'El clima va con it is, nunca con make.', ['Today it is cold']),
        Q('Llueve. ¿Qué te dicen?', ['Take an umbrella', 'Take a hat of sun', 'It makes rain', 'Open the rain'], 'Umbrella es paraguas.'),
        a('He is wearing a white shirt', 'Él lleva una camisa blanca', ['negra', 'zapatos', 'ella'], 'Wear: llevar puesto.', ['él lleva puesta una camisa blanca']),
        lw('It is raining')
      ]]
    ]],
    ['comprar', 'Tienda y restaurante', 'Pedir, pagar y hablar de cantidades.', [
      ['Se cuenta o no', 'Apples se cuentan; water, rice y money, no.'],
      ['some / any', 'Some en frases afirmativas; any en preguntas y negaciones.'],
      ['many / much', 'Many con lo que se cuenta y much con lo que no.'],
      ['Amable', "I'd like… suena mejor que I want…"]
    ], [
      ['En el restaurante', 'learn', [
        T('Pedir con amabilidad', "**I'd like** es «quisiera». Con eso y please ya suenas educado.", { say: [["I'd like the chicken, please", 'Quisiera el pollo, por favor'], ['Can I see the menu?', '¿Puedo ver el menú?'], ['The bill, please', 'La cuenta, por favor'], ['Anything else?', '¿Algo más?']] }),
        P([['chicken', 'pollo'], ['rice', 'arroz'], ['fish', 'pescado'], ['soup', 'sopa'], ['bill', 'cuenta']]),
        b('Quisiera una sopa, por favor', 'I would like a soup please', ['want', 'likes', 'an'], "La forma corta es I'd like."),
        Q('El mesero pregunta: «Anything else?». No quieres más. ¿Qué dices?', ['No, thank you', 'Yes, I am', 'I am fine, and you?', 'You are welcome'], 'Pregunta si quieres algo más.'),
        O('Ordena la conversación', ['Good evening. A table for two?', 'Yes, please. Can I see the menu?', 'Of course. What would you like?', "I'd like the fish, please.", 'The bill, please.'], 'De la mesa a la cuenta.'),
        a('The food is delicious', 'La comida está deliciosa', ['bebida', 'fría', 'cuenta'], 'Un buen cumplido para quien cocinó.'),
        lw('Can I see the menu')
      ]],
      ['Cantidades y precios', 'practice', [
        T('¿Se puede contar?', 'Uno, dos, tres huevos: se cuentan → many eggs. Uno, dos, tres «aguas»: no → much water.', { say: [['How many eggs?', '¿Cuántos huevos?'], ['How much water?', '¿Cuánta agua?'], ['There is some bread', 'Hay algo de pan'], ["There isn't any milk", 'No hay leche']] }),
        g('Completa', 'How ___ apples do you want?', ['many'], ['much', 'any'], 'Las manzanas se cuentan.'),
        g('Completa', "There ___ any sugar, but there is ___ honey", ["isn't", 'some'], ['many', "aren't"], 'Negativo con any, afirmativo con some.'),
        Q('Te gusta una chaqueta y quieres probártela. ¿Qué dices?', ['Can I try it on?', 'Can I eat it?', 'Can I prove it?', 'Can I take off it?'], 'Try on = probarse ropa.'),
        b('Es demasiado caro', 'It is too expensive', ['very', 'cheap', 'much'], 'Too: demasiado. Cheap: barato.'),
        P([['expensive', 'caro'], ['cheap', 'barato'], ['size', 'talla'], ['money', 'dinero'], ['store', 'tienda']]),
        lw('How much is this jacket')
      ]]
    ]],
    ['comparar', 'Comparar', 'Más alto, el mejor y tan bueno como.', [
      ['Cortos', 'tall, taller, the tallest.'],
      ['Largos', 'expensive, more expensive, the most expensive.'],
      ['Raros', 'good, better, the best / bad, worse, the worst.']
    ], [
      ['Más que', 'learn', [
        T('-er o more', 'Palabra corta: agrega **-er**. Palabra larga: pon **more** adelante. Después va **than**.', { say: [['Leo is taller than Ana', 'Leo es más alto que Ana'], ['This phone is more expensive', 'Este teléfono es más caro'], ['My house is smaller than yours', 'Mi casa es más pequeña que la tuya']] }),
        P([['tall', 'taller'], ['easy', 'easier'], ['good', 'better'], ['bad', 'worse'], ['big', 'bigger']], 'Une cada adjetivo con su comparativo'),
        g('Completa', 'My bag is ___ than your bag', ['bigger'], ['big', 'more big', 'biggest'], 'Big es corto: dobla la g y agrega -er.'),
        b('El inglés es más fácil que el chino', 'English is easier than Chinese', ['more', 'that', 'easy'], 'Easy cambia la y por i.'),
        Q('¿Cuál está bien?', ['This book is more interesting', 'This book is interestinger', 'This book is more interestinger', 'This book is most interesting than'], 'Interesting es larga: more.'),
        a('Today is better than yesterday', 'Hoy es mejor que ayer', ['peor', 'mañana', 'bueno'], 'Better es irregular.'),
        lw('She is taller than me')
      ]],
      ['El mejor de todos', 'practice', [
        T('El más…', 'Con **the** + -est, o **the most** si la palabra es larga.', { say: [['the tallest boy in the class', 'el niño más alto de la clase'], ['the most beautiful city', 'la ciudad más hermosa'], ['the best day of my life', 'el mejor día de mi vida'], ['as fast as you', 'tan rápido como tú']] }),
        g('Completa', 'This is ___ best pizza in the city', ['the'], ['a', 'more', 'most'], 'El superlativo lleva the.'),
        b('Ella es la más joven de la familia', 'She is the youngest in the family', ['younger', 'most', 'of'], 'Young, younger, youngest.'),
        g('Igual que', 'I am as tall ___ my father', ['as'], ['than', 'like', 'that'], 'As… as: tan… como.'),
        Q('«La peor película» se dice…', ['the worst movie', 'the baddest movie', 'the worse movie', 'the most bad movie'], 'Bad, worse, the worst.'),
        P([['the oldest', 'el más viejo'], ['the cheapest', 'el más barato'], ['the most difficult', 'el más difícil'], ['the fastest', 'el más rápido']]),
        lw('You are the best')
      ]]
    ]],
    ['tiempos', 'Ayer y mañana', 'Pasado y futuro sin enredos.', [
      ['Pasado regular', 'Agrega -ed: work, worked.'],
      ['Pasado irregular', 'Se aprenden: go, went; see, saw; eat, ate; have, had.'],
      ['Preguntar en pasado', 'Did you see…? El verbo vuelve a su forma normal.'],
      ['Futuro', 'Will para decisiones y promesas; going to para planes.']
    ], [
      ['Ayer', 'learn', [
        T('Los irregulares más usados', 'Con unos pocos verbos cuentas casi cualquier historia. Dilos en pareja: go, went.', { say: [['I went to the station', 'Fui a la estación'], ['I saw a movie', 'Vi una película'], ['We ate bread', 'Comimos pan'], ['She had a dog', 'Ella tenía un perro']] }),
        P([['go', 'went'], ['see', 'saw'], ['eat', 'ate'], ['have', 'had'], ['work', 'worked']], 'Une cada verbo con su pasado'),
        g('Completa', 'Yesterday I ___ a movie', ['saw'], ['see', 'seed', 'sees'], 'See es irregular: saw.'),
        b('Ayer fui a tu casa', 'Yesterday I went to your house', ['go', 'my', 'goed'], 'Goed no existe: el pasado de go es went.', ['I went to your house yesterday']),
        Q('¿Cuál pregunta está bien?', ['Did you see the movie?', 'Did you saw the movie?', 'Do you saw the movie?', 'You did see the movie?'], 'Did ya marca el pasado, así que el verbo vuelve a su forma normal.'),
        la('We ate pizza last night', ['eat', 'yesterday', 'had']),
        lw('I went home')
      ]],
      ['Mañana', 'practice', [
        T('Planes y promesas', 'Usa **going to** para planes que ya tienes y **will** para lo que decides en el momento o prometes.', { say: [['I am going to travel next week', 'Voy a viajar la próxima semana'], ['I will help you', 'Te ayudaré'], ['See you tomorrow', 'Nos vemos mañana']] }),
        g('Un plan', 'I am ___ to study tomorrow', ['going'], ['go', 'will'], 'Am/is/are + going to + verbo.'),
        b('Te ayudaré mañana', 'I will help you tomorrow', ['going', 'helps', 'yesterday'], 'Una promesa: will.'),
        a('We are going to travel next week', 'Nosotros vamos a viajar la próxima semana', ['viajamos', 'ayer', 'fuimos'], 'Un plan ya decidido.', ['vamos a viajar la próxima semana']),
        Q('Suena el teléfono y decides contestar. ¿Qué dices?', ["I'll answer it", "I'm going to answer it yesterday", 'I answered it', 'I answering it'], 'Decisión del momento: will.'),
        P([['yesterday', 'ayer'], ['tomorrow', 'mañana'], ['last night', 'anoche'], ['next week', 'la próxima semana']]),
        lw('See you tomorrow')
      ]]
    ]],
    ['historias', 'Contar historias', 'Was, were, y lo que estabas haciendo cuando…', [
      ['Was / were', 'I, he, she, it was. You, we, they were.'],
      ['Estaba haciendo', 'I was sleeping when you called.'],
      ['Ordenar', 'First, then, after that, finally.'],
      ['Used to', 'I used to play: antes jugaba, ya no.']
    ], [
      ['Estaba y era', 'learn', [
        T('El pasado de to be', 'Am e is se vuelven **was**. Are se vuelve **were**.', { say: [['I was at home', 'Yo estaba en casa'], ['We were tired', 'Estábamos cansados'], ['Where were you?', '¿Dónde estabas?'], ["It wasn't easy", 'No fue fácil']] }),
        g('Completa', 'I ___ happy and they ___ happy too', ['was', 'were'], ['are', 'did'], 'I was, they were.'),
        P([['buy', 'bought'], ['take', 'took'], ['come', 'came'], ['say', 'said'], ['know', 'knew'], ['make', 'made']], 'Más irregulares: une cada verbo con su pasado'),
        b('¿Dónde estabas anoche?', 'Where were you last night', ['was', 'did', 'yesterday'], 'You va con were.'),
        Q('¿Cuál está bien?', ["I didn't buy it", "I didn't bought it", "I not bought it", "I don't bought it"], "Didn't ya marca el pasado: el verbo vuelve a buy."),
        a('He said the truth', 'Él dijo la verdad', ['dice', 'mentira', 'ella'], 'Say es irregular: said.'),
        lw('We were at school')
      ]],
      ['Mientras tanto', 'practice', [
        T('Una acción larga y otra que la corta', 'Lo largo va con **was/were + -ing**. Lo que lo interrumpe, en pasado simple.', { say: [['I was sleeping when the phone rang', 'Dormía cuando sonó el teléfono'], ['She was walking home', 'Ella caminaba a casa'], ['I used to live here', 'Antes yo vivía aquí']] }),
        g('Completa', 'I was ___ dinner when you ___', ['cooking', 'called'], ['cook', 'calling'], 'Cocinaba (largo) y llamaste (corto).'),
        O('Ordena la historia', ['First, I woke up late.', 'Then, I missed the bus.', 'After that, I walked in the rain.', 'Finally, I got to school.'], 'First, then, after that, finally.'),
        b('Antes yo jugaba fútbol', 'I used to play soccer', ['played', 'use', 'playing'], 'Used to: algo que hacías y ya no.'),
        Q('«Mientras ella leía, yo cocinaba»', ['While she was reading, I was cooking', 'While she read, I am cooking', 'When she reads, I cooking', 'While she reading, I cook'], 'Dos acciones largas a la vez.'),
        a('It was raining when we arrived', 'Estaba lloviendo cuando llegamos', ['salimos', 'llueve', 'nevando'], 'Arrive: llegar.', ['llovía cuando llegamos']),
        lw('I was sleeping when you called')
      ]]
    ]],
    ['salud', 'Salud y consejos', 'Decir qué te duele y dar un buen consejo.', [
      ['Should', 'Consejo: You should rest.'],
      ['Must / have to', 'Obligación: I have to study.'],
      ["Mustn't / don't have to", "¡No es lo mismo! Mustn't: prohibido. Don't have to: no es necesario."]
    ], [
      ['Me duele', 'learn', [
        T('En el doctor', 'Casi todo se dice con **have** o con **hurts**.', { say: [['I have a headache', 'Me duele la cabeza'], ['My foot hurts', 'Me duele el pie'], ['I feel sick', 'Me siento mal'], ['You should see a doctor', 'Deberías ver a un doctor']] }),
        P([['head', 'cabeza'], ['hand', 'mano'], ['stomach', 'estómago'], ['leg', 'pierna'], ['back', 'espalda']]),
        b('Me duele la cabeza', 'I have a headache', ['me', 'hurts', 'the'], 'Headache = dolor de cabeza.', ['My head hurts']),
        g('Un consejo', 'You look tired. You ___ rest', ['should'], ['are', 'have', 'to'], 'Should + verbo, sin to.'),
        Q('Tu amigo tiene fiebre. ¿Qué le aconsejas?', ['You should stay in bed', 'You should to run', 'You shoulds rest', 'You must a doctor'], 'Should no cambia ni lleva to.'),
        a('Drink water and get some rest', 'Bebe agua y descansa un poco', ['come', 'leche', 'mucho'], 'Rest: descansar.'),
        lw('I feel sick today')
      ]],
      ['Reglas y emergencias', 'practice', [
        T('Tengo que, no debo, no hace falta', "Mira la diferencia: **you mustn't** está prohibido, **you don't have to** es que no hace falta.", { say: [['I have to study', 'Tengo que estudiar'], ["You mustn't smoke here", 'No debes fumar aquí'], ["You don't have to pay", 'No tienes que pagar'], ['Call an ambulance!', '¡Llama a una ambulancia!']] }),
        Q("«You don't have to come» significa…", ['No hace falta que vengas', 'Está prohibido venir', 'Tienes que venir', 'No puedes venir'], 'Puedes venir si quieres.'),
        b('Tengo que trabajar mañana', 'I have to work tomorrow', ['must', 'has', 'yesterday'], 'Have to: una obligación.'),
        g('Completa', 'She ___ to wear a uniform', ['has'], ['have', 'must', 'should'], 'Con she, have se vuelve has.'),
        P([['Help!', '¡Ayuda!'], ['Be careful', 'Ten cuidado'], ['I am lost', 'Estoy perdido'], ['Call the police', 'Llama a la policía']]),
        a('You must wear a seat belt', 'Debes usar el cinturón de seguridad', ['casco', 'puedes', 'nunca'], 'Seat belt: cinturón del carro.'),
        lw('Be careful')
      ]]
    ]],
    ['experiencias', 'Experiencias', 'Lo que has hecho en la vida: present perfect.', [
      ['Cómo se forma', 'Have/has + participio: I have seen, she has gone.'],
      ['Cuándo', 'Importa la experiencia, no la fecha.'],
      ['Con fecha', 'Si dices cuándo, usa pasado simple: I saw it yesterday.'],
      ['Palabras', 'ever, never, already, yet, just, for, since.']
    ], [
      ['¿Alguna vez has…?', 'learn', [
        T('He visto, has ido', 'Si no dices **cuándo**, usa have + participio.', { say: [['Have you ever been to Peru?', '¿Alguna vez has estado en Perú?'], ['I have never seen snow', 'Nunca he visto nieve'], ['She has already eaten', 'Ella ya comió'], ["I haven't finished yet", 'Todavía no termino']] }),
        P([['go', 'gone'], ['see', 'seen'], ['eat', 'eaten'], ['do', 'done'], ['write', 'written']], 'Une cada verbo con su participio'),
        g('Completa', '___ you ever ___ sushi?', ['Have', 'eaten'], ['Did', 'ate', 'eat'], 'Have + ever + participio.'),
        b('Nunca he visto esa película', 'I have never seen that movie', ['saw', 'ever', 'has'], 'Never va en medio.'),
        Q('¿Cuál está bien?', ['I saw him yesterday', 'I have seen him yesterday', 'I have saw him yesterday', 'I seen him yesterday'], 'Dices cuándo: pasado simple.'),
        a('We have already finished', 'Ya hemos terminado', ['todavía', 'nunca', 'empezado'], 'Already: ya.', ['nosotros ya hemos terminado', 'ya terminamos']),
        lw('I have never been there')
      ]],
      ['Desde y durante', 'practice', [
        T('For y since', '**For** + cuánto tiempo. **Since** + desde cuándo.', { say: [['I have lived here for ten years', 'Vivo aquí desde hace diez años'], ['since 2020', 'desde 2020'], ['We have been friends since school', 'Somos amigos desde la escuela']] }),
        g('Completa', 'I have known her ___ two years', ['for'], ['since', 'from', 'in'], 'Dos años: una cantidad de tiempo.'),
        g('Completa', 'He has worked here ___ 2019', ['since'], ['for', 'from', 'at'], '2019: un punto de inicio.'),
        Q('«Vivo aquí desde hace cinco años»', ['I have lived here for five years', 'I live here since five years', 'I am living here five years', 'I lived here for five years ago'], 'Empezó antes y sigue: have lived.'),
        b('Acabo de llegar', 'I have just arrived', ['finish', 'of', 'arrive'], 'Just: algo que pasó hace un instante.'),
        P([['already', 'ya'], ['yet', 'todavía (al final)'], ['just', 'hace un instante'], ['ever', 'alguna vez']]),
        lw('We have been friends for years')
      ]]
    ]],
    ['trabajo', 'Trabajo y estudios', 'Entrevistas, correos y profesiones.', [
      ['Profesión', 'Lleva a/an: She is **a** nurse.'],
      ['Entrevista', "I'm good at… / I have experience in…"],
      ['Correo', 'Dear…, I am writing to…, Best regards,']
    ], [
      ['¿A qué te dedicas?', 'learn', [
        T('Profesiones', 'No olvides el a o an: **I am an engineer**.', { say: [['What do you do?', '¿A qué te dedicas?'], ['I am a nurse', 'Soy enfermera'], ['He works for a bank', 'Trabaja para un banco'], ["I'm looking for a job", 'Estoy buscando trabajo']] }),
        P([['nurse', 'enfermera'], ['lawyer', 'abogado'], ['engineer', 'ingeniero'], ['driver', 'conductor'], ['cook', 'cocinero']]),
        Q('Te preguntan «What do you do?». ¿Qué quieren saber?', ['A qué te dedicas', 'Qué haces ahora mismo', 'Cómo estás', 'Qué te gusta'], 'Para «ahora mismo» sería What are you doing?'),
        b('Ella es ingeniera', 'She is an engineer', ['a', 'the', 'works'], 'Engineer suena a vocal: an.'),
        g('Soy bueno en…', 'I am good ___ solving problems', ['at'], ['in', 'for', 'on'], 'Good at + verbo con -ing.'),
        a('He is looking for a job', 'Él está buscando un trabajo', ['mirando', 'casa', 'tiene'], 'Look for: buscar. Look at: mirar.', ['él busca un trabajo', 'él está buscando trabajo']),
        lw('What do you do')
      ]],
      ['Entrevista y correo', 'practice', [
        T('Frases para una entrevista', 'Prepáralas con tus propios datos y dilas en voz alta.', { say: [['I have two years of experience', 'Tengo dos años de experiencia'], ['I learn quickly', 'Aprendo rápido'], ['I would like to work here because…', 'Me gustaría trabajar aquí porque…']] }),
        Q('«Tell me about yourself». ¿Qué respondes?', ['Un resumen corto de tus estudios y lo que sabes hacer', 'Tu dirección completa', 'Toda tu infancia', 'I am fine, thank you'], 'Es casi siempre la primera pregunta.'),
        O('Ordena el correo', ['Dear Ms. Smith,', 'I am writing to apply for the job.', 'I have experience in sales.', 'I look forward to hearing from you.', 'Best regards, Ana'], 'Saludo, motivo, por qué tú, cierre y firma.'),
        g('Completa', 'I look forward to ___ from you', ['hearing'], ['hear', 'heard'], 'Aquí to va seguido de -ing. Apréndela completa.'),
        P([['skills', 'habilidades'], ['boss', 'jefe'], ['meeting', 'reunión'], ['salary', 'sueldo'], ['schedule', 'horario']]),
        b('Aprendo muy rápido', 'I learn very quickly', ['quick', 'learns', 'much'], 'Quick es rápido; quickly, rápidamente.'),
        lw('I have two years of experience')
      ]]
    ]],
    ['opinar', 'Opinar y condicionar', 'Decir lo que piensas y qué pasaría si…', [
      ['Conectores', 'because, but, so, although, however.'],
      ['Real', 'If it rains, I will stay home.'],
      ['Imaginario', 'If I had money, I would travel.'],
      ['Who, which, that', 'The girl **who** sings, the book **that** I read.']
    ], [
      ['En mi opinión', 'learn', [
        T('Dar tu opinión', 'Di lo que piensas y agrega **because**: una razón vale más que un adjetivo.', { say: [['I think it is a good idea', 'Creo que es una buena idea'], ['I agree with you', 'Estoy de acuerdo contigo'], ["I don't think so", 'No creo'], ['It depends', 'Depende']] }),
        P([['because', 'porque'], ['but', 'pero'], ['so', 'así que'], ['although', 'aunque'], ['however', 'sin embargo']]),
        g('Completa', "I was tired, ___ I went to bed", ['so'], ['but', 'because', 'although'], 'Una consecuencia: so.'),
        Q('«Estoy de acuerdo» se dice…', ['I agree', 'I am agree', 'I am agreed', 'I do agree with'], 'Agree ya es el verbo: no lleva am.'),
        b('Creo que tienes razón', 'I think you are right', ['have', 'reason', 'is'], 'Tener razón es **to be** right.', ['I think that you are right']),
        g('Une las ideas', 'The man ___ lives here is a doctor', ['who'], ['which', 'what', 'where'], 'Who para personas y which para cosas.'),
        lw('I agree with you')
      ]],
      ['¿Qué pasaría si…?', 'practice', [
        T('Posible o imaginario', 'Si puede pasar: **if + presente, will**. Si lo imaginas: **if + pasado, would**.', { say: [['If it rains, I will stay home', 'Si llueve, me quedaré en casa'], ['If I had time, I would help you', 'Si tuviera tiempo, te ayudaría'], ['If I were you, I would study', 'Si yo fuera tú, estudiaría']] }),
        g('Posible', 'If you study, you ___ pass the exam', ['will'], ['would', 'did', 'are'], 'If + presente, will + verbo.'),
        g('Imaginario', 'If I ___ rich, I ___ travel the world', ['were', 'would'], ['am', 'will'], 'If + pasado, would + verbo.'),
        Q('¿Cuál está bien?', ['If it rains, I will stay home', 'If it will rain, I stay home', 'If it rains, I would stayed home', 'If rains, I will stay home'], 'Después de if no se pone will, y hace falta it.'),
        b('Si tuviera dinero, compraría una casa', 'If I had money I would buy a house', ['have', 'will', 'bought'], 'If + pasado, would + verbo.', ['I would buy a house if I had money']),
        a('What would you do', 'Qué harías tú', ['haces', 'hiciste', 'cómo'], 'Would convierte el verbo en «-ría».', ['qué harías']),
        lw('If it rains I will stay home')
      ]]
    ]]
  ]
});
