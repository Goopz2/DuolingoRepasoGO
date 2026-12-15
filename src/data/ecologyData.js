// Ecología y Desarrollo Sostenible.
// Fuentes: diapositivas de las Unidades 1 y 2, temas de las tareas del aula virtual
// y el banco de 50 preguntas de la lección de gobernanza (campo `past` = número original).
//
// Las preguntas se escriben con la respuesta correcta primero por comodidad y estas
// funciones la reparten entre los literales; además, la app vuelve a mezclar al mostrarlas.

const questions = [];
const cases = [];
const selects = [];
const orders = [];
let turn = 0;

function place(correct, wrong) {
  const a = turn % (wrong.length + 1);
  turn += 1;
  return { o: [...wrong.slice(0, a), correct, ...wrong.slice(a)], a };
}

// Literales: pregunta, respuesta correcta, distractores, explicación.
const q = (m, text, correct, wrong, e) => questions.push({ m, q: text, ...place(correct, wrong), e });
// Verdadero o falso.
const vf = (m, text, isTrue, e) => questions.push({ m, q: text, o: ['Verdadero', 'Falso'], a: isTrue ? 0 : 1, e });
// Caso aplicado.
const c = (m, scenario, text, correct, wrong, e) => cases.push({ m, type: 'case', scenario, q: text, ...place(correct, wrong), e });
// Varias correctas (se intercalan con las incorrectas).
const s = (m, text, right, wrong, e) => {
  const o = [];
  const a = [];
  for (let i = 0; i < Math.max(right.length, wrong.length); i += 1) {
    if (wrong[i]) o.push(wrong[i]);
    if (right[i]) { a.push(o.length); o.push(right[i]); }
  }
  selects.push({ m, type: 'multi', q: text, o, a, e });
};
const ord = (m, text, items, e) => orders.push({ m, type: 'order', q: text, items, e });
// Preguntas de la lección anterior, tal como se tomaron.
const past = (n, m, text, o, letter, e) => questions.push({ m, past: n, q: text, o, a: 'abcd'.indexOf(letter), e });
const pastVf = (n, m, text, isTrue, e) => questions.push({ m, past: n, q: text, o: ['Verdadero', 'Falso'], a: isTrue ? 0 : 1, e });

const U1 = 'UNIDAD 1 · BASES AMBIENTALES';
const U2 = 'UNIDAD 2 · RECURSOS NATURALES';
const U3 = 'UNIDAD 3 · CONTAMINACIÓN Y CLIMA';
const U4 = 'UNIDAD 4 · GOBERNANZA AMBIENTAL';

