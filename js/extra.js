/* Curso 26-27: criba de las preguntas antiguas + preguntas de exámenes anteriores y tests de clase.
   Generado con generar-app.js desde el banco del examen. No editar a mano. */
const QUEDAN = {"t1":[1,4,12,14,15,16,17,21,22,23,24,26,27,29,31],"t2":[2,3,4,6,7,8,10,13,17,21,26,29,30,31,34,35,37,42,44],"t3":[1,3,5,7,8,9,10,11,12,13,15,16,20,31,32,33,34,37,39,40,41],"t4":[0,2,3,4,6,12,16,17,18,22,28,31,34,36,42],"t5":[6,8,9,10,13,14,15,16,17,18,21,24,37,38],"t6":[0,1,2,3,4,5,6,7,9,10,12,14,24,25,28,29,33,34,35,36,37,44],"t7":[2,3,4,6,7,8,9,10,12,13,14,17,19,23,29,34,36,37,38,41,48,49,51],"t8":[0,1,2,3,4,7,8,9,11,12,13,18,20,21,22,23,25,27,29,31,32,33,35,41,48,49,51]};
const CLAVES = {};
TEMAS.forEach(function (t) {
  var c = CLAVES[t.id] || {};
  for (var k in c) t.preguntas[k].a = c[k];
  var q = QUEDAN[t.id] || [];
  t.preguntas = t.preguntas.filter(function (p, i) { return q.indexOf(i) !== -1; });
});
const EXTRA = [
 {
  "id": "X01",
  "t": "t8",
  "src": "Examen jun-26",
  "q": "¿Cuánto tiempo debe estar fuera un jugador si recibe una tarjeta amarilla?",
  "opts": [
   "2 minutos.",
   "Mínimo 5 minutos.",
   "Máximo 5 minutos.",
   "Todo el partido.",
   "10 minutos."
  ],
  "a": 1,
  "exp": ""
 },
 {
  "id": "X03",
  "t": "t8",
  "src": "Examen jun-26",
  "q": "¿Cuántos defensores pueden estar detrás de la línea de fondo durante la ejecución de un penalti córner?",
  "opts": [
   "3 defensores y 1 portero.",
   "4 defensores y 1 portero.",
   "5 defensores sin portero.",
   "4 defensores sin portero.",
   "b y c son correctas."
  ],
  "a": 4,
  "exp": "",
  "fijo": true
 },
 {
  "id": "X04",
  "t": "t8",
  "src": "Examen jun-26",
  "q": "Durante un partido, un jugador defensor comete una falta involuntaria fuera del área y dentro del último cuarto del campo. El jugador atacante saca rápido y el defensor, que está a menos de 5 metros, voluntariamente juega la bola. ¿Qué señalará el árbitro?",
  "opts": [
   "Penalti stroke.",
   "Falta a favor del equipo atacante.",
   "Penalti córner.",
   "Falta para el equipo defensor por sacar rápido.",
   "La falta debe ser repetida."
  ],
  "a": 2,
  "exp": ""
 },
 {
  "id": "X05",
  "t": "t8",
  "src": "Examen jun-26",
  "q": "¿Cuál de las siguientes afirmaciones es FALSA?",
  "opts": [
   "En el hockey hierba no hay límite de sustituciones.",
   "Un penalti stroke no puede ser ejecutado con técnica de golpeo.",
   "Cualquier jugador puede ser sustituido durante un penalti córner.",
   "El portero puede jugar la bola con todas las partes de su cuerpo.",
   "En una falta, el mismo jugador que saca puede poner la bola en juego conduciéndola."
  ],
  "a": 2,
  "exp": ""
 },
 {
  "id": "X06",
  "t": "t2",
  "src": "Examen jun-26",
  "q": "Dentro del análisis de la técnica, fijamos una metodología con 5 puntos para la corrección del gesto técnico. ¿Cuál NO se corresponde con uno de estos puntos?",
  "opts": [
   "Utilidad del gesto.",
   "Posición del stick.",
   "Empuñadura.",
   "Fases del gesto.",
   "Posición del cuerpo."
  ],
  "a": 1,
  "exp": "Los 5 puntos son empuñadura, posición del cuerpo, posición de la bola, fases del gesto y utilidad."
 },
 {
  "id": "X07",
  "t": "t2",
  "src": "Examen jun-26",
  "q": "En la postura básica sin la bola, ¿cuál es la recomendación para la posición de las manos en el stick?",
  "opts": [
   "Ambas manos juntas en la parte superior del stick.",
   "Mano izquierda abajo y mano derecha arriba.",
   "Mano izquierda arriba y mano derecha abajo, cerca de la mitad del stick.",
   "Agarrar el stick con una sola mano, para mayor control.",
   "Las dos manos en el centro del stick."
  ],
  "a": 2,
  "exp": ""
 },
 {
  "id": "X08",
  "t": "t3",
  "src": "Examen jun-26",
  "q": "Cuando hablamos de triángulo defensivo dentro de las técnicas básicas defensivas, ¿qué lo conforma?",
  "opts": [
   "El jugador, la bola y la portería.",
   "El jugador atacante, la bola y el defensor.",
   "La bola, el portero y el defensor más cercano a bola.",
   "El stick del defensor y sus dos pies.",
   "La empuñadura del jugador y distancia a la bola."
  ],
  "a": 3,
  "exp": ""
 },
 {
  "id": "X09",
  "t": "t3",
  "src": "Examen jun-26",
  "q": "¿Cuál es el orden correcto de los pasos en el juego defensivo?",
  "opts": [
   "Posicionarse, Aproximarse, Orientar/Canalizar, Presión, Recuperar.",
   "Aproximarse, Posicionarse, Presión, Orientar/Canalizar, Recuperar.",
   "Presión, Posicionarse, Aproximarse, Recuperar, Orientar/Canalizar.",
   "Recuperar, Presión, Aproximarse, Posicionarse, Orientar/Canalizar.",
   "Posicionarse, Aproximarse, Presión, Orientar/Canalizar, Recuperar."
  ],
  "a": 0,
  "exp": ""
 },
 {
  "id": "X10",
  "t": "t4",
  "src": "Examen jun-26",
  "q": "¿Cuál de los siguientes beneficios se asocia directamente con la mejora de la activación de la cadena posterior en jugadores de hockey?",
  "opts": [
   "Incremento en la fuerza explosiva durante los tiros a puerta.",
   "Mejora en la estabilidad durante los movimientos laterales.",
   "Aumento en la eficiencia de la transferencia de fuerza durante la carrera.",
   "Reducción del tiempo de recuperación post-entrenamiento.",
   "Mayor flexibilidad en las articulaciones de la rodilla."
  ],
  "a": 2,
  "exp": ""
 },
 {
  "id": "X11",
  "t": "t4",
  "src": "Examen jun-26",
  "q": "¿Cuál de las siguientes afirmaciones es correcta respecto a los efectos de la postura en la activación muscular durante el juego de hockey?",
  "opts": [
   "Hay una menor activación del glúteo mayor y mayor del glúteo medio.",
   "Hay una mayor activación del glúteo mayor y menor del glúteo medio.",
   "La postura en el hockey tiene un efecto neutral en la activación muscular de la zona lumbar.",
   "No hay ninguna variación entre la activación muscular del hockey por la postura respecto a otros deportes de equipo.",
   "Ninguna de las anteriores es correcta."
  ],
  "a": 0,
  "exp": ""
 },
 {
  "id": "X12",
  "t": "t5",
  "src": "Examen jun-26",
  "q": "¿Cuál es la principal característica de la sesión del día MD-4?",
  "opts": [
   "Prioridad de carga condicional: resistencia.",
   "Sesión más corta de la semana.",
   "Prioridad de carga condicional: fuerza.",
   "Trabajo aeróbico de descarga.",
   "Trabajo de velocidad y coordinación."
  ],
  "a": 2,
  "exp": ""
 },
 {
  "id": "X13",
  "t": "t8",
  "src": "Examen jun-26",
  "q": "La bola es despejada por un defensa sin intención hacia la línea de fondo por donde marca la flecha. ¿En qué posición se reanuda el juego?",
  "opts": [
   "Opción A.",
   "Opción B.",
   "Opción C.",
   "Opción D.",
   "Opción E."
  ],
  "a": 0,
  "exp": "",
  "fijo": true,
  "img": [
   "img/finalA25-image5.png"
  ]
 },
 {
  "id": "X14",
  "t": "t5",
  "src": "Examen jun-26",
  "q": "¿En qué día situarías el siguiente ejercicio? Situación de finalización, 3vs3, en espacio reducido de 25x25 metros. Duración de las series 1'-4'. Tiempo de descanso entre tareas corto.",
  "opts": [
   "MD-3.",
   "MD-2.",
   "MD+2.",
   "MD+1.",
   "MD-4."
  ],
  "a": 4,
  "exp": ""
 },
 {
  "id": "X15",
  "t": "t5",
  "src": "Examen jun-26",
  "q": "¿Cuál de las siguientes afirmaciones es FALSA sobre las características de la sesión MD-3?",
  "opts": [
   "La prioridad de carga condicional es la resistencia.",
   "Se favorecen los desplazamientos largos a alta intensidad y las acciones de sprint.",
   "La duración de las series es larga, a partir de 4 minutos.",
   "La densidad de jugadores por espacio es baja.",
   "Se utiliza el espacio más reducido de la semana."
  ],
  "a": 4,
  "exp": ""
 },
 {
  "id": "X16",
  "t": "t5",
  "src": "Examen nov-25",
  "q": "¿Cuál de los siguientes parámetros no es replicable en entreno, mediante ejercicios con stick y bola, en referencia a los datos que nos muestra el WIMU en partido?",
  "opts": [
   "El número de aceleraciones.",
   "El número total de sprints a máxima velocidad.",
   "El número de desaceleraciones.",
   "Distancia recorrida total.",
   "a y c son correctas."
  ],
  "a": 1,
  "exp": "",
  "fijo": true
 },
 {
  "id": "X18",
  "t": "t7",
  "src": "Examen jun-26",
  "q": "¿Cuál de estos comportamientos tácticos no pertenece a la subfase MPP?",
  "opts": [
   "Horizontalidad/amplitud.",
   "Estructura.",
   "Fijar y pasar.",
   "Pase y apoyo.",
   "Verticalidad."
  ],
  "a": 4,
  "exp": ""
 },
 {
  "id": "X19",
  "t": "t7",
  "src": "Examen jun-26",
  "q": "¿Cuál de estas tareas es más específica?",
  "opts": [
   "Rondo 5vs2.",
   "Ruta de bola con definición.",
   "Partido 9vs9 en tres cuartos de campo.",
   "Oleadas 4vs3 a 2 porterías.",
   "3vs1 con definición."
  ],
  "a": 2,
  "exp": ""
 },
 {
  "id": "X21",
  "t": "t8",
  "src": "Examen jun-26",
  "q": "¿Qué indican las siguientes señales arbitrales?",
  "opts": [
   "Córner, penalti córner o gol y penalti shoot-out.",
   "Salida de fondo, penalti stroke y juego peligroso.",
   "Salida de fondo, penalti córner o gol y bully.",
   "Salida de fondo, penalti córner o gol y penalti stroke.",
   "Ventaja, penalti córner o gol y penalti shoot-out."
  ],
  "a": 3,
  "exp": "",
  "img": [
   "img/recup26-image5.png",
   "img/recup26-image6.png",
   "img/recup26-image7.png"
  ]
 },
 {
  "id": "X22",
  "t": "t8",
  "src": "Examen nov-25",
  "q": "¿Qué indican las siguientes señales arbitrales?",
  "opts": [
   "Cruce, penalti córner o gol y penalti shoot-out.",
   "Bully, penalti stroke y juego peligroso.",
   "Bully, penalti córner o gol y penalti stroke.",
   "Ventaja, penalti córner o gol y bully.",
   "Ventaja, penalti córner o gol y penalti shoot-out."
  ],
  "a": 2,
  "exp": "",
  "img": [
   "img/finalA25-image6.png",
   "img/finalA25-image7.png",
   "img/finalA25-image8.png"
  ]
 },
 {
  "id": "R01",
  "t": "t8",
  "src": "Recuperación ene-26",
  "q": "¿Cuántos cambios tiene permitido realizar cada equipo por partido?",
  "opts": [
   "Dos por parte.",
   "No hay límite de sustituciones.",
   "Cuatro cambios en total.",
   "5 cambios, si uno es el portero.",
   "3 cambios por cuarto de juego."
  ],
  "a": 1,
  "exp": ""
 },
 {
  "id": "R02",
  "t": "t8",
  "src": "Recuperación ene-26",
  "q": "Durante la ejecución de un penalti córner en las categorías donde se juega 11x11, ¿dónde se colocan los jugadores del equipo defensor que no defienden directamente el penalti córner?",
  "opts": [
   "Detrás de la línea de medio campo.",
   "En el área contraria.",
   "El penalti córner se puede defender con todos los jugadores del equipo.",
   "En la zona de banquillos.",
   "Dos en el área contraria y el resto en medio campo."
  ],
  "a": 0,
  "exp": ""
 },
 {
  "id": "R03",
  "t": "t8",
  "src": "Recuperación ene-26",
  "q": "¿En qué situación se puede conceder un penalti stroke?",
  "opts": [
   "Cuando el portero sale de su línea antes de un penalti córner.",
   "Por una falta intencionada dentro del área.",
   "Por conducta antideportiva fuera del área.",
   "Cuando la bola golpea accidentalmente el pie de un defensor en el área.",
   "a y b son correctas."
  ],
  "a": 1,
  "exp": "",
  "fijo": true
 },
 {
  "id": "R04",
  "t": "t2",
  "src": "Recuperación ene-26",
  "q": "¿Qué tipo de empuñadura se usa para realizar la técnica de látigo o barrida?",
  "opts": [
   "Empuñadura de sartén.",
   "Empuñadura mixta.",
   "Empuñadura de aplauso.",
   "Empuñadura de reloj.",
   "Empuñadura clásica."
  ],
  "a": 2,
  "exp": ""
 },
 {
  "id": "R05",
  "t": "t4",
  "src": "Recuperación ene-26",
  "q": "De acuerdo con la epidemiología del hockey hierba, la mayoría de lesiones más graves se producen por:",
  "opts": [
   "Mecanismos directos en caderas y hombros.",
   "Mecanismos indirectos en tobillos y rodillas.",
   "Mecanismos directos en hombros y rodillas.",
   "Mecanismos indirectos en zona isquiotibial y rodillas.",
   "Mecanismos directos en zona lumbar e isquiotibial."
  ],
  "a": 1,
  "exp": ""
 },
 {
  "id": "R06",
  "t": "t2",
  "src": "Recuperación ene-26",
  "q": "¿En cuál de estas técnicas NO utilizamos una empuñadura de sartén?",
  "opts": [
   "Jab.",
   "Látigo de revés.",
   "Conducción de revés.",
   "Acciones 3D.",
   "Golpeo de derecho."
  ],
  "a": 4,
  "exp": ""
 },
 {
  "id": "R08",
  "t": "t2",
  "src": "Recuperación ene-26",
  "q": "Dentro del análisis de la técnica, utilizamos una metodología basada en 5 puntos clave para corregir el gesto técnico. ¿Cuál de los siguientes NO es uno de esos puntos?",
  "opts": [
   "Utilidad.",
   "Posición en el campo.",
   "Empuñadura.",
   "Fases del gesto.",
   "Posición del cuerpo."
  ],
  "a": 1,
  "exp": ""
 },
 {
  "id": "R09",
  "t": "t5",
  "src": "Recuperación ene-26",
  "q": "¿Cuál es la principal característica de la sesión del día MD-2?",
  "opts": [
   "Prioridad de carga condicional: velocidad.",
   "Sesión más corta de la semana.",
   "Prioridad de carga condicional: fuerza.",
   "Trabajo aeróbico de descarga.",
   "Trabajo de velocidad y coordinación."
  ],
  "a": 0,
  "exp": ""
 },
 {
  "id": "R10",
  "t": "t2",
  "src": "Recuperación ene-26",
  "q": "¿Qué técnica de pase está usando la jugadora de la foto?",
  "opts": [
   "Tackle derecho.",
   "Golpeo derecho.",
   "Golpeo de revés.",
   "Push hit.",
   "Flick."
  ],
  "a": 3,
  "exp": "",
  "img": [
   "img/recup26-image4.png"
  ]
 },
 {
  "id": "R11",
  "t": "t5",
  "src": "Recuperación ene-26",
  "q": "¿En qué día situarías el siguiente ejercicio? Partido con normas de 6vs6 en un espacio amplio. Duración de las series a partir de 4 minutos. Tiempo de descanso entre tareas bajo.",
  "opts": [
   "MD-3.",
   "MD-2.",
   "MD+2.",
   "MD+1.",
   "MD-4."
  ],
  "a": 0,
  "exp": ""
 },
 {
  "id": "R12",
  "t": "t5",
  "src": "Recuperación ene-26",
  "q": "¿Cuál de las siguientes afirmaciones es FALSA sobre las características de la sesión MD-4?",
  "opts": [
   "La prioridad de carga condicional es la fuerza.",
   "Se favorecen los desplazamientos largos a alta intensidad y las acciones de sprint.",
   "Se utiliza el espacio más reducido de la semana.",
   "La densidad de jugadores por espacio es alta.",
   "La duración de las series es corta, entre 1 y 4 minutos."
  ],
  "a": 1,
  "exp": ""
 },
 {
  "id": "R14",
  "t": "t7",
  "src": "Recuperación ene-26",
  "q": "¿Cuál de estos comportamientos tácticos no pertenece a la subfase MTF?",
  "opts": [
   "Horizontalidad/amplitud.",
   "Estructura.",
   "Fijar y pasar.",
   "Pase y apoyo.",
   "Verticalidad."
  ],
  "a": 1,
  "exp": ""
 },
 {
  "id": "R15",
  "t": "t7",
  "src": "Recuperación ene-26",
  "q": "¿Cuál de estas tareas está más acorde al día MD-4?",
  "opts": [
   "3vs3 en espacio reducido.",
   "Ruta de bola con definición.",
   "3vs1 con definición.",
   "Oleadas 4vs3 a 2 porterías.",
   "Partido 7vs7 en medio campo."
  ],
  "a": 0,
  "exp": ""
 },
 {
  "id": "R16",
  "t": "t8",
  "src": "Recuperación ene-26",
  "q": "Si el portero sale antes de tiempo durante un penalti córner, ¿cómo sanciona el árbitro al equipo defensor?",
  "opts": [
   "Defenderán con un jugador menos y con portero.",
   "Advertencia verbal al portero, sin cambios.",
   "Conceder un penalti stroke.",
   "El portero deja el área y se repite con cuatro jugadores.",
   "Repetir sin sanción."
  ],
  "a": 0,
  "exp": ""
 },
 {
  "id": "Q01",
  "t": "t2",
  "src": "Test de clase",
  "q": "¿Qué técnica permite amagar y esconder el momento del pase?",
  "opts": [
   "Golpeo de derecho",
   "Push arrastrado",
   "Flick",
   "Látigo de derecho",
   "Push hit"
  ],
  "a": 1,
  "exp": ""
 },
 {
  "id": "Q02",
  "t": "t2",
  "src": "Test de clase",
  "q": "¿Cuál de estas técnicas de pase implica levantar el stick del suelo?",
  "opts": [
   "Ninguna técnica",
   "Push arrastrado",
   "Golpeo de derecho",
   "Látigo de revés con manos separadas",
   "En todas las técnicas se levanta el stick del suelo"
  ],
  "a": 2,
  "exp": ""
 },
 {
  "id": "Q03",
  "t": "t2",
  "src": "Test de clase",
  "q": "En la metodología para la corrección de la técnica en hockey hierba ¿en cuántas cosas nos fijamos para corregir el gesto?",
  "opts": [
   "Solo 1",
   "3",
   "6",
   "4",
   "5"
  ],
  "a": 4,
  "exp": ""
 },
 {
  "id": "Q04",
  "t": "t2",
  "src": "Test de clase",
  "q": "¿Qué empuñadura está usando esta jugadora?",
  "opts": [
   "De control",
   "Invertida",
   "Reloj",
   "Sartén",
   "Aplauso"
  ],
  "a": 2,
  "exp": "",
  "img": [
   "img/quiz-18dcde54.webp"
  ]
 },
 {
  "id": "Q05",
  "t": "t2",
  "src": "Test de clase",
  "q": "¿Qué error está cometiendo esta jugadora?",
  "opts": [
   "Mano izquierda muy arriba",
   "Bola demasiado adelantada",
   "Centro de gravedad demasiado bajo",
   "Mala empuñadura",
   "No levanta la cabeza"
  ],
  "a": 3,
  "exp": "",
  "img": [
   "img/quiz-fe919f1f.webp"
  ]
 },
 {
  "id": "Q06",
  "t": "t2",
  "src": "Test de clase",
  "q": "¿Qué empuñadura está usando el jugador de blanco y qué gesto técnico está haciendo?",
  "opts": [
   "Aplauso / Látigo derecho",
   "Sartén / Golpeo revés",
   "Sartén / Látigo revés",
   "Reloj / Golpeo revés",
   "Aplauso / Golpeo derecho"
  ],
  "a": 1,
  "exp": "",
  "img": [
   "img/quiz-a0950c60.webp"
  ]
 },
 {
  "id": "Q07",
  "t": "t2",
  "src": "Test de clase",
  "q": "En un penalti córner, ¿cuáles son las técnicas de ataque especiales?",
  "opts": [
   "Saque / Parada / Tiro",
   "Pinche izquierda / Flick / Desvío",
   "Saque / Parada / Pinches y desvíos",
   "Torre / Arrastre / Enganche",
   "Enganche / Tiro / Desvío"
  ],
  "a": 0,
  "exp": "",
  "img": [
   "img/quiz-bf2d564e.webp"
  ]
 },
 {
  "id": "Q08",
  "t": "t2",
  "src": "Test de clase",
  "q": "Según su utilidad, ¿qué tipo de conducciones tenemos en hockey?",
  "opts": [
   "control / estudio / velocidad / protección",
   "ofensivas y defensivas",
   "de derecho / revés / derecho-revés",
   "altas / bajas / derecho / revés",
   "control / velocidad / escape / 3D"
  ],
  "a": 4,
  "exp": ""
 },
 {
  "id": "Q09",
  "t": "t2",
  "src": "Test de clase",
  "q": "En la recepción de la bola, ¿dónde y cómo debe estar la mano derecha?",
  "opts": [
   "Empuñadura separada y mano derecha muy abajo",
   "Empuñadura separada, mano derecha agarrando firmemente",
   "Empuñadura corta, mano derecha suave",
   "Manos juntas, mano derecha con dedo extendido",
   "Se puede realizar solo con una mano"
  ],
  "a": 1,
  "exp": ""
 },
 {
  "id": "Q11",
  "t": "t3",
  "src": "Test de clase",
  "q": "¿Qué técnica defensiva está ejecutando la jugadora de naranja?",
  "opts": [
   "Tackle de derecho",
   "Jab de revés",
   "Shaving",
   "Tackle de revés",
   "Corredizo"
  ],
  "a": 3,
  "exp": "",
  "img": [
   "img/quiz-5ce6945d.webp"
  ]
 },
 {
  "id": "Q12",
  "t": "t3",
  "src": "Test de clase",
  "q": "Considerando las zonas del campo de hockey por riesgo, si fueras el equipo defensor, ¿hacia qué zona llevarías al equipo atacante?",
  "opts": [
   "Banda derecha del ataque",
   "Carril central",
   "Banda izquierda del ataque",
   "Todas las zonas tienen el mismo riesgo",
   "Aguantaría a que cruce a mi medio campo"
  ],
  "a": 2,
  "exp": ""
 },
 {
  "id": "Q13",
  "t": "t3",
  "src": "Test de clase",
  "q": "¿Cuál de estas premisas NO se engloba dentro de la actitud defensiva?",
  "opts": [
   "La bola solo se recupera con quite",
   "Se puede llevar la iniciativa también en defensa",
   "La comunicación facilita la defensa",
   "Mi decisión defensiva depende de la zona del campo",
   "La defensa individual es parte de la defensa colectiva"
  ],
  "a": 0,
  "exp": ""
 },
 {
  "id": "Q14",
  "t": "t3",
  "src": "Test de clase",
  "q": "Cuando hablamos de «triángulo defensivo» en las técnicas de hockey, lo forman:",
  "opts": [
   "Jugador con bola, defensa y portería.",
   "Stick, empuñadura y distancia a bola.",
   "Ambos pies y distancia a la bola.",
   "Stick, pie izquierdo y pie derecho.",
   "La posición con otros compañeros."
  ],
  "a": 3,
  "exp": ""
 },
 {
  "id": "Q15",
  "t": "t3",
  "src": "Test de clase",
  "q": "Indica la respuesta correcta dentro de los roles de los jugadores en el penalti córner en defensa:",
  "opts": [
   "El jugador 1 presiona el tiro y el jugador 4 defiende la portería",
   "El jugador 1 y 2 se quedan debajo de portería",
   "El jugador 6 es el encargado de limpiar rebotes",
   "El jugador 4 y 3 defienden las posibles jugadas del otro equipo",
   "Solo se puede presionar el tiro con un jugador"
  ],
  "a": 0,
  "exp": ""
 },
 {
  "id": "Q16",
  "t": "t3",
  "src": "Test de clase",
  "q": "El gesto técnico de defensa conocido como jab…",
  "opts": [
   "Tiene 2 fases: aproximación y quite",
   "Tiene 3 fases: aproximación, estocada, retorno",
   "Tiene que ejecutarse todo el rato con dos manos",
   "Se ejecuta con empuñadura de reloj",
   "Se ejecuta con empuñadura de aplauso"
  ],
  "a": 1,
  "exp": ""
 },
 {
  "id": "Q17",
  "t": "t3",
  "src": "Test de clase",
  "q": "Elige el orden correcto en los principios defensivos del 1vs1:",
  "opts": [
   "Aproximarse, posicionarse, presionar, canalizar y quitar.",
   "Posicionarse, presionar y quitar.",
   "Posicionarse, aproximarse, canalizar, presionar y quitar.",
   "Aproximarse, canalizar, presionar y quitar.",
   "Posicionarse, aproximarse, presionar y quitar."
  ],
  "a": 2,
  "exp": ""
 },
 {
  "id": "Q18",
  "t": "t3",
  "src": "Test de clase",
  "q": "¿Cuál de estos NO es un error frecuente en la defensa del 1vs1? Es decir, está bien ejecutado.",
  "opts": [
   "Pies en el mismo plano",
   "Defender demasiado agachado",
   "Defender demasiado de pie",
   "Empuñadura débil",
   "Mantener distancia y no pasarse"
  ],
  "a": 4,
  "exp": ""
 },
 {
  "id": "Q19",
  "t": "t8",
  "src": "Test de clase",
  "q": "En la situación de juego 3vs3 (pre-benjamín), ¿cuál de estas afirmaciones es correcta?",
  "opts": [
   "Cada equipo defiende una sola portería",
   "Se puede realizar cualquier gesto técnico",
   "No hay córner",
   "El partido comienza sorteando el saque con moneda",
   "No hay penalti córner"
  ],
  "a": 2,
  "exp": ""
 },
 {
  "id": "Q20",
  "t": "t3",
  "src": "Test de clase",
  "q": "¿Qué empuñadura es la más óptima para efectuar un tackle de derecho?",
  "opts": [
   "Reloj",
   "Sartén",
   "Inversa",
   "Aplauso",
   "Cualquiera"
  ],
  "a": 0,
  "exp": ""
 },
 {
  "id": "Q21",
  "t": "t4",
  "src": "Test de clase",
  "q": "¿Cuál de estas frases es una afirmación de la epidemiología del hockey hierba?",
  "opts": [
   "La mayoría de las lesiones afectan al miembro inferior",
   "La mayoría de las lesiones se producen por impacto de la bola",
   "Existe una alta tasa de lesiones en hombro y muñecas",
   "Los jugadores tienden a lesionarse más en entrenamientos",
   "Todos los jugadores tienden a lesionarse por igual"
  ],
  "a": 0,
  "exp": ""
 },
 {
  "id": "Q22",
  "t": "t4",
  "src": "Test de clase",
  "q": "Blanca Romero define 5 escalones progresivos para prevenir lesiones en deportistas de deportes colectivos. ¿Cuál de estos NO es uno de ellos?",
  "opts": [
   "Valorar asimetrías",
   "Enseñar patrones motores",
   "Entrenar las condiciones físicas básicas",
   "Controlar eslabones débiles",
   "Maximizar la hipertrofia"
  ],
  "a": 4,
  "exp": ""
 },
 {
  "id": "Q23",
  "t": "t4",
  "src": "Test de clase",
  "q": "¿Cuál de estas afirmaciones es incorrecta? Un factor individual de lesión en hockey hierba es…",
  "opts": [
   "Cuanta más edad del deportista, menos probabilidades de lesión por choque",
   "Personas con peor estabilidad del core tienden a sufrir más lesiones lumbares",
   "Un mayor ratio de fuerza relativa está asociado a un menor ratio de lesión",
   "La posición del hockey hierba activa más el glúteo mayor que el medio",
   "La fuerza plantar está ligada a la calidad de las cadenas posteriores"
  ],
  "a": 3,
  "exp": ""
 },
 {
  "id": "Q24",
  "t": "t4",
  "src": "Test de clase",
  "q": "El objetivo del bloque 3 del calentamiento preventivo es:",
  "opts": [
   "Movilidad",
   "Pliometría - activación neural",
   "Activación neuromuscular",
   "Habilidades de movimiento",
   "Trabajo específico individual"
  ],
  "a": 1,
  "exp": ""
 },
 {
  "id": "Q25",
  "t": "t5",
  "src": "Test de clase",
  "q": "¿Cuál de estas afirmaciones corresponde al día MD-2?",
  "opts": [
   "Las series de trabajo son de unos 6-7 min",
   "Espacio de tareas muy reducido",
   "Recuperación entre tareas alta",
   "El objetivo es sumar repetición de sprints",
   "El espacio de tareas es el más amplio de la semana"
  ],
  "a": 2,
  "exp": ""
 },
 {
  "id": "Q26",
  "t": "t5",
  "src": "Test de clase",
  "q": "Indica en qué día del microciclo colocarías este ejercicio: 3vs3 en un espacio de 15 x 15 metros, duración de la tarea de 2 min y descanso entre tareas bajo.",
  "opts": [
   "MD-4",
   "MD-3",
   "MD+1",
   "MD-2",
   "MD-1"
  ],
  "a": 0,
  "exp": ""
 },
 {
  "id": "Q27",
  "t": "t5",
  "src": "Test de clase",
  "q": "En un estudio realizado por Xavi Haro en 2021 se compararon los datos extraídos por el GPS y la media de los obtenidos en entrenamiento. ¿Cuál fue el único parámetro que no se pudo igualar en entreno conforme a lo obtenido en partido?",
  "opts": [
   "B y C",
   "Número de desaceleraciones",
   "Número de aceleraciones",
   "Distancia total",
   "Sprints y distancia total a alta velocidad"
  ],
  "a": 4,
  "exp": "",
  "fijo": true
 },
 {
  "id": "Q28",
  "t": "t5",
  "src": "Test de clase",
  "q": "Una tarea de 7vs7 dentro del área de hockey tendría como prioridad, según el estudio de Casamichana (2016)…",
  "opts": [
   "Prioridad Fuerza",
   "Prioridad Resistencia",
   "Prioridad Activación",
   "Prioridad Velocidad",
   "Prioridad Coordinación"
  ],
  "a": 2,
  "exp": ""
 },
 {
  "id": "Q29",
  "t": "t5",
  "src": "Test de clase",
  "q": "Considerar al deportista como un sistema de estructuras (condicional, coordinativa, cognitiva, socioafectiva…) es propio del modelo de…",
  "opts": [
   "Entrenamiento estructurado de Paco Seirulo",
   "Entrenamiento condicional",
   "Periodización Táctica de Víctor Frade",
   "Entrenamiento ecológico",
   "Modelo de Macrociclo Integrado de Navarro"
  ],
  "a": 0,
  "exp": ""
 },
 {
  "id": "Q30",
  "t": "t5",
  "src": "Test de clase",
  "q": "Según la tabla de Casamichana y Castellano (2016), ¿en qué espacio se situaría la proporción de jugadores y distancia relativa por jugador para el trabajo de la fuerza?",
  "opts": [
   "1",
   "2",
   "3",
   "4",
   "2 y 4"
  ],
  "a": 0,
  "exp": "",
  "fijo": true,
  "img": [
   "img/quiz-5dfda1ef.webp"
  ]
 },
 {
  "id": "Q31",
  "t": "t6",
  "src": "Test de clase",
  "q": "¿Cuál de estas afirmaciones es más acertada para definir el MODELO DE JUEGO?",
  "opts": [
   "Conjunto organizado de principios, comportamientos, roles y relaciones que definen la identidad de un equipo y cómo este se comporta en cada momento y fase del partido",
   "El sistema utilizado en el campo de juego (4-4-2; 4-3-3...)",
   "La idea de juego del entrenador principal, que es transversal a todas las etapas",
   "Es la estrategia específica diseñada para competir contra un rival concreto en una jornada determinada",
   "Es la respuesta inteligente, puntual y adaptativa de los jugadores ante situaciones cambiantes durante el encuentro"
  ],
  "a": 0,
  "exp": ""
 },
 {
  "id": "Q32",
  "t": "t6",
  "src": "Test de clase",
  "q": "Somos poseedores de la bola y nuestro objetivo es llegar a la portería rival lo más rápido posible aprovechando la desorganización del rival. ¿En qué momento estamos?",
  "opts": [
   "Momento de Recuperación Circunstancial (MRC)",
   "Momento de Caos",
   "Momento Transición-Finalización (MTF)",
   "Momento de Recuperación Organizada (MRO)",
   "Momento de Posesión-Posición (MPP)"
  ],
  "a": 2,
  "exp": ""
 },
 {
  "id": "Q33",
  "t": "t6",
  "src": "Test de clase",
  "q": "Si estoy en un Momento de Recuperación Circunstancial o No organizado, ¿cuál de estos principios generales priorizo?",
  "opts": [
   "Progresar - Finalizar",
   "Evitar el gol - mantener la posesión",
   "Recuperar la bola - transitar al ataque",
   "Evitar que progresen - proteger la portería",
   "Mantener la calma"
  ],
  "a": 3,
  "exp": ""
 },
 {
  "id": "Q34",
  "t": "t6",
  "src": "Test de clase",
  "q": "¿Cuál de estos comportamientos tácticos es propio del Momento de Posesión-Posición?",
  "opts": [
   "Pases verticales",
   "Pisar área",
   "Presión 3 segundos",
   "Pase y voy",
   "Ritmo de bola"
  ],
  "a": 4,
  "exp": ""
 },
 {
  "id": "Q35",
  "t": "t6",
  "src": "Test de clase",
  "q": "¿Cuál de estos comportamientos es propio del Momento de Recuperación Organizada?",
  "opts": [
   "Ocupación de área",
   "Retrasar el ataque",
   "Juntar líneas",
   "Repliegue",
   "Perfil orientado"
  ],
  "a": 2,
  "exp": ""
 },
 {
  "id": "Q36",
  "t": "t7",
  "src": "Test de clase",
  "q": "Observa la siguiente tarea de entrenamiento: un juego de 5 contra 5 en el interior, apoyado por 5 pivotes exteriores, con dos porterías y una duración de 5 minutos. Según su nivel de especificidad, ¿a qué tipo de ejercicio corresponde?",
  "opts": [
   "Especial",
   "Estructurado",
   "Dirigido",
   "Genérico",
   "Competitivo"
  ],
  "a": 0,
  "exp": "",
  "img": [
   "img/quiz-8f715463.webp"
  ]
 },
 {
  "id": "Q37",
  "t": "t7",
  "src": "Test de clase",
  "q": "¿Cuál de estos NO es un elemento formal de la lógica interna del juego?",
  "opts": [
   "Tiempo",
   "Meta-móvil",
   "Jugadores",
   "Momento de juego",
   "Reglamento"
  ],
  "a": 3,
  "exp": ""
 },
 {
  "id": "Q38",
  "t": "t7",
  "src": "Test de clase",
  "q": "¿Cuál de estas tareas es menos específica?",
  "opts": [
   "2vs0 con finalización desde banda derecha",
   "3vs2 en borde de área",
   "Mini partidos de 6vs6 a 3 minutos",
   "Posesión 3vs3 en 15x15 metros",
   "Oleadas de 4vs3 a dos porterías"
  ],
  "a": 0,
  "exp": ""
 },
 {
  "id": "Q39",
  "t": "t7",
  "src": "Test de clase",
  "q": "Un ejercicio de oleada 3vs2 es un ejercicio de tipo…",
  "opts": [
   "Tarea estructurada",
   "Tarea competitiva",
   "Tarea dirigida",
   "Tarea especial",
   "Tarea específica"
  ],
  "a": 0,
  "exp": ""
 },
 {
  "id": "Q40",
  "t": "t7",
  "src": "Test de clase",
  "q": "En la parte inicial (introductoria) de una sesión predominan tareas…",
  "opts": [
   "Competitivas, de densidad alta",
   "Especiales, continuas",
   "Partidos condicionados",
   "Dirigidas o generales, de estructura cíclica y densidad baja",
   "Solo tareas genéricas"
  ],
  "a": 3,
  "exp": ""
 },
 {
  "id": "Q41",
  "t": "t8",
  "src": "Test de clase",
  "q": "¿Qué supone una tarjeta verde?",
  "opts": [
   "Una advertencia sin salir del campo",
   "5 minutos fuera",
   "2 minutos fuera",
   "Un penalti córner en contra",
   "La expulsión para el resto del cuarto"
  ],
  "a": 2,
  "exp": ""
 },
 {
  "id": "Q42",
  "t": "t8",
  "src": "Test de clase",
  "q": "¿A qué distancia deben estar los rivales en un golpe franco en un partido de 11x11?",
  "opts": [
   "5 metros",
   "3 metros",
   "2 metros",
   "No hay distancia mínima",
   "10 metros"
  ],
  "a": 0,
  "exp": ""
 },
 {
  "id": "Q43",
  "t": "t8",
  "src": "Test de clase",
  "q": "Un defensor saca la bola por la línea de fondo sin querer. ¿Cómo se reanuda?",
  "opts": [
   "Penalti córner",
   "Penalti stroke",
   "Bully",
   "Córner desde la línea de 23 m",
   "Salida para la defensa"
  ],
  "a": 3,
  "exp": ""
 },
 {
  "id": "Q44",
  "t": "t8",
  "src": "Test de clase",
  "q": "En un golpe franco para el equipo atacante dentro del 23 m ofensivo, ¿qué tiene que pasar antes de que la bola entre en el área?",
  "opts": [
   "Nada, puede entrar directa",
   "Esperar a que el árbitro pite",
   "Que la toque el portero",
   "Debe salir de la zona del último cuarto",
   "Recorrer 5 m o que la toque un defensor"
  ],
  "a": 4,
  "exp": ""
 },
 {
  "id": "Q45",
  "t": "t8",
  "src": "Test de clase",
  "q": "Durante un penalti córner el primer tiro va a altura de tabla, pero un defensa involuntariamente la toca y la bola acaba impactando contra la red. ¿Cómo se reanuda el juego?",
  "opts": [
   "Desde el medio campo, es gol.",
   "Salida de fondo para el equipo defensor",
   "Córner",
   "Se repite el penalti córner",
   "Falta del equipo atacante"
  ],
  "a": 0,
  "exp": ""
 },
 {
  "id": "Q46",
  "t": "t8",
  "src": "Test de clase",
  "q": "Un atacante realiza un pase aéreo (flick) hacia un compañero ubicado dentro de las 23 metros ofensivas, pero fuera del área de gol. Antes de que la bola sea controlada, un defensor entra en la distancia de 5 metros e impide la recepción del atacante. ¿Qué decisión debe tomar el árbitro y cómo se reanuda el juego?",
  "opts": [
   "Tiro libre para el equipo atacante desde el punto de la infracción",
   "Bully",
   "Continúa el juego",
   "Penalti córner a favor del equipo atacante",
   "Tiro libre para el equipo defensor por juego peligroso"
  ],
  "a": 3,
  "exp": ""
 },
 {
  "id": "Q47",
  "t": "t8",
  "src": "Test de clase",
  "q": "Tras un penalti córner, un defensor que aún lleva máscara saca un golpe franco en su 23 m. ¿Qué puede hacer (reglas 2026)?",
  "opts": [
   "Autopase y salir conduciendo",
   "Pasar rápido a un compañero sin máscara",
   "Pasar a otro defensor con máscara",
   "Seguir jugando con la máscara todo el contraataque",
   "Conducir hasta el medio campo"
  ],
  "a": 1,
  "exp": ""
 },
 {
  "id": "Q48",
  "t": "t8",
  "src": "Test de clase",
  "q": "Durante un penalti córner, el portero defensor sale de la línea de gol antes de que la bola se ponga en juego. ¿Qué sucede a continuación?",
  "opts": [
   "Tarjeta amarilla a uno de los jugadores defensores del penalti córner",
   "El siguiente penalti se defenderá con 4 defensas + portero",
   "Tarjeta verde a uno de los jugadores defensores del penalti córner",
   "El portero debe abandonar la portería",
   "El siguiente penalti se defenderá con 3 defensas + portero"
  ],
  "a": 4,
  "exp": ""
 },
 {
  "id": "Q49",
  "t": "t8",
  "src": "Test de clase",
  "q": "¿Cuál de estas frases NO es coherente con un partido de pre-benjamín?",
  "opts": [
   "Un portero realiza una parada voluntaria hacia línea de fondo",
   "Se juegan 3vs3 jugadores",
   "Un equipo puede marcar gol atacando a dos porterías",
   "El árbitro no puede enseñar tarjetas",
   "Se juegan 4 cuartos de 10 minutos"
  ],
  "a": 0,
  "exp": ""
 },
 {
  "id": "Q50",
  "t": "t8",
  "src": "Test de clase",
  "q": "En un penalti STROKE el portero se adelanta al tiro del lanzador y consigue parar la bola. ¿Qué pitará el árbitro?",
  "opts": [
   "Salida para el equipo defensor",
   "Es gol, aunque lo haya parado",
   "Se repite el lanzamiento",
   "El jugador atacante puede jugar el rebote",
   "Se repite y el portero debe ser cambiado"
  ],
  "a": 2,
  "exp": ""
 }
];
EXTRA.forEach(function (p) {
  for (var i = 0; i < TEMAS.length; i++) if (TEMAS[i].id === p.t) { TEMAS[i].preguntas.push(p); return; }
});
