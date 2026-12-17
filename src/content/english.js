import { B, G, P, Q, T, W, build } from './kit.js';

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
    'can': ['poder o saber hacer algo', 'I can swim.'], 'help': ['ayudar, ayuda', 'Can you help me?'], 'homework': ['tarea', 'I have homework.']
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
    ]]
  ]
});