const modules = [
  {
    id: 'fundamentos', unit: U1, title: 'Ecología y desarrollo sostenible', color: '#58cc02',
    desc: 'Diferencia ecología, medio ambiente y desarrollo sostenible, y reconoce los tres pilares.',
    notes: [
      ['Ecología', 'Ciencia que estudia las interacciones entre los organismos vivos y su entorno. Su objetivo es comprender las relaciones y los flujos de energía dentro de los ecosistemas.'],
      ['Medio ambiente', 'Conjunto de elementos naturales, sociales y culturales que afectan la vida de los seres vivos: físicos (agua, suelo, aire, clima), biológicos (flora y fauna) y socioeconómicos (infraestructura, cultura).'],
      ['Desarrollo sostenible', 'Proceso que satisface las necesidades presentes sin comprometer las de las futuras generaciones. Se difundió a nivel global con el Informe Brundtland.'],
      ['Tres pilares', 'Ambiental: conservación de los recursos naturales. Social: bienestar, equidad y calidad de vida. Económico: crecimiento responsable y sostenible.'],
      ['Escalas de los ODS', 'Global: acuerdos internacionales. Nacional: políticas públicas y programas de los gobiernos. Local: proyectos comunitarios, educación ambiental y gestión de recursos.'],
      ['Campos relacionados', 'La ecología se conecta con la gestión ambiental, la ingeniería ambiental y la conservación de la biodiversidad.']
    ]
  },
  {
    id: 'historia', unit: U1, title: 'Historia de la preocupación ambiental', color: '#1cb0f6',
    desc: 'Línea de tiempo: de la Revolución Industrial y Haeckel a los ODS y el Acuerdo de París.',
    notes: [
      ['Siglo XIX', 'La Revolución Industrial aumenta la contaminación y la degradación ambiental, y llama la atención de científicos y activistas.'],
      ['Ernst Haeckel', 'Acuñó el término «Ecología». La diapositiva lo ubica en 1869; otras fuentes citan 1866, cuando publicó el término por primera vez.'],
      ['1945', 'Tras la Segunda Guerra Mundial se crean organismos internacionales encargados de velar por los derechos humanos y el medio ambiente.'],
      ['1970 y 1972', '1970: primer Día de la Tierra en Estados Unidos. 1972: Conferencia de las Naciones Unidas sobre el Medio Humano en Estocolmo.'],
      ['1983 y 1992', '1983: la ONU crea la Comisión Mundial de Medio Ambiente y Desarrollo, presidida por Gro Harlem Brundtland. 1992: Cumbre de la Tierra en Río de Janeiro, donde se adopta la Agenda 21.'],
      ['2015', 'Se adoptan los Objetivos de Desarrollo Sostenible y el Acuerdo de París. Más adelante surgen movimientos juveniles como Fridays for Future y los compromisos net-zero.']
    ]
  },
  {
    id: 'organismos', unit: U1, title: 'Organismos y ecosistemas', color: '#ce82ff',
    desc: 'Niveles de organización, hábitat y nicho, adaptación, tolerancia, resiliencia y sucesión.',
    notes: [
      ['Niveles de organización', 'Individuo → población → comunidad → ecosistema → bioma → biosfera.'],
      ['Población y comunidad', 'Población: individuos de la misma especie en la misma área y tiempo. Comunidad: poblaciones de diferentes especies que interactúan en un área.'],
      ['Biocenosis + biotopo', 'Biocenosis es la comunidad de seres vivos; biotopo es el ambiente físico (temperatura, humedad, luz, suelo). Juntos forman el ecosistema.'],
      ['Hábitat y nicho', 'Hábitat: lugar físico donde vive un organismo. Nicho ecológico: la forma en que interactúa con su entorno, incluidas su dieta y su función.'],
      ['Adaptación y homeostasis', 'Adaptación: cambios físicos, fisiológicos o de comportamiento para sobrevivir. Homeostasis: mantener estable el ambiente interno (temperatura, pH).'],
      ['Tolerancia ambiental', 'Cada especie tiene un rango para cada factor ambiental. Fuera de ese rango sufre estrés fisiológico, se reproduce menos y puede morir.'],
      ['Resiliencia y sucesión', 'Resiliencia: capacidad de un ecosistema de recuperarse tras una perturbación. Sucesión ecológica: cambios que ocurren en el ecosistema después de ella.'],
      ['Melanismo', 'Condición genética con sobreproducción de melanina, que da color negro a piel, pelaje, plumas o escamas.']
    ]
  },
  {
    id: 'energia', unit: U1, title: 'Flujo de energía y niveles tróficos', color: '#ff9600',
    desc: 'Leyes de la termodinámica, regla del 10 %, productores, consumidores y descomponedores.',
    notes: [
      ['Origen de la energía', 'La mayoría de los ecosistemas obtienen su energía del Sol. Solo los productores convierten la luz solar en energía química.'],
      ['1.ª ley (conservación)', 'La energía no se crea ni se destruye, solo se transforma. Ejemplo: energía lumínica → energía química en la fotosíntesis.'],
      ['2.ª ley (entropía)', 'En cada transformación una parte de la energía se pierde como calor. Por eso el flujo de energía es unidireccional e irreversible.'],
      ['Regla del 10 %', 'Solo cerca del 10 % de la energía pasa al siguiente nivel trófico. El resto se va en calor, desechos y partes que no se comen, como el pelaje.'],
      ['Niveles tróficos', 'Productores (autótrofos), consumidores (heterótrofos: primarios, secundarios, terciarios) y descomponedores (hongos y bacterias).'],
      ['Cadena y red', 'La cadena muestra un solo camino de la energía. La red alimentaria consiste en muchas cadenas superpuestas y representa mejor la realidad.'],
      ['Factores abióticos', 'Clima, luz, temperatura, agua, suelo, nutrientes y periodicidad (estaciones, mareas, floración).']
    ]
  },
  {
    id: 'redes', unit: U1, title: 'Redes tróficas (lectura del ensayo)', color: '#ff4b4b',
    desc: 'Artículo de Abarca-Arenas y colaboradores (2022): tipos de redes, índices y aplicaciones.',
    notes: [
      ['El artículo', '«Redes tróficas como herramienta para el estudio de la diversidad y complejidad de ecosistemas», revisión de Abarca-Arenas et al. (2022), Revista Mexicana de Biodiversidad.'],
      ['Qué es una red trófica', 'Representa las interacciones depredador-presa: quién se come a quién en un tiempo y espacio determinados. La flecha va de la presa al depredador.'],
      ['No ponderadas', 'Solo indican si existe la relación. Se organizan en una matriz adyacente con 1 (hay depredación) y 0 (no hay): filas = presas, columnas = depredadores.'],
      ['Ponderadas', 'Incluyen la cantidad de materia que fluye entre especies. Dan más información, pero exigen muchos datos difíciles de obtener.'],
      ['Bipartitas', 'Caso especial, ponderado o no, útil en estudios de biogeografía o parasitismo.'],
      ['Índices básicos', 'L = número de uniones; S = número de especies. Densidad de uniones = L/S. Conectividad C = L/S².'],
      ['Basales, intermedias y tope', 'Basales: no depredan a otras (plantas, algas). Intermedias: comen y son comidas. Tope: nadie las depreda (orca, jaguar).'],
      ['Diversidad y estabilidad', 'May (1972) concluyó que más especies implicaban menos estabilidad; Pimm, con simulaciones más realistas, contradijo esa conclusión.']
    ]
  },
  {
    id: 'relaciones', unit: U1, title: 'Relaciones entre seres vivos', color: '#2b70c9',
    desc: 'Relaciones intraespecíficas e interespecíficas, y la entomofagia.',
    notes: [
      ['Intraespecíficas', 'Ocurren entre individuos de la misma especie: competencia, cooperación, reproducción y protección.'],
      ['Interespecíficas', 'Ocurren entre poblaciones de especies diferentes: competencia, depredación, parasitismo, mutualismo y comensalismo.'],
      ['Mutualismo', 'Ambas especies se benefician. Ejemplo: abejas y flores.'],
      ['Comensalismo', 'Una especie se beneficia y la otra no se ve afectada. Ejemplo: aves que anidan en los árboles.'],
      ['Parasitismo', 'Una especie se beneficia a costa de otra. Ejemplo: garrapatas o pulgas en un mamífero.'],
      ['Depredación', 'Una especie captura a otra para alimentarse. Ejemplo: león y cebra.'],
      ['Entomofagia', 'Práctica de comer insectos. Requiere menos tierra, agua y alimento que la carne. En Ecuador el referente amazónico es el chonta kuru o mayón.']
    ]
  },
  {
    id: 'poblacion', unit: U1, title: 'Población, IDH y biomasa', color: '#ffc800',
    desc: 'Demografía, Índice de Desarrollo Humano, biomasa y biocombustibles en Ecuador.',
    notes: [
      ['Demografía', 'Estudio de la población: tamaño, distribución, crecimiento (natalidad, mortalidad y migración) y tendencias.'],
      ['IDH', 'El Índice de Desarrollo Humano se basa en tres factores: salud, educación e ingreso per cápita.'],
      ['Cómo se mide', 'Salud: esperanza de vida al nacer. Ingreso: per cápita ajustado por paridad de poder adquisitivo. Educación: según la clase, alfabetización y matriculación; el índice actual de la ONU usa años de escolaridad.'],
      ['Biomasa', 'Cantidad de materia orgánica presente en una población o ecosistema. Puede convertirse en combustible, por lo que es fuente de energía renovable.'],
      ['Bioetanol en Ecuador', 'Se produce con caña de azúcar: fermentación de los azúcares del jugo y luego destilación.'],
      ['Gasolina Ecopaís', 'Mezcla de 5 % de bioetanol y 95 % de gasolina.']
    ]
  },
  {
    id: 'recursos', unit: U2, title: 'Recursos naturales y biomas', color: '#00cd9c',
    desc: 'Clasificación de recursos, zonas amenazadas del Ecuador, biomas terrestres y acuáticos.',
    notes: [
      ['Recursos naturales', 'Elementos de la naturaleza que el ser humano usa para satisfacer sus necesidades. Categorías: energéticos, minerales y biológicos.'],
      ['Según su renovación', 'Renovables (agua, biomasa, viento), no renovables (petróleo, carbón, minerales) e inagotables (el Sol).'],
      ['Amenazas en Ecuador', 'Amazonía: deforestación, minería y petróleo. Costa y océanos: sobrepesca y contaminación. Bosque seco: deforestación, urbanización, agricultura y ganadería.'],
      ['Galápagos', 'Amenazada por la sobreexplotación pesquera, las especies invasoras, la contaminación y el cambio climático.'],
      ['Biomas terrestres', 'Amplias zonas con clima similar y comunidades propias de plantas y animales. Los definen clima, vegetación, fauna, precipitación y suelo.'],
      ['Biomas en Ecuador', 'No existen tundra ni taiga. Sí hay bosque tropical (Esmeraldas, Napo, Orellana, Pastaza) y océano. Son parciales el bosque templado andino, la sabana y el desierto.'],
      ['Biomas acuáticos', 'Agua dulce (ríos, lagos), salobres (manglares, estuarios), de transición dulce-salada (deltas) y marinos (arrecifes).']
    ]
  },
  {
    id: 'biodiversidad', unit: U2, title: 'Biodiversidad y áreas protegidas', color: '#58cc02',
    desc: 'Niveles de biodiversidad, pérdida, países megadiversos, SNAP y recuperación de ecosistemas.',
    notes: [
      ['Biodiversidad', 'Variedad de organismos vivos de un ecosistema y sus interacciones. Se manifiesta a nivel de genes, especies y ecosistemas.'],
      ['Causas de su pérdida', 'Degradación del hábitat, sobreexplotación, especies invasoras y cambio climático.'],
      ['Consecuencias', 'Menos recursos naturales, pérdida de servicios ecosistémicos, menor resiliencia y extinción de especies.'],
      ['Convenio sobre la Diversidad Biológica', 'Adoptado en la Cumbre de la Tierra de Río (1992). Busca conservar la biodiversidad, usarla de forma sostenible y repartir con justicia sus beneficios. Tiene 196 Partes.'],
      ['Países megadiversos', 'Tienen gran cantidad de especies endémicas y ecosistemas únicos; por eso su responsabilidad de conservación es mayor.'],
      ['SNAP', 'Sistema Nacional de Áreas Protegidas: más de 26 millones de hectáreas, el 19,41 % del territorio nacional según la clase.'],
      ['UICN', 'Unión Internacional para la Conservación de la Naturaleza (IUCN en inglés): establece los estándares globales para las áreas protegidas.'],
      ['Recuperar un ecosistema', 'Diagnóstico → estrategias (reforestar con nativas, controlar invasoras, educar) → priorización de especies → indicadores de éxito.']
    ]
  },
  {
    id: 'contaminacion', unit: U3, title: 'Contaminación y residuos', color: '#ff9600',
    desc: 'Tipos de contaminación, efectos de la contaminación del aire y clasificación de residuos domiciliarios.',
    notes: [
      ['Contaminación', 'Presencia en el ambiente de sustancias o formas de energía en cantidades que causan daño a los seres vivos o a los ecosistemas.'],
      ['Tipos', 'Del aire, del agua, del suelo, acústica, lumínica, térmica, visual y radiactiva, entre otras.'],
      ['Contaminantes primarios y secundarios', 'Primarios: se emiten directamente (CO, SO₂, hollín). Secundarios: se forman en la atmósfera, como el ozono troposférico.'],
      ['Material particulado', 'PM10 y PM2,5 son partículas en suspensión. Las PM2,5 son las más peligrosas porque llegan a lo profundo del pulmón y pasan a la sangre.'],
      ['Lluvia ácida', 'Se forma cuando los óxidos de azufre y de nitrógeno reaccionan con el agua de la atmósfera.'],
      ['Eutrofización', 'Exceso de nutrientes (nitrógeno y fósforo) en el agua: crecen demasiadas algas y baja el oxígeno.'],
      ['Residuos domiciliarios', 'Orgánicos, reciclables, no reciclables y peligrosos. En Ecuador, la norma INEN 2841 usa verde para orgánicos, azul para reciclables, negro para no reciclables y rojo para peligrosos.'],
      ['Las 3R', 'Reducir, reutilizar y reciclar, en ese orden de prioridad.']
    ]
  },
  {
    id: 'clima', unit: U3, title: 'Ciencia del cambio climático', color: '#1cb0f6',
    desc: 'Causas, efectos y soluciones del calentamiento global.',
    notes: [
      ['Efecto invernadero', 'Proceso natural: ciertos gases retienen parte del calor que emite la Tierra y la mantienen habitable. El problema es su intensificación por actividades humanas.'],
      ['Gases de efecto invernadero', 'Dióxido de carbono (CO₂), metano (CH₄), óxido nitroso (N₂O), gases fluorados y vapor de agua.'],
      ['Causas humanas', 'Quema de combustibles fósiles (la principal), deforestación, ganadería, agricultura e industria.'],
      ['Efectos', 'Deshielo, aumento del nivel del mar, acidificación del océano, eventos extremos, pérdida de biodiversidad e inseguridad alimentaria.'],
      ['Mitigación', 'Reducir las emisiones o aumentar los sumideros de carbono: energías renovables, eficiencia, reforestación.'],
      ['Adaptación', 'Ajustarse a los impactos: cultivos resistentes a la sequía, defensas costeras, alertas tempranas.'],
      ['Acuerdo de París (2015)', 'Busca mantener el aumento de temperatura muy por debajo de 2 °C y procurar limitarlo a 1,5 °C respecto a niveles preindustriales.'],
      ['Tiempo y clima', 'Tiempo: estado de la atmósfera en un momento. Clima: promedio de esas condiciones durante décadas.']
    ]
  },
  {
    id: 'vacunas', unit: U3, title: 'Lectura: vacunas COVID-19 y sistema nervioso', color: '#ce82ff',
    desc: 'Revisión narrativa de la actividad en clases 2: tipo de estudio, mecanismos y conclusiones.',
    notes: [
      ['La lectura', '«COVID-19 vaccines and neurological disorders: a narrative review of immune responses and adverse reactions» (AIMS Neuroscience, 2025).'],
      ['Tipo de estudio', 'Revisión narrativa: reúne e interpreta estudios ya publicados. No es un experimento ni demuestra causa y efecto por sí sola.'],
      ['Plataformas de vacunas', 'ARN mensajero (Pfizer-BioNTech, Moderna), vectores virales (AstraZeneca, Janssen), virus inactivados (CoronaVac, Sinopharm) y otras.'],
      ['Mecanismos propuestos', 'Mimetismo molecular y respuesta inmune aberrante; citocinas proinflamatorias; anticuerpos anti-PF4 en casos de trombosis tras vacunas de vector.'],
      ['Trastornos estudiados', 'Ictus, trombosis de senos venosos, síndrome de Guillain-Barré, parálisis de Bell, mielitis transversa, neuritis óptica y encefalitis, entre otros.'],
      ['Causalidad', 'El papel causal sigue siendo incierto. Que un evento ocurra después de vacunarse no prueba que la vacuna lo causó.'],
      ['Balance', 'Los eventos graves son raros y los beneficios de la vacunación superan los riesgos. El riesgo de varios de estos trastornos es mayor tras una COVID-19 grave.']
    ]
  },
  {
    id: 'cms', unit: U4, title: 'Especies migratorias: CMS y COP14', color: '#2b70c9',
    desc: 'Convención de Bonn, Apéndices I y II y especies migratorias del Ecuador.',
    notes: [
      ['CMS', 'Convención sobre la Conservación de las Especies Migratorias de Animales Silvestres o Convención de Bonn (1979). Protege especies terrestres, acuáticas y aviarias que cruzan fronteras.'],
      ['Apéndice I', 'Especies migratorias en peligro de extinción en toda su área de distribución o en parte importante de ella. Exige protección estricta.'],
      ['Apéndice II', 'Especies con estado de conservación desfavorable que requieren acuerdos internacionales o se beneficiarían de la cooperación.'],
      ['COP14', 'Se celebró en Samarcanda, Uzbekistán, en febrero de 2024. Se incluyeron 14 especies y poblaciones nuevas en los apéndices y se presentó el primer informe sobre el estado de las especies migratorias del mundo.'],
      ['Especies clave en Ecuador', 'Albatros de Galápagos (CR, isla Española), ballena jorobada (se reproduce de junio a octubre), tiburón ballena (EN, Darwin y Wolf), cóndor andino (VU) y tortuga verde.'],
      ['Doble inclusión', 'Una especie puede estar en los dos apéndices a la vez, como la tortuga verde y el tiburón ballena.'],
      ['Ojo con el albatros', 'La clave de la lección lo pone en ambos apéndices, pero el listado oficial posterior a la COP14 lo incluye solo en el Apéndice II.']
    ]
  },
  {
    id: 'cites', unit: U4, title: 'Convenio CITES', color: '#ff4b4b',
    desc: 'Comercio internacional de especies silvestres, apéndices, DENP y autoridades en Ecuador.',
    notes: [
      ['CITES', 'Convención firmada en Washington en 1973. Vela por que el comercio internacional de animales y plantas silvestres no amenace su supervivencia.'],
      ['Apéndice I', 'Especies en peligro de extinción. Su comercio internacional con fines comerciales está generalmente prohibido, salvo excepciones muy estrictas.'],
      ['Apéndice II', 'Especies que no están necesariamente en peligro, pero cuyo comercio debe controlarse. Requieren permiso de exportación.'],
      ['Apéndice III', 'Especies protegidas en al menos un país, que pide ayuda a los demás para controlar su comercio.'],
      ['DENP', 'Dictamen de Extracción No Perjudicial: evaluación científica de que la extracción no perjudica la supervivencia de la especie. Lo emite la Autoridad Científica (INABIO).'],
      ['Autoridades en Ecuador', 'Autoridad Administrativa: MAATE (emite permisos y certificados). Autoridad Científica: INABIO.'],
      ['Propagación artificial', 'Las orquídeas del Apéndice I propagadas in vitro en viveros registrados se tratan como si fueran del Apéndice II.']
    ]
  },
  {
    id: 'nagoya', unit: U4, title: 'Protocolo de Nagoya y biocomercio', color: '#00cd9c',
    desc: 'Acceso a recursos genéticos, reparto justo de beneficios y comercio de la biodiversidad.',
    notes: [
      ['Protocolo de Nagoya', 'Acuerdo suplementario al Convenio sobre la Diversidad Biológica, adoptado en 2010 y vigente desde 2014. Garantiza la participación justa y equitativa en los beneficios de los recursos genéticos.'],
      ['Biopiratería', 'Apropiación sin autorización ni compensación de recursos genéticos y saberes ancestrales. Es la práctica que el Protocolo busca frenar.'],
      ['CFP', 'Consentimiento Fundamentado Previo: lo otorgan el país proveedor y las comunidades locales antes del acceso.'],
      ['CMA', 'Condiciones Mutuamente Acordadas: contrato que fija cómo se usará el recurso y cómo se repartirán los beneficios.'],
      ['Biocomercio', 'Recolección, producción, transformación y comercio de bienes y servicios de la biodiversidad nativa con criterios de sostenibilidad ambiental, social y económica.'],
      ['CITES vs. Nagoya', 'CITES regula el comercio internacional de especies amenazadas; Nagoya regula el acceso a recursos genéticos y el reparto de beneficios.']
    ]
  },
  {
    id: 'msf', unit: U4, title: 'Sanidad agropecuaria: Acuerdo MSF', color: '#ff9600',
    desc: 'Medidas sanitarias y fitosanitarias de la OMC, análisis de riesgo y AGROCALIDAD.',
    notes: [
      ['Acuerdo MSF', 'Acuerdo sobre la Aplicación de Medidas Sanitarias y Fitosanitarias de la Organización Mundial del Comercio (OMC).'],
      ['Para qué sirve', 'Protege la vida y la salud de personas, animales y plantas. Evita la entrada de plagas, patógenos y especies invasoras.'],
      ['Base científica', 'Toda medida restrictiva debe apoyarse en evidencia y en una evaluación del riesgo. No se puede prohibir de forma arbitraria.'],
      ['Equivalencia', 'Un país debe aceptar un tratamiento distinto si logra el mismo nivel de protección.'],
      ['ARP', 'Análisis de Riesgo de Plagas: determina si una plaga debe reglamentarse y qué medidas aplicar.'],
      ['AGROCALIDAD', 'Agencia de Regulación y Control Fito y Zoosanitario. Inspecciona y emite el Certificado Fitosanitario de Exportación en Ecuador.'],
      ['MSF y CITES se suman', 'El certificado fitosanitario acredita sanidad; el permiso CITES acredita legalidad y sostenibilidad. Uno no reemplaza al otro.']
    ]
  },
  {
    id: 'addis', unit: U4, title: 'Principios de Addis Abeba', color: '#ffc800',
    desc: 'Uso sostenible de la biodiversidad, manejo adaptativo y participación comunitaria.',
    notes: [
      ['Qué son', 'Catorce principios y directrices para el uso sostenible de la diversidad biológica, adoptados en el marco del Convenio sobre la Diversidad Biológica en 2004.'],
      ['Eje central', 'Usar los componentes de la biodiversidad sin ocasionar su disminución a largo plazo, para satisfacer necesidades presentes y futuras.'],
      ['Manejo adaptativo', 'Ajustar continuamente las prácticas según el monitoreo de indicadores ecológicos y socioeconómicos.'],
      ['Comunidades locales', 'Deben participar en las decisiones y recibir una parte equitativa de los beneficios.'],
      ['Ejemplo', 'Cosecha selectiva de hojas jóvenes de palma de chambira, respetando los ciclos de regeneración y con gobernanza comunitaria.']
    ]
  },
  {
    id: 'cumbres', unit: U4, title: 'Brundtland, Río y Johannesburgo', color: '#ce82ff',
    desc: 'Cómo se construyó el concepto de desarrollo sostenible en las grandes cumbres.',
    notes: [
      ['Informe Brundtland (1987)', '«Nuestro Futuro Común». Definió el desarrollo sostenible: satisfacer las necesidades del presente sin comprometer las de las generaciones futuras.'],
      ['Límites', 'El informe reconoce límites: el estado de la tecnología y la capacidad de la biosfera para absorber los efectos humanos. Se relaciona con la capacidad de carga y la resiliencia.'],
      ['Equidad intergeneracional', 'Justicia entre las generaciones actuales y las futuras en el uso de los recursos.'],
      ['Cumbre de Río (1992)', 'Cumbre de la Tierra. De ella salen la Agenda 21, el Convenio sobre la Diversidad Biológica y la Convención Marco sobre el Cambio Climático.'],
      ['Johannesburgo (2002)', 'Se centró en la implementación práctica con su Plan de Aplicación. Vinculó la erradicación de la pobreza con la protección de los recursos naturales.'],
      ['Tres pilares', 'Económico, social y ambiental: interdependientes, consolidados en el proceso Brundtland – Río – Johannesburgo.']
    ]
  },
  {
    id: 'ods', unit: U4, title: 'Objetivos de Desarrollo Sostenible', color: '#58cc02',
    desc: 'Los 17 ODS, sus vínculos con la biodiversidad y el mapa de problemas.',
    notes: [
      ['Agenda 2030', 'La Asamblea General de la ONU adoptó los 17 ODS en 2015, con horizonte al año 2030.'],
      ['ODS 1 al 6', '1 Fin de la pobreza · 2 Hambre cero · 3 Salud y bienestar · 4 Educación de calidad · 5 Igualdad de género · 6 Agua limpia y saneamiento.'],
      ['ODS 7 al 12', '7 Energía asequible y no contaminante · 8 Trabajo decente y crecimiento económico · 9 Industria, innovación e infraestructura · 10 Reducción de las desigualdades · 11 Ciudades y comunidades sostenibles · 12 Producción y consumo responsables.'],
      ['ODS 13 al 17', '13 Acción por el clima · 14 Vida submarina · 15 Vida de ecosistemas terrestres · 16 Paz, justicia e instituciones sólidas · 17 Alianzas para lograr los objetivos.'],
      ['ODM y ODS', 'Los Objetivos de Desarrollo del Milenio (2000-2015) eran 8 y se enfocaban en países en desarrollo. Los ODS son universales e indivisibles.'],
      ['Todo se conecta', 'Degradar los bosques (ODS 15) afecta el agua (ODS 6) y la producción de alimentos (ODS 2).']
    ]
  },
  {
    id: 'acv', unit: U4, title: 'Análisis de Ciclo de Vida (ACV)', color: '#1cb0f6',
    desc: 'Cómo evaluar el impacto ambiental de un producto desde su origen hasta su desecho.',
    notes: [
      ['ACV', 'Metodología que evalúa los impactos ambientales de un producto, proceso o servicio durante todo su ciclo de vida.'],
      ['Etapas del producto', 'Extracción de materias primas → fabricación → distribución → uso → fin de vida (reciclaje o disposición).'],
      ['Normas', 'ISO 14040 (principios y marco) e ISO 14044 (requisitos y directrices).'],
      ['Cuatro fases del estudio', 'Definición de objetivo y alcance → análisis de inventario → evaluación de impacto → interpretación.'],
      ['Unidad funcional', 'Referencia para comparar productos que cumplen la misma función. Ejemplo: «transportar 100 compras».'],
      ['Enfoques', 'De la cuna a la tumba: todo el ciclo. De la cuna a la puerta: hasta que sale de la fábrica. De la cuna a la cuna: los materiales vuelven a ser recurso.']
    ]
  }
];

/* ───────────── UNIDAD 1 ───────────── */

