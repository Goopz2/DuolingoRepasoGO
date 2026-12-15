const caseAI = `En ECOTEC se quiere estudiar si las horas de uso diario de IA generativa se relacionan con el puntaje de pensamiento crítico en estudiantes de primer semestre durante 2026. La población total es de 1.200 estudiantes.`;
const caseStress = `Una facultad aplica un programa de pausas activas a dos cursos ya formados y compara su nivel de estrés antes y después. Los estudiantes no fueron asignados al azar.`;
const caseExperience = `Una investigadora quiere comprender cómo viven los estudiantes de primer semestre la ansiedad durante las exposiciones orales. Realizará entrevistas semiestructuradas y analizará los significados que aparecen en sus relatos.`;

const s = (id, q, options, answer, explanation, extra={}) => ({id,type:'select',q,options,answer,explanation,...extra});
const t = (id,title,body,bullets=[],tag='IDEA CLAVE') => ({id,type:'teach',title,body,bullets,tag});
const w = (id,title,scenario,solution,why) => ({id,type:'worked',title,scenario,solution,why});
const sh = (id,prompt,model,checklist=[],hint='') => ({id,type:'short',prompt,model,checklist,hint});
const ex = (id,title,scenario,fields) => ({id,type:'extract',title,scenario,fields});
const ma = (id,title,pairs) => ({id,type:'match',title,pairs});
const num = (id,title,prompt,answer,tolerance=0.5,explanation='',formula='') => ({id,type:'number',title,prompt,answer,tolerance,explanation,formula});

