export const sysadminData = {
  modules: [
    {
      id: 'procesos',
      unit: 'UNIDAD 1',
      title: 'Procesos y PID',
      icon: 'terminal',
      color: '#58cc02',
      desc: 'Inspecciona procesos en Ubuntu Server y reconoce PID, usuario y comando.',
      notes: [
        ['Proceso', 'Un proceso es un programa o tarea que se encuentra en ejecución en el sistema.'],
        ['PID', 'PID es el identificador numérico único que Linux asigna a cada proceso en ejecución.'],
        ['ps', 'El comando ps permite visualizar procesos. Para una lista amplia suele usarse ps aux o ps -ef.'],
        ['Qué debes identificar', 'En el taller se pide reconocer al menos PID, usuario y nombre/comando del proceso.'],
        ['Proceso en segundo plano', 'El taller usa sleep 600 & para crear un proceso de prueba que continúa ejecutándose en segundo plano.']
      ]
    },
    {
      id: 'monitoreo',
      unit: 'UNIDAD 1',
      title: 'Monitoreo del servidor',
      icon: 'chart',
      color: '#1cb0f6',
      desc: 'Supervisa CPU y memoria en tiempo real con top y htop.',
      notes: [
        ['top', 'Monitor en tiempo real para observar procesos, CPU, memoria y consumo de recursos.'],
        ['Qué observar', 'El taller pide identificar un proceso, su PID y su consumo de CPU y memoria.'],
        ['htop', 'Monitor interactivo más visual y amigable para revisar procesos.'],
        ['Ordenar procesos', 'En htop puedes ordenar los procesos por CPU o memoria para detectar rápidamente los que más consumen.'],
        ['Diferencia práctica', 'top está disponible habitualmente por defecto; htop ofrece una interfaz interactiva más cómoda, aunque puede requerir instalación.']
      ]
    },
    {
      id: 'control',
      unit: 'UNIDAD 2',
      title: 'Control y prioridades',
      icon: 'practice',
      color: '#ce82ff',
      desc: 'Finaliza procesos y controla su prioridad con kill, nice y renice.',
      notes: [
        ['kill', 'Envía una señal a un proceso identificado por su PID. En el taller se usa para finalizar el proceso de prueba.'],
        ['Flujo seguro', 'Crea o identifica el proceso → localiza el PID → usa kill PID → comprueba que ya no aparece.'],
        ['nice', 'Permite iniciar un proceso con un valor de prioridad distinto al predeterminado.'],
        ['renice', 'Permite cambiar la prioridad de un proceso que ya está ejecutándose, usando su PID.'],
        ['Valor nice', 'En Linux, un valor nice numéricamente mayor implica menor prioridad de CPU; un valor menor implica mayor prioridad.']
      ]
    },
    {
      id: 'automatizacion',
      unit: 'UNIDAD 2',
      title: 'Automatización de tareas',
      icon: 'bolt',
      color: '#ff9600',
      desc: 'Programa tareas periódicas con cron/crontab y tareas únicas con at.',
      notes: [
        ['cron / crontab', 'Se usa para programar tareas que deben ejecutarse de forma periódica o repetitiva.'],
        ['Reto del taller', 'La tarea periódica debe registrar fecha y hora en /tmp/estado_servidor.log cada 2 minutos y luego eliminarse.'],
        ['Ejemplo cada 2 minutos', '*/2 * * * * date >> /tmp/estado_servidor.log'],
        ['at', 'Se usa para programar una tarea que debe ejecutarse una sola vez en un momento futuro.'],
        ['Reto de una sola ejecución', 'El taller pide programar un mensaje para dentro de 2 minutos y comprobar que aparezca automáticamente, usando wall dentro de la tarea si se quiere mostrar en pantalla.']
      ]
    }
  ],

  questions: [
    {m:'procesos', q:'¿Para qué se utiliza principalmente ps en el taller?', o:['Visualizar los procesos que se están ejecutando','Cambiar la prioridad de un proceso','Programar una tarea futura','Mostrar uso de disco'], a:0, e:'ps se usa para inspeccionar la lista de procesos en ejecución.'},
    {m:'procesos', q:'¿Qué representa PID?', o:['Identificador numérico de un proceso','Porcentaje de memoria','Prioridad inicial del proceso','Nombre del usuario'], a:0, e:'PID identifica de forma única a un proceso en ejecución.'},
    {m:'procesos', q:'¿Qué tres datos pide registrar el Reto 1 de un proceso?', o:['PID, usuario y nombre del proceso','CPU, disco y red','Hora, fecha y memoria','Usuario, contraseña y puerto'], a:0, e:'El documento pide registrar PID, usuario y nombre del proceso.'},
    {m:'procesos', q:'¿Qué efecto tiene el símbolo & en “sleep 600 &”?', o:['Ejecuta el proceso en segundo plano','Finaliza el proceso','Cambia su prioridad','Lo programa con cron'], a:0, e:'El & deja el proceso ejecutándose en segundo plano y devuelve el control de la terminal.'},
    {m:'procesos', q:'¿Cuál es el primer dato que necesitas para actuar sobre un proceso concreto con kill o renice?', o:['Su PID','Su contraseña','Su dirección IP','Su extensión'], a:0, e:'kill y renice necesitan identificar el proceso, normalmente mediante su PID.'},

    {m:'monitoreo', q:'¿Qué comando usa el Reto 2 para supervisar CPU y memoria en tiempo real?', o:['top','ps','nice','at'], a:0, e:'El Reto 2 indica utilizar top.'},
    {m:'monitoreo', q:'¿Qué comando propone el taller para una visualización más amigable e interactiva?', o:['htop','kill','crontab','renice'], a:0, e:'El Reto 3 utiliza htop como monitor interactivo.'},
    {m:'monitoreo', q:'Si el servidor está lento, ¿qué dato es útil observar primero en top o htop?', o:['Procesos con mayor consumo de CPU o memoria','Color del terminal','Nombre del archivo home','Zona horaria'], a:0, e:'El objetivo del monitoreo es detectar procesos que están consumiendo recursos.'},
    {m:'monitoreo', q:'¿Qué pide comparar el Reto 3?', o:['htop con top','ps con kill','cron con at','nice con ps'], a:0, e:'Se pide usar htop y escribir una diferencia observada frente a top.'},
    {m:'monitoreo', q:'¿Cuál describe mejor a htop?', o:['Monitor interactivo de procesos y recursos','Planificador de tareas periódicas','Comando para finalizar procesos','Comando para crear usuarios'], a:0, e:'htop permite navegar y revisar procesos de forma interactiva.'},

    {m:'control', q:'¿Qué comando principal se usa para finalizar el proceso de prueba?', o:['kill','nice','top','cron'], a:0, e:'El Reto 4 pide localizar el PID y finalizarlo usando kill.'},
    {m:'control', q:'¿Qué comando se usa para iniciar un proceso con una prioridad diferente?', o:['nice','renice','ps','at'], a:0, e:'nice asigna la prioridad al iniciar el proceso.'},
    {m:'control', q:'¿Qué comando se usa para cambiar la prioridad de un proceso que ya está en ejecución?', o:['renice','nice','htop','crontab'], a:0, e:'renice modifica la prioridad de un proceso existente.'},
    {m:'control', q:'Un proceso secundario no debe competir con procesos importantes. ¿Qué acción tiene más sentido?', o:['Iniciarlo con un valor nice que le dé menor prioridad','Finalizar todos los procesos','Programarlo con at siempre','Cambiar el PID manualmente'], a:0, e:'El Reto 5 busca iniciar un proceso secundario con una prioridad menor.'},
    {m:'control', q:'Si aumentas el valor nice de un proceso, normalmente su prioridad de CPU…', o:['Disminuye','Aumenta siempre al máximo','No cambia nunca','Se convierte en PID'], a:0, e:'En Linux, un nice mayor significa que el proceso “cede” más CPU y tiene menor prioridad.'},

    {m:'automatizacion', q:'¿Qué herramienta corresponde a una tarea que debe ejecutarse cada 2 minutos?', o:['cron/crontab','at','kill','ps'], a:0, e:'cron/crontab está diseñado para tareas periódicas.'},
    {m:'automatizacion', q:'¿Qué herramienta corresponde a una tarea que debe ejecutarse una sola vez dentro de 2 minutos?', o:['at','cron','top','nice'], a:0, e:'at programa tareas de una sola ejecución.'},
    {m:'automatizacion', q:'¿En qué archivo pide el taller registrar periódicamente la fecha y hora?', o:['/tmp/estado_servidor.log','/etc/passwd','/var/www/index.html','/home/server.txt'], a:0, e:'El Reto 7 especifica /tmp/estado_servidor.log.'},
    {m:'automatizacion', q:'¿Qué significa “*/2” en el campo de minutos de una expresión cron?', o:['Cada 2 minutos','A las 2:00 únicamente','Dos veces al día','Durante 2 segundos'], a:0, e:'*/2 en el primer campo de cron significa cada dos minutos.'},
    {m:'automatizacion', q:'¿Qué comando menciona el taller para mostrar el aviso directamente en pantalla dentro de la tarea programada?', o:['wall','ps','renice','grep'], a:0, e:'El documento sugiere usar wall dentro de la tarea para observar el mensaje directamente en pantalla.'}
  ],

  cases: [
    {m:'procesos', type:'case', title:'Caso: inventario de procesos', scenario:'El jefe de TI quiere saber qué procesos están activos y necesita registrar el PID, el usuario y el nombre de uno de ellos.', q:'¿Qué comando principal debes usar primero?', o:['ps','kill','at','renice'], a:0, e:'El Reto 1 del taller usa ps para inspeccionar los procesos.'},
    {m:'procesos', type:'case', title:'Caso: proceso de prueba', scenario:'Necesitas crear un proceso que permanezca activo durante 600 segundos para luego localizarlo y trabajar con su PID.', q:'¿Qué comando coincide con el ejemplo del taller?', o:['sleep 600 &','kill 600','at 600','nice 600'], a:0, e:'El Reto 4 propone literalmente sleep 600 & como proceso de prueba.'},

    {m:'monitoreo', type:'case', title:'Caso: lentitud del servidor', scenario:'Los usuarios reportan lentitud y necesitas observar durante aproximadamente un minuto qué procesos consumen más CPU y memoria.', q:'¿Qué herramienta corresponde mejor?', o:['top','at','nice','ps únicamente estático'], a:0, e:'El Reto 2 utiliza top para supervisión en tiempo real.'},
    {m:'monitoreo', type:'case', title:'Caso: monitor amigable', scenario:'Quieres una vista interactiva donde puedas ordenar procesos por CPU o memoria y navegar fácilmente por la lista.', q:'¿Qué comando utilizarías?', o:['htop','kill','cron','sleep'], a:0, e:'El Reto 3 pide htop y ordenamiento por CPU o memoria.'},

    {m:'control', type:'case', title:'Caso: proceso que debe terminar', scenario:'Detectas un proceso de prueba que ya no debe continuar. Ya conoces su PID y quieres finalizarlo y comprobar que desapareció.', q:'¿Qué comando principal corresponde?', o:['kill PID','nice PID','at PID','cron PID'], a:0, e:'kill envía la señal al proceso identificado por PID.'},
    {m:'control', type:'case', title:'Caso: prioridad después de iniciar', scenario:'Un proceso ya está en ejecución, pero su prioridad actual no es adecuada. Debes modificarla sin reiniciar el proceso.', q:'¿Qué comando corresponde?', o:['renice','nice','ps','wall'], a:0, e:'renice cambia la prioridad de un proceso existente.'},

    {m:'automatizacion', type:'case', title:'Caso: registro periódico', scenario:'La empresa necesita que el servidor agregue automáticamente la fecha y hora a /tmp/estado_servidor.log cada 2 minutos.', q:'¿Qué mecanismo corresponde?', o:['Una entrada en crontab','Una tarea at','Un proceso top','Un kill periódico manual'], a:0, e:'Es una tarea repetitiva, por lo que corresponde cron/crontab.'},
    {m:'automatizacion', type:'case', title:'Caso: aviso único', scenario:'Al terminar mantenimiento, quieres que aparezca automáticamente “Mantenimiento del servidor finalizado correctamente” dentro de 2 minutos y solo una vez.', q:'¿Qué herramienta corresponde?', o:['at','cron cada minuto','nice','ps'], a:0, e:'El Reto 8 pide una tarea de una sola ejecución usando at.'}
  ],

  orders: [
    {m:'control', type:'order', q:'Ordena el flujo correcto para finalizar un proceso de prueba.', items:['Crear o identificar el proceso','Obtener su PID','Ejecutar kill con ese PID','Comprobar que ya no está activo'], e:'Primero identificas, luego actúas y finalmente verificas.'},
    {m:'automatizacion', type:'order', q:'Ordena el flujo del reto de automatización periódica.', items:['Abrir/editar crontab','Crear la tarea que registre fecha y hora cada 2 minutos','Esperar y verificar al menos dos registros','Eliminar la tarea programada'], e:'El documento pide crear, comprobar y finalmente eliminar la tarea periódica.'},
    {m:'control', type:'order', q:'Ordena el flujo para modificar la prioridad de un proceso ya iniciado.', items:['Localizar el PID','Consultar o registrar la prioridad actual','Ejecutar renice con el nuevo valor','Comprobar la nueva prioridad'], e:'El Reto 6 pide registrar el valor anterior y el nuevo.'},
    {m:'automatizacion', type:'order', q:'Ordena el razonamiento para elegir el planificador correcto.', items:['Identificar si la tarea se repite o ocurre una sola vez','Si es periódica, usar cron/crontab','Si es única, usar at'], e:'La frecuencia de ejecución es la pista principal para distinguir cron de at.'}
  ],

  selects: [
    {m:'monitoreo', type:'multi', q:'Selecciona TODOS los datos/acciones que el taller pide observar con top o htop.', o:['PID de un proceso','Nombre del proceso','Uso de CPU','Uso de memoria','Contraseña del usuario'], a:[0,1,2,3], e:'El taller se enfoca en identificar procesos y su consumo de CPU/memoria; no pide contraseñas.'},
    {m:'control', type:'multi', q:'Selecciona las afirmaciones correctas.', o:['nice se usa al iniciar un proceso con otra prioridad','renice modifica la prioridad de un proceso ya iniciado','kill utiliza el PID para actuar sobre un proceso','at se usa para ordenar procesos por CPU'], a:[0,1,2], e:'nice, renice y kill cumplen esas funciones; at sirve para una tarea única futura.'},
    {m:'automatizacion', type:'multi', q:'Selecciona las afirmaciones correctas sobre automatización.', o:['cron/crontab sirve para tareas periódicas','at sirve para una ejecución única','El taller pide comprobar al menos dos registros del cron','top reemplaza a crontab para programar tareas'], a:[0,1,2], e:'cron repite, at ejecuta una vez; top solo monitoriza.'},
    {m:'procesos', type:'multi', q:'Selecciona los elementos útiles para identificar un proceso en el Reto 1.', o:['PID','Usuario','Nombre del proceso','Color del terminal','Resolución de pantalla'], a:[0,1,2], e:'Esos son los tres datos que el documento solicita registrar.'}
  ],

  flashcards: [
    ['ps', 'Muestra procesos en ejecución. En el taller debes identificar PID, usuario y nombre del proceso.'],
    ['PID', 'Identificador numérico único de un proceso.'],
    ['top', 'Monitoreo en tiempo real de procesos, CPU y memoria.'],
    ['htop', 'Monitor interactivo y visual; permite ordenar procesos por CPU o memoria.'],
    ['kill', 'Envía una señal a un proceso identificado por PID; se usa en el reto para finalizarlo.'],
    ['nice', 'Inicia un proceso con una prioridad distinta.'],
    ['renice', 'Cambia la prioridad de un proceso que ya está ejecutándose.'],
    ['cron/crontab', 'Programa tareas periódicas o repetitivas.'],
    ['at', 'Programa una tarea para ejecutarse una sola vez en el futuro.'],
    ['sleep 600 &', 'Proceso de prueba del taller; el & lo deja ejecutándose en segundo plano.'],
    ['/tmp/estado_servidor.log', 'Archivo usado en el reto de cron para guardar fecha y hora cada 2 minutos.'],
    ['*/2 * * * *', 'En cron: ejecutar cada 2 minutos.'],
    ['wall', 'Comando sugerido en el taller para mostrar un mensaje directamente en las terminales.'],
    ['Cron vs. at', 'Cron = repetitivo. At = una sola vez.'],
    ['nice vs. renice', 'Nice = al iniciar. Renice = proceso ya iniciado.']
  ],

  lesson_defs: {
    procesos: [
      {id:'procesos-learn', kind:'learn', name:'Conceptos', icon:'learn'},
      {id:'procesos-practice', kind:'practice', name:'Práctica', icon:'practice'},
      {id:'procesos-case', kind:'case', name:'Casos', icon:'case'}
    ],
    monitoreo: [
      {id:'monitoreo-learn', kind:'learn', name:'Conceptos', icon:'learn'},
      {id:'monitoreo-practice', kind:'practice', name:'Práctica', icon:'practice'},
      {id:'monitoreo-case', kind:'case', name:'Casos', icon:'case'}
    ],
    control: [
      {id:'control-learn', kind:'learn', name:'Conceptos', icon:'learn'},
      {id:'control-practice', kind:'practice', name:'Práctica', icon:'practice'},
      {id:'control-case', kind:'case', name:'Casos', icon:'case'}
    ],
    automatizacion: [
      {id:'automatizacion-learn', kind:'learn', name:'Conceptos', icon:'learn'},
      {id:'automatizacion-practice', kind:'practice', name:'Práctica', icon:'practice'},
      {id:'automatizacion-case', kind:'case', name:'Casos', icon:'case'}
    ]
  }
};