q('fundamentos', '¿Qué estudia la ecología?', 'Las interacciones entre los organismos vivos y su entorno', ['La composición química de los minerales del suelo', 'Los movimientos de los planetas y sus satélites', 'La producción económica de los recursos naturales'], 'La ecología es la ciencia de las interacciones entre organismos y entorno.');
q('fundamentos', '¿Cuál de las siguientes opciones define mejor el medio ambiente?', 'Conjunto de elementos naturales, sociales y culturales que afectan la vida de los seres vivos', ['Ciencia que estudia únicamente las plantas y los animales en peligro de extinción', 'Proceso económico que busca aumentar la producción de bienes y servicios', 'Grupo de organismos de una misma especie que viven en un mismo lugar'], 'El medio ambiente incluye lo natural, pero también lo social y lo cultural.');
q('fundamentos', '¿Cuáles son los tres pilares del desarrollo sostenible?', 'Ambiental, social y económico', ['Ambiental, militar y cultural', 'Político, religioso y económico', 'Industrial, social y tecnológico'], 'Los tres pilares deben avanzar de forma equilibrada.');
q('fundamentos', '¿Qué pilar del desarrollo sostenible se enfoca en el bienestar, la equidad y la calidad de vida?', 'Social', ['Ambiental', 'Económico', 'Tecnológico'], 'El pilar social trata de las personas; el ambiental, de los recursos; el económico, del crecimiento responsable.');
q('fundamentos', '¿Cuál de los siguientes es un factor abiótico?', 'La energía solar', ['Las bacterias', 'Los hongos', 'Las algas'], 'Los factores abióticos no tienen vida: agua, aire, suelo, energía solar.');
q('fundamentos', '¿A qué escala de aplicación de los ODS corresponden las políticas públicas y los programas de un gobierno?', 'Nacional', ['Global', 'Local', 'Familiar'], 'Global: acuerdos internacionales. Nacional: gobiernos. Local: comunidades.');
q('fundamentos', '¿Qué informe difundió a nivel global el concepto de desarrollo sostenible?', 'Informe Brundtland', ['Informe Kioto', 'Informe Haeckel', 'Informe Lindeman'], 'Se publicó en 1987 con el título «Nuestro Futuro Común».');
q('fundamentos', '¿Cuál de estos problemas se asocia directamente a la ecología según la tabla comparativa de clase?', 'Alteraciones en las cadenas tróficas', ['Desigualdad económica', 'Uso no sostenible de recursos', 'Inflación de los mercados'], 'La tabla asocia a la ecología la pérdida de biodiversidad y las alteraciones en cadenas tróficas.');
vf('fundamentos', 'Ecología y medio ambiente significan exactamente lo mismo.', false, 'La ecología es una ciencia; el medio ambiente es el conjunto de elementos que rodea y afecta a los seres vivos.');
vf('fundamentos', 'Los seres vivos son los factores bióticos de un ecosistema.', true, 'Bióticos = con vida; abióticos = sin vida.');
vf('fundamentos', 'El desarrollo sostenible propone detener por completo el crecimiento económico.', false, 'Propone un crecimiento responsable que respete los límites ambientales y la equidad.');
vf('fundamentos', 'La infraestructura y la cultura forman parte de los componentes socioeconómicos del medio ambiente.', true, 'Son parte de los componentes socioeconómicos, junto a los físicos y los biológicos.');
c('fundamentos', 'Un municipio construye una ciclovía, crea empleos para los vecinos del barrio y siembra árboles nativos a lo largo de la ruta.', '¿Por qué es un ejemplo de desarrollo sostenible?', 'Porque integra beneficios ambientales, sociales y económicos', ['Porque solo busca aumentar las ventas de bicicletas', 'Porque elimina la necesidad de cualquier otro transporte', 'Porque es un acuerdo internacional entre gobiernos'], 'Reúne los tres pilares: árboles y menos emisiones, calidad de vida y empleo.');
c('fundamentos', 'Una escuela organiza un huerto, charlas de reciclaje y una campaña de ahorro de agua con las familias del sector.', '¿A qué escala de aplicación de los ODS corresponde?', 'Local', ['Global', 'Continental', 'Nacional'], 'Los proyectos comunitarios y la educación ambiental son escala local.');
s('fundamentos', '¿Cuáles son componentes físicos del medio ambiente?', ['Agua', 'Suelo', 'Aire'], ['Fauna', 'Cultura'], 'Los físicos son agua, suelo, aire y clima. La fauna es biológica y la cultura, socioeconómica.');

q('historia', '¿Quién acuñó el término «Ecología»?', 'Ernst Haeckel', ['Charles Darwin', 'Gro Harlem Brundtland', 'Raymond Lindeman'], 'El biólogo alemán Ernst Haeckel introdujo el término en el siglo XIX.');
q('historia', '¿Qué proceso del siglo XIX aumentó la contaminación y la degradación ambiental?', 'La Revolución Industrial', ['La Segunda Guerra Mundial', 'La Cumbre de la Tierra', 'La Revolución Francesa'], 'La industrialización incrementó las emisiones y el uso de recursos.');
q('historia', '¿En qué año se celebró el primer Día de la Tierra en Estados Unidos?', '1970', ['1945', '1983', '1992'], 'Fue una gran manifestación ciudadana en pro del medio ambiente.');
q('historia', '¿Dónde se realizó en 1972 la Conferencia de las Naciones Unidas sobre el Medio Humano?', 'Estocolmo', ['Río de Janeiro', 'Johannesburgo', 'París'], 'Estocolmo 1972 reconoció la importancia de proteger el medio ambiente.');
q('historia', '¿Quién presidió la Comisión Mundial de Medio Ambiente y Desarrollo creada por la ONU en 1983?', 'Gro Harlem Brundtland', ['Ernst Haeckel', 'Greta Thunberg', 'Ban Ki-moon'], 'Brundtland era ex primera ministra de Noruega; su comisión publicó el informe de 1987.');
q('historia', '¿Qué documento se adoptó en la Cumbre de la Tierra de Río de Janeiro en 1992?', 'La Agenda 21', ['El Protocolo de Nagoya', 'La Agenda 2030', 'El Acuerdo de París'], 'La Agenda 21 es un plan de acción para el desarrollo sostenible.');
q('historia', '¿Qué dos hitos ambientales ocurrieron en 2015?', 'La adopción de los ODS y del Acuerdo de París', ['La Cumbre de Río y la Agenda 21', 'El primer Día de la Tierra y Estocolmo', 'El Informe Brundtland y el Protocolo de Nagoya'], 'Ambos marcan la agenda ambiental y climática actual.');
q('historia', '¿Cuál de estos es un movimiento juvenil por el clima del siglo XXI?', 'Fridays for Future', ['Agenda 21', 'Comisión Brundtland', 'Net-zero'], 'Fridays for Future surgió con las huelgas escolares por el clima.');
vf('historia', 'La Conferencia de Estocolmo se realizó antes que la Cumbre de la Tierra de Río.', true, 'Estocolmo fue en 1972 y Río en 1992.');
vf('historia', 'La Agenda 21 se adoptó en la Cumbre de Johannesburgo de 2002.', false, 'Se adoptó en Río de Janeiro en 1992.');
vf('historia', 'Los compromisos net-zero buscan equilibrar las emisiones de gases con su absorción.', true, 'Net-zero significa emisiones netas iguales a cero.');
c('historia', 'En tu línea de tiempo debes ubicar el hecho que dio origen a organismos internacionales encargados de velar por los derechos humanos y el medio ambiente.', '¿Qué hecho corresponde, según la clase?', 'Las consecuencias de la Segunda Guerra Mundial (1945)', ['La celebración del Día de la Tierra (1970)', 'La adopción de los ODS (2015)', 'El inicio de la Revolución Industrial'], 'Tras 1945 se impulsó la creación de organismos internacionales.');
c('historia', 'Un compañero afirma que la palabra «Ecología» apareció por primera vez en el Informe Brundtland.', '¿Qué le corriges?', 'Que Haeckel la acuñó en el siglo XIX, mucho antes del informe', ['Que surgió en la Cumbre de Río junto a la Agenda 21', 'Que nació en 1945 con las Naciones Unidas', 'Que la creó el movimiento Fridays for Future'], 'Brundtland (1987) popularizó «desarrollo sostenible», no «ecología».');
ord('historia', 'Ordena los hitos del más antiguo al más reciente', ['Haeckel acuña «Ecología»', 'Primer Día de la Tierra', 'Conferencia de Estocolmo', 'Cumbre de la Tierra en Río', 'Adopción de los ODS'], 'Siglo XIX → 1970 → 1972 → 1992 → 2015.');

q('organismos', '¿Cuál es el orden correcto de los niveles de organización ecológica, de menor a mayor?', 'Individuo, población, comunidad, ecosistema, bioma, biosfera', ['Individuo, comunidad, población, bioma, ecosistema, biosfera', 'Población, individuo, ecosistema, comunidad, biosfera, bioma', 'Biosfera, bioma, ecosistema, comunidad, población, individuo'], 'Cada nivel incluye al anterior.');
q('organismos', '¿Cómo se llama el grupo de individuos de la misma especie que viven en la misma área y tiempo?', 'Población', ['Comunidad', 'Bioma', 'Biocenosis'], 'Si hay varias especies interactuando, ya es una comunidad.');
q('organismos', '¿Qué es el nicho ecológico?', 'La forma en que un organismo interactúa con su entorno, incluidas su dieta y su función', ['El lugar físico donde vive y se desarrolla un organismo', 'El conjunto de todos los ecosistemas de la Tierra', 'La cantidad de materia orgánica de una población'], 'El hábitat es «dónde vive»; el nicho es «qué hace y cómo vive».');
q('organismos', '¿Qué término describe el mantenimiento de un ambiente interno estable?', 'Homeostasis', ['Adaptación', 'Resiliencia', 'Melanismo'], 'Ejemplo: sudar para regular la temperatura corporal.');
q('organismos', '¿Qué es el biotopo?', 'El ambiente físico que sostiene la vida en el ecosistema', ['La comunidad de organismos de diferentes especies', 'El conjunto de individuos de una misma especie', 'El papel que cumple un organismo en la cadena trófica'], 'Biotopo (abiótico) + biocenosis (seres vivos) = ecosistema.');
q('organismos', '¿Cómo se llama la capacidad de un ecosistema de recuperarse después de una perturbación?', 'Resiliencia', ['Sucesión ecológica', 'Tolerancia ambiental', 'Homeostasis'], 'La sucesión es el proceso de cambio; la resiliencia es la capacidad de recuperación.');
q('organismos', '¿Qué es el melanismo?', 'Una condición genética que produce exceso de melanina', ['Una enfermedad causada por la contaminación del aire', 'Un cambio de color temporal para camuflarse', 'La pérdida total de pigmento en piel y pelaje'], 'Da color negro a piel, pelaje, plumas o escamas. La falta de pigmento es el albinismo.');
q('organismos', '¿Qué ocurre cuando las condiciones salen del rango de tolerancia de una especie?', 'Sufre estrés fisiológico, se reproduce menos y puede morir', ['Aumenta su reproducción para ocupar más territorio', 'Se transforma de inmediato en una especie distinta', 'Pasa a formar parte del biotopo del ecosistema'], 'Cada especie tiene un rango de tolerancia para cada factor ambiental.');
vf('organismos', 'Una comunidad está formada por poblaciones de diferentes especies que interactúan en un área.', true, 'Esa es la diferencia con la población, que es de una sola especie.');
vf('organismos', 'El hábitat y el nicho ecológico son sinónimos.', false, 'Hábitat es el lugar; nicho es la función y las interacciones.');
vf('organismos', 'La capa gruesa de grasa del oso polar es un ejemplo de adaptación.', true, 'Le ayuda a conservar el calor en ambientes fríos.');
vf('organismos', 'La tolerancia ambiental de una especie es igual en todas las etapas de su vida.', false, 'Puede variar según la etapa del ciclo de vida.');
c('organismos', 'Un terreno agrícola abandonado se cubre primero de pasto y hierbas; años después aparecen arbustos y finalmente árboles.', '¿Qué proceso se describe?', 'Sucesión ecológica', ['Homeostasis', 'Melanismo', 'Biomagnificación'], 'Las especies se reemplazan gradualmente tras la perturbación.');
c('organismos', 'Un estudiante escribe: «La lombriz vive dentro de la tierra y, al alimentarse de materia orgánica, mejora la calidad del suelo con sus túneles».', '¿Qué parte describe su nicho ecológico?', 'Que se alimenta de materia orgánica y mejora el suelo', ['Que vive dentro de la tierra', 'Que es un organismo individual', 'Que la tierra es un factor abiótico'], 'Vivir dentro de la tierra es su hábitat; su función es el nicho.');
ord('organismos', 'Ordena los niveles de organización ecológica de menor a mayor', ['Individuo', 'Población', 'Comunidad', 'Ecosistema', 'Bioma', 'Biosfera'], 'Del ser vivo único a la parte de la Tierra donde hay vida.');

q('energia', '¿Qué porcentaje aproximado de la energía pasa de un nivel trófico al siguiente?', '10 %', ['1 %', '50 %', '90 %'], 'El resto se pierde como calor, desechos y partes no consumidas.');
q('energia', '¿Qué organismos pueden convertir la luz solar en energía química?', 'Los productores', ['Los consumidores primarios', 'Los descomponedores', 'Los depredadores tope'], 'Plantas, algas y algunas bacterias realizan la fotosíntesis.');
q('energia', '¿Qué establece la primera ley de la termodinámica?', 'La energía no se crea ni se destruye, solo se transforma', ['La energía se recicla por completo en cada nivel trófico', 'La energía aumenta al pasar de un organismo a otro', 'La energía solo existe en forma de calor'], 'Es la ley de la conservación de la energía.');
q('energia', '¿Qué consecuencia tiene la segunda ley de la termodinámica en un ecosistema?', 'El flujo de energía es unidireccional e irreversible', ['El flujo de energía es circular y se recicla siempre', 'Los productores dejan de necesitar la luz solar', 'La energía se concentra en los depredadores'], 'En cada transformación parte de la energía se pierde como calor.');
q('energia', '¿Cómo se llama el consumidor que se alimenta directamente de los productores?', 'Consumidor primario', ['Consumidor secundario', 'Consumidor terciario', 'Descomponedor'], 'Son los herbívoros, en el segundo nivel trófico.');
q('energia', '¿Qué función cumplen los descomponedores?', 'Devuelven los nutrientes de la materia muerta al suelo y al agua', ['Producen alimento a partir de la luz solar', 'Cazan a los consumidores secundarios', 'Aumentan la energía disponible del ecosistema'], 'Hongos y bacterias reciclan la materia.');
q('energia', '¿Por qué la mayoría de las cadenas alimentarias tienen pocos niveles?', 'Porque se pierde mucha energía en cada nivel', ['Porque los productores son muy escasos', 'Porque los depredadores comen una sola vez', 'Porque la materia no puede reciclarse'], 'No queda energía suficiente para sostener niveles superiores.');
q('energia', '¿Cuál es la diferencia entre una cadena y una red alimentaria?', 'La red muestra muchas cadenas superpuestas; la cadena, un solo camino', ['La cadena incluye a todos los organismos; la red, solo a las plantas', 'La red existe solo en el mar y la cadena solo en la tierra', 'No hay diferencia, son dos nombres para lo mismo'], 'La red representa mejor el mundo real.');
q('energia', '¿Qué son los organismos heterótrofos?', 'Los que obtienen su energía alimentándose de otros organismos', ['Los que producen su propio alimento con luz solar', 'Los que viven únicamente en ambientes sin oxígeno', 'Los que no necesitan energía para vivir'], 'Los autótrofos producen su alimento; los heterótrofos lo obtienen de otros.');
vf('energia', 'En un ecosistema la energía fluye en un solo sentido, mientras que la materia se recicla.', true, 'La energía se disipa como calor; los nutrientes vuelven con los descomponedores.');
vf('energia', 'Los descomponedores son organismos autótrofos.', false, 'Son heterótrofos: se alimentan de materia orgánica muerta.');
vf('energia', 'Las estaciones del año y las mareas son ejemplos de periodicidad, un factor abiótico.', true, 'La periodicidad es la frecuencia y regularidad de los procesos naturales.');
c('energia', 'En una pradera los productores almacenan 20 000 kcal/m²/año. Se cumple la regla del 10 %.', '¿Cuánta energía llega a los consumidores secundarios?', '200 kcal/m²/año', ['2 000 kcal/m²/año', '20 kcal/m²/año', '10 000 kcal/m²/año'], '20 000 → 2 000 (primarios) → 200 (secundarios).');
c('energia', '«El misterio de la energía perdida»: un conejo come 1 000 kcal de pasto, pero el zorro que se lo come solo aprovecha cerca de 100 kcal.', '¿Adónde fue el resto de la energía?', 'A calor, desechos y partes que no se consumen', ['Se destruyó por completo dentro del conejo', 'Regresó al Sol por la fotosíntesis', 'Quedó guardada en el pasto que sobrevivió'], 'La energía no se destruye: se transforma, sobre todo en calor.');
ord('energia', 'Ordena el recorrido de la energía en esta cadena', ['Sol', 'Girasol (productor)', 'Caracol (consumidor primario)', 'Pájaro (consumidor secundario)', 'Águila (consumidor terciario)'], 'La energía entra por los productores y avanza hacia los depredadores.');