export const methodologyStudy = {
  fundamentos: {
    learn: [
      t('f-l-1','Investigar no es “buscar información”','La investigación científica sigue un proceso sistemático, empírico, crítico y verificable. La clave es que formula un problema, recoge evidencia con método y llega a conclusiones justificadas.',[
        'Exploratorio: familiarizarse con un tema poco estudiado.',
        'Descriptivo: caracterizar cómo es un fenómeno.',
        'Correlacional: estudiar si dos variables se relacionan.',
        'Explicativo: estudiar causas o efectos.'
      ]),
      w('f-l-2','Ejemplo resuelto','“¿Se relacionan las horas de sueño con el promedio académico de estudiantes universitarios?”',['No busca describir una sola variable.','Compara/relaciona dos variables: horas de sueño y promedio académico.','Por eso su alcance principal es correlacional.'],'Primero identifica qué verbo lógico exige la pregunta: explorar, describir, relacionar o explicar.'),
      s('f-l-3','¿Qué alcance corresponde?',['Exploratorio','Descriptivo','Correlacional','Explicativo'],2,'Busca una relación entre dos variables.'),
      sh('f-l-4','Sin mirar arriba: explica en una frase la diferencia entre descriptivo y correlacional.','Descriptivo caracteriza una o más variables; correlacional estudia si dos o más variables están asociadas.',['Menciona “caracterizar/describir” para descriptivo.','Menciona “relación/asociación” para correlacional.'])
    ],
    practice: [
      s('f-p-1','“¿Qué porcentaje de estudiantes usa IA cada día?” es principalmente…',['Exploratorio','Descriptivo','Correlacional','Explicativo'],1,'La pregunta busca cuantificar/caracterizar una frecuencia.'),
      s('f-p-2','“¿El uso de IA predice el pensamiento crítico?” se acerca más a…',['Descriptivo','Correlacional','Documental','Interpretativo'],1,'Relaciona variables y busca capacidad predictiva.'),
      sh('f-p-3','Escribe una pregunta correlacional usando las variables “horas de estudio” y “nota final”.','¿Qué relación existe entre las horas de estudio y la nota final en [población/contexto/período]?',['Incluye las dos variables.','Incluye relación/asociación.','Delimita una población o contexto.'])
    ],
    case: [
      ex('f-c-1','Caso corto: identifica el tipo de estudio',caseAI,[
        ['Alcance principal','Correlacional'],
        ['Variable 1','Horas de uso diario de IA generativa'],
        ['Variable 2','Puntaje de pensamiento crítico']
      ]),
      s('f-c-2','¿Por qué NO es explicativo por sí solo?',['Porque no usa una encuesta','Porque relacionar variables no demuestra causalidad','Porque la población es grande','Porque tiene dos variables'],1,'Una relación estadística no basta para afirmar causa-efecto.')
    ]
  },
  problema: {
    learn: [
      t('p-l-1','Pregunta y objetivo deben decir lo mismo con distinta forma','La pregunta expresa qué quieres saber. El objetivo general expresa qué harás para responderla. Deben compartir variables, población/contexto y alcance.',[
        'Pregunta: forma interrogativa.',
        'Objetivo general: un verbo en infinitivo.',
        'Objetivos específicos: 3–5 pasos que, sumados, cumplen el general.'
      ]),
      w('p-l-2','Ejemplo resuelto',caseAI,[
        'Pregunta: ¿Qué relación existe entre las horas de uso diario de IA generativa y el puntaje de pensamiento crítico en estudiantes de primer semestre de ECOTEC durante 2026?',
        'Objetivo general: Determinar la relación entre las horas de uso diario de IA generativa y el puntaje de pensamiento crítico en estudiantes de primer semestre de ECOTEC durante 2026.',
        'Específicos: describir uso de IA → medir pensamiento crítico → analizar la relación.'
      ],'La pregunta y el objetivo cambian de forma, no de contenido.'),
      ex('p-l-3','Ahora constrúyelo tú',`En una universidad se quiere estudiar la relación entre horas de sueño y promedio académico en estudiantes de primer semestre durante 2026.`,[
        ['Pregunta general','¿Qué relación existe entre las horas de sueño y el promedio académico en estudiantes de primer semestre durante 2026?'],
        ['Objetivo general','Determinar la relación entre las horas de sueño y el promedio académico en estudiantes de primer semestre durante 2026.'],
        ['Objetivo específico 1','Describir las horas de sueño de los estudiantes.'],
        ['Objetivo específico 2','Caracterizar o medir el promedio académico de los estudiantes.'],
        ['Objetivo específico 3','Analizar la relación entre las horas de sueño y el promedio académico.']
      ])
    ],
    practice: [
      s('p-p-1','¿Cuál objetivo general es coherente con una pregunta correlacional?',['Describir únicamente el uso de redes','Determinar la relación entre uso de redes y rendimiento académico','Explicar por qué todos usan redes','Diseñar una aplicación educativa'],1,'El verbo y el contenido deben corresponder al alcance correlacional.'),
      ma('p-p-2','Relaciona cada elemento con su función',[
        ['Pregunta general','Qué quiero saber'],['Objetivo general','Qué haré para responder'],['Objetivos específicos','Pasos que suman el objetivo general']
      ]),
      sh('p-p-3','¿Qué “prueba” rápida usarías para saber si tus objetivos específicos están bien construidos?','La prueba de la suma: si cumplo todos los objetivos específicos, debo haber cumplido el objetivo general.',['Menciona que los específicos “suman” o garantizan el general.'])
    ],
    case: [
      ex('p-c-1','Caso de examen: arma la columna vertebral',`Se desea estudiar si el tiempo diario en TikTok se relaciona con la calidad del sueño en estudiantes de 18 a 22 años de una universidad de Guayaquil durante 2026.`,[
        ['Pregunta general','¿Qué relación existe entre el tiempo diario en TikTok y la calidad del sueño en estudiantes de 18 a 22 años de una universidad de Guayaquil durante 2026?'],
        ['Objetivo general','Determinar la relación entre el tiempo diario en TikTok y la calidad del sueño en estudiantes de 18 a 22 años de una universidad de Guayaquil durante 2026.'],
        ['Específico 1','Describir el tiempo diario de uso de TikTok.'],
        ['Específico 2','Medir o caracterizar la calidad del sueño.'],
        ['Específico 3','Analizar la relación entre ambas variables.']
      ])
    ]
  },
  justificacion: {
    learn: [
      t('h-l-1','H1, H0, VI y VD','En una investigación cuantitativa, H1 expresa la relación o diferencia esperada y H0 niega esa relación/diferencia. Las variables deben poder observarse o medirse.',[
        'H1: existe relación/diferencia/efecto.',
        'H0: no existe relación/diferencia.',
        'VI: variable independiente o predictora.',
        'VD: variable dependiente o resultado.'
      ]),
      w('h-l-2','Ejemplo resuelto',caseAI,[
        'VI: horas de uso diario de IA generativa.',
        'VD: puntaje de pensamiento crítico.',
        'H1: Existe relación entre las horas de uso diario de IA generativa y el puntaje de pensamiento crítico.',
        'H0: No existe relación entre las horas de uso diario de IA generativa y el puntaje de pensamiento crítico.'
      ],'H0 no es “lo contrario que me gustaría”; es una afirmación de ausencia de relación/diferencia.'),
      ex('h-l-3','Extrae hipótesis y variables',`Se estudia si las horas semanales de actividad física se relacionan con el nivel de estrés académico en universitarios.`,[
        ['VI','Horas semanales de actividad física'],['VD','Nivel de estrés académico'],['H1','Existe relación entre las horas semanales de actividad física y el nivel de estrés académico.'],['H0','No existe relación entre las horas semanales de actividad física y el nivel de estrés académico.']
      ])
    ],
    practice: [
      ma('h-p-1','Clasifica',[["H1","Existe relación entre VI y VD"],["H0","No existe relación entre VI y VD"],["VI","Predictora/independiente"],["VD","Resultado/dependiente"]]),
      s('h-p-2','“No existe diferencia en satisfacción entre turno diurno y nocturno” es…',['H1','H0','Objetivo específico','Paradigma'],1,'La frase niega una diferencia: es una hipótesis nula.'),
      sh('h-p-3','Redacta una H0 para “uso de redes” y “rendimiento académico”.','No existe relación entre el uso de redes sociales y el rendimiento académico en [población/contexto].',['Incluye “no existe relación”.','Incluye las dos variables.'])
    ],
    case: [
      ex('h-c-1','Caso integrado',`Un investigador quiere comprobar si un taller de técnicas de estudio mejora la nota final. Compara un grupo que recibe el taller con otro que no lo recibe.`,[
        ['VI','Participación en el taller / condición de intervención'],['VD','Nota final'],['H1','El taller produce/mejora la nota final o existen diferencias entre grupos.'],['H0','El taller no produce diferencias en la nota final / no existen diferencias entre grupos.']
      ])
    ]
  },
  operacionalizacion: {
    learn: [
      t('o-l-1','El puente de lo abstracto a lo medible','Operacionalizar es convertir una variable abstracta en algo que realmente puedas observar y medir.',[
        'Variable → concepto general.',
        'Dimensión → faceta de la variable.',
        'Indicador → evidencia observable.',
        'Escala/ítem → cómo se registra.',
        'Instrumento → con qué se recoge.'
      ]),
      w('o-l-2','Ejemplo resuelto','Variable: autoestima',['Dimensión: autoestima positiva.','Indicador: sentimiento de valor personal.','Escala/ítem: Likert 1–4.','Instrumento: Escala de Autoestima de Rosenberg.'],'Un indicador debe poder observarse o registrarse; no debe ser otro concepto igual de abstracto.'),
      ma('o-l-3','Ordena mentalmente la cadena',[["Variable","Concepto a estudiar"],["Dimensión","Faceta del concepto"],["Indicador","Dato/comportamiento observable"],["Escala/ítem","Cómo se mide"],["Instrumento","Herramienta de recolección"]])
    ],
    practice: [
      s('o-p-1','“Horas de desplazamiento sin interacción” dentro de uso de Instagram funciona como…',['Variable completa','Dimensión','Indicador','Paradigma'],2,'Es un dato observable que evidencia una dimensión del uso.'),
      ex('o-p-2','Mini operacionalización',`Variable: estrés académico. Imagina que usarás una escala Likert validada.`,[
        ['Dimensión posible','Síntomas emocionales / demandas académicas / afrontamiento (una opción coherente).'],
        ['Indicador posible','Frecuencia de sensación de sobrecarga, preocupación o tensión ante tareas/exámenes.'],
        ['Escala','Likert, según el instrumento elegido.'],
        ['Instrumento','Escala o cuestionario validado de estrés académico.']
      ])
    ],
    case: [
      ex('o-c-1','Caso: de variable a instrumento',caseAI,[
        ['Variable','Horas de uso diario de IA generativa'],['Indicador','Número de horas/minutos de uso por día'],['Nivel de medición','Razón'],['Instrumento posible','Cuestionario/registro de uso'],['Variable 2','Puntaje de pensamiento crítico'],['Indicador','Puntaje obtenido en una prueba/escala validada']
      ])
    ]
  },
  fuentes: {
    learn: [
      t('fu-l-1','Estado del arte: qué se sabe y qué falta','El estado del arte organiza lo investigado previamente para ubicar tu estudio y detectar una brecha. No es una lista de PDFs.',[
        'Primarias: artículo, tesis, libro original.',
        'Secundarias: síntesis/revisiones.',
        'Terciarias: índices/directorios.',
        'Busca pertinencia, actualidad y confiabilidad.'
      ]),
      w('fu-l-2','Ejemplo resuelto','Tienes 30 resultados de búsqueda sobre “IA y pensamiento crítico”.',['Primero filtras por título/resumen.','Después lees método/resultados de los más pertinentes.','Finalmente comparas hallazgos y extraes la brecha.'],'El objetivo es sintetizar patrones y vacíos, no acumular referencias.'),
      sh('fu-l-3','¿Qué diferencia hay entre “tema poco estudiado” y una brecha de investigación?','Una brecha es algo específico que la literatura existente todavía no responde, mide, compara o explica en un contexto determinado.',['Habla de lo que falta específicamente.','Relaciona la brecha con literatura existente.'])
    ],
    practice: [
      s('fu-p-1','Para conocer resultados originales de un estudio conviene priorizar…',['Un artículo científico original','Un directorio','Un post anónimo','Una lista de enlaces'],0,'El artículo original es una fuente primaria.'),
      s('fu-p-2','¿Qué acción pertenece a la síntesis del estado del arte?',['Copiar abstracts completos','Comparar coincidencias, diferencias y vacíos','Ordenar solo por apellido','Usar cualquier fuente que aparezca'],1,'La síntesis integra hallazgos y brechas.')
    ],
    case: [
      ex('fu-c-1','Caso bibliográfico',`Cinco estudios encuentran relación entre uso problemático de redes y sueño, pero ninguno estudia estudiantes de primer semestre en Ecuador ni diferencia uso activo y pasivo.`,[
        ['Hallazgo común','Existe evidencia previa de relación entre uso problemático de redes y sueño.'],['Brecha contextual','Falta evidencia específica en estudiantes de primer semestre en Ecuador.'],['Brecha conceptual/metodológica','Falta diferenciar uso activo y pasivo.']
      ])
    ]
  },
  marco: {
    learn: [
      t('m-l-1','Marco teórico = argumento, no colección','El marco teórico integra antecedentes y conceptos para explicar por qué tu problema tiene sentido y cómo se entienden tus variables.',[
        'Analizar: descomponer qué aporta cada fuente.',
        'Sintetizar: integrar coincidencias, tensiones y vacíos.',
        'Fundamentar: conectar teoría con tu problema.'
      ]),
      w('m-l-2','Párrafo bien construido','Tema: autoestima y redes sociales',['Idea en voz propia → evidencia/cita → explicación o contraste → conexión con tu investigación.'],'Si un párrafo podría aparecer igual en cualquier trabajo, probablemente aún no está conectado con tu problema.'),
      sh('m-l-3','Explica por qué un marco teórico no debe ser una lista de resúmenes.','Porque debe integrar y comparar teorías/antecedentes y construir una explicación conectada con el problema y las variables del estudio.',['Menciona integrar/comparar.','Menciona conexión con problema o variables.'])
    ],
    practice: [
      ma('m-p-1','Relaciona el proceso',[["Analizar","Qué aporta cada fuente"],["Sintetizar","Integrar hallazgos y tensiones"],["Fundamentar","Conectar teoría con el problema"]]),
      s('m-p-2','¿Cuál párrafo se acerca más a un marco teórico sólido?',['Tres resúmenes separados de autores','Una comparación de estudios que termina explicando cómo sustentan la variable del proyecto','Una opinión personal sin fuentes','Una definición de diccionario'],1,'El marco integra fuentes y las conecta con el estudio.')
    ],
    case: [
      ex('m-c-1','Caso: estructura del marco',caseAI,[
        ['Antecedente necesario','Estudios previos sobre uso de IA generativa y aprendizaje/pensamiento crítico.'],['Concepto teórico 1','Uso de IA generativa / interacción con herramientas de IA.'],['Concepto teórico 2','Pensamiento crítico.'],['Conexión final','Explicar cómo la literatura permite plantear y analizar la relación entre ambas variables.']
      ])
    ]
  },
  apa: {
    learn: [
      t('a-l-1','APA: primero entiende la lógica','APA conecta cada afirmación tomada de una fuente con una cita en el texto y una referencia completa al final.',[
        'Paráfrasis: autor + año.',
        'Cita textual corta: comillas + autor + año + página.',
        '40 palabras o más: bloque sin comillas.',
        '3+ autores: et al. desde la primera cita.'
      ]),
      w('a-l-2','Regla que salva puntos','Si una fuente aparece citada en el texto, debe estar en Referencias; y si está en Referencias, debe aparecer citada en el texto.',['Cita = señal breve dentro del texto.','Referencia = datos completos de la fuente.'],'No confundas “bibliografía leída” con las referencias realmente citadas.'),
      s('a-l-3','Una paráfrasis normalmente requiere…',['Autor y año','Autor, año y página obligatoria','Solo URL','Solo título'],0,'En la paráfrasis el número de página no es obligatorio.')
    ],
    practice: [
      s('a-p-1','Una cita textual de menos de 40 palabras va…',['En bloque sin comillas','Entre comillas con autor/año/página','Sin autor','Solo en referencias'],1,'Las citas textuales cortas usan comillas y localizador.'),
      sh('a-p-2','Completa la regla de oro de APA con tus palabras.','Toda cita en el texto debe tener su referencia y toda referencia debe haber sido citada en el texto.',['Incluye las dos direcciones de la regla.'])
    ],
    case: [
      s('a-c-1','Un trabajo tiene 12 referencias al final, pero 4 nunca aparecen citadas. ¿Qué problema hay?',['Ninguno','Rompe la correspondencia cita ↔ referencia','Solo falta ordenar alfabéticamente','Debe añadir páginas a todas'],1,'La lista final debe corresponder a las fuentes citadas.')
    ]
  },
  paradigmas: {
    learn: [
      t('pa-l-1','Paradigma = cómo entiendes la realidad y cómo decides estudiarla','No memorices solo nombres: identifica qué quiere hacer el investigador.',[
        'Positivista: medir, cuantificar, contrastar relaciones.',
        'Interpretativo: comprender experiencias y significados.',
        'Crítico: analizar poder/desigualdad y buscar transformación.',
        'Pragmatista: usar los métodos que mejor respondan la pregunta.'
      ]),
      w('pa-l-2','Tres preguntas, tres paradigmas','1) “¿Se relaciona estrés con rendimiento?” 2) “¿Cómo viven los estudiantes el estrés?” 3) “¿Cómo las desigualdades institucionales producen estrés y cómo transformarlas?”',['1 → Positivista.','2 → Interpretativo.','3 → Crítico.'],'Mira el propósito de conocimiento, no una palabra suelta.'),
      ma('pa-l-3','Relaciona paradigma y propósito',[["Positivista","Medir/cuantiﬁcar"],["Interpretativo","Comprender significados"],["Crítico","Transformar relaciones de poder"],["Pragmatista","Elegir el método que funciona mejor"]])
    ],
    practice: [
      s('pa-p-1',caseExperience+' ¿Qué paradigma encaja mejor?',['Positivista','Interpretativo','Crítico','Experimental'],1,'Busca comprender experiencias y significados mediante entrevistas.'),
      s('pa-p-2',caseAI+' ¿Qué paradigma encaja mejor si se aplican escalas y análisis estadístico?',['Positivista','Interpretativo','Crítico','Fenomenológico'],0,'El propósito es medir una relación cuantitativamente.'),
      s('pa-p-3','Encuesta + grupos focales porque el investigador quiere escoger la intervención que funcione mejor:',['Crítico necesariamente','Pragmatista','Solo positivista','Solo interpretativo'],1,'El pragmatismo prioriza los métodos útiles para responder la pregunta.')
    ],
    case: [
      ex('pa-c-1','Caso de diseño',caseStress,[
        ['Paradigma probable','Positivista/postpositivista si cuantifica el efecto.'],['Alcance','Explicativo/causal.'],['Diseño','Cuasiexperimental.'],['Por qué no experimental puro','Los grupos ya estaban formados y no hubo asignación aleatoria.']
      ])
    ]
  },
  tecnicas: {
    learn: [
      t('t-l-1','Prioridad recuperación: población, muestra y tamaño muestral','Población es el conjunto total que te interesa estudiar. Muestra es el subconjunto realmente observado. Para una proporción en población finita, una fórmula muy usada es:',[
        'n = (N·Z²·p·q) / (e²·(N−1) + Z²·p·q)',
        'N = población total · n = tamaño de muestra.',
        'Z = valor del nivel de confianza (95% → 1,96).',
        'p = proporción esperada · q = 1−p.',
        'e = margen de error (5% → 0,05).',
        'Si no conoces p, suele usarse p=0,50 y q=0,50 como opción conservadora.'
      ],'EXAMEN · ALTA PRIORIDAD'),
      w('t-l-2','Ejemplo resuelto','N=1.200, confianza 95% (Z=1,96), p=.50, q=.50, error 5% (e=.05).',['Numerador: 1200 × 1,96² × .5 × .5.','Denominador: .05² × (1200−1) + 1,96² × .5 × .5.','n ≈ 291,18; si necesitas garantizar el mínimo, redondeas hacia arriba: 292.'],'No confundas N (población) con n (muestra), ni 5% con 5: en la fórmula e=.05.'),
      ma('t-l-3','Simbología que puede caer en el examen',[["N","Tamaño de la población"],["n","Tamaño de la muestra"],["Z","Valor asociado al nivel de confianza"],["p","Proporción esperada"],["q","1 − p"],["e","Margen de error"]]),
      num('t-l-4','Haz el cálculo','Con N=500, Z=1,96, p=.50, q=.50 y e=.05, calcula n y redondea hacia arriba.',218,0.1,'El valor sin redondear es ≈217,49; para asegurar el mínimo se usa 218.','n = (N·Z²·p·q) / (e²·(N−1) + Z²·p·q)')
    ],
    practice: [
      s('t-p-1','En una universidad hay 2.500 estudiantes y encuestas a 333. ¿Qué representa 2.500?',['La muestra n','La población N','El margen e','La proporción p'],1,'El total de unidades de interés es la población.'),
      s('t-p-2','Si no conoces la proporción esperada, una elección conservadora común es…',['p=.5 y q=.5','p=1 y q=1','p=.05 y q=.95','p=N'],0,'p=.5 maximiza p·q y suele producir un tamaño muestral conservador.'),
      num('t-p-3','Cálculo muestral','N=800, Z=1,96, p=.50, q=.50, e=.05. Redondea hacia arriba.',260,0.1,'n≈259,75 → 260.','n = (N·Z²·p·q) / (e²·(N−1) + Z²·p·q)'),
      s('t-p-4','Una variable ordinal/Likert o datos que no cumplen normalidad suelen orientarte a…',['Pearson','Spearman','ANOVA siempre','Promedio sin prueba'],1,'En la guía del curso, Spearman es la opción frecuente para ordinales/no normalidad.')
    ],
    case: [
      ex('t-c-1','Caso integrador de recuperación',caseAI,[
        ['Población','1.200 estudiantes de primer semestre de ECOTEC.'],['Muestra con 95%, e=.05, p=q=.5','Aproximadamente 292 estudiantes al redondear hacia arriba.'],['Alcance','Correlacional.'],['Diseño','No experimental transversal, si se mide una sola vez sin manipular variables.'],['Paradigma','Positivista/postpositivista.'],['VI','Horas de uso diario de IA generativa.'],['VD','Puntaje de pensamiento crítico.']
      ]),
      s('t-c-2','Si ambas variables fueran cuantitativas continuas y cumplieran normalidad, ¿qué correlación sería la opción típica?',['Spearman','Pearson','Chi-cuadrado','Solo frecuencia'],1,'Con variables cuantitativas y supuestos de normalidad, Pearson es la opción típica.')
    ]
  }
};