q('redes', 'Según el artículo, ¿qué representan las redes tróficas?', 'Las interacciones depredador-presa en un tiempo y espacio determinados', ['Las rutas de migración de las especies entre países', 'La cantidad de lluvia que recibe cada ecosistema', 'El parentesco evolutivo entre especies cercanas'], 'En pocas palabras: quién se come a quién.');
q('redes', '¿Qué diferencia a una red trófica ponderada de una no ponderada?', 'La ponderada incluye la cantidad de materia que fluye entre especies', ['La ponderada solo incluye plantas y la no ponderada solo animales', 'La no ponderada mide biomasa y la ponderada mide temperatura', 'La ponderada se usa en el mar y la no ponderada en la tierra'], 'La no ponderada solo registra si existe o no la relación.');
q('redes', 'En la matriz adyacente, ¿qué significa un 1?', 'Que el depredador se alimenta de esa presa', ['Que la especie está en peligro de extinción', 'Que hay un solo individuo de la especie', 'Que no existe relación entre las especies'], 'Un 0 indica que no hay depredación.');
q('redes', '¿Cómo se calcula la conectividad (C) de una red trófica?', 'C = L / S²', ['C = S / L', 'C = L × S', 'C = S² / L'], 'Uniones observadas (L) entre el máximo de uniones posibles (S²).');
q('redes', '¿Qué es una especie tope?', 'La que se alimenta de otras y no es presa de ninguna', ['La que produce energía a partir de la luz solar', 'La que se alimenta solo de especies basales', 'La que tiene mayor número de individuos'], 'Ejemplos del artículo: tiburones, orca y felinos como el jaguar.');
q('redes', '¿Cuál es la principal desventaja de las redes ponderadas?', 'Necesitan muchos datos, difíciles de obtener', ['No permiten conocer el flujo de materia', 'Solo sirven para redes de dos especies', 'No pueden medir la diversidad'], 'A cambio, permiten conocer el flujo de materia entre especies.');
q('redes', '¿Para qué tipo de estudios son especialmente útiles las redes bipartitas?', 'Biogeografía o parasitismo', ['Geología o minería', 'Meteorología o astronomía', 'Economía o comercio'], 'Son un caso especial que puede ser ponderado o no.');
q('redes', '¿Qué concluyó May (1972) sobre diversidad y estabilidad?', 'Que a mayor número de especies, menor estabilidad', ['Que a mayor número de especies, mayor estabilidad', 'Que la estabilidad depende solo del clima', 'Que no hay relación entre depredador y presa'], 'Su resultado contradecía lo observado en la naturaleza; Pimm lo rebatió después.');
vf('redes', 'En una red trófica, la flecha inicia en la presa y termina en su depredador.', true, 'Indica hacia dónde va la energía o materia.');
vf('redes', 'Las redes tróficas no ponderadas miden la cantidad exacta de materia que fluye entre especies.', false, 'Eso lo hacen las redes ponderadas.');
vf('redes', 'Un ensayo académico es un resumen de un artículo sin la opinión del autor.', false, 'El ensayo es argumentativo: usa los datos del artículo para sustentar una postura.');
vf('redes', 'Los análisis de contenido estomacal y los isótopos estables sirven para conocer qué come un depredador.', true, 'También se usan observación en campo, excretas y ADN de las presas.');
c('redes', 'Una red trófica tiene 10 especies (S) y 20 uniones (L).', '¿Cuál es su densidad de uniones?', '2 uniones por especie', ['0,2 uniones por especie', '0,5 uniones por especie', '200 uniones por especie'], 'Densidad de uniones = L/S = 20/10 = 2. La conectividad sería 20/100 = 0,2.');
c('redes', 'Se quiere extraer más de un pez comercial y el plan solo estudia la población de ese pez.', 'Según el artículo, ¿qué le falta al plan?', 'Considerar los efectos indirectos sobre el resto de la red trófica', ['Eliminar primero a todos los depredadores del pez', 'Ignorar las especies que no tienen valor comercial', 'Usar un modelo en el que las presas se asignan al azar'], 'Afectar a una especie repercute en otras, directa e indirectamente.');
c('redes', 'En un ecosistema hay algas, peces pequeños que comen algas y orcas que nadie depreda.', '¿Cómo se clasifican los peces pequeños?', 'Especies intermedias', ['Especies basales', 'Especies tope', 'Especies bipartitas'], 'Comen basales y a su vez son comidas.');

q('relaciones', '¿Qué son las relaciones intraespecíficas?', 'Las que ocurren entre individuos de la misma especie', ['Las que ocurren entre poblaciones de especies diferentes', 'Las que ocurren entre los seres vivos y el suelo', 'Las que ocurren solo entre depredadores'], '«Intra» = dentro de la misma especie; «inter» = entre especies.');
q('relaciones', '¿En qué relación ambas especies se benefician?', 'Mutualismo', ['Comensalismo', 'Parasitismo', 'Depredación'], 'Ejemplo: las abejas obtienen néctar y las flores son polinizadas.');
q('relaciones', '¿En qué relación una especie se beneficia y la otra no se ve afectada?', 'Comensalismo', ['Mutualismo', 'Parasitismo', 'Competencia'], 'Ejemplo: aves que construyen nidos en los árboles.');
q('relaciones', '¿Qué tipo de relación existe entre una garrapata y un perro?', 'Parasitismo', ['Mutualismo', 'Comensalismo', 'Cooperación'], 'La garrapata se beneficia a costa del perro.');
q('relaciones', '¿Cuál de estos es un ejemplo de cooperación intraespecífica?', 'Lobos que cazan en manada', ['Abejas que polinizan flores', 'Un león que caza una cebra', 'Dos especies de aves que comen los mismos insectos'], 'Los lobos son de la misma especie y colaboran.');
q('relaciones', '¿Qué es la entomofagia?', 'La práctica de comer insectos', ['El estudio científico de los insectos', 'El uso de insecticidas en cultivos', 'La polinización hecha por insectos'], 'El estudio de los insectos es la entomología.');
q('relaciones', '¿Cuál es el mayor referente de entomofagia en las comunidades amazónicas del Ecuador?', 'El chonta kuru o mayón', ['El saltamontes de pradera', 'La hormiga argentina', 'La abeja melífera'], 'Es un gusano que vive en palmas como la chonta, el pambil y el palmito.');
q('relaciones', '¿Por qué la entomofagia puede reducir la huella de carbono?', 'Porque producir insectos requiere menos tierra, agua y alimento', ['Porque los insectos no contienen proteínas', 'Porque los insectos absorben el CO₂ de las fábricas', 'Porque se comen únicamente insectos importados'], 'Además, algunos insectos se alimentan de residuos orgánicos.');
vf('relaciones', 'La competencia puede ser tanto intraespecífica como interespecífica.', true, 'Puede haber competencia entre individuos de la misma especie o de especies distintas.');
vf('relaciones', 'La lucha de dos machos por una hembra es una relación interespecífica.', false, 'Son de la misma especie: es intraespecífica.');
vf('relaciones', 'En el parasitismo ambas especies resultan beneficiadas.', false, 'Solo se beneficia el parásito, a costa del hospedero.');
c('relaciones', 'En un bosque, dos especies distintas de aves se alimentan de los mismos insectos, que son escasos.', '¿Qué relación se presenta?', 'Competencia interespecífica', ['Competencia intraespecífica', 'Mutualismo', 'Comensalismo'], 'Especies diferentes que compiten por un recurso limitado.');
c('relaciones', 'Un colibrí se alimenta del néctar de una flor y, al hacerlo, transporta su polen a otras plantas.', '¿Qué tipo de relación es?', 'Mutualismo', ['Parasitismo', 'Depredación', 'Comensalismo'], 'El ave se alimenta y la planta se reproduce: ganan las dos.');
s('relaciones', '¿Cuáles son relaciones interespecíficas?', ['Depredación', 'Mutualismo', 'Comensalismo'], ['Caza en manada de lobos', 'Abejas que protegen su colmena'], 'Las otras dos ocurren dentro de una misma especie.');

q('poblacion', '¿En qué tres factores se basa el Índice de Desarrollo Humano (IDH)?', 'Salud, educación e ingreso per cápita', ['Salud, deporte y turismo', 'Educación, territorio y clima', 'Ingreso, exportaciones y población'], 'Los tres se combinan en una sola puntuación.');
q('poblacion', '¿Con qué indicador se mide la salud en el IDH?', 'Esperanza de vida al nacer', ['Número de hospitales', 'Cantidad de médicos por ciudad', 'Porcentaje de vacunados'], 'Indica los años que se espera que viva un recién nacido.');
q('poblacion', '¿Qué estudia la demografía?', 'La población, sus características, dinámicas y tendencias', ['Los ecosistemas y sus factores abióticos', 'La composición de los biocombustibles', 'El comercio internacional de especies'], 'Incluye tamaño, distribución, crecimiento y mortalidad.');
q('poblacion', '¿Qué es la biomasa?', 'La cantidad de materia orgánica presente en una población o ecosistema', ['La cantidad de minerales que contiene el subsuelo', 'El número de especies que viven en un bioma', 'El peso de los gases que hay en la atmósfera'], 'Puede convertirse en combustible.');
q('poblacion', '¿Cuál es la principal materia prima del bioetanol en Ecuador?', 'La caña de azúcar', ['El petróleo', 'El carbón mineral', 'El banano'], 'Se fermentan los azúcares del jugo de caña y luego se destilan.');
q('poblacion', '¿Qué composición tiene la gasolina Ecopaís?', '5 % bioetanol y 95 % gasolina', ['50 % bioetanol y 50 % gasolina', '95 % bioetanol y 5 % gasolina', '20 % bioetanol y 80 % diésel'], 'Es una mezcla para obtener combustibles más limpios.');
q('poblacion', '¿Qué tres procesos determinan el crecimiento poblacional?', 'Natalidad, mortalidad y migración', ['Natalidad, educación e ingreso', 'Mortalidad, clima y turismo', 'Migración, biomasa y energía'], 'Nacimientos, muertes y movimientos de personas.');
vf('poblacion', 'La biomasa se considera una fuente de energía renovable.', true, 'Proviene de materia orgánica que puede reponerse.');
vf('poblacion', 'Un ingreso per cápita alto garantiza siempre el bienestar de toda la población.', false, 'No siempre se relaciona directamente con el bienestar; por eso el IDH lo combina con salud y educación.');
vf('poblacion', 'El aserrín y los restos de comida pueden aprovecharse como biomasa.', true, 'Son residuos orgánicos de la industria maderera y urbanos.');
vf('poblacion', 'Los biocombustibles aumentan la dependencia del petróleo.', false, 'Ayudan a diversificar la matriz energética y a reducir esa dependencia.');
c('poblacion', 'Dos países tienen el mismo ingreso per cápita, pero en uno la esperanza de vida y la escolaridad son mucho mayores.', '¿Qué ocurrirá con su IDH?', 'Será mayor en el país con mejor salud y educación', ['Será igual, porque el ingreso es el mismo', 'Será menor en el país con mejor educación', 'No se puede calcular con esos factores'], 'El IDH combina los tres factores, no solo el ingreso.');
c('poblacion', 'Una planta recibe jugo de caña de azúcar para producir combustible.', '¿Qué proceso debe aplicar primero?', 'Fermentación de los azúcares', ['Destilación del alcohol', 'Mezcla con gasolina', 'Refinación del petróleo'], 'Primero se fermenta, luego se destila y al final se mezcla.');
ord('poblacion', 'Ordena la producción de la gasolina Ecopaís', ['Cosechar la caña de azúcar', 'Extraer el jugo', 'Fermentar los azúcares', 'Destilar el bioetanol', 'Mezclarlo con gasolina'], 'Fermentación antes que destilación.');

/* ───────────── UNIDAD 2 ───────────── */

q('recursos', '¿En qué tres categorías se dividen los recursos naturales según la clase?', 'Energéticos, minerales y biológicos', ['Sólidos, líquidos y gaseosos', 'Terrestres, marinos y aéreos', 'Públicos, privados y mixtos'], 'Ejemplos: hidroelectricidad, hierro y plantas medicinales.');
q('recursos', '¿Cuál de los siguientes es un recurso no renovable?', 'El petróleo', ['El viento', 'La biomasa', 'La energía solar'], 'Existe en cantidad limitada y no se renueva a escala humana.');
q('recursos', '¿Qué recurso se considera inagotable por su inmenso tamaño?', 'El Sol', ['El carbón', 'El hierro', 'El bosque'], 'Se usa para generar energía solar sin agotarlo.');
q('recursos', '¿Qué bioma NO existe en el Ecuador?', 'La tundra', ['El bosque tropical', 'La sabana seca', 'El océano'], 'La tundra es propia de zonas polares; tampoco hay taiga.');
q('recursos', '¿En qué provincias se encuentra el bosque tropical del Ecuador según la tabla de clase?', 'Esmeraldas, Napo, Orellana y Pastaza', ['Pichincha, Imbabura y Loja', 'Santa Elena y Loja', 'Guayas, El Oro y Azuay'], 'El ejemplo principal es la Amazonía ecuatoriana.');
q('recursos', '¿A qué tipo de bioma acuático pertenecen los manglares y los estuarios?', 'Salobre', ['De agua dulce', 'Marino profundo', 'Glaciar'], 'Tienen una concentración intermedia de salinidad.');
q('recursos', '¿Cuál es una causa principal de amenaza al bosque seco ecuatoriano?', 'La expansión de la agricultura y la ganadería', ['El derretimiento de los glaciares', 'La pesca industrial de altura', 'La falta de luz solar'], 'También la deforestación y el crecimiento urbanístico.');
q('recursos', '¿Qué amenaza afecta a la fauna y flora nativas de Galápagos?', 'La introducción de especies invasoras', ['La nieve permanente', 'La expansión de la taiga', 'La ausencia de turismo'], 'Se suman la sobrepesca, la contaminación y el cambio climático.');
vf('recursos', 'En el Ecuador existe taiga o bosque boreal.', false, 'La taiga es propia de lugares como Canadá y Rusia.');
vf('recursos', 'El hierro es un ejemplo de recurso mineral.', true, 'Se usa para producir acero.');
vf('recursos', 'Los recursos renovables nunca se agotan, aunque se exploten sin control.', false, 'Si se usan más rápido de lo que se regeneran, pueden agotarse, como un bosque o una pesquería.');
vf('recursos', 'Los manglares ayudan a proteger las costas y sostienen la pesca.', true, 'Son críticos para la biodiversidad marina y la pesca sostenible.');
c('recursos', 'Una región tiene lluvias abundantes todo el año, altas temperaturas, árboles altos y enorme variedad de especies.', '¿De qué bioma se trata?', 'Bosque tropical', ['Tundra', 'Desierto', 'Taiga'], 'Clima, precipitación, vegetación y fauna definen el bioma.');
c('recursos', 'Una comunidad debe elegir una fuente de electricidad que no dependa de un recurso limitado.', '¿Qué opción conviene?', 'Aerogeneradores que aprovechan el viento', ['Una planta que quema carbón', 'Un generador de diésel', 'Una central que usa derivados del petróleo'], 'El viento se renueva naturalmente.');
s('recursos', '¿Cuáles son amenazas de la Amazonía ecuatoriana?', ['Deforestación', 'Minería a gran escala', 'Expansión petrolera'], ['Formación de glaciares', 'Ausencia de lluvias todo el año'], 'También la afecta el cambio climático.');

q('biodiversidad', '¿A qué tres niveles se manifiesta la biodiversidad?', 'Genes, especies y ecosistemas', ['Células, tejidos y órganos', 'Agua, aire y suelo', 'Individuos, familias y ciudades'], 'Diversidad genética, de especies y de ecosistemas.');
q('biodiversidad', '¿Cuál de las siguientes es una causa de pérdida de biodiversidad?', 'La introducción de especies invasoras', ['La creación de áreas protegidas', 'La reforestación con especies nativas', 'La educación ambiental'], 'Junto a la degradación del hábitat, la sobreexplotación y el cambio climático.');
q('biodiversidad', '¿En qué evento se adoptó el Convenio sobre la Diversidad Biológica?', 'Cumbre de la Tierra de Río de Janeiro, 1992', ['Conferencia de Estocolmo, 1972', 'Cumbre de Johannesburgo, 2002', 'Asamblea General de la ONU, 2015'], 'Cuenta con 196 Partes.');
q('biodiversidad', '¿Qué caracteriza a un país megadiverso?', 'Tiene muchas especies endémicas y ecosistemas únicos', ['Tiene la mayor población humana de su región', 'Tiene el ingreso per cápita más alto', 'Tiene solo ecosistemas marinos'], 'Ecuador es uno de los países más biodiversos del planeta.');
q('biodiversidad', '¿Qué significan las siglas SNAP?', 'Sistema Nacional de Áreas Protegidas', ['Servicio Nacional de Agua Potable', 'Secretaría Nacional de Asuntos Pesqueros', 'Sociedad Natural de Animales y Plantas'], 'Protege la biodiversidad y los recursos naturales del país.');
q('biodiversidad', 'Según la clase, ¿qué porcentaje del territorio nacional corresponde al SNAP?', '19,41 %', ['5,20 %', '33,33 %', '50,10 %'], 'Comprende más de 26 millones de hectáreas.');
q('biodiversidad', '¿Qué organización establece los estándares globales para la gestión de áreas protegidas?', 'UICN', ['OMC', 'FMI', 'OMS'], 'Unión Internacional para la Conservación de la Naturaleza (IUCN en inglés).');
q('biodiversidad', '¿Cuál de estos es un servicio ecosistémico?', 'La polinización de cultivos', ['La venta de automóviles', 'La extracción de petróleo', 'La construcción de carreteras'], 'También la regulación del clima y el suministro de agua limpia.');
vf('biodiversidad', 'La pérdida de una sola especie puede tener efectos impredecibles en el resto del ecosistema.', true, 'Cada especie cumple una función específica.');
vf('biodiversidad', 'La biodiversidad solo tiene importancia ambiental, no económica.', false, 'También genera ingresos por turismo, agricultura, pesca e industria farmacéutica.');
vf('biodiversidad', 'Una especie endémica vive de forma natural en todos los continentes.', false, 'Es exclusiva de una zona geográfica determinada.');
vf('biodiversidad', 'El aumento de biodiversidad y el regreso de especies sensibles indican que una recuperación funciona.', true, 'Son indicadores de éxito vistos en la actividad de clase.');
c('biodiversidad', 'Tu grupo diseña la recuperación de un bosque degradado donde una planta introducida desplaza a las nativas.', '¿Qué estrategia responde mejor al problema?', 'Controlar la especie invasora y reforestar con nativas', ['Sembrar más de la planta introducida', 'Retirar a todos los animales del bosque', 'Esperar sin hacer diagnóstico ni monitoreo'], 'Se ataca la causa y se restaura el hábitat.');
c('biodiversidad', 'Con recursos limitados, debes priorizar qué especie proteger primero en un ecosistema degradado.', '¿Cuál conviene priorizar?', 'Una especie clave que mantiene funciones del ecosistema', ['La especie más fácil de fotografiar', 'Una especie introducida muy abundante', 'La especie con mayor valor en tiendas de mascotas'], 'Se priorizan especies clave, en peligro o que estructuran el ecosistema.');
ord('biodiversidad', 'Ordena las etapas del diseño de recuperación de un ecosistema', ['Diagnóstico del problema', 'Estrategias de recuperación', 'Priorización de especies', 'Indicadores de éxito'], 'Es el orden trabajado en la actividad en clases.');

/* ───────────── UNIDAD 3 ───────────── */

q('contaminacion', '¿Qué son los contaminantes primarios del aire?', 'Los que se emiten directamente desde la fuente', ['Los que se forman por reacciones en la atmósfera', 'Los que existen solo dentro de las viviendas', 'Los que no afectan la salud humana'], 'Ejemplos: monóxido de carbono, dióxido de azufre y hollín.');
q('contaminacion', '¿Por qué las partículas PM2,5 son más peligrosas que las PM10?', 'Porque llegan a lo profundo del pulmón y pueden pasar a la sangre', ['Porque son más grandes y se ven a simple vista', 'Porque solo se producen en los volcanes', 'Porque caen al suelo de inmediato'], 'Miden 2,5 micrómetros o menos.');
q('contaminacion', '¿Qué gases originan principalmente la lluvia ácida?', 'Óxidos de azufre y óxidos de nitrógeno', ['Oxígeno y nitrógeno molecular', 'Helio y argón', 'Metano y vapor de agua'], 'Reaccionan con el agua de la atmósfera y forman ácidos.');
q('contaminacion', '¿Qué es la eutrofización?', 'Exceso de nutrientes en el agua que provoca crecimiento de algas y falta de oxígeno', ['Pérdida de sal en el océano que provoca la muerte de los corales', 'Aumento de ruido en las ciudades que altera a las aves', 'Acumulación de plástico en el suelo que impide la siembra'], 'La causan fertilizantes y aguas residuales con nitrógeno y fósforo.');
q('contaminacion', '¿De qué color es el recipiente para residuos orgánicos según la norma ecuatoriana INEN 2841?', 'Verde', ['Azul', 'Negro', 'Rojo'], 'Verde: orgánicos. Azul: reciclables. Negro: no reciclables. Rojo: peligrosos.');
q('contaminacion', '¿Cuál de estos residuos domiciliarios es peligroso?', 'Pilas usadas', ['Cáscaras de fruta', 'Botellas de vidrio', 'Cartón limpio'], 'Contienen metales que contaminan el suelo y el agua.');
q('contaminacion', '¿Cuál es la principal fuente de contaminación del aire en la mayoría de las ciudades?', 'La quema de combustibles fósiles en vehículos e industrias', ['La respiración de las plantas en la noche', 'La evaporación del agua de los ríos', 'El uso de bicicletas y patinetas'], 'Emite material particulado, CO, NOx y SO₂.');
q('contaminacion', '¿Qué tipo de contaminación produce el exceso de ruido?', 'Acústica', ['Lumínica', 'Térmica', 'Radiactiva'], 'Puede causar estrés, problemas de sueño y pérdida de audición.');
q('contaminacion', '¿Cuál es el orden de prioridad de las 3R?', 'Reducir, reutilizar y reciclar', ['Reciclar, reutilizar y reducir', 'Reutilizar, reciclar y reducir', 'Reciclar, reducir y recuperar'], 'Lo mejor es no generar el residuo.');
vf('contaminacion', 'El ozono troposférico es un contaminante secundario.', true, 'Se forma cuando los óxidos de nitrógeno y los compuestos orgánicos volátiles reaccionan con la luz solar.');
vf('contaminacion', 'La contaminación del aire solo afecta a los pulmones.', false, 'También aumenta el riesgo de enfermedades cardiovasculares, derrames cerebrales y cáncer.');
vf('contaminacion', 'Arrojar agua caliente de una industria a un río es contaminación térmica.', true, 'Eleva la temperatura y reduce el oxígeno disuelto.');
vf('contaminacion', 'El ozono de la estratosfera es dañino porque deja pasar toda la radiación ultravioleta.', false, 'El ozono estratosférico nos protege porque filtra gran parte de la radiación ultravioleta.');
c('contaminacion', 'En el inventario de residuos de una casa se pesan 10 kg en una semana: 6 kg son restos de comida.', '¿Qué porcentaje es orgánico y qué tratamiento conviene?', '60 %, compostaje', ['60 %, relleno de residuos peligrosos', '6 %, compostaje', '40 %, reciclaje de vidrio'], '6/10 = 60 %. Los restos de comida se pueden compostar.');
c('contaminacion', 'Los fertilizantes de un cultivo llegan a una laguna. Semanas después el agua está verde y aparecen peces muertos.', '¿Qué ocurrió?', 'Eutrofización', ['Lluvia ácida', 'Contaminación lumínica', 'Inversión térmica'], 'Las algas crecen y, al descomponerse, se consume el oxígeno.');
s('contaminacion', '¿Cuáles residuos van en el recipiente de reciclables?', ['Botella plástica limpia', 'Papel periódico', 'Lata de aluminio'], ['Cáscara de plátano', 'Pila usada'], 'La cáscara es orgánica y la pila es un residuo peligroso.');

q('clima', '¿Qué es el efecto invernadero?', 'Un proceso natural en el que ciertos gases retienen parte del calor de la Tierra', ['Un fenómeno creado por el ser humano que no existía antes de las fábricas', 'La destrucción de la capa de ozono por los aerosoles', 'El enfriamiento de los polos durante el invierno'], 'Sin él la Tierra sería demasiado fría; el problema es su intensificación.');
q('clima', '¿Cuál es la principal causa humana del calentamiento global?', 'La quema de combustibles fósiles', ['La rotación de la Tierra', 'El uso de energía eólica', 'Las erupciones volcánicas'], 'Libera grandes cantidades de CO₂.');
q('clima', '¿Cuál de los siguientes es un gas de efecto invernadero?', 'Metano (CH₄)', ['Oxígeno (O₂)', 'Nitrógeno (N₂)', 'Argón (Ar)'], 'También CO₂, N₂O, gases fluorados y vapor de agua.');
q('clima', '¿Qué actividad es una fuente importante de metano?', 'La ganadería y los rellenos sanitarios', ['La energía solar y la eólica', 'La reforestación de montañas', 'La pesca con anzuelo'], 'La digestión del ganado y la descomposición de residuos emiten metano.');
q('clima', '¿Qué busca el Acuerdo de París?', 'Mantener el calentamiento muy por debajo de 2 °C y procurar no superar 1,5 °C', ['Eliminar todos los gases de la atmósfera antes de 2020', 'Prohibir el comercio de especies en peligro de extinción', 'Reducir la temperatura del planeta en 10 °C'], 'La referencia son los niveles preindustriales.');
q('clima', '¿Cuál es la diferencia entre tiempo y clima?', 'El tiempo es el estado momentáneo de la atmósfera; el clima, su promedio en décadas', ['El tiempo se mide en los polos; el clima, solo en los trópicos', 'El tiempo es un promedio de años; el clima cambia cada hora', 'No hay diferencia, se usan como sinónimos en ciencia'], 'Un día frío no contradice el calentamiento global.');
q('clima', '¿Por qué el océano se está acidificando?', 'Porque absorbe parte del CO₂ de la atmósfera', ['Porque recibe menos luz solar', 'Porque pierde toda su sal', 'Porque aumentan los peces'], 'El CO₂ forma ácido carbónico y afecta a corales y moluscos.');
q('clima', '¿Cuál es un ejemplo de medida de mitigación?', 'Reemplazar carbón por energía solar', ['Construir muros contra inundaciones', 'Sembrar cultivos resistentes a la sequía', 'Instalar alertas tempranas de huracanes'], 'Mitigar es reducir emisiones; las otras son adaptación.');
vf('clima', 'La deforestación contribuye al cambio climático.', true, 'Libera el carbono almacenado y reduce su absorción.');
vf('clima', 'El cambio climático y el agujero de la capa de ozono son el mismo problema.', false, 'El primero se debe a gases de efecto invernadero; el segundo, sobre todo a los clorofluorocarbonos.');
vf('clima', 'El derretimiento de glaciares y la expansión del agua al calentarse elevan el nivel del mar.', true, 'Son las dos causas principales del aumento del nivel del mar.');
vf('clima', 'Adaptarse al cambio climático significa reducir las emisiones de gases.', false, 'Eso es mitigación. Adaptarse es ajustarse a los impactos.');
c('clima', 'Una comunidad costera restaura manglares. Estos capturan carbono y además frenan el oleaje.', '¿Qué tipo de medida es?', 'Mitigación y adaptación a la vez', ['Solo mitigación', 'Solo adaptación', 'Ninguna de las dos'], 'Capturar CO₂ es mitigar; proteger la costa es adaptarse.');
c('clima', 'Una persona dice: «Hoy hizo mucho frío en Quito, así que el calentamiento global no existe».', '¿Cuál es el error?', 'Confunde el tiempo de un día con el clima de décadas', ['Confunde mitigación con adaptación', 'Confunde oxígeno con metano', 'Confunde latitud con altitud'], 'El calentamiento se mide con promedios globales de largo plazo.');
s('clima', '¿Cuáles son efectos del calentamiento global?', ['Aumento del nivel del mar', 'Eventos extremos más intensos', 'Cambios en las rutas migratorias'], ['Aumento de los glaciares', 'Desaparición de la gravedad'], 'También la acidificación del océano y la pérdida de biodiversidad.');

q('vacunas', '¿Qué tipo de estudio es la lectura sobre vacunas COVID-19 y trastornos neurológicos?', 'Una revisión narrativa', ['Un ensayo clínico aleatorizado', 'Un experimento con animales', 'Una encuesta de opinión'], 'Reúne e interpreta estudios ya publicados.');
q('vacunas', '¿Cuál es el objetivo de la revisión?', 'Examinar las respuestas inmunes a las vacunas y su posible papel en complicaciones neurológicas', ['Demostrar que todas las vacunas causan enfermedades neurológicas', 'Comparar el precio de las vacunas en distintos países', 'Diseñar una vacuna nueva contra la gripe'], 'Analiza respuestas inmunitarias y reacciones adversas.');
q('vacunas', '¿Qué es el mimetismo molecular?', 'La similitud entre un antígeno y proteínas propias, que puede confundir al sistema inmune', ['La copia exacta del ADN humano dentro de la vacuna', 'La capacidad del virus de volverse invisible al microscopio', 'La mezcla de dos vacunas distintas en una sola dosis'], 'Es uno de los mecanismos propuestos, no demostrado de forma definitiva.');
q('vacunas', '¿Qué plataforma usan las vacunas de Pfizer-BioNTech y Moderna?', 'ARN mensajero', ['Virus inactivado', 'Vector viral', 'Bacteria atenuada'], 'AstraZeneca y Janssen usan vectores virales.');
q('vacunas', '¿Qué dice la revisión sobre la causalidad entre vacunas y trastornos neurológicos?', 'Que el papel causal sigue siendo incierto', ['Que está demostrada para todos los trastornos', 'Que fue descartada para siempre', 'Que depende del país del paciente'], 'Muchos casos muestran solo una relación temporal.');
q('vacunas', '¿Qué ocurre en el síndrome de Guillain-Barré?', 'El sistema inmune ataca a los nervios periféricos', ['Se rompen los huesos largos', 'Se infecta el hígado', 'Se detiene la producción de insulina'], 'Es uno de los trastornos analizados en la lectura.');
q('vacunas', '¿Cuál es el balance general de la revisión?', 'Los eventos graves son raros y los beneficios superan los riesgos', ['Los eventos graves son frecuentes y conviene suspender la vacunación', 'No hay ningún evento adverso reportado', 'Los riesgos y beneficios no se pueden comparar'], 'Aun así, recomienda mantener la vigilancia.');
vf('vacunas', 'Que un síntoma aparezca después de vacunarse demuestra que la vacuna lo causó.', false, 'Una relación temporal no prueba causalidad; puede ser coincidencia.');
vf('vacunas', 'Según la revisión, el riesgo de ictus o Guillain-Barré es mayor tras una COVID-19 grave que tras la vacunación.', true, 'Es uno de los argumentos del balance beneficio-riesgo.');
vf('vacunas', 'Una revisión narrativa demuestra causa y efecto igual que un experimento controlado.', false, 'Resume e interpreta literatura; no manipula variables.');
vf('vacunas', 'La parálisis de Bell afecta a los músculos de la cara.', true, 'Es una parálisis del nervio facial.');
c('vacunas', 'Un titular dice: «Persona sufre ictus una semana después de vacunarse: la vacuna es culpable».', '¿Qué crítica es correcta según la lectura?', 'Confunde una asociación temporal con causalidad', ['Ignora que los ictus no existen', 'Usa mal el nombre de la vacuna', 'Debería citar el precio de la dosis'], 'Hace falta comparar con la frecuencia esperada en la población.');
c('vacunas', 'Un estudiante debe argumentar en clase si conviene vacunarse usando la revisión.', '¿Qué argumento está mejor respaldado?', 'Hay eventos neurológicos raros en estudio, pero el beneficio supera el riesgo', ['No existe ningún efecto adverso, por lo que no hace falta vigilancia', 'Los casos reportados prueban que la vacuna es más peligrosa que el virus', 'Como es una revisión, sus conclusiones no tienen ningún valor'], 'Reconoce la incertidumbre y el balance de la evidencia.');