export const recoverySession = {
  id:'metodologia-recuperacion',
  title:'Modo recuperación · Metodología',
  moduleId:'tecnicas',
  lessonId:null,
  steps:[
    t('r-0','Lo que debes dominar primero','Esta sesión mezcla los temas con mayor probabilidad de darte puntos según el examen que te describieron y los ejes centrales de tus diapositivas.',[
      'Paradigmas: reconocer el propósito de cada uno.',
      'Población, muestra, N/n y cálculo muestral.',
      'Pregunta ↔ objetivo general ↔ objetivos específicos.',
      'H1, H0, VI y VD.',
      'Alcance y diseño.'
    ],'RECUPERACIÓN · 15–20 MIN'),
    ma('r-1','Primero: simbología muestral',[["N","Población total"],["n","Tamaño de muestra"],["Z","Nivel de confianza"],["p","Proporción esperada"],["q","1−p"],["e","Margen de error"]]),
    num('r-2','Cálculo rápido','N=1.200, Z=1,96, p=.50, q=.50, e=.05. Redondea hacia arriba.',292,0.1,'n≈291,18 → 292.','n = (N·Z²·p·q) / (e²·(N−1) + Z²·p·q)'),
    s('r-3',caseExperience+' ¿Paradigma?',['Positivista','Interpretativo','Crítico','Pragmatista'],1,'Entrevistas + comprensión de significados → interpretativo.'),
    s('r-4',caseAI+' ¿Alcance?',['Exploratorio','Descriptivo','Correlacional','Explicativo'],2,'Pregunta por relación entre dos variables.'),
    ex('r-5','Caso central: constrúyelo completo',caseAI,[
      ['Pregunta general','¿Qué relación existe entre las horas de uso diario de IA generativa y el puntaje de pensamiento crítico en estudiantes de primer semestre de ECOTEC durante 2026?'],
      ['Objetivo general','Determinar la relación entre las horas de uso diario de IA generativa y el puntaje de pensamiento crítico en estudiantes de primer semestre de ECOTEC durante 2026.'],
      ['Objetivo específico 1','Describir las horas de uso diario de IA generativa.'],
      ['Objetivo específico 2','Medir el puntaje de pensamiento crítico.'],
      ['Objetivo específico 3','Analizar la relación entre ambas variables.'],
      ['H1','Existe relación entre las horas de uso diario de IA generativa y el puntaje de pensamiento crítico.'],
      ['H0','No existe relación entre las horas de uso diario de IA generativa y el puntaje de pensamiento crítico.'],
      ['VI','Horas de uso diario de IA generativa.'],
      ['VD','Puntaje de pensamiento crítico.']
    ]),
    s('r-6','En el caso central, si mides todo una sola vez y no manipulas nada, el diseño es…',['Experimental puro','No experimental transversal','Longitudinal obligatoriamente','Cuasiexperimental'],1,'Sin manipulación y en un solo momento → no experimental transversal.'),
    sh('r-7','Sin mirar: ¿qué diferencia hay entre población y muestra?','La población es el conjunto total de unidades de interés; la muestra es el subconjunto de esa población que realmente se estudia.',['Define población como total.','Define muestra como subconjunto estudiado.']),
    s('r-8','H0 se reconoce porque…',['Afirma la relación esperada','Niega relación/diferencia','Siempre usa “causa”','Es una pregunta'],1,'La hipótesis nula plantea ausencia de relación/diferencia.'),
    ma('r-9','Paradigmas en 30 segundos',[["Positivista","Medir y cuantificar"],["Interpretativo","Comprender significados"],["Crítico","Transformar desigualdades/poder"],["Pragmatista","Usar el método que mejor funciona"]])
  ]
};

const moduleNames={fundamentos:'Fundamentos e ideas',problema:'Problema y objetivos',justificacion:'Hipótesis y variables',operacionalizacion:'Operacionalización',fuentes:'Estado del arte y fuentes',marco:'Marco teórico',apa:'APA 7',paradigmas:'Paradigmas y diseños',tecnicas:'Muestra, técnicas y análisis'};
export function methodologySession(moduleId, kind){
  const block=methodologyStudy[moduleId]?.[kind] || methodologyStudy[moduleId]?.learn || [];
  return {id:`${moduleId}-${kind}-study`,title:`${kind==='learn'?'Entiende':kind==='practice'?'Construye':'Caso aplicado'} · ${moduleNames[moduleId]||moduleId}`,moduleId,lessonId:`${moduleId}-${kind}`,steps:block};
}