/* ───────────── UNIDAD 4 · preguntas nuevas ───────────── */

q('cms', '¿Con qué otro nombre se conoce a la Convención sobre Especies Migratorias (CMS)?', 'Convención de Bonn', ['Convención de Washington', 'Convención de Ramsar', 'Convención de Basilea'], 'Se firmó en Bonn, Alemania, en 1979. La de Washington es CITES.');
q('cms', '¿En qué ciudad se celebró la COP14 de la CMS?', 'Samarcanda, Uzbekistán', ['Nagoya, Japón', 'Johannesburgo, Sudáfrica', 'Addis Abeba, Etiopía'], 'Se realizó en febrero de 2024.');
q('cms', '¿Por qué una especie migratoria necesita cooperación internacional?', 'Porque cruza fronteras y depende de hábitats en varios países', ['Porque siempre vive en aguas internacionales', 'Porque ningún país tiene leyes ambientales', 'Porque solo puede reproducirse en zoológicos'], 'Protegerla en un solo país no alcanza.');
vf('cms', 'La CMS protege únicamente a las aves migratorias.', false, 'Incluye especies terrestres, acuáticas y aviarias.');
c('cms', 'Una especie migratoria no está en peligro de extinción, pero su estado es desfavorable y varios países quieren firmar un acuerdo para manejarla.', '¿En qué apéndice de la CMS encaja?', 'Apéndice II', ['Apéndice I', 'Apéndice III', 'En ninguno'], 'El Apéndice II reúne especies que requieren acuerdos internacionales. La CMS no tiene Apéndice III.');
c('cms', 'Pescadores de la costa reportan tortugas marinas atrapadas en palangres y redes.', '¿Cómo se llama esta amenaza?', 'Captura incidental', ['Biopiratería', 'Sucesión ecológica', 'Comercio regulado'], 'Se captura una especie que no era el objetivo de la pesca.');
c('cms', 'En agosto, turistas observan ballenas jorobadas con crías frente a Puerto López, Manabí.', '¿Por qué están ahí?', 'Porque migran a aguas cálidas para reproducirse y parir', ['Porque buscan krill antártico en la costa ecuatorial', 'Porque hibernan dentro de los manglares', 'Porque escapan del hielo de los Andes'], 'Se alimentan en la Antártida y se reproducen en aguas tropicales entre junio y octubre.');

q('cites', '¿En qué apéndice de CITES están las especies que un país protege y para las que pide ayuda a otros?', 'Apéndice III', ['Apéndice I', 'Apéndice II', 'Apéndice IV'], 'CITES tiene tres apéndices, según el nivel de protección.');
q('cites', '¿Qué institución es la Autoridad Científica CITES en Ecuador, según la lección?', 'INABIO', ['AGROCALIDAD', 'SRI', 'INEC'], 'Instituto Nacional de Biodiversidad. La Autoridad Administrativa es el MAATE.');
q('cites', '¿Qué caracteriza a las especies del Apéndice II de CITES?', 'Su comercio se permite, pero controlado con permisos', ['Su comercio está prohibido en todos los casos', 'Su comercio es libre y sin documentos', 'Solo incluye animales domésticos'], 'No están necesariamente en peligro, pero podrían llegar a estarlo sin control.');
vf('cites', 'CITES regula el comercio internacional, no el comercio dentro de un solo país.', true, 'El comercio interno lo regulan las leyes nacionales.');
vf('cites', 'CITES protege solo a los animales, no a las plantas.', false, 'También incluye plantas, como orquídeas y cedro.');
c('cites', 'Una empresa quiere exportar cedro (Cedrela odorata), especie del Apéndice II.', '¿Qué evaluación científica debe existir antes del permiso?', 'El Dictamen de Extracción No Perjudicial', ['El Estudio de Impacto Vial', 'El Índice de Desarrollo Humano', 'El Análisis de Ciclo de Vida'], 'Lo emite la Autoridad Científica (INABIO).');
c('cites', 'Un turista quiere llevarse a su país un loro silvestre del Apéndice I para venderlo.', '¿Qué dice CITES?', 'Está generalmente prohibido por ser con fines comerciales', ['Se permite si paga un impuesto municipal', 'Se permite si viaja dentro de una jaula', 'Solo necesita un certificado de vacunas'], 'El Apéndice I prohíbe el comercio internacional comercial, salvo excepciones estrictas.');

q('nagoya', '¿Qué es el biocomercio?', 'Comercio de bienes y servicios de la biodiversidad nativa con criterios de sostenibilidad', ['Venta de productos químicos para la agricultura industrial', 'Intercambio de especies en peligro sin permisos', 'Importación de tecnología para combustibles fósiles'], 'Incluye criterios ambientales, sociales y económicos.');
q('nagoya', '¿Qué significan las siglas CMA en el Protocolo de Nagoya?', 'Condiciones Mutuamente Acordadas', ['Certificado de Manejo Ambiental', 'Consejo Mundial del Agua', 'Control de Mercados Agrícolas'], 'Definen cómo se usa el recurso y cómo se reparten los beneficios.');
q('nagoya', '¿De qué convenio es un acuerdo suplementario el Protocolo de Nagoya?', 'Convenio sobre la Diversidad Biológica', ['Convención CITES', 'Acuerdo de París', 'Acuerdo MSF de la OMC'], 'Desarrolla su tercer objetivo: el reparto justo y equitativo de beneficios.');
vf('nagoya', 'Los conocimientos tradicionales asociados a recursos genéticos quedan fuera del Protocolo de Nagoya.', false, 'El Protocolo también protege esos conocimientos.');
vf('nagoya', 'Vender cacao nativo cosechado de forma sostenible y con pago justo a la comunidad es un ejemplo de biocomercio.', true, 'Aprovecha la biodiversidad nativa con criterios ambientales, sociales y económicos.');
c('nagoya', 'Una farmacéutica patenta un medicamento basado en una planta y en el saber de una comunidad amazónica, sin pedir permiso ni compensarla.', '¿Cómo se llama esta práctica?', 'Biopiratería', ['Biocomercio', 'Manejo adaptativo', 'Equivalencia'], 'Faltaron el Consentimiento Fundamentado Previo y las Condiciones Mutuamente Acordadas.');
c('nagoya', 'Un laboratorio extranjero quiere estudiar una rana ecuatoriana para desarrollar un analgésico.', '¿Qué debe hacer primero según Nagoya?', 'Obtener el Consentimiento Fundamentado Previo', ['Publicar los resultados en una revista', 'Exportar la rana y avisar después', 'Pedir un certificado fitosanitario'], 'Primero el consentimiento; después se acuerdan las condiciones y el reparto de beneficios.');
ord('nagoya', 'Ordena el acceso legal a un recurso genético', ['Solicitar el acceso', 'Obtener el Consentimiento Fundamentado Previo', 'Firmar las Condiciones Mutuamente Acordadas', 'Investigar y usar el recurso', 'Compartir los beneficios'], 'CFP y CMA van antes de usar el recurso.');

q('msf', '¿Qué acredita un certificado fitosanitario?', 'Que el producto vegetal está libre de plagas reglamentadas', ['Que la especie no está amenazada por el comercio', 'Que el producto tiene el precio correcto', 'Que el exportador pagó sus impuestos'], 'El permiso CITES acredita otra cosa: legalidad y sostenibilidad.');
vf('msf', 'Las medidas fitosanitarias se relacionan con la sanidad de las plantas.', true, '«Fito» significa planta; «zoo», animal.');
c('msf', 'Un contenedor de madera ecuatoriana llega a Europa con una plaga que no existe allí.', '¿Qué riesgo ecológico buscan evitar las medidas fitosanitarias?', 'La introducción de una especie que dañe cultivos y redes tróficas nativas', ['El aumento del precio de los fertilizantes', 'La pérdida de empleo en las aduanas', 'El cambio de color de la madera'], 'Las plagas cuarentenarias pueden devastar ecosistemas.');
c('msf', 'Un exportador de cedro tiene el certificado de AGROCALIDAD y cree que con eso basta.', '¿Qué documento le falta?', 'El permiso de exportación CITES', ['El registro civil', 'El Consentimiento Fundamentado Previo', 'La licencia de conducir'], 'Son requisitos independientes y acumulativos.');

q('addis', '¿En el marco de qué convenio se adoptaron los Principios de Addis Abeba?', 'Convenio sobre la Diversidad Biológica', ['Convención CITES', 'Convención de Bonn', 'Acuerdo MSF'], 'Se adoptaron en 2004.');
q('addis', '¿Cuántos principios conforman los Principios y Directrices de Addis Abeba?', '14', ['3', '8', '17'], 'Son catorce. Diecisiete son los ODS y ocho eran los ODM.');
q('addis', '¿Qué papel dan los Principios de Addis Abeba a las comunidades locales?', 'Participar en las decisiones y recibir beneficios equitativos', ['Abandonar el territorio donde viven', 'Vender los recursos sin ningún registro', 'Obedecer a las empresas transnacionales'], 'Promueven la gobernanza participativa.');
vf('addis', 'El uso sostenible permite aprovechar la biodiversidad siempre que no disminuya a largo plazo.', true, 'No se trata de prohibir todo uso, sino de mantener el potencial del recurso.');
vf('addis', 'El manejo adaptativo consiste en mantener siempre las mismas reglas, sin importar el monitoreo.', false, 'Consiste justamente en ajustar las prácticas según el monitoreo.');
vf('addis', 'Los Principios de Addis Abeba prohíben cualquier uso económico de la naturaleza.', false, 'Orientan su uso sostenible.');
c('addis', 'Una comunidad nota en su monitoreo que la población de conchas del manglar bajó 30 %, y decide reducir la cuota de recolección.', '¿Qué principio aplica?', 'Manejo adaptativo', ['Equivalencia', 'Biopiratería', 'Doble inclusión'], 'Ajusta la práctica según los datos del monitoreo.');
c('addis', 'Un proyecto quiere cosechar frutos silvestres para hacer mermelada.', '¿Qué diseño respeta mejor los Principios de Addis Abeba?', 'Cosecha parcial con monitoreo y reparto acordado con la comunidad', ['Cosecha total el primer año para recuperar la inversión', 'Cosecha sin registro para reducir trámites', 'Reemplazo del bosque por un monocultivo del mismo fruto'], 'Mantiene el recurso y comparte los beneficios.');
s('addis', '¿Qué acciones son coherentes con los Principios de Addis Abeba?', ['Respetar los ciclos de regeneración', 'Monitorear la población', 'Repartir los ingresos con equidad'], ['Fijar cuotas aunque la población colapse', 'Excluir a las comunidades locales'], 'Uso sostenible, manejo adaptativo y equidad.');

q('cumbres', '¿Cuál es el título del Informe Brundtland?', 'Nuestro Futuro Común', ['Primavera Silenciosa', 'Los Límites del Crecimiento', 'Agenda 2030'], 'Se publicó en 1987.');
q('cumbres', '¿Qué significa equidad intergeneracional?', 'Justicia entre las generaciones presentes y futuras', ['Igualdad de salario entre países vecinos', 'Reparto de tierras entre hermanos', 'Intercambio de semillas entre regiones'], 'Es la base de la definición de desarrollo sostenible.');
vf('cumbres', 'La Cumbre de la Tierra de Río (1992) fue posterior al Informe Brundtland (1987).', true, 'El informe sirvió de base para la cumbre.');
c('cumbres', 'Un país talará todo su bosque este año para crecer económicamente.', '¿Qué idea de Brundtland contradice?', 'No comprometer la capacidad de las generaciones futuras', ['La libertad de comercio entre países', 'La exploración espacial pacífica', 'La reciprocidad financiera'], 'Agota un recurso que las futuras generaciones necesitarán.');
c('cumbres', 'Una cumbre presenta un plan con acciones concretas que une la lucha contra la pobreza con el cuidado de los recursos naturales.', '¿A cuál se parece más?', 'Johannesburgo 2002', ['Estocolmo 1972', 'El Día de la Tierra 1970', 'Samarcanda 2024'], 'Su aporte distintivo fue la implementación práctica.');
ord('cumbres', 'Ordena los hitos del desarrollo sostenible', ['Informe Brundtland', 'Cumbre de la Tierra en Río', 'Cumbre de Johannesburgo', 'Agenda 2030 y los ODS'], '1987 → 1992 → 2002 → 2015.');

q('ods', '¿Qué ODS corresponde a «Agua limpia y saneamiento»?', 'ODS 6', ['ODS 3', 'ODS 11', 'ODS 14'], 'ODS 14 es Vida submarina; no los confundas.');
q('ods', '¿Cuántos eran los Objetivos de Desarrollo del Milenio, anteriores a los ODS?', '8', ['14', '17', '21'], 'Estuvieron vigentes entre 2000 y 2015.');
c('ods', 'En tu mapa de problemas incluyes: «Las fábricas del cantón desechan plásticos y la gente compra productos de un solo uso».', '¿Con qué ODS se relaciona más directamente?', 'ODS 12: Producción y consumo responsables', ['ODS 4: Educación de calidad', 'ODS 16: Paz, justicia e instituciones sólidas', 'ODS 5: Igualdad de género'], 'Trata de la forma en que producimos y consumimos.');
c('ods', 'La tala de un páramo reduce el agua que llega a una ciudad y a los cultivos.', '¿Qué cadena de ODS se ve afectada?', 'ODS 15, ODS 6 y ODS 2', ['ODS 4, ODS 5 y ODS 16', 'ODS 9, ODS 10 y ODS 17', 'ODS 7, ODS 8 y ODS 9'], 'Ecosistemas terrestres, agua y alimentación están conectados.');
s('ods', '¿Qué ODS se relacionan directamente con la biosfera?', ['ODS 13: Acción por el clima', 'ODS 14: Vida submarina', 'ODS 15: Vida de ecosistemas terrestres'], ['ODS 8: Trabajo decente', 'ODS 9: Industria e innovación'], 'Junto al ODS 6 forman la base ambiental de los demás.');

q('acv', '¿Qué evalúa el Análisis de Ciclo de Vida (ACV)?', 'Los impactos ambientales de un producto durante todas sus etapas', ['El tiempo de vida de una especie en cautiverio', 'La ganancia económica de un producto en un año', 'La cantidad de personas que compran un producto'], 'Puede aplicarse a productos, procesos o servicios.');
q('acv', '¿Cuáles son las normas ISO de referencia para el ACV?', 'ISO 14040 e ISO 14044', ['ISO 9001 e ISO 9004', 'ISO 27001 e ISO 27002', 'ISO 45001 e ISO 22000'], 'Pertenecen a la familia ISO 14000 de gestión ambiental.');
q('acv', '¿Cuál es la primera fase de un ACV?', 'Definición del objetivo y el alcance', ['Análisis de inventario', 'Evaluación de impacto', 'Interpretación'], 'Ahí se fijan los límites del estudio y la unidad funcional.');
q('acv', '¿Qué se hace en el análisis de inventario?', 'Cuantificar entradas y salidas: energía, agua, materiales y emisiones', ['Decidir el precio final de venta del producto', 'Elegir el nombre y el logotipo del producto', 'Redactar únicamente las conclusiones del estudio'], 'Después esos datos se convierten en impactos.');
q('acv', '¿Qué significa un enfoque «de la cuna a la tumba»?', 'Que abarca desde la materia prima hasta la disposición final', ['Que abarca solo la fabricación en la planta', 'Que abarca solo el uso del consumidor', 'Que se aplica únicamente a seres vivos'], '«De la cuna a la puerta» llega solo hasta la salida de la fábrica.');
q('acv', '¿Para qué sirve la unidad funcional?', 'Para comparar productos que cumplen la misma función', ['Para calcular el salario de los trabajadores', 'Para medir la temperatura de la fábrica', 'Para contar las especies de un ecosistema'], 'Ejemplo: 1 litro de bebida servido.');
q('acv', '¿Cuál de estas es una categoría de impacto en un ACV?', 'Potencial de calentamiento global', ['Popularidad de la marca', 'Número de seguidores', 'Color del envase'], 'Otras: acidificación, eutrofización y consumo de agua.');
vf('acv', 'La etapa de uso de un producto puede ser la de mayor impacto ambiental.', true, 'Ocurre, por ejemplo, con un auto a gasolina o un refrigerador.');
vf('acv', 'Un producto reciclable siempre tiene menos impacto que cualquier otro.', false, 'Depende de todo el ciclo: producción, transporte, uso y si de verdad se recicla.');
vf('acv', 'El transporte del producto no se considera en un ACV completo.', false, 'La distribución es una de las etapas del ciclo.');
vf('acv', 'La interpretación permite identificar las etapas críticas y proponer mejoras.', true, 'Es la fase final y se conecta con todas las demás.');
c('acv', 'Comparas una bolsa de tela y una de plástico. La de tela contamina más al fabricarse, pero se usa cientos de veces.', '¿Qué unidad funcional permite compararlas con justicia?', 'Transportar 100 compras del supermercado', ['El color de cada bolsa', 'El peso de una sola bolsa vacía', 'El precio de una bolsa en la tienda'], 'Ambas deben cumplir la misma función la misma cantidad de veces.');
c('acv', 'En el ACV de una botella plástica descubres que casi todo el impacto está en la extracción de petróleo y la fabricación.', '¿Qué mejora ataca la etapa crítica?', 'Usar plástico reciclado y reutilizar la botella', ['Cambiar el color de la etiqueta', 'Colocar la botella en otra repisa', 'Imprimir un catálogo más grande'], 'Reduce la materia prima virgen, donde está el mayor impacto.');
ord('acv', 'Ordena las etapas del ciclo de vida de un producto', ['Extracción de materias primas', 'Fabricación', 'Distribución', 'Uso', 'Reciclaje o disposición final'], 'De la cuna a la tumba.');
ord('acv', 'Ordena las cuatro fases de un estudio de ACV', ['Definición de objetivo y alcance', 'Análisis de inventario', 'Evaluación de impacto', 'Interpretación'], 'Según ISO 14040 y 14044.');

/* ───────────── LECCIÓN ANTERIOR · 50 preguntas ───────────── */

past(1, 'cms', '¿Cuál es el objetivo principal de la Convención sobre la Conservación de las Especies Migratorias de Animales Silvestres (CMS)?', ['Regular exclusivamente el comercio internacional de mascotas exóticas.', 'Conservar las especies terrestres, acuáticas y aviarias que cruzan fronteras jurisdiccionales nacionales a lo largo de su ciclo biológico.', 'Prohibir la pesca artesanal en todas las aguas territoriales del Pacífico.', 'Otorgar patentes sobre recursos genéticos marinos.'], 'b', 'La clave es «cruzan fronteras»: por eso se necesita cooperación internacional.');
past(2, 'cms', 'En el marco de la CMS, ¿qué implica que una especie sea incluida en el Apéndice I?', ['Que tiene un estado de conservación favorable y puede aprovecharse libremente.', 'Que se encuentra en peligro de extinción en toda o parte importante de su área de distribución, exigiendo protección estricta a los Estados del área de distribución.', 'Que solo requiere acuerdos bilaterales de turismo científico.', 'Que es una especie exótica invasora sujeta a erradicación.'], 'b', 'Apéndice I = en peligro y protección estricta.');
past(3, 'cms', '¿Qué característica define a las especies listadas en el Apéndice II de la CMS?', ['Son especies ya extintas en estado silvestre.', 'Son especies con un estado de conservación desfavorable que requieren acuerdos internacionales para su conservación y ordenación, o que se beneficiarían significativamente de la cooperación internacional.', 'Son especies endémicas que nunca abandonan un solo país.', 'Son plantas cultivadas únicamente en jardines botánicos.'], 'b', 'Apéndice II = estado desfavorable y acuerdos internacionales.');
past(4, 'cms', '¿Cuál de las siguientes especies migratorias emblemáticas presentes en Ecuador anida casi exclusivamente en la Isla Española (Galápagos) y se encuentra en estado En Peligro Crítico (CR) según la UICN?', ['Ballena jorobada (Megaptera novaeangliae)', 'Cóndor andino (Vultur gryphus)', 'Albatros de Galápagos (Phoebastria irrorata)', 'Mariposa monarca (Danaus plexippus)'], 'c', 'El albatros de Galápagos está En Peligro Crítico (CR).');
past(5, 'cms', 'La ballena jorobada (Megaptera novaeangliae), incluida en el Apéndice I de la CMS, migra hacia las costas de Ecuador (Manabí, Santa Elena y Esmeraldas) entre junio y octubre principalmente para:', ['Alimentarse de krill antártico.', 'Reproducirse y parir en aguas cálidas tropicales.', 'Hibernar en estuarios de manglar.', 'Evitar las corrientes cálidas de El Niño.'], 'b', 'Se alimenta en la Antártida y se reproduce en aguas cálidas.');
past(6, 'cms', '¿Qué amenaza antropogénica afecta directamente a tortugas marinas migratorias como la tortuga verde (Chelonia mydas) y la tortuga laúd (Dermochelys coriacea) en el Pacífico Oriental?', ['La deforestación de bosques de oyamel.', 'La captura incidental en artes de pesca (palangre y redes) y la ingestión de desechos plásticos.', 'El envenenamiento por cebos ganaderos en páramos altoandinos.', 'La fragmentación por cercas fronterizas en estepas asiáticas.'], 'b', 'Los bosques de oyamel corresponden a la monarca; los cebos, al cóndor; las cercas, al saiga.');
past(7, 'cms', '¿Cuál de las siguientes especies migratorias listadas en la CMS realiza desplazamientos transfronterizos a lo largo de la cordillera de los Andes aprovechando corrientes térmicas y se categoriza como Vulnerable (VU)?', ['Grulla siberiana (Leucogeranus leucogeranus)', 'Cóndor andino (Vultur gryphus)', 'Esturión beluga (Huso huso)', 'Antílope saiga (Saiga tatarica)'], 'b', 'Cordillera de los Andes + corrientes térmicas = cóndor andino.');
past(8, 'cms', 'El tiburón ballena (Rhincodon typus) está incluido en los Apéndices I y II de la CMS y se congrega estacionalmente en la Reserva Marina de Galápagos (islas Darwin y Wolf). ¿Cuál es su categoría actual en la Lista Roja de la UICN?', ['Preocupación Menor (LC)', 'Casi Amenazada (NT)', 'En Peligro (EN)', 'Extinto en Estado Silvestre (EW)'], 'c', 'Tiburón ballena: EN. Albatros: CR. Cóndor: VU.');
past(9, 'nagoya', '¿Cuál es el objetivo fundamental del Protocolo de Nagoya (acuerdo suplementario al Convenio sobre la Diversidad Biológica)?', ['Regular las emisiones de gases de efecto invernadero en el transporte marítimo.', 'Garantizar la participación justa y equitativa en los beneficios derivados de la utilización de los recursos genéticos y conocimientos tradicionales asociados.', 'Establecer límites máximos de residuos de plaguicidas en alimentos exportados.', 'Eliminar los aranceles aduaneros para productos agrícolas industriales.'], 'b', 'Nagoya = acceso a recursos genéticos y reparto justo de beneficios.');
past(10, 'nagoya', '¿Qué práctica ilegal buscó frenar directamente la adopción del Protocolo de Nagoya en 2010?', ['La biopiratería (apropiación sin autorización ni compensación de recursos genéticos y saberes ancestrales).', 'La sobrepesca de especies pelágicas en altamar.', 'El uso de combustibles fósiles en áreas protegidas.', 'La tala rasante de monocultivos forestales.'], 'a', 'La biopiratería es apropiarse de recursos y saberes sin permiso ni compensación.');
past(11, 'nagoya', 'Dentro del Protocolo de Nagoya, ¿qué significa el requisito de CFP antes de acceder a un recurso biológico o conocimiento tradicional?', ['Certificado Fitosanitario Permanente.', 'Consentimiento Fundamentado Previo otorgado por el país proveedor y las comunidades locales.', 'Control Fronterizo de Plagas.', 'Cupo Forestal Permitido.'], 'b', 'CFP = Consentimiento Fundamentado Previo.');
past(12, 'cites', '¿Cuál es el propósito central de la Convención CITES (firmada en 1973)?', ['Velar por que el comercio internacional de especímenes de animales y plantas silvestres no constituya una amenaza para su supervivencia.', 'Fomentar el libre comercio sin restricciones de fauna silvestre.', 'Regular únicamente el traslado interno de ganado doméstico entre provincias.', 'Financiar represas hidroeléctricas en cuencas transfronterizas.'], 'a', 'CITES = comercio internacional de especies silvestres.');
past(13, 'cites', 'En el Convenio CITES, ¿qué ocurre con las especies incluidas en el Apéndice I?', ['Su comercio internacional con fines comerciales está generalmente prohibido, salvo excepciones muy estrictas (como investigación científica o propagación artificial certificada).', 'Se comercializan libremente sin ningún tipo de permiso aduanero.', 'Solo requieren un sello sanitario municipal.', 'Únicamente aplica para especies marinas de aguas profundas.'], 'a', 'El Apéndice I es el de mayor protección.');
past(14, 'cites', '¿Qué documento técnico científico debe emitir la Autoridad Científica CITES (como el INABIO en Ecuador) antes de autorizar la exportación de una especie incluida en el Apéndice II?', ['Un Estudio de Impacto Vial.', 'Un Dictamen de Extracción No Perjudicial (DENP).', 'Un Certificado de Origen Arancelario.', 'Una Licencia Ambiental de Construcción.'], 'b', 'El DENP garantiza que la extracción no perjudique la supervivencia de la especie.');
past(15, 'cites', 'Si un vivero registrado en Ecuador propaga in vitro orquídeas nativas incluidas en el Apéndice I de CITES (Phragmipedium spp.), ¿cómo se regula su exportación legal?', ['Queda totalmente prohibida bajo cualquier circunstancia.', 'Se trata como si perteneciera al Apéndice II mediante un certificado de propagación artificial emitido por la Autoridad Administrativa (MAATE).', 'No requiere ningún permiso de CITES ni de AGROCALIDAD.', 'Solo puede exportarse como madera aserrada.'], 'b', 'La propagación artificial certificada permite tratarla como Apéndice II.');
past(16, 'nagoya', '¿Qué diferencia conceptual existe entre CITES y el Protocolo de Nagoya respecto al biocomercio?', ['CITES regula el comercio internacional de especímenes de especies silvestres amenazadas; Nagoya regula el acceso a recursos genéticos/bioquímicos y el reparto justo de beneficios.', 'CITES solo aplica a plantas y Nagoya solo aplica a mamíferos.', 'CITES es un acuerdo privado y Nagoya es una norma municipal.', 'No existe ninguna diferencia; ambos regulan exclusivamente alimentos procesados.'], 'a', 'CITES mira el espécimen que se comercia; Nagoya, el recurso genético y sus beneficios.');
past(17, 'msf', '¿En el marco de qué organización internacional se rige el Acuerdo sobre la Aplicación de Medidas Sanitarias y Fitosanitarias (Acuerdo MSF)?', ['Organización de las Naciones Unidas para el Turismo (OMT).', 'Organización Mundial del Comercio (OMC).', 'Unión Internacional de Telecomunicaciones (UIT).', 'Fondo Monetario Internacional (FMI).'], 'b', 'El Acuerdo MSF es de la OMC.');
past(18, 'msf', 'Desde el punto de vista ecológico, ¿por qué son indispensables las Medidas Sanitarias y Fitosanitarias en el comercio internacional?', ['Porque evitan la introducción de especies exóticas invasoras, plagas cuarentenarias y patógenos que pueden devastar cultivos y alterar redes tróficas nativas.', 'Porque aumentan el precio de los fertilizantes sintéticos.', 'Porque reemplazan la necesidad de áreas naturales protegidas.', 'Porque eliminan la variabilidad genética de los cultivos locales.'], 'a', 'Su función ecológica es impedir la entrada de plagas, patógenos e invasoras.');
past(19, 'msf', 'Si un país importador prohíbe el ingreso de madera o cacao de otro país alegando riesgo de plagas, pero no presenta evaluación científica de riesgo, ¿qué principio del Acuerdo MSF está vulnerando?', ['Principio de reciprocidad financiera.', 'Principio de base científica y evaluación del riesgo.', 'Principio de soberanía genética.', 'Principio de precaución arancelaria.'], 'b', 'Sin evidencia científica no se puede restringir el comercio.');
past(20, 'msf', 'Un país rechaza un lote de madera tratada térmicamente (estufada) sin reconocer que dicho tratamiento elimina eficazmente al insecto barrenador con el mismo nivel de seguridad exigido en su territorio. ¿Qué principio del Acuerdo MSF incumple?', ['Principio de equivalencia.', 'Principio de subsidio agrícola.', 'Principio de extracción libre.', 'Principio de anonimato comercial.'], 'a', 'Medidas distintas con el mismo nivel de protección deben aceptarse como equivalentes.');
past(21, 'msf', '¿Qué herramienta técnica del ámbito fitosanitario permite determinar científicamente si una plaga debe reglamentarse y qué medidas aplicar para evitar su dispersión?', ['Análisis de Riesgo de Plagas (ARP).', 'Inventario Forestal de Carbono.', 'Censo Poblacional de Aves Migratorias.', 'Auditoría Contable de Exportación.'], 'a', 'ARP = Análisis de Riesgo de Plagas.');
past(22, 'msf', 'En Ecuador, ¿qué entidad es la autoridad competente encargada de realizar inspecciones fitosanitarias y emitir el Certificado Fitosanitario de Exportación para productos agrícolas y forestales?', ['Banco Central del Ecuador.', 'AGROCALIDAD (Agencia de Regulación y Control Fito y Zoosanitario).', 'Servicio de Rentas Internas (SRI).', 'Ministerio de Telecomunicaciones.'], 'b', 'AGROCALIDAD ve la sanidad; MAATE, los permisos CITES.');
past(23, 'addis', '¿Cuál es el eje central de los Principios y Directrices de Addis Abeba adoptados en el marco del Convenio sobre la Diversidad Biológica (CDB)?', ['Prohibir todo tipo de aprovechamiento económico de la naturaleza por parte de comunidades locales.', 'Garantizar que la utilización de componentes de la biodiversidad no ocasione su disminución a largo plazo, manteniendo su potencial para satisfacer necesidades presentes y futuras.', 'Promover la sustitución de bosques nativos por monocultivos de rápido crecimiento.', 'Centralizar todas las decisiones ambientales exclusivamente en empresas transnacionales.'], 'b', 'Addis Abeba = uso sostenible de la biodiversidad.');
past(24, 'addis', 'En los Principios de Addis Abeba, ¿en qué consiste el manejo adaptativo?', ['En mantener cuotas fijas de extracción aunque la población silvestre esté colapsando.', 'En ajustar continuamente las prácticas de manejo según el monitoreo de indicadores ecológicos y socioeconómicos para corregir impactos negativos a tiempo.', 'En adaptar las leyes nacionales para eliminar los estudios de impacto ambiental.', 'En trasladar especies tropicales hacia ecosistemas polares.'], 'b', 'Adaptativo = se ajusta con base en el monitoreo.');
past(25, 'addis', 'En un proyecto comunitario de recolección de fibra de palma de chambira (Astrocaryum chambira) en la Amazonía, ¿qué acción refleja directamente la aplicación de los Principios de Addis Abeba?', ['Talar todas las palmas adultas para obtener fibra más rápido.', 'Realizar cosecha selectiva de hojas jóvenes respetando ciclos de regeneración, con gobernanza comunitaria y reparto equitativo de ingresos.', 'Vender la materia prima sin registro ni acuerdos comunitarios.', 'Introducir ganado bovino dentro del bosque de chambira.'], 'b', 'Cosecha selectiva, regeneración, gobernanza y equidad.');
past(26, 'msf', '¿Por qué el cumplimiento de una Medida Fitosanitaria (MSF) (ej. madera libre de plagas) no exime al exportador de cumplir con CITES?', ['Porque MSF verifica la sanidad vegetal/inocuidad (ausencia de plagas), mientras CITES verifica la legalidad y sostenibilidad poblacional de la especie amenazada.', 'Porque MSF solo aplica dentro del país y CITES solo en aeropuertos.', 'Porque CITES es una norma voluntaria sin validez legal.', 'Porque ambos certificados son emitidos por empresas privadas sin control estatal.'], 'a', 'Son requisitos independientes y acumulativos.');
past(27, 'cumbres', '¿En qué año se publicó el Informe de Brundtland (Nuestro Futuro Común) y cómo definió el desarrollo sostenible?', ['1972; como el crecimiento económico ilimitado basado en combustibles fósiles.', '1987; como el desarrollo que satisface las necesidades del presente sin comprometer la capacidad de las generaciones futuras para satisfacer sus propias necesidades.', '2015; como la eliminación total de la actividad agrícola en países en desarrollo.', '2002; como la privatización global de los recursos hídricos.'], 'b', 'Brundtland = 1987.');
past(28, 'cumbres', 'Desde una perspectiva ecológica, ¿con qué concepto fundamental se relaciona directamente el límite impuesto por el Informe de Brundtland al crecimiento material?', ['Selección sexual.', 'Capacidad de carga y resiliencia de los ecosistemas.', 'Deriva continental.', 'Sucesión ecológica primaria exclusivamente.'], 'b', 'La biosfera tiene una capacidad limitada para absorber los efectos humanos.');
past(29, 'cumbres', '¿Cuál fue el aporte distintivo de la Cumbre Mundial sobre el Desarrollo Sostenible de Johannesburgo (2002) respecto a cumbres anteriores?', ['Se centró en la implementación práctica (Plan de Aplicación de Johannesburgo), integrando equitativamente los pilares económico, social y ambiental, y vinculando la erradicación de la pobreza con la protección de los recursos naturales.', 'Declaró obsoleto el Convenio sobre la Diversidad Biológica.', 'Eliminó la participación de la sociedad civil y comunidades locales.', 'Se enfocó únicamente en la exploración espacial.'], 'a', 'Johannesburgo = implementación práctica.');
past(30, 'cumbres', '¿Cuáles son los tres pilares interdependientes del desarrollo sostenible consolidados en el proceso Brundtland – Río – Johannesburgo?', ['Industrial, militar y tecnológico.', 'Económico, social y ambiental (ecológico).', 'Urbano, marítimo y atmosférico.', 'Fiscal, monetario y aduanero.'], 'b', 'Económico, social y ambiental.');
past(31, 'ods', '¿En qué año fueron adoptados los 17 Objetivos de Desarrollo Sostenible (ODS) de la Agenda 2030 por la Asamblea General de las Naciones Unidas?', ['1992', '2000', '2015', '2024'], 'c', 'Se adoptaron en 2015 con horizonte a 2030.');
past(32, 'ods', '¿Cuál de los 17 ODS se enfoca directamente en «Proteger, restablecer y promover el uso sostenible de los ecosistemas terrestres, gestionar sosteniblemente los bosques, luchar contra la desertificación, detener e invertir la degradación de las tierras y detener la pérdida de biodiversidad»?', ['ODS 7 (Energía asequible y no contaminante)', 'ODS 13 (Acción por el clima)', 'ODS 14 (Vida submarina)', 'ODS 15 (Vida de ecosistemas terrestres)'], 'd', 'Ecosistemas terrestres = ODS 15.');
past(33, 'ods', '¿Qué Objetivo de Desarrollo Sostenible busca «Conservar y utilizar sosteniblemente los océanos, los mares y los recursos marinos», vinculándose directamente con la protección de tortugas marinas, ballenas y tiburones migratorios?', ['ODS 11', 'ODS 12', 'ODS 14', 'ODS 6'], 'c', 'Océanos = ODS 14, Vida submarina.');
past(34, 'ods', 'El ODS 12 (Producción y Consumo Responsables) se articula con los Principios de Addis Abeba y la Cumbre de Johannesburgo porque promueve:', ['El uso eficiente de los recursos naturales, la trazabilidad ecológica y la reducción de desechos en las cadenas productivas.', 'El aumento del consumo de plásticos de un solo uso.', 'La extracción sin control de materias primas para maximizar ganancias a corto plazo.', 'La eliminación de certificaciones ambientales en el comercio internacional.'], 'a', 'ODS 12 = producir y consumir con menos recursos y desechos.');
past(35, 'ods', '¿Qué ODS se relaciona estrechamente con la seguridad alimentaria, la agricultura sostenible y la aplicación de medidas fitosanitarias para evitar pérdidas de cosechas por plagas?', ['ODS 2 (Hambre cero)', 'ODS 4 (Educación de calidad)', 'ODS 9 (Industria, innovación e infraestructura)', 'ODS 16 (Paz, justicia e instituciones sólidas)'], 'a', 'Seguridad alimentaria = ODS 2.');
past(36, 'ods', '¿Cuál es la función del ODS 13 (Acción por el clima) en relación con las especies migratorias?', ['Mitigar el cambio climático y fortalecer la resiliencia frente a fenómenos extremos (como El Niño o sequías) que alteran las rutas migratorias, sitios de anidación y disponibilidad de alimento.', 'Regular el tráfico aéreo comercial.', 'Sustituir los tratados de biodiversidad por impuestos locales.', 'Financiar exclusivamente obras de vialidad urbana.'], 'a', 'El clima altera rutas, anidación y alimento.');
past(37, 'ods', 'El ODS 6 (Agua limpia y saneamiento) tiene un vínculo ecológico directo con el ODS 15 porque:', ['La conservación de páramos, humedales y bosques ribereños garantiza la regulación hídrica y la calidad del agua para ecosistemas y poblaciones humanas.', 'El agua potable se produce únicamente mediante desalinización industrial.', 'Los humedales no cumplen ningún rol en el ciclo hidrológico.', 'El saneamiento ambiental solo compete a zonas costeras.'], 'a', 'Páramos y bosques sanos regulan el agua.');
past(38, 'ods', '¿Qué ODS promueve el acceso a energía asequible, fiable, sostenible y moderna, reduciendo la presión por deforestación para leña y las emisiones de gases de efecto invernadero?', ['ODS 5', 'ODS 7', 'ODS 10', 'ODS 17'], 'b', 'Energía = ODS 7.');
past(39, 'ods', '¿Por qué el ODS 17 (Alianzas para lograr los objetivos) es indispensable para el éxito de convenios como la CMS, CITES y el Protocolo de Nagoya?', ['Porque la conservación de especies transfronterizas, el control del tráfico ilícito y la transferencia tecnológica requieren cooperación multilateral, financiera y científica entre países.', 'Porque permite que cada país actúe de forma aislada sin compartir información científica.', 'Porque reemplaza las leyes nacionales de cada Estado.', 'Porque limita la cooperación únicamente al sector bancario.'], 'a', 'ODS 17 = cooperación entre países.');
past(40, 'ods', 'A diferencia de los antiguos Objetivos de Desarrollo del Milenio (ODM), una característica clave de los 17 ODS es que:', ['Son universales (aplican tanto a países desarrollados como en desarrollo) e integran de manera indivisible las dimensiones económica, social y ambiental.', 'Solo son obligatorios para los países de América Latina.', 'No incluyen metas relacionadas con el cambio climático ni la biodiversidad.', 'Tienen un horizonte de cumplimiento hasta el año 2020.'], 'a', 'Universales, integrados e indivisibles.');
pastVf(41, 'cms', 'En la Convención CMS (COP14), una misma especie migratoria puede estar incluida simultáneamente en el Apéndice I y en el Apéndice II, como ocurre con el albatros de Galápagos (Phoebastria irrorata) y la tortuga verde (Chelonia mydas).', true, 'La clave de la lección es Verdadero: una especie puede estar en ambos apéndices, como la tortuga verde. Ojo: en el listado oficial tras la COP14, el albatros de Galápagos figura solo en el Apéndice II.');
pastVf(42, 'addis', 'Según los Principios de Addis Abeba, el uso sostenible de la biodiversidad exige prohibir que las comunidades locales participen en la toma de decisiones y en los beneficios económicos derivados del manejo de los recursos naturales.', false, 'Promueven lo contrario: empoderamiento de las comunidades, gobernanza participativa y reparto justo de beneficios.');
pastVf(43, 'nagoya', 'El Protocolo de Nagoya establece que para acceder legalmente a un recurso genético o conocimiento tradicional asociado se requiere el Consentimiento Fundamentado Previo (CFP) y el establecimiento de Condiciones Mutuamente Acordadas (CMA).', true, 'CFP y CMA son los dos pilares jurídicos del Protocolo.');
pastVf(44, 'msf', 'Si un cargamento de madera de cedro (Cedrela odorata, Apéndice II de CITES) cuenta con Certificado Fitosanitario emitido por AGROCALIDAD, ya no necesita presentar el Permiso de Exportación CITES en la aduana europea.', false, 'Son requisitos independientes y acumulativos: sanidad vegetal por un lado, legalidad y sostenibilidad por otro.');
pastVf(45, 'msf', 'De acuerdo con el Acuerdo MSF de la OMC, un país puede prohibir arbitrariamente la importación de productos agrícolas de otro país sin contar con una evaluación científica de riesgo ni evidencia técnica.', false, 'Toda medida restrictiva debe basarse en principios científicos y en una evaluación objetiva del riesgo.');
pastVf(46, 'cumbres', 'El Informe de Brundtland (1987) introdujo el concepto de desarrollo sostenible enfatizando la equidad intergeneracional y los límites impuestos por el estado de la tecnología y la capacidad de la biosfera para absorber los efectos de las actividades humanas.', true, 'Es el enfoque central de «Nuestro Futuro Común».');
pastVf(47, 'cumbres', 'La Cumbre Mundial sobre el Desarrollo Sostenible de Johannesburgo (2002) reafirmó que la erradicación de la pobreza y la modificación de los patrones insostenibles de producción y consumo son requisitos esenciales del desarrollo sostenible.', true, 'El Plan de Aplicación consolidó esos ejes junto con la protección de los recursos naturales.');
pastVf(48, 'cites', 'El Dictamen de Extracción No Perjudicial (DENP) es un requisito exclusivamente administrativo que verifica el pago de impuestos aduaneros, sin evaluar el estado poblacional ni ecológico de la especie CITES.', false, 'Es una evaluación estrictamente científica de la Autoridad Científica CITES.');
pastVf(49, 'ods', 'Los 17 Objetivos de Desarrollo Sostenible (ODS) son independientes entre sí, por lo que degradar los ecosistemas terrestres (ODS 15) no afecta el cumplimiento del hambre cero (ODS 2) ni la disponibilidad de agua limpia (ODS 6).', false, 'Son integrados e indivisibles: perder suelos y bosques afecta los alimentos y el agua.');
pastVf(50, 'cites', 'La propagación in vitro de orquídeas nativas en viveros legalmente registrados ante el MAATE contribuye a disminuir la presión de extracción sobre las poblaciones silvestres en los bosques ecuatorianos.', true, 'Ofrece una alternativa legal al mercado y reduce el saqueo de orquídeas silvestres.');

const flashcards = [
  ['Ecología', 'Ciencia que estudia las interacciones entre los organismos vivos y su entorno.'],
  ['Desarrollo sostenible', 'Satisfacer las necesidades presentes sin comprometer las de las futuras generaciones.'],
  ['Tres pilares', 'Ambiental, social y económico.'],
  ['Niveles de organización', 'Individuo, población, comunidad, ecosistema, bioma, biosfera.'],
  ['Hábitat vs. nicho', 'Hábitat: dónde vive. Nicho: qué hace y cómo se relaciona.'],
  ['Biocenosis + biotopo', 'Seres vivos + ambiente físico = ecosistema.'],
  ['Regla del 10 %', 'Solo cerca del 10 % de la energía pasa al siguiente nivel trófico.'],
  ['2.ª ley de la termodinámica', 'En cada transformación se pierde energía como calor: el flujo es unidireccional.'],
  ['Conectividad de una red', 'C = L / S² (uniones observadas entre uniones posibles).'],
  ['Mutualismo · Comensalismo · Parasitismo', 'Ganan ambos · Gana uno y al otro no le afecta · Gana uno a costa del otro.'],
  ['IDH', 'Salud, educación e ingreso per cápita.'],
  ['Ecopaís', '5 % bioetanol y 95 % gasolina.'],
  ['SNAP', 'Sistema Nacional de Áreas Protegidas: 19,41 % del territorio según la clase.'],
  ['PM2,5', 'Partículas finas que llegan a lo profundo del pulmón y pueden pasar a la sangre.'],
  ['Mitigación vs. adaptación', 'Mitigar: reducir emisiones. Adaptarse: ajustarse a los impactos.'],
  ['Acuerdo de París', '2015. Muy por debajo de 2 °C y procurar no superar 1,5 °C.'],
  ['CMS', 'Convención de Bonn (1979): especies migratorias. Apéndice I: en peligro. Apéndice II: acuerdos internacionales.'],
  ['CITES', 'Washington (1973): comercio internacional de especies silvestres. Tres apéndices.'],
  ['DENP', 'Dictamen de Extracción No Perjudicial. Científico; lo emite INABIO.'],
  ['Protocolo de Nagoya', '2010: acceso a recursos genéticos y reparto justo de beneficios. Frena la biopiratería.'],
  ['CFP y CMA', 'Consentimiento Fundamentado Previo y Condiciones Mutuamente Acordadas.'],
  ['Acuerdo MSF', 'OMC: medidas sanitarias y fitosanitarias con base científica y equivalencia.'],
  ['AGROCALIDAD', 'Emite el Certificado Fitosanitario de Exportación en Ecuador.'],
  ['Addis Abeba', 'Uso sostenible de la biodiversidad, manejo adaptativo y participación comunitaria.'],
  ['Brundtland', '1987, «Nuestro Futuro Común»: definición de desarrollo sostenible.'],
  ['Johannesburgo', '2002: implementación práctica y erradicación de la pobreza.'],
  ['ODS 2, 6, 7', 'Hambre cero · Agua limpia y saneamiento · Energía asequible y no contaminante.'],
  ['ODS 12, 13, 14, 15, 17', 'Producción y consumo · Clima · Vida submarina · Ecosistemas terrestres · Alianzas.'],
  ['Categorías UICN de la lección', 'Albatros de Galápagos: CR. Tiburón ballena: EN. Cóndor andino: VU.'],
  ['Fases del ACV', 'Objetivo y alcance, inventario, evaluación de impacto, interpretación.']
];

const lesson_defs = Object.fromEntries(modules.map((m) => [m.id, [
  { id: `eco-${m.id}-learn`, kind: 'learn', name: 'Conceptos' },
  { id: `eco-${m.id}-practice`, kind: 'practice', name: 'Práctica' },
  { id: `eco-${m.id}-case`, kind: 'case', name: 'Casos' }
]]));

export const ecologyData = {
  modules,
  questions,
  cases,
  selects,
  orders,
  flashcards,
  lesson_defs,
  // Activa la tarjeta «Lección anterior» en la pestaña Examen.
  pastExam: { title: 'Lección anterior completa', text: 'Las 50 preguntas de la lección de gobernanza ambiental: 40 de literales y 10 de verdadero o falso.' }
};
