// Contenido del estudio PMP (resumen propio basado en la Guía del PMBOK 8ª edición).
const TEMAS = [
  {id:'fund', n:'Fundamentos y valor', ref:'Estándar §1'},
  {id:'entorno', n:'Entorno, roles y PMO', ref:'Estándar §2 · Apéndice X2'},
  {id:'principios', n:'Mentalidad y 6 principios', ref:'Estándar §3'},
  {id:'ciclo', n:'Ciclos de vida y enfoques', ref:'Estándar §4.1–4.4'},
  {id:'areas', n:'Áreas de enfoque y 40 procesos', ref:'Estándar §4.5 · Guía Tabla 2-1'},
  {id:'gob', n:'Dominio: Gobernanza', ref:'Guía §2.1'},
  {id:'alc', n:'Dominio: Alcance', ref:'Guía §2.2'},
  {id:'cro', n:'Dominio: Cronograma', ref:'Guía §2.3'},
  {id:'fin', n:'Dominio: Finanzas', ref:'Guía §2.4'},
  {id:'int', n:'Dominio: Interesados', ref:'Guía §2.5'},
  {id:'rec', n:'Dominio: Recursos', ref:'Guía §2.6'},
  {id:'rie', n:'Dominio: Riesgos', ref:'Guía §2.7'},
  {id:'adap', n:'Adaptación (tailoring)', ref:'Guía §3'},
  {id:'herr', n:'Herramientas y técnicas clave', ref:'Guía §5'},
  {id:'adq', n:'Adquisiciones', ref:'Apéndice X4'},
  {id:'ia', n:'Inteligencia artificial', ref:'Apéndice X3'}
];

const CONCEPTOS = {
fund: [
 {titulo:'¿Qué es un proyecto en la 8ª edición?',
  resumen:'La 8ª edición redefine el proyecto como una iniciativa temporal, en un contexto único, que se emprende para crear valor. Ya no se pone el foco en “producir un entregable único”, sino en el valor que justifica el esfuerzo. Temporal significa que tiene inicio y fin (del proyecto o de una fase); el contexto único viene de sus metas, entorno, enfoque e interesados.',
  claves:['Temporal ≠ corto: significa que tiene inicio y fin definidos.','Lo único es el contexto (metas, entorno, interesados), no necesariamente el producto.','Puede ser independiente o parte de un programa o portafolio.'],
  preguntas:[
   {p:'Según la 8ª edición, ¿cuál es la razón de ser de un proyecto?', o:['Producir un entregable único dentro de la triple restricción','Crear valor en un contexto único y temporal','Mantener las operaciones del negocio','Cumplir el plan aprobado sin desviaciones'], c:1, e:'La definición actualizada pone el valor en el centro: el proyecto es temporal, en un contexto único, y existe para crear valor.'},
   {p:'Un equipo mantiene un sistema de facturación que funciona todos los días sin fecha de fin. ¿Qué es?', o:['Un proyecto adaptativo','Un programa','Operaciones','Un portafolio'], c:2, e:'Es trabajo continuo y repetitivo sin fin definido: operaciones. Un proyecto es temporal.'}
  ]},
 {titulo:'Valor, beneficio, resultado y salida',
  resumen:'Salida (output) es lo que produce un proceso y puede alimentar al siguiente. Resultado (outcome) es el efecto final o de largo plazo que generan los entregables; puede ser positivo (beneficio) o negativo (beneficio negativo). Beneficio es la ganancia que obtiene la organización gracias a los resultados. Valor es el exceso de beneficios (financieros y no financieros) sobre la inversión; cada interesado lo percibe distinto.',
  claves:['Salida → Resultado → Beneficio → Valor.','Valor puede ser financiero (ROI), para el cliente (conveniencia) o social (gobiernos y ONG).','Dirección de proyectos = aplicar conocimientos, habilidades, herramientas y técnicas para satisfacer o superar el valor previsto, sin agregar extras innecesarios (gold plating).'],
  preguntas:[
   {p:'Un nuevo app de citas médicas se lanza (entregable) y seis meses después baja el tiempo de espera de pacientes en 30 %. ¿Qué es esa reducción?', o:['Una salida','Un resultado / beneficio','Un artefacto','Un requisito'], c:1, e:'La reducción es el efecto que produjo el entregable: un resultado positivo, es decir, un beneficio.'},
   {p:'“Satisfacer o superar el valor” en dirección de proyectos significa:', o:['Agregar funciones extra para sorprender al cliente','Tomar decisiones basadas en valor para cubrir las necesidades de los interesados','Terminar antes de tiempo siempre','Reducir el alcance al mínimo'], c:1, e:'La guía aclara que no implica añadir características innecesarias ni corrupción del alcance; implica decidir en base al valor.'}
  ]},
 {titulo:'Éxito del proyecto',
  resumen:'El éxito ya no se mide solo por alcance, tiempo y costo. Es la percepción consensuada de los beneficiarios, interesados y participantes de que el proyecto aportó valor que justificó el esfuerzo y el gasto.',
  claves:['Éxito = consenso de que el valor justificó la inversión.','Un proyecto “a tiempo y en presupuesto” que nadie usa no es exitoso.'],
  preguntas:[
   {p:'Un proyecto terminó en plazo y presupuesto, pero los usuarios no adoptan el producto. Según la 8ª edición:', o:['Es exitoso porque cumplió la línea base','No se puede considerar exitoso: no aportó el valor esperado','Es exitoso si el patrocinador firmó el cierre','Depende del índice CPI'], c:1, e:'El éxito es la percepción consensuada de que el valor justificó el esfuerzo. Sin adopción no hay valor.'},
   {p:'¿Quién determina el éxito del proyecto?', o:['Solo el director del proyecto','Solo el patrocinador','El consenso de beneficiarios, interesados y participantes','La PMO'], c:2, e:'La definición habla de opinión y percepción consensuada entre beneficiarios, otros interesados y participantes.'}
  ]},
 {titulo:'Portafolio, programa, proyecto y operaciones',
  resumen:'Portafolio: conjunto de programas, proyectos y operaciones gestionados como grupo para alcanzar objetivos estratégicos (se prioriza y se selecciona). Programa: proyectos relacionados y actividades coordinadas para obtener beneficios que no se lograrían por separado. Proyecto: iniciativa temporal para crear valor. Operaciones: trabajo continuo que sostiene el negocio; los proyectos a menudo cambian las operaciones y luego entregan su resultado a ellas.',
  claves:['Portafolio = “hacer los proyectos correctos” (estrategia y priorización).','Programa = beneficios por coordinación.','Proyecto = entregar valor en un contexto temporal.','La gobernanza organizacional se conecta con la del proyecto en la iniciación.'],
  preguntas:[
   {p:'Tres proyectos de una minera comparten recursos y solo juntos logran abrir una nueva mina. ¿Cómo deben gestionarse?', o:['Como portafolio','Como programa','Como operaciones','Como subproyectos independientes'], c:1, e:'Proyectos relacionados cuya coordinación genera beneficios que no se obtendrían por separado = programa.'},
   {p:'La gerencia decide qué iniciativas financiar este año según la estrategia. Esa decisión ocurre a nivel de:', o:['Proyecto','Programa','Portafolio','Operaciones'], c:2, e:'Seleccionar y priorizar iniciativas para cumplir objetivos estratégicos es dirección de portafolios.'}
  ]}
],
entorno: [
 {titulo:'Sistema para la entrega de valor',
  resumen:'Es el conjunto de actividades estratégicas con que la organización se construye, mantiene y avanza. Portafolios, programas, proyectos, productos y operaciones son componentes del sistema. La información fluye en dos sentidos: la dirección baja estrategia y recursos; los equipos suben desempeño y aprendizajes.',
  claves:['Los proyectos son un componente del sistema, no el todo.','Flujo de información bidireccional: estrategia hacia abajo, desempeño hacia arriba.'],
  preguntas:[
   {p:'¿Cuál NO es un componente del sistema de entrega de valor?', o:['Programas','Operaciones','Productos','La matriz RACI'], c:3, e:'RACI es una herramienta. Los componentes son portafolios, programas, proyectos, productos y operaciones.'},
   {p:'Un equipo reporta a la dirección que un beneficio no se está materializando. ¿Qué flujo representa?', o:['De abajo hacia arriba: desempeño e información','De arriba hacia abajo: estrategia','Flujo de adquisiciones','Flujo de control de cambios'], c:0, e:'La información de desempeño y aprendizaje sube desde los equipos hacia la dirección.'}
  ]},
 {titulo:'Factores ambientales (EEF) y activos de procesos (OPA)',
  resumen:'Los factores ambientales de la empresa son condiciones que el equipo no controla e influyen en el proyecto (internas como cultura, estructura, capacidad; externas como mercado, regulación, condiciones sociales). Los activos de los procesos organizacionales son planes, políticas, procesos, procedimientos y bases de conocimiento propios de la organización (plantillas, lecciones aprendidas, datos históricos).',
  claves:['EEF: no los controla el equipo (leyes, cultura, mercado).','OPA: los tiene y usa la organización (plantillas, lecciones aprendidas, procedimientos).','Repositorios de conocimiento organizacional son parte de los OPA.'],
  preguntas:[
   {p:'Una nueva ley de protección de datos obliga a rediseñar un módulo. Esto es un:', o:['Activo de los procesos organizacionales','Factor ambiental de la empresa externo','Riesgo residual','Requisito del patrocinador'], c:1, e:'Una regulación es una condición externa que el equipo no controla: EEF externo.'},
   {p:'El director usa la plantilla de acta y las lecciones aprendidas de proyectos anteriores. Está usando:', o:['EEF','OPA','Supuestos','Restricciones'], c:1, e:'Plantillas y lecciones aprendidas son activos de los procesos organizacionales.'}
  ]},
 {titulo:'Estructuras organizacionales y funciones del proyecto',
  resumen:'La estructura (funcional, matricial débil/equilibrada/fuerte, orientada a proyectos, virtual, híbrida, PMO) define la autoridad del director y la disponibilidad de recursos. La 8ª edición describe funciones que alguien debe cubrir, sin importar el cargo: supervisar y coordinar, solicitar y gestionar retroalimentación, facilitar y apoyar, hacer el trabajo, aplicar experiencia, dar dirección e información organizacional, y proporcionar recursos.',
  claves:['Funcional: autoridad del director baja; orientada a proyectos: alta.','Las funciones pueden recaer en distintas personas (director, dueño del producto, equipo autoorganizado).'],
  preguntas:[
   {p:'En una organización funcional, el director de proyecto típicamente tiene:', o:['Autoridad total sobre el presupuesto','Poca autoridad; los recursos dependen del gerente funcional','Control del portafolio','Autoridad para contratar sin aprobación'], c:1, e:'En estructuras funcionales, el gerente funcional controla recursos; el director coordina con poca autoridad.'},
   {p:'En un equipo ágil autoorganizado, ¿quién cumple la función de “facilitar y apoyar”?', o:['Nadie: no hace falta','Puede ser un facilitador, coach o cualquier miembro; la función existe aunque no haya cargo','Solo el patrocinador','Solo la PMO'], c:1, e:'La 8ª edición habla de funciones, no de cargos. La función de facilitar la puede cubrir quien corresponda.'}
  ]},
 {titulo:'Roles: equipo de dirección, patrocinador, dueño del producto',
  resumen:'El equipo de dirección del proyecto son los miembros del equipo que participan directamente en dirigirlo. El patrocinador da recursos, autoridad y alineación estratégica; aprueba el acta, el plan y los cambios mayores. El dueño del producto (en enfoques adaptativos) maximiza el valor priorizando el backlog. Los usuarios finales y otros interesados aportan requisitos y retroalimentación.',
  claves:['Competencias del equipo de dirección: técnicas, de negocio/estratégicas y de liderazgo (interpersonales).','Un patrocinador activo es un factor crítico de éxito.'],
  preguntas:[
   {p:'Hay un conflicto de prioridades entre dos áreas que el director no puede resolver y afecta los objetivos del negocio. ¿A quién escala?', o:['Al equipo de desarrollo','Al patrocinador','Al proveedor','A los usuarios finales'], c:1, e:'El patrocinador tiene autoridad para resolver temas fuera del alcance del director y asegura alineación estratégica.'},
   {p:'En un proyecto adaptativo, ¿quién prioriza el backlog para maximizar valor?', o:['El director funcional','El dueño del producto','El equipo de QA','La PMO'], c:1, e:'El dueño del producto ordena el backlog según valor.'}
  ]},
 {titulo:'Oficina de dirección de proyectos (PMO)',
  resumen:'La PMO centraliza actividades de dirección de portafolios, programas o proyectos. Su propuesta de valor debe centrarse en sus clientes (la organización y los equipos). Modelos conocidos: de apoyo, de control ◆, directiva y ágil. El PMBOK 8 insiste en que no existe un modelo ideal universal: las PMO más valiosas combinan rasgos de varios tipos y se adaptan al contexto. Los modelos de madurez ayudan a mejorar su capacidad con el tiempo.',
  claves:['Apoyo = bajo control; Control = moderado; Directiva = alto. ◆','La PMO debe demostrar valor, no solo exigir reportes.','No hay PMO “ideal”: híbrida y a la medida de la organización.'],
  preguntas:[
   {p:'Una PMO solo provee plantillas, capacitación y lecciones aprendidas, sin exigir su uso. ¿Qué tipo es?', o:['Directiva','De control','De apoyo','De portafolio'], c:2, e:'La PMO de apoyo tiene bajo nivel de control: consultiva.'},
   {p:'La gerencia quiere copiar el modelo de PMO “de moda” de otra empresa. Según el PMBOK 8, lo recomendable es:', o:['Copiarlo tal cual','Diseñar una PMO a la medida, combinando rasgos de varios modelos según las necesidades','Elegir siempre la PMO directiva','No tener PMO'], c:1, e:'El apéndice X2 indica que no hay modelo universalmente ideal; las PMO exitosas son híbridas y personalizadas.'},
   {p:'Según la guía, una PMO aporta valor principalmente cuando:', o:['Aumenta la cantidad de reportes','Se centra en las necesidades de sus clientes y en resultados','Reemplaza al patrocinador','Controla todos los proveedores'], c:1, e:'El apéndice X2 resalta la importancia de que la PMO se centre en sus clientes y en su propuesta de valor.'}
  ]}
],
principios: [
 {titulo:'La mentalidad: 3 dimensiones',
  resumen:'La 8ª edición reduce los 12 principios de la 7ª a 6, agrupados en tres dimensiones de mentalidad. Proactividad: adoptar una visión holística + incorporar la calidad en procesos y entregables. Responsabilidad (propiedad): liderar con responsabilidad + construir una cultura de empoderamiento. Orientación al valor: centrarse en el valor + integrar la sostenibilidad en todas las áreas.',
  claves:['Proactividad → Visión holística · Calidad.','Responsabilidad → Liderar con responsabilidad · Empoderamiento.','Valor → Centrarse en el valor · Sostenibilidad.'],
  preguntas:[
   {p:'¿Cuántos principios define la 8ª edición?', o:['12','8','6','4'], c:2, e:'Seis principios, resultado de simplificar los 12 de la edición anterior.'},
   {p:'¿Qué principios forman la dimensión de proactividad?', o:['Centrarse en el valor y sostenibilidad','Visión holística e incorporar la calidad','Liderar con responsabilidad y empoderamiento','Adaptación y riesgo'], c:1, e:'La proactividad integra la visión holística (pensamiento sistémico) y la calidad incorporada.'}
  ]},
 {titulo:'Adoptar una visión holística',
  resumen:'Ver el proyecto como un sistema de partes interdependientes dentro de la organización y su entorno. Un cambio en un área afecta a otras; el director considera impactos en interesados, cronograma, costo, riesgo y operaciones antes de decidir.',
  claves:['Pensamiento sistémico.','Antes de aprobar o actuar, evalúa impactos en todo el sistema.'],
  preguntas:[
   {p:'Un cliente pide un cambio pequeño en pantalla. Antes de aceptarlo, el director analiza su impacto en pruebas, capacitación y operaciones. ¿Qué principio aplica?', o:['Centrarse en el valor','Visión holística','Empoderamiento','Sostenibilidad'], c:1, e:'Evaluar efectos en todo el sistema es pensamiento holístico.'},
   {p:'¿Cuál conducta contradice la visión holística?', o:['Optimizar el trabajo de un área aunque perjudique a otras','Analizar interdependencias','Considerar el entorno organizacional','Mirar impactos de largo plazo'], c:0, e:'Optimizar localmente sin ver el impacto global contradice el pensamiento sistémico.'}
  ]},
 {titulo:'Centrarse en el valor',
  resumen:'Evaluar continuamente si el proyecto sigue alineado con los objetivos y beneficios esperados, y ajustar. El valor se define con los interesados y guía decisiones de priorización; si deja de existir justificación, se replantea o cancela.',
  claves:['Revisa el caso de negocio a lo largo del ciclo.','Prioriza por valor, no por quién grita más fuerte.'],
  preguntas:[
   {p:'A mitad del proyecto, un cambio de mercado elimina el beneficio esperado. ¿Qué hace primero el director?', o:['Terminar igual porque está aprobado','Informar al patrocinador y reevaluar el caso de negocio','Acelerar para terminar antes','Reducir la calidad para ahorrar'], c:1, e:'Centrarse en el valor implica reevaluar la justificación y escalar la decisión al patrocinador o gobernanza.'},
   {p:'¿Cuál es la mejor forma de priorizar el backlog según este principio?', o:['Por orden de llegada','Por valor para el negocio y el cliente','Por dificultad técnica únicamente','Por preferencia del equipo'], c:1, e:'El valor es el criterio central de priorización.'}
  ]},
 {titulo:'Incorporar la calidad en procesos y entregables',
  resumen:'La calidad se construye desde el inicio (prevención) en lugar de inspeccionarse al final. Incluye criterios de aceptación claros, estándares, mejora continua y verificar que los procesos sean adecuados para cumplir los requisitos.',
  claves:['Prevenir es más barato que corregir (costo de la calidad).','Criterios de aceptación y definición de terminado claros.'],
  preguntas:[
   {p:'El equipo descubre defectos recurrentes al final de cada entrega. Según este principio, ¿qué conviene?', o:['Más inspección al final','Ajustar el proceso para prevenir los defectos desde el origen','Aceptar los defectos','Cambiar de proveedor de pruebas'], c:1, e:'Incorporar la calidad es prevenir en el proceso, no solo detectar al final.'},
   {p:'¿Qué es más económico según el costo de la calidad?', o:['Fallas externas','Fallas internas','Prevención','Reprocesos'], c:2, e:'Los costos de conformidad (prevención y evaluación) suelen ser menores que los de no conformidad (fallas).'}
  ]},
 {titulo:'Liderar con responsabilidad',
  resumen:'Asumir responsabilidad por decisiones y resultados, actuar con ética, transparencia e integridad (Código de Ética del PMI: responsabilidad, respeto, equidad y honestidad), y dar el ejemplo.',
  claves:['Rendición de cuentas y ética.','Transparencia incluso con malas noticias.'],
  preguntas:[
   {p:'El director descubre que el informe de avance enviado tenía un error que hacía ver el proyecto mejor de lo real. ¿Qué hace?', o:['Corregirlo en el siguiente informe sin mencionarlo','Informar del error de inmediato a los interesados y corregirlo','Esperar a ver si alguien lo nota','Culpar a la herramienta'], c:1, e:'Liderar con responsabilidad implica honestidad y transparencia inmediatas.'},
   {p:'Un proveedor ofrece al director un regalo costoso antes de una adjudicación. Lo correcto es:', o:['Aceptarlo si no influye','Rechazarlo y seguir la política de la organización','Aceptarlo y compartirlo con el equipo','Pedir algo menor'], c:1, e:'Evitar conflictos de interés es parte de la conducta ética y responsable.'}
  ]},
 {titulo:'Integrar la sostenibilidad en todas las áreas',
  resumen:'Satisfacer las necesidades presentes sin comprometer las de generaciones futuras. Considera personas, planeta y prosperidad (triple resultado), e incluye gestionar externalidades: desde compensar impactos negativos, a minimizarlos, hasta evitarlos por completo (pirámide de sostenibilidad). Es responsabilidad conjunta de director, equipo y patrocinador en todo el ciclo.',
  claves:['Triple resultado: personas, planeta, beneficios.','Pirámide: compensar < minimizar < evitar.','Aplica en niveles táctico, operativo y estratégico.'],
  preguntas:[
   {p:'¿Qué estrategia de la pirámide de sostenibilidad tiene MAYOR impacto?', o:['Compensar a los afectados','Minimizar el impacto','Evitar el impacto por completo','Documentar el impacto'], c:2, e:'La escala va de compensar (mínimo) a minimizar y, en su forma más alta, evitar.'},
   {p:'¿Quién es responsable de integrar la sostenibilidad?', o:['Solo el área de RSE','El director, el equipo y el patrocinador en conjunto','Solo el patrocinador','Solo los proveedores'], c:1, e:'La guía indica que es responsabilidad conjunta en todas las fases.'}
  ]},
 {titulo:'Construir una cultura de empoderamiento',
  resumen:'Crear un entorno de confianza y seguridad psicológica donde el equipo pueda decidir, experimentar y aprender. El líder delega autoridad, elimina impedimentos y desarrolla capacidades; favorece equipos autoorganizados cuando el contexto lo permite.',
  claves:['Seguridad psicológica.','Delegar decisiones al nivel donde está el conocimiento.','Líder servidor: quitar impedimentos.'],
  preguntas:[
   {p:'Un miembro del equipo no reporta un error por miedo a represalias. ¿Qué debe fortalecer el director?', o:['El control y las sanciones','La seguridad psicológica y la confianza','La documentación','La supervisión diaria'], c:1, e:'El empoderamiento requiere un entorno seguro para hablar y aprender de errores.'},
   {p:'El equipo técnico conoce mejor la solución. El director empoderador:', o:['Impone su solución','Delega la decisión técnica al equipo y apoya','Pide al patrocinador que decida','Posterga la decisión'], c:1, e:'Se delega la decisión donde está el conocimiento, manteniendo el apoyo del líder.'}
  ]}
],
ciclo: [
 {titulo:'Fases y ciclo de vida',
  resumen:'El ciclo de vida es la serie de fases que atraviesa el proyecto desde su inicio hasta su fin. Cada fase puede cerrar con una revisión (punto de decisión o “gate”) donde se decide continuar, cambiar o cancelar. Al inicio la incertidumbre y la influencia de los interesados son altas y el costo de los cambios es bajo; con el tiempo se invierte.',
  claves:['Riesgo e influencia: altos al inicio, bajan con el tiempo.','Costo de cambios: bajo al inicio, sube con el tiempo.','Revisión de fase = decidir seguir/no seguir.'],
  preguntas:[
   {p:'¿En qué momento es más barato incorporar un cambio importante?', o:['Al inicio del proyecto','En la ejecución','En el cierre','Es igual en cualquier momento'], c:0, e:'El costo de los cambios crece a medida que avanza el proyecto.'},
   {p:'Al final de la fase de diseño, el comité decide si continuar con la construcción. Esto es:', o:['Una retrospectiva','Una revisión de fase (punto de decisión)','Un análisis de riesgos','Una auditoría de calidad'], c:1, e:'Las revisiones de fase permiten decidir continuar, modificar o cancelar.'}
  ]},
 {titulo:'Enfoque predictivo',
  resumen:'Se usa cuando el alcance, los requisitos y la tecnología están claros y estables desde el inicio. Se planifica en detalle por adelantado, se establece una línea base y los cambios pasan por control formal. Puede tener entregas incrementales, pero el valor principal suele llegar al final.',
  claves:['Requisitos estables, bajo riesgo de cambios.','Planificación detallada temprana.','Control integrado de cambios formal.'],
  preguntas:[
   {p:'Construir un puente con diseño aprobado y normas definidas se ajusta mejor a:', o:['Enfoque adaptativo','Enfoque predictivo','Kanban puro','Ninguno'], c:1, e:'Requisitos claros y estables y alto costo de cambiar a mitad favorecen lo predictivo.'},
   {p:'En predictivo, un cambio al alcance aprobado se gestiona:', o:['Directo por el equipo','Mediante solicitud de cambio y control integrado de cambios','Con una nueva iteración','Ignorándolo hasta el cierre'], c:1, e:'Las líneas base solo cambian con control formal.'}
  ]},
 {titulo:'Enfoque adaptativo (iterativo e incremental)',
  resumen:'Ideal cuando los requisitos son inciertos o cambiantes. Se trabaja en ciclos cortos (iteraciones o flujo continuo), entregando incrementos y obteniendo retroalimentación frecuente. Fija tiempo y costo (timebox) y deja variable el alcance; el dueño del producto prioriza el backlog. Iterativo = refinar mediante repeticiones; incremental = entregar por partes.',
  claves:['Alcance variable, tiempo y costo fijos por iteración.','Retroalimentación temprana y frecuente.','Ágil (Scrum, Kanban, etc.) es una forma de adaptativo.'],
  preguntas:[
   {p:'Una startup no sabe exactamente qué funciones querrán los usuarios. ¿Qué enfoque conviene?', o:['Predictivo','Adaptativo','Cascada estricta','Ninguno hasta tener todo definido'], c:1, e:'Alta incertidumbre de requisitos favorece el adaptativo con retroalimentación frecuente.'},
   {p:'En un enfoque adaptativo, ¿qué suele permanecer variable?', o:['La duración de la iteración','El costo del equipo','El alcance','La calidad'], c:2, e:'Se fija el timebox y el equipo; el alcance se ajusta según prioridad y valor.'}
  ]},
 {titulo:'Enfoque híbrido y selección del enfoque',
  resumen:'Combina elementos predictivos y adaptativos: por ejemplo, desarrollo adaptativo seguido de despliegue predictivo, ambos a la vez en distintos componentes, o mayormente uno con un componente del otro. La selección considera el entregable (grado de innovación, estabilidad de requisitos, facilidad de cambio, seguridad), el proyecto (interesados, cronograma, financiamiento) y la organización (estructura, cultura, capacidad, tamaño).',
  claves:['Factores: entregable · proyecto · organización.','Cadencia de entrega: única, múltiple o periódica/continua.'],
  preguntas:[
   {p:'Un proyecto de ERP desarrolla integraciones con sprints, pero la migración de datos y salida en vivo siguen un plan fijo. Es un ejemplo de:', o:['Enfoque predictivo puro','Enfoque híbrido','Enfoque adaptativo puro','Programa'], c:1, e:'Combinar componentes adaptativos y predictivos es híbrido.'},
   {p:'¿Cuál factor empuja hacia un enfoque predictivo?', o:['Requisitos muy inciertos','Alto costo o imposibilidad de cambiar el entregable tras construirlo','Necesidad de retroalimentación frecuente','Tecnología nueva'], c:1, e:'Si cambiar es caro o inseguro, conviene definir bien antes de construir.'}
  ]}
],
areas: [
 {titulo:'Las 5 áreas de enfoque',
  resumen:'Antes llamadas “grupos de procesos”. Son: iniciación, planificación, ejecución, monitoreo y control, y cierre. No son fases secuenciales: se superponen y se repiten dentro de cada fase o iteración, sea predictivo o adaptativo.',
  claves:['Iniciación: definir y autorizar (acta, caso de negocio).','Planificación: cómo se logrará.','Ejecución: hacer el trabajo.','Monitoreo y control: medir, comparar, ajustar.','Cierre: formalizar, transferir, lecciones aprendidas.'],
  preguntas:[
   {p:'En la 8ª edición, los antiguos grupos de procesos se reintroducen como:', o:['Dominios de desempeño','Áreas de enfoque','Principios','Áreas de conocimiento'], c:1, e:'Se reinventaron como cinco áreas de enfoque.'},
   {p:'¿Las áreas de enfoque son fases del ciclo de vida?', o:['Sí, se ejecutan una tras otra','No, se superponen e interactúan dentro de cada fase o iteración','Solo en ágil','Solo en predictivo'], c:1, e:'Son áreas de atención que se repiten; no equivalen a fases.'}
  ]},
 {titulo:'7 dominios de desempeño y 40 procesos',
  resumen:'Los dominios integran las antiguas áreas de conocimiento: Gobernanza (9 procesos), Alcance (6), Cronograma (3), Finanzas (4), Interesados (7), Recursos (5) y Riesgos (6) = 40 procesos. Los procesos son ilustrativos, no prescriptivos: cada uno muestra entradas, herramientas/técnicas y salidas de ejemplo. Calidad, integración, adquisiciones y comunicaciones ya no son dominios separados: están dentro de Gobernanza (calidad, abastecimiento, cambios, conocimiento) e Interesados (comunicaciones).',
  claves:['Gobernanza 9 · Alcance 6 · Cronograma 3 · Finanzas 4 · Interesados 7 · Recursos 5 · Riesgos 6.','Los dominios se ejecutan en simultáneo durante todo el ciclo.','Procesos = no prescriptivos, se adaptan.'],
  preguntas:[
   {p:'¿En qué dominio está “Gestionar el aseguramiento de la calidad”?', o:['Alcance','Gobernanza','Recursos','Riesgos'], c:1, e:'La calidad (aseguramiento) quedó dentro de Gobernanza.'},
   {p:'¿En qué dominio se ubican los procesos de comunicaciones?', o:['Gobernanza','Recursos','Interesados','Alcance'], c:2, e:'Planificar, gestionar y monitorear las comunicaciones están en el dominio de Interesados.'}
  ]},
 {titulo:'Mapa rápido: procesos por área de enfoque',
  resumen:'Iniciación: Iniciar el proyecto o fase; Identificar a los interesados. Planificación: Integrar y alinear planes, Planificar estrategia de abastecimiento, y la “planificación de la gestión” de cada dominio, más Recopilar/analizar requisitos, Definir alcance, Desarrollar estructura del alcance (WBS), Desarrollar cronograma, Estimar costos, Desarrollar presupuesto, Planificar involucramiento y comunicaciones, Estimar recursos, Identificar y analizar riesgos, Planificar respuestas. Ejecución: Gestionar ejecución, Aseguramiento de calidad, Conocimiento, Gestionar involucramiento y comunicaciones, Adquirir recursos, Liderar al equipo, Implementar respuestas a riesgos. Monitoreo y control: Monitorear y controlar desempeño, Evaluar e implementar cambios, controles de alcance, cronograma, finanzas, recursos, riesgos, involucramiento y comunicaciones, Validar alcance. Cierre: Cerrar el proyecto o fase.',
  claves:['Validar el alcance = aceptación formal de entregables por el cliente (monitoreo y control).','“Liderar al equipo” reemplaza a desarrollar/dirigir equipo.'],
  preguntas:[
   {p:'¿A qué área de enfoque pertenece “Implementar las respuestas a los riesgos”?', o:['Planificación','Ejecución','Monitoreo y control','Cierre'], c:1, e:'Implementar respuestas es trabajo de ejecución; planificarlas es planificación.'},
   {p:'El cliente revisa y acepta formalmente los entregables terminados. ¿Qué proceso es?', o:['Gestionar el aseguramiento de la calidad','Validar el alcance','Cerrar el proyecto','Definir el alcance'], c:1, e:'Validar el alcance formaliza la aceptación de los entregables completados.'}
  ]}
],
gob: [
 {titulo:'Qué es la gobernanza del proyecto',
  resumen:'Marco de supervisión, decisiones y rendición de cuentas que orienta al proyecto hacia sus metas y su valor. Define quién decide qué, umbrales de escalamiento, métricas y mecanismos (comités, revisiones de fase, auditorías). Puede ser estructurada (jerárquica, con comités) o autogobernada (equipos con más autonomía). Escenarios típicos: iniciación, replanificación, ampliación o reducción, cancelación y cierre.',
  claves:['El valor es el criterio principal en las decisiones de gobernanza.','Umbrales definen cuándo escalar.','Gobernanza organizacional ↔ gobernanza del proyecto.'],
  preguntas:[
   {p:'Una variación de costo supera el umbral aprobado en el plan. ¿Qué hace el director?', o:['La absorbe con la reserva de gestión sin avisar','Escala según la gobernanza definida (patrocinador / comité)','Reduce el alcance por su cuenta','Espera al cierre'], c:1, e:'Al superar umbrales, se escala por los canales de gobernanza.'},
   {p:'¿Cuál es el factor principal en las decisiones de gobernanza según la guía?', o:['El cronograma','La propuesta de valor','La opinión del equipo','El tamaño del proyecto'], c:1, e:'La guía indica que en cada escenario la propuesta de valor debe ser el factor principal.'}
  ]},
 {titulo:'Iniciar el proyecto o fase · Integrar y alinear planes',
  resumen:'Iniciar: autorizar formalmente el proyecto o fase, normalmente con el acta de constitución (objetivos de alto nivel, criterios de éxito, riesgos, presupuesto resumido, director asignado y su autoridad) basada en el caso de negocio. Integrar y alinear: consolidar los planes de cada dominio en un plan para la dirección del proyecto coherente con las metas.',
  claves:['Acta = autoriza el proyecto y da autoridad al director; la firma el patrocinador.','Plan para la dirección del proyecto = integra planes subsidiarios y líneas base.'],
  preguntas:[
   {p:'¿Qué documento autoriza formalmente el proyecto y otorga autoridad al director?', o:['Plan para la dirección del proyecto','Acta de constitución del proyecto','Caso de negocio','Enunciado del alcance'], c:1, e:'El acta autoriza el proyecto y asigna la autoridad del director.'},
   {p:'Tu plan de cronograma no es coherente con el plan financiero. ¿Qué proceso falló?', o:['Integrar y alinear los planes del proyecto','Validar el alcance','Adquirir recursos','Identificar riesgos'], c:0, e:'Ese proceso asegura que todos los planes estén alineados entre sí y con las metas.'}
  ]},
 {titulo:'Abastecimiento, ejecución, calidad y conocimiento',
  resumen:'Planificar la estrategia de abastecimiento: decidir hacer o comprar (internalizar vs externalizar), tipo de contrato y cómo seleccionar proveedores. Gestionar la ejecución: dirigir el trabajo y producir entregables y datos de desempeño. Gestionar el aseguramiento de la calidad: verificar que los procesos cumplan los estándares (auditorías, mejora continua). Gestionar el conocimiento: usar y crear conocimiento explícito (documentado) y tácito (experiencia), incluidas lecciones aprendidas durante todo el proyecto.',
  claves:['Aseguramiento = procesos; control = entregables.','Lecciones aprendidas: se registran durante todo el proyecto, no solo al final.','Conocimiento tácito se comparte con interacción (mentoría, comunidades).'],
  preguntas:[
   {p:'Una auditoría revisa si el equipo está siguiendo el proceso de pruebas definido. Esto corresponde a:', o:['Controlar la calidad de los entregables','Aseguramiento de la calidad','Validar el alcance','Gestión de riesgos'], c:1, e:'El aseguramiento se enfoca en los procesos.'},
   {p:'¿Cuándo deben capturarse las lecciones aprendidas?', o:['Solo al cierre','Durante todo el proyecto','Solo si hubo problemas','Solo en ágil'], c:1, e:'Gestionar el conocimiento es continuo.'}
  ]},
 {titulo:'Monitorear y controlar · Evaluar e implementar cambios · Cerrar',
  resumen:'Monitorear y controlar el desempeño: comparar avance real contra el plan, analizar variaciones, pronosticar y recomendar acciones. Evaluar e implementar cambios: toda solicitud se registra, se analiza su impacto en todos los dominios, la decide quien tenga autoridad (p. ej., comité de control de cambios, CCB) y, si se aprueba, se actualizan planes y se comunica. Cerrar el proyecto o fase: confirmar aceptación, transferir entregables, cerrar contratos, liberar recursos, archivar y documentar lecciones.',
  claves:['Flujo de cambio: registrar → analizar impacto → decidir (CCB/patrocinador/dueño del producto) → actualizar → comunicar.','En adaptativo, el dueño del producto gestiona cambios vía backlog.','Proyecto cancelado también se cierra formalmente.'],
  preguntas:[
   {p:'Un interesado clave pide un cambio urgente al director. ¿Cuál es el PRIMER paso?', o:['Implementarlo de inmediato','Registrar la solicitud y analizar su impacto','Llevarlo directo al CCB sin análisis','Rechazarlo'], c:1, e:'Primero se documenta y se evalúa el impacto antes de decidir.'},
   {p:'El patrocinador cancela el proyecto a mitad. ¿Qué hace el director?', o:['Liberar al equipo y archivar sin más','Ejecutar el cierre: documentar estado, entregables parciales, contratos y lecciones aprendidas','Seguir trabajando hasta convencerlo','Entregar todo a operaciones'], c:1, e:'Todo proyecto, incluso cancelado, pasa por cierre formal.'}
  ]}
],
alc: [
 {titulo:'Conceptos clave del alcance',
  resumen:'Caso de negocio: estudio de viabilidad que justifica el proyecto. Requisito: condición o capacidad necesaria para satisfacer una necesidad. Alcance del producto: características y funciones del resultado. Alcance del proyecto: trabajo necesario para entregarlo. La calidad es una característica del alcance (requisitos funcionales y no funcionales). Línea base del alcance (predictivo) = enunciado del alcance + WBS + diccionario de la WBS; forma parte de la línea base para la medición del desempeño (PMB) con cronograma y costos.',
  claves:['Línea base del alcance = enunciado + WBS + diccionario.','PMB = alcance + cronograma + costo.','En adaptativo, la línea base se define por iteración y el dueño del producto aprueba cambios.'],
  preguntas:[
   {p:'¿Qué conforma la línea base del alcance en un enfoque predictivo?', o:['Acta, WBS y cronograma','Enunciado del alcance, WBS y diccionario de la WBS','Requisitos y backlog','Plan de calidad y WBS'], c:1, e:'Son los tres componentes aprobados de la línea base del alcance.'},
   {p:'“El sistema debe responder en menos de 2 segundos” es un requisito:', o:['Funcional','No funcional (de calidad)','De proyecto','De transición'], c:1, e:'Describe una característica de desempeño, no una función: requisito no funcional.'}
  ]},
 {titulo:'Planificar, recopilar requisitos y definir el alcance',
  resumen:'Planificar la gestión del alcance: cómo se definirá, validará y controlará. Recopilar y analizar los requisitos: entrevistas, talleres, grupos focales, prototipos, observación, historias de usuario; se documentan y se trazan (matriz de trazabilidad). Definir el alcance: descripción detallada del proyecto y producto, con criterios de aceptación, entregables, exclusiones, restricciones y supuestos.',
  claves:['Matriz de trazabilidad: vincula cada requisito con su origen y su entregable/prueba.','Exclusiones explícitas evitan malentendidos.'],
  preguntas:[
   {p:'Para asegurar que cada requisito se entregue y pruebe, usas:', o:['Matriz RACI','Matriz de trazabilidad de requisitos','Registro de riesgos','Diagrama de Gantt'], c:1, e:'La matriz de trazabilidad conecta requisitos con objetivos, entregables y pruebas.'},
   {p:'Los usuarios no saben describir lo que quieren de una nueva interfaz. Técnica más útil:', o:['Análisis de documentos','Prototipos','Estimación paramétrica','Análisis de reservas'], c:1, e:'Los prototipos permiten obtener retroalimentación concreta temprano.'}
  ]},
 {titulo:'Desarrollar la estructura del alcance (WBS) y backlog',
  resumen:'La WBS descompone jerárquicamente el 100 % del trabajo en entregables hasta paquetes de trabajo (nivel más bajo, que se puede estimar y asignar). Puede organizarse por fases o por entregables. Cuentas de control agrupan paquetes para medir desempeño. En adaptativo, la estructura del alcance es el backlog: épicas → características → historias de usuario.',
  claves:['Regla del 100 %.','Paquete de trabajo = nivel más bajo de la WBS.','Diccionario de la WBS = detalle de cada componente.'],
  preguntas:[
   {p:'¿Cuál es el nivel más bajo de la WBS?', o:['Actividad','Paquete de trabajo','Cuenta de control','Hito'], c:1, e:'El paquete de trabajo es el último nivel de la WBS; las actividades salen de él en el cronograma.'},
   {p:'Un trabajo que no está en la WBS:', o:['Se hace si el equipo tiene tiempo','No forma parte del alcance del proyecto','Se agrega al final','Se incluye en la reserva'], c:1, e:'La regla del 100 %: lo que no está en la WBS no está en el alcance.'}
  ]},
 {titulo:'Monitorear y controlar el alcance · Validar el alcance',
  resumen:'Controlar el alcance: vigilar el estado y gestionar cambios a la línea base para evitar la corrupción del alcance (scope creep: cambios no controlados) y el gold plating (extras no pedidos). Validar el alcance: el cliente o patrocinador acepta formalmente los entregables que ya pasaron control de calidad. En ágil, la revisión del sprint/demostración cumple esta función contra la definición de terminado.',
  claves:['Control de calidad (correctos) → Validar alcance (aceptados).','Scope creep = sin control; gold plating = extras del equipo.'],
  preguntas:[
   {p:'Un desarrollador agrega por iniciativa propia una función que el cliente no pidió. Esto es:', o:['Mejora continua','Gold plating','Validación del alcance','Gestión del valor'], c:1, e:'Agregar extras no solicitados es gold plating; consume recursos y añade riesgo.'},
   {p:'¿Qué ocurre normalmente ANTES de validar el alcance?', o:['Cerrar el proyecto','Controlar la calidad de los entregables','Definir el alcance de nuevo','Liberar recursos'], c:1, e:'Primero se verifica que el entregable sea correcto (calidad), luego el cliente lo acepta.'}
  ]}
],
cro: [
 {titulo:'Conceptos clave del cronograma',
  resumen:'El cronograma debe ser realista y flexible, ajustándose al conocimiento adquirido. Puede elaborarse en varios niveles de detalle y de forma progresiva: planificación gradual (rolling wave), detallando el trabajo cercano y dejando el lejano a alto nivel. Procesos: Planificar la gestión del cronograma, Desarrollar el cronograma y Monitorear y controlar el cronograma.',
  claves:['Planificación gradual = elaboración progresiva.','Solo 3 procesos en este dominio.'],
  preguntas:[
   {p:'El director detalla las actividades de los próximos 2 meses y deja el resto a nivel de hitos. Usa:', o:['Compresión','Planificación gradual (rolling wave)','Nivelación de recursos','Ruta crítica'], c:1, e:'Es la técnica de planificar en detalle lo cercano y refinar luego lo lejano.'},
   {p:'¿Cuántos procesos tiene el dominio del cronograma?', o:['6','3','5','4'], c:1, e:'Planificar la gestión, desarrollar y monitorear/controlar el cronograma.'}
  ]},
 {titulo:'Desarrollar el cronograma: 4 pasos',
  resumen:'Paso 1, definir las actividades (a partir de los paquetes de trabajo). Paso 2, determinar la secuencia con relaciones lógicas (FS, SS, FF, SF), adelantos y retrasos; cada actividad, salvo la primera y la última, debe tener predecesora y sucesora. Paso 3, estimar esfuerzo y duración (análoga, paramétrica, ascendente, multipunto o de tres valores, juicio de expertos, estimación relativa con puntos de historia). Paso 4, ajustar: ruta crítica, nivelación de recursos, compresión (intensificación o ejecución rápida).',
  claves:['FS (fin-inicio) es la relación más común.','Adelanto (lead) = adelantar sucesora; retraso (lag) = esperar.','Multipunto triangular (la que trae el PMBOK 8): (O + M + P) / 3.','PERT beta: (O + 4M + P) / 6 ◆ (puede salir en el examen).'],
  preguntas:[
   {p:'O = 4, M = 5, P = 12 días. Con la distribución triangular del PMBOK 8, ¿duración esperada?', o:['5','6','7','8'], c:2, e:'(4 + 5 + 12)/3 = 21/3 = 7 días. Con PERT beta sería (4 + 20 + 12)/6 = 6 días.'},
   {p:'El yeso debe secar 2 días antes de pintar. Esos 2 días son:', o:['Un adelanto','Un retraso (lag)','Holgura libre','Una restricción de recursos'], c:1, e:'Una espera obligada entre actividades es un retraso.'}
  ]},
 {titulo:'Ruta crítica, holgura y compresión',
  resumen:'La ruta crítica es la secuencia más larga de actividades: determina la duración mínima del proyecto y su holgura total suele ser cero. Holgura total = cuánto se puede retrasar una actividad sin retrasar el proyecto (LS − ES o LF − EF). Holgura libre = sin retrasar a la sucesora. Compresión: intensificación (crashing: agregar recursos en la ruta crítica, sube costo) o ejecución rápida (fast tracking: hacer en paralelo, sube riesgo/retrabajo). La nivelación de recursos puede alargar la ruta crítica.',
  claves:['Crashing = más costo.','Fast tracking = más riesgo.','Comprimir solo actividades de la ruta crítica.'],
  preguntas:[
   {p:'Necesitas acortar el cronograma sin aumentar el presupuesto. ¿Qué técnica eliges primero?', o:['Intensificación (crashing)','Ejecución rápida (fast tracking)','Nivelación de recursos','Agregar reserva'], c:1, e:'Fast tracking no suma costo directo, aunque aumenta riesgo de retrabajo.'},
   {p:'Una actividad tiene ES = 5, LS = 9. ¿Cuál es su holgura total?', o:['0','4','5','14'], c:1, e:'Holgura total = LS − ES = 9 − 5 = 4.'}
  ]},
 {titulo:'Monitorear el cronograma (predictivo y adaptativo)',
  resumen:'Predictivo: comparar contra la línea base, analizar SV y SPI del valor ganado, actualizar pronósticos. Adaptativo: velocidad, gráficas burndown (trabajo restante) y burnup (trabajo completado vs total), tableros Kanban y retrospectivas. Las liberaciones se planifican a partir de la visión del producto, el plan de liberaciones y el de iteraciones.',
  claves:['Burndown baja hacia cero; burnup sube hacia el alcance total (muestra cambios de alcance).','Velocidad = trabajo completado por iteración; no se compara entre equipos.'],
  preguntas:[
   {p:'¿Qué gráfica muestra claramente cuando se agrega alcance durante el proyecto?', o:['Burndown','Burnup','Diagrama de red','Histograma de recursos'], c:1, e:'La burnup muestra la línea de alcance total; si sube, se ve el alcance agregado.'},
   {p:'La gerencia quiere comparar la velocidad de dos equipos para premiar al “mejor”. Lo correcto es:', o:['Hacerlo, es un buen indicador','Explicar que la velocidad es relativa a cada equipo y no es comparable','Usar el SPI en su lugar','Promediar velocidades'], c:1, e:'Los puntos de historia son relativos a cada equipo; comparar velocidades distorsiona el comportamiento.'}
  ]}
],
fin: [
 {titulo:'Valor, financiamiento y restricciones',
  resumen:'El dominio de finanzas va más allá del costo: busca maximizar el valor. Métricas: ROI, TIR (IRR), período de recuperación, ROA, ROACE, VAN; también valor social o ambiental. Financiamiento: presupuesto interno, contratos, subvenciones, financiamiento colectivo. Restricciones: CapEx (inversión en activos) vs OpEx (gastos operativos del día a día), años fiscales, fondos con destino específico; en ágil, presupuesto por trimestre.',
  claves:['VAN > 0 y TIR mayor que el costo de capital → conviene.','Período de recuperación: menor es mejor (pero ignora flujos posteriores).','CapEx = activos; OpEx = operación.'],
  preguntas:[
   {p:'Proyecto A: VAN 120 000, 5 años. Proyecto B: VAN 90 000, 3 años. Con solo esa información, ¿cuál eliges?', o:['A, mayor VAN','B, menor plazo','Ambos','Ninguno'], c:0, e:'El VAN ya considera el valor del dinero en el tiempo; no se ajusta por duración. Se elige el mayor VAN.'},
   {p:'La compra de servidores físicos para el proyecto se clasifica como:', o:['OpEx','CapEx','Reserva de gestión','Costo indirecto'], c:1, e:'Adquirir activos físicos es gasto de capital.'}
  ]},
 {titulo:'Estimar costos y desarrollar el presupuesto',
  resumen:'Estimar costos: análoga, paramétrica, ascendente (bottom-up), tres valores; los rangos se estrechan con el avance (orden de magnitud aproximado −25 % a +75 % al inicio; definitiva −5 % a +10 % ◆). Presupuesto: suma de estimaciones de actividades + reservas para contingencias = línea base de costos. Línea base + reserva de gestión = presupuesto total del proyecto. La reserva de contingencia es para riesgos identificados (desconocidos conocidos) y la controla el director; la de gestión es para desconocidos desconocidos y requiere aprobación de la dirección.',
  claves:['Línea base de costos incluye contingencia, NO reserva de gestión.','Presupuesto total = línea base + reserva de gestión.','Curva S = línea base acumulada en el tiempo.'],
  preguntas:[
   {p:'Estimaciones de actividades 800k, contingencia 80k, reserva de gestión 50k. ¿Línea base de costos?', o:['800k','880k','850k','930k'], c:1, e:'Línea base = estimaciones + contingencia = 880k. El presupuesto total sería 930k.'},
   {p:'Ocurre un evento que nadie había identificado. ¿Qué reserva se usa?', o:['Contingencia, sin aprobación','Reserva de gestión, con aprobación de la dirección','Ninguna','Holgura del cronograma'], c:1, e:'Los desconocidos-desconocidos se cubren con la reserva de gestión, que requiere aprobación.'}
  ]},
 {titulo:'Valor ganado (EVM): fórmulas esenciales',
  resumen:'PV (valor planificado), EV (valor ganado: trabajo realizado valorizado), AC (costo real). CV = EV − AC; SV = EV − PV. CPI = EV/AC; SPI = EV/PV (mayor a 1 es bueno). BAC = presupuesto a la conclusión. EAC típico = BAC/CPI; EAC atípico = AC + (BAC − EV); EAC con CPI y SPI = AC + (BAC − EV)/(CPI·SPI). ETC = EAC − AC. VAC = BAC − EAC. TCPI = (BAC − EV)/(BAC − AC) (o con EAC).',
  claves:['Siempre empieza por EV.','Negativo o < 1 = malo (sobrecosto o atraso).','TCPI > 1 = hay que ser más eficiente en lo que falta.'],
  preguntas:[
   {p:'PV = 100, EV = 80, AC = 90. ¿Estado del proyecto?', o:['Adelantado y bajo presupuesto','Atrasado y sobre presupuesto','Atrasado y bajo presupuesto','Adelantado y sobre presupuesto'], c:1, e:'SV = 80 − 100 = −20 (atrasado). CV = 80 − 90 = −10 (sobre presupuesto).'},
   {p:'BAC = 1000, CPI = 0,8 y se espera que la tendencia continúe. ¿EAC?', o:['800','1000','1250','1200'], c:2, e:'EAC = BAC/CPI = 1000/0,8 = 1250.'}
  ]},
 {titulo:'Monitorear y controlar las finanzas',
  resumen:'Comparar gasto real contra la línea base, analizar variaciones y tendencias (EVM, pronósticos), gestionar los requisitos de financiamiento y proponer cambios cuando se superan umbrales. En adaptativo se monitorea el costo por iteración o el gasto vs valor entregado (burn rate).',
  claves:['Requisitos de financiamiento pueden ser escalonados, no continuos.','Variación fuera de umbral → acción correctiva o solicitud de cambio.'],
  preguntas:[
   {p:'El CPI viene en 0,85 durante tres meses. ¿Qué acción es más adecuada?', o:['Ignorarlo, es normal','Analizar causas, pronosticar EAC e informar/proponer acciones según umbrales','Pedir más presupuesto de inmediato','Reducir calidad'], c:1, e:'Se investiga la causa raíz, se pronostica y se actúa por los canales definidos.'},
   {p:'Un TCPI de 1,25 basado en el BAC significa que:', o:['El proyecto está muy bien','Hay que rendir 25 % más eficiente en el trabajo restante para terminar en presupuesto','Se gastó 25 % de más','El SPI es 1,25'], c:1, e:'TCPI > 1 indica la eficiencia requerida para cumplir el objetivo; 1,25 es difícil de lograr.'}
  ]}
],
int: [
 {titulo:'Involucramiento y patrocinador',
  resumen:'Involucrar a los interesados significa identificar y analizar necesidades, gestionar expectativas y comunicaciones para obtener su apoyo. El patrocinador es clave: inicia el proyecto y el caso de negocio, aprueba el acta y sus cambios, asigna y empodera al director, integra el comité, aprueba el plan, asegura los beneficios de largo plazo y autoriza el cierre. El equipo también es un interesado. La satisfacción de los interesados debe estar integrada en los objetivos.',
  claves:['Patrocinador activo = factor crítico de éxito.','7 procesos: identificar, planificar involucramiento, planificar comunicaciones, gestionar involucramiento, gestionar comunicaciones, monitorear involucramiento y monitorear comunicaciones.'],
  preguntas:[
   {p:'¿Quién aprueba el acta de constitución y sus cambios?', o:['El director','El patrocinador','El equipo','La PMO'], c:1, e:'Es una de las responsabilidades centrales del patrocinador.'},
   {p:'¿Los miembros del equipo son interesados?', o:['No, solo los externos','Sí, son interesados fundamentales','Solo el líder técnico','Solo en ágil'], c:1, e:'La guía indica que el equipo debe tratarse como interesado.'}
  ]},
 {titulo:'Identificar y analizar interesados',
  resumen:'Se hace desde el inicio y se repite durante todo el proyecto. Herramientas: registro de interesados, matriz poder/interés (gestionar de cerca, mantener satisfechos, mantener informados, monitorear), modelo de prominencia (poder, legitimidad, urgencia), mapeo de dirección de influencia, matriz de evaluación del involucramiento (desconocedor, reticente, neutral, partidario, líder: actual C vs deseado D).',
  claves:['Alto poder + alto interés = gestionar de cerca.','Matriz de evaluación: C (actual) y D (deseado).'],
  preguntas:[
   {p:'Un gerente con alto poder pero poco interés en el proyecto debe:', o:['Gestionarse de cerca','Mantenerse satisfecho','Mantenerse informado','Ignorarse'], c:1, e:'Alto poder y bajo interés → mantener satisfecho.'},
   {p:'A mitad del proyecto aparece un nuevo regulador con influencia. ¿Qué haces primero?', o:['Seguir el plan original','Agregarlo al registro de interesados y analizarlo','Escalar al patrocinador','Esperar a que se comunique'], c:1, e:'La identificación es continua: se actualiza el registro y se analiza su influencia.'}
  ]},
 {titulo:'Comunicaciones',
  resumen:'Planificar las comunicaciones: qué, a quién, cuándo, cómo y quién comunica, según necesidades de cada interesado. Métodos: interactivo (reuniones, llamadas; el más eficaz para temas complejos o conflictos), push (correos, informes) y pull (portales, wikis). Canales = n(n−1)/2. Considerar diferencias culturales y el modelo emisor–receptor con ruido. Monitorear: verificar que la información llegó y se entendió.',
  claves:['Canales: n(n−1)/2. ◆','Interactivo para temas sensibles; pull para mucha información a muchos.','Radiadores de información (tableros visibles) en ágil.'],
  preguntas:[
   {p:'El equipo pasa de 6 a 9 personas (incluido el director). ¿Cuántos canales se agregan?', o:['3','15','21','36'], c:2, e:'9·8/2 = 36; 6·5/2 = 15; se agregan 21 canales.'},
   {p:'Debes comunicar a un interesado un retraso grave. ¿Mejor método?', o:['Correo masivo','Comunicación interactiva (reunión o llamada)','Publicarlo en el portal','Esperar al informe mensual'], c:1, e:'Temas sensibles requieren comunicación interactiva para manejar reacciones y aclarar dudas.'}
  ]},
 {titulo:'Gestionar y monitorear el involucramiento',
  resumen:'Gestionar: trabajar con los interesados para cubrir necesidades, resolver incidentes y lograr apoyo (negociación, escucha activa, manejo de conflictos). Monitorear: medir si el nivel de involucramiento se acerca al deseado y ajustar estrategias. La resistencia es normal: primero se entiende la causa.',
  claves:['Ante resistencia: entender intereses antes de escalar.','Registro de incidentes para seguir problemas.'],
  preguntas:[
   {p:'Un jefe de área se opone al nuevo sistema y no asiste a las reuniones. Primera acción:', o:['Escalar al patrocinador','Reunirse con él para entender sus preocupaciones','Excluirlo del proyecto','Enviarle más correos'], c:1, e:'Se busca primero comprender la causa de la resistencia (involucramiento directo).'},
   {p:'La matriz muestra a un interesado en “neutral” cuando el deseado es “partidario”. Esto indica:', o:['Que está bien','Una brecha que requiere acciones de involucramiento','Que debe salir del registro','Que es un riesgo cerrado'], c:1, e:'La diferencia entre actual y deseado guía las acciones de involucramiento.'}
  ]}
],
rec: [
 {titulo:'Tipos de recursos y roles',
  resumen:'Recursos humanos (equipo), físicos (equipos, materiales, instalaciones) y virtuales (software, nube, licencias). El director forma y hace funcionar al equipo considerando ubicación, cultura, política y cambio organizacional. El gerente de recursos (funcional) tiene autoridad sobre recursos; en matricial el director negocia con él. Recursos externos se obtienen por adquisiciones. Liderazgo puede ser centralizado o distribuido (equipos autoorganizados).',
  claves:['Humanos · físicos · virtuales.','Procesos: planificar la gestión, estimar, adquirir, liderar al equipo, monitorear y controlar.'],
  preguntas:[
   {p:'En una matriz, necesitas a un especialista que reporta a un gerente funcional. ¿Qué haces?', o:['Asignarlo directamente','Negociar con el gerente funcional/de recursos','Contratar externo sin consultar','Escalar al cliente'], c:1, e:'El gerente de recursos controla la asignación; el director negocia.'},
   {p:'Las licencias de software en la nube se consideran recursos:', o:['Humanos','Físicos','Virtuales','Indirectos'], c:2, e:'La 8ª edición distingue recursos virtuales.'}
  ]},
 {titulo:'Planificar, estimar y adquirir recursos',
  resumen:'Planificar: cómo se identificarán, adquirirán y gestionarán (roles y responsabilidades, organigrama, RACI). Estimar: tipo y cantidad de recursos (estructura de desglose de recursos). Adquirir: negociación, asignación previa, adquisiciones externas, equipos virtuales; criterios de selección (disponibilidad, costo, habilidades, experiencia, actitud).',
  claves:['RACI: Responsable, Aprobador (Accountable), Consultado, Informado; un solo A por tarea.','RBS = estructura de desglose de recursos.'],
  preguntas:[
   {p:'En una matriz RACI, ¿cuántas personas pueden ser “A” (aprobador) en una tarea?', o:['Ninguna','Una','Dos','Las que sean necesarias'], c:1, e:'Solo una persona rinde cuentas para evitar ambigüedad.'},
   {p:'El equipo está distribuido en tres países. ¿Qué es lo primero a considerar?', o:['Eliminar reuniones','Herramientas de colaboración, husos horarios y diferencias culturales en el plan','Pedir que se muden','Usar solo correo'], c:1, e:'Los equipos virtuales requieren planificar comunicación, tecnología y cultura.'}
  ]},
 {titulo:'Liderar al equipo',
  resumen:'Formar y mantener un equipo de alto desempeño: visión compartida, confianza, inteligencia emocional (autoconciencia, autogestión, conciencia social, habilidades sociales), motivación, desarrollo de competencias, reconocimiento y resolución de conflictos. Etapas de Tuckman: formación, conflicto (storming), normalización, desempeño, disolución. Manejo de conflictos: colaborar/resolver problemas (gana-gana, preferido), comprometer, suavizar, forzar, retirarse.',
  claves:['Colaborar = mejor resultado duradero.','Forzar = solo en emergencias o temas de seguridad/ética.','Líder servidor en ágil.'],
  preguntas:[
   {p:'Dos ingenieros discuten sobre una solución técnica. ¿Qué técnica produce el resultado más duradero?', o:['Forzar','Retirarse','Colaborar / resolver el problema','Suavizar'], c:2, e:'Colaborar busca un acuerdo que satisfaga a ambas partes y aborda la causa.'},
   {p:'El equipo recién formado discute mucho sobre roles y métodos. ¿En qué etapa de Tuckman está?', o:['Formación','Conflicto (storming)','Normalización','Desempeño'], c:1, e:'La etapa de conflicto se caracteriza por desacuerdos sobre cómo trabajar.'}
  ]},
 {titulo:'Monitorear y controlar recursos',
  resumen:'Asegurar que los recursos físicos y virtuales estén disponibles según lo planificado, comparar uso real con el plan y tomar acciones correctivas. Incluye nivelación (ajusta fechas por restricciones de recursos; puede alargar el proyecto) y suavizado (dentro de la holgura, sin cambiar la ruta crítica).',
  claves:['Nivelación puede cambiar la ruta crítica; suavizado no. ◆','Histograma de recursos muestra sobreasignaciones.'],
  preguntas:[
   {p:'Un recurso está asignado al 150 % y no puede extenderse la fecha final. ¿Qué técnica usas?', o:['Nivelación de recursos','Suavizado de recursos','Crashing','Gold plating'], c:1, e:'El suavizado ajusta dentro de la holgura sin mover la fecha fin; la nivelación podría alargarla.'},
   {p:'Material crítico llegará tarde por un problema del proveedor. Primero:', o:['Esperar','Evaluar el impacto, buscar alternativas y aplicar acciones correctivas/escalar según el plan','Cancelar el contrato','Cambiar el alcance'], c:1, e:'Monitorear y controlar implica evaluar el impacto y actuar.'}
  ]}
],
rie: [
 {titulo:'Riesgo, incidente y clasificación',
  resumen:'Riesgo: evento o condición incierta que, si ocurre, afecta positiva (oportunidad) o negativamente (amenaza) a los objetivos. Se describe como causa → evento → consecuencia. Incidente: algo que ya ocurrió y requiere acción. Clasificación: conocido-conocido (hechos y requisitos, no es riesgo), conocido-desconocido (riesgo clásico), desconocido-conocido (hecho oculto: el saber existe fuera del equipo) y desconocido-desconocido (riesgo emergente).',
  claves:['Riesgo = futuro incierto; incidente = presente.','Riesgo emergente = desconocido-desconocido → resiliencia y reserva de gestión.'],
  preguntas:[
   {p:'El proveedor ya anunció que entregará con dos semanas de retraso. Esto es:', o:['Un riesgo','Un incidente','Una oportunidad','Un supuesto'], c:1, e:'Ya ocurrió: es un incidente y se gestiona en el registro de incidentes.'},
   {p:'Un conocimiento existe en la industria pero el equipo no lo tiene. Según la clasificación es:', o:['Conocido-conocido','Conocido-desconocido','Desconocido-conocido (hecho oculto)','Desconocido-desconocido'], c:2, e:'El saber existe en la comunidad, pero no en la entidad: hecho oculto.'}
  ]},
 {titulo:'Apetito, umbral, exposición y riesgo general',
  resumen:'Apetito: incertidumbre que la organización está dispuesta a aceptar por una recompensa. Umbral: variación aceptable alrededor de un objetivo (±5 % es menos apetito que ±10 %). Exposición: impacto agregado de todos los riesgos en un momento. Riesgo general: efecto de la incertidumbre sobre el proyecto completo; si es demasiado alto puede cancelarse. Ambigüedad (falta de claridad) e incertidumbre (falta de conocimiento) no siempre son riesgos.',
  claves:['Umbral cuantifica el apetito.','Resiliencia: absorber impactos y recuperarse (eventos cisne negro).'],
  preguntas:[
   {p:'Organización A acepta ±3 % de variación en costo; B acepta ±12 %. ¿Cuál tiene menor apetito al riesgo?', o:['A','B','Iguales','No se puede saber'], c:0, e:'Un umbral más estrecho refleja menor apetito al riesgo.'},
   {p:'El riesgo general del proyecto supera claramente el apetito de la organización. Una opción válida es:', o:['Ignorarlo','Evitar: replantear o cancelar el proyecto','Solo registrarlo','Aumentar el alcance'], c:1, e:'Para el riesgo general, evitar puede implicar cambios drásticos o cancelación.'}
  ]},
 {titulo:'Identificar y analizar riesgos',
  resumen:'Identificar: lluvia de ideas, listas de verificación, entrevistas, análisis FODA, supuestos y restricciones, causa raíz, estructura de desglose de riesgos (RBS); salida: registro de riesgos (con dueño). Análisis cualitativo: probabilidad e impacto, matriz P×I, urgencia; prioriza. Análisis cuantitativo: simulación (Monte Carlo ◆), árbol de decisiones, valor monetario esperado (EMV = P × impacto), diagrama de tornado (sensibilidad).',
  claves:['EMV: amenazas negativas, oportunidades positivas.','Cualitativo primero; cuantitativo solo para riesgos prioritarios o proyectos grandes.','Cada riesgo debe tener un dueño.'],
  preguntas:[
   {p:'Riesgo A: 30 % de perder 50 000. Oportunidad B: 20 % de ahorrar 40 000. EMV combinado:', o:['−7 000','−15 000','+8 000','−23 000'], c:0, e:'A = −15 000; B = +8 000; total = −7 000.'},
   {p:'¿Qué herramienta muestra qué riesgos tienen mayor impacto potencial en el resultado, ordenados de mayor a menor?', o:['Diagrama de tornado','Burndown','RACI','Diagrama de red'], c:0, e:'El tornado es un análisis de sensibilidad que ordena variables por impacto.'}
  ]},
 {titulo:'Respuestas a los riesgos',
  resumen:'Amenazas: escalar (fuera del alcance del director), evitar (eliminar la causa o cambiar el plan), transferir (seguro, contrato; el riesgo sigue existiendo pero otro lo gestiona), mitigar (reducir probabilidad o impacto), aceptar (activa: reserva de contingencia; pasiva: no hacer nada). Oportunidades: escalar, aprovechar/explotar (asegurar que ocurra), compartir (con un tercero más capaz), mejorar (aumentar probabilidad o impacto), aceptar. Luego: implementar respuestas (ejecución) y monitorear (riesgos residuales, secundarios, disparadores, auditorías).',
  claves:['Riesgo residual: lo que queda tras la respuesta. Secundario: el que surge por aplicar una respuesta.','Plan de contingencia + disparador; plan alternativo (fallback) si falla.','Escalar: cuando el riesgo está fuera de la autoridad del proyecto.'],
  preguntas:[
   {p:'Se contrata un seguro contra daños por incendio en el almacén del proyecto. Respuesta:', o:['Evitar','Mitigar','Transferir','Aceptar'], c:2, e:'El seguro traslada el impacto financiero a un tercero: transferir.'},
   {p:'Un riesgo afecta a toda la cartera de la empresa y excede la autoridad del director. Respuesta:', o:['Mitigar','Escalar','Aceptar','Evitar'], c:1, e:'Escalar cuando el riesgo está fuera del alcance o autoridad del proyecto.'}
  ]}
],
adap: [
 {titulo:'¿Qué es adaptar y por qué?',
  resumen:'Adaptar (tailoring) es ajustar deliberadamente el enfoque, la gobernanza y los procesos al contexto del proyecto. Ningún proyecto debe seguir todo el PMBOK al pie de la letra. Beneficios: más compromiso del equipo, foco en el cliente, uso eficiente de recursos. Qué se adapta: ciclo de vida y enfoque de desarrollo, procesos, compromiso (interesados), herramientas y artefactos.',
  claves:['Adaptar no es saltarse la gestión: es usar “lo suficiente”.','Se adapta al inicio y durante todo el proyecto.'],
  preguntas:[
   {p:'Un proyecto pequeño de 3 semanas intenta llenar todas las plantillas de la PMO. ¿Qué principio aplicar?', o:['Ignorar la PMO','Adaptar los procesos y artefactos al tamaño y contexto','Pedir más plazo','Cambiar a ágil'], c:1, e:'La adaptación ajusta el nivel de formalidad al contexto, respetando lo obligatorio de la organización.'},
   {p:'¿Cuándo se realiza la adaptación?', o:['Solo en la iniciación','Al inicio y de forma continua durante el proyecto','Solo en el cierre','Solo cuando lo pide la PMO'], c:1, e:'El proceso de adaptación incluye mejora continua.'}
  ]},
 {titulo:'El proceso de adaptación (4 pasos)',
  resumen:'1) Seleccionar el enfoque de desarrollo inicial. 2) Adaptarlo a la organización (políticas, gobernanza, PMO, cumplimiento). 3) Adaptarlo al proyecto (producto/entregable, equipo, cultura, interesados). 4) Implementar la mejora continua (retrospectivas, lecciones aprendidas). También se adaptan los 7 dominios y se usa un diagnóstico para detectar problemas.',
  claves:['Orden: enfoque inicial → organización → proyecto → mejora continua.'],
  preguntas:[
   {p:'¿Cuál es el primer paso del proceso de adaptación?', o:['Implementar la mejora continua','Seleccionar el enfoque de desarrollo inicial','Adaptar al proyecto','Hacer una retrospectiva'], c:1, e:'Se parte eligiendo el enfoque inicial y luego se ajusta a organización y proyecto.'},
   {p:'En la retrospectiva el equipo decide eliminar un informe que nadie lee. Esto corresponde a:', o:['Corrupción del alcance','Mejora continua dentro de la adaptación','Violación de la gobernanza','Gold plating'], c:1, e:'Es el paso de mejora continua: ajustar procesos según lo aprendido (respetando requisitos obligatorios).'}
  ]}
],
herr: [
 {titulo:'Estimación: análoga, paramétrica, ascendente y multipunto',
  resumen:'Análoga: usa datos de un proyecto similar; rápida y poco precisa, útil al inicio. Paramétrica: usa una relación estadística (p. ej., costo por m²) con datos históricos; precisa si el modelo es bueno. Ascendente: estima cada paquete de trabajo y suma (agregación de costos); la más precisa pero lenta. Multipunto: promedia optimista, más probable y pesimista para reflejar incertidumbre; el PMBOK 8 muestra la triangular (O+M+P)/3. En ágil se usa estimación relativa (puntos de historia, planning poker) ◆.',
  claves:['Poca información → análoga.','Datos históricos + parámetro → paramétrica.','WBS detallada → ascendente.','Incertidumbre → multipunto.'],
  preguntas:[
   {p:'Tienes la WBS detallada hasta paquetes de trabajo y necesitas el presupuesto más preciso. Técnica:', o:['Análoga','Ascendente (bottom-up)','Juicio de expertos solo','Votación'], c:1, e:'Estimar cada paquete y agregar hacia arriba es la técnica más precisa.'},
   {p:'Instalar fibra cuesta en promedio 12 USD por metro según históricos; el proyecto requiere 3 km. ¿Qué técnica aplicas?', o:['Paramétrica','Análoga','Multipunto','Ascendente'], c:0, e:'Usar una tasa unitaria (parámetro) por cantidad es estimación paramétrica.'}
  ]},
 {titulo:'Ruta crítica, arrastre y cadena crítica',
  resumen:'Método de la ruta crítica (CPM): calcula inicios y finales tempranos/tardíos y la holgura; la ruta más larga define la duración. Arrastre de la ruta crítica: cuánto tiempo agrega una actividad crítica a la duración total (cuánto se podría acortar antes de dejar de ser crítica). Cadena crítica (CCPM, aplicación de la teoría de restricciones): quita colchones de cada tarea y los concentra en un colchón del proyecto; se sigue con el índice de colchón (cuánto colchón queda vs cuánta cadena falta).',
  claves:['Comprimir donde el arrastre es mayor da más beneficio.','CCPM = colchón del proyecto en vez de colchones por tarea.'],
  preguntas:[
   {p:'En la cadena crítica, ¿dónde se ubica la protección contra la variabilidad?', o:['En cada actividad','En un colchón del proyecto al final de la cadena','En la reserva de gestión','En el backlog'], c:1, e:'CCPM agrupa la variabilidad de las tareas en un colchón del proyecto que se consume solo donde hace falta.'},
   {p:'Una actividad crítica tiene un arrastre de 4 días. Si la acortas 6 días, ¿cuánto se acorta el proyecto como máximo?', o:['6 días','4 días','10 días','0 días'], c:1, e:'El arrastre es lo máximo que esa actividad puede reducir la duración antes de dejar de ser crítica.'}
  ]},
 {titulo:'Calidad: costo de la calidad y herramientas',
  resumen:'Costo de la calidad (CoQ): prevención (capacitación, estándares), evaluación (pruebas, inspecciones, auditorías) y fallas internas (retrabajo antes de entregar) o externas (garantías, reclamos después). El óptimo invierte en prevención y evaluación para evitar fallas. Herramientas: diagrama de causa y efecto (Ishikawa), diagramas de control (límites y tendencias de un proceso), diagramas de flujo, análisis de causa raíz, inspecciones, auditorías, mapeo del flujo de valor (lean: detectar desperdicio).',
  claves:['Falla externa = la más cara y daña la reputación.','Causa raíz eliminada → el problema no se repite.','Mapeo del flujo de valor = ver desperdicio en el proceso.'],
  preguntas:[
   {p:'El cliente devuelve productos defectuosos y exige compensación. ¿Qué categoría del costo de la calidad es?', o:['Prevención','Evaluación','Falla interna','Falla externa'], c:3, e:'Defectos detectados por el cliente generan costos de falla externa.'},
   {p:'Para encontrar por qué un defecto se repite en varias entregas, la técnica más adecuada es:', o:['Análisis de causa raíz (p. ej., Ishikawa)','Estimación análoga','Votación por mayoría','Planificación gradual'], c:0, e:'El análisis de causa raíz busca la razón subyacente para eliminarla.'}
  ]},
 {titulo:'Toma de decisiones y análisis',
  resumen:'Votación: unanimidad (todos), mayoría (más del 50 %), pluralidad (el bloque más grande cuando hay más de dos opciones). Análisis de decisiones con múltiples criterios: matriz con criterios ponderados para puntuar alternativas. Árbol de decisiones con valor monetario esperado. Análisis “¿qué pasa si…?”, análisis de alternativas, costo-beneficio, análisis de hacer o comprar, análisis de tendencias, de variación y de reservas.',
  claves:['Pluralidad ≠ mayoría.','Criterios se ponderan antes de puntuar.'],
  preguntas:[
   {p:'Hay 4 opciones; la más votada obtiene 40 % de los votos y se elige. ¿Qué método se usó?', o:['Unanimidad','Mayoría','Pluralidad','Dictadura'], c:2, e:'Sin superar 50 %, el bloque más grande decide: pluralidad.'},
   {p:'Debes elegir proveedor considerando precio, experiencia y plazo con pesos distintos. Herramienta:', o:['Análisis de decisiones con múltiples criterios','Diagrama de control','Burndown','Matriz RACI'], c:0, e:'Una matriz con criterios ponderados permite puntuar y comparar alternativas.'}
  ]},
 {titulo:'Prácticas ágiles y visuales',
  resumen:'Gestión y refinamiento del backlog, planificación de liberaciones, reunión de coordinación diaria (sincronizar y detectar impedimentos, no reportar al jefe), revisión del sprint (demostrar el incremento y obtener retroalimentación), retrospectiva (mejorar la forma de trabajar), tablero Kanban, radiadores de información, burndown/burnup, velocidad, lienzo del proyecto (resumen visual de objetivos, interesados, entregables, recursos, riesgos y plazos).',
  claves:['Daily: ¿qué hice, qué haré, qué me bloquea?','Revisión = producto; retrospectiva = proceso.','Radiador de información = información visible para todos.'],
  preguntas:[
   {p:'¿Qué evento sirve para que el equipo mejore su forma de trabajar?', o:['Revisión del sprint','Retrospectiva','Daily','Refinamiento del backlog'], c:1, e:'La retrospectiva analiza el proceso; la revisión del sprint analiza el producto.'},
   {p:'En la reunión diaria, un miembro expone un problema técnico complejo que tomará 30 minutos. El facilitador debe:', o:['Dejar que lo resuelvan ahí','Anotarlo y proponer resolverlo después de la reunión con los involucrados','Cancelar la daily','Escalarlo al patrocinador'], c:1, e:'La daily es breve para sincronizar; los temas largos se tratan aparte.'}
  ]},
 {titulo:'Habilidades interpersonales y liderazgo',
  resumen:'Inteligencia emocional: autoconciencia, autogestión (competencias internas), conciencia social y gestión de relaciones (externas). Liderazgo de servicio: el líder apoya y quita impedimentos. Escucha activa, negociación, facilitación, motivación, conciencia cultural, narración de historias. Gestión de conflictos: el equipo intenta resolver primero; si escala, el director facilita; pronto, en privado y de forma directa y colaborativa; si persiste, procedimientos formales.',
  claves:['Conflictos: temprano, en privado, colaborativo.','Primero lo resuelven los involucrados; luego el director; al final procesos formales.'],
  preguntas:[
   {p:'Según el PMBOK 8, ¿quién debe intentar resolver primero un conflicto entre miembros del equipo?', o:['El patrocinador','Los propios miembros del equipo','Recursos humanos','La PMO'], c:1, e:'Los integrantes son los primeros responsables; si se intensifica, el director facilita.'},
   {p:'¿Cómo deben abordarse los conflictos en general?', o:['En público para dar ejemplo','Pronto, en privado y de forma directa y colaborativa','Al final del proyecto','Por correo formal'], c:1, e:'Es la recomendación de la guía para la gestión de conflictos.'}
  ]}
],
adq: [
 {titulo:'Hacer o comprar y estrategia de adquisiciones',
  resumen:'El análisis de hacer o comprar decide si el trabajo se hace internamente o se contrata, comparando costos, capacidades, riesgos, tiempos y control. La estrategia de adquisiciones define el método de entrega (p. ej., diseño-construcción, llave en mano, entrega integrada de proyectos IPD con riesgos y recompensas compartidos y contabilidad abierta), el tipo de contrato y las fases de la adquisición con criterios para pasar de una a otra.',
  claves:['Hacer o comprar se hace en planificación (Planificar la estrategia de abastecimiento, dominio de Gobernanza).','IPD: acuerdo multipartidario y decisiones colaborativas.'],
  preguntas:[
   {p:'La organización no tiene expertos en ciberseguridad y el plazo es corto. El análisis de hacer o comprar probablemente indicará:', o:['Hacerlo internamente','Comprar/contratar el servicio','Cancelar el proyecto','Esperar a capacitar al equipo'], c:1, e:'Falta de capacidad y plazo corto favorecen contratar externamente.'},
   {p:'¿En qué proceso del PMBOK 8 se decide la estrategia de abastecimiento?', o:['Adquirir recursos','Planificar la estrategia de abastecimiento (Gobernanza)','Validar el alcance','Gestionar las comunicaciones'], c:1, e:'Es un proceso de planificación del dominio de Gobernanza.'}
  ]},
 {titulo:'Documentos de licitación y selección de proveedores',
  resumen:'RFI: pedir información al mercado. RFP: alcance complejo, se evalúan propuestas técnicas y precio. RFQ: el precio es el factor principal. Métodos de selección: menor costo, solo calificaciones, mayor puntuación técnica, calidad y costo, fuente única, presupuesto fijo. Criterios: capacidad, costo del ciclo de vida, plazos, experiencia técnica y sectorial, equipo clave, estabilidad financiera, transferencia de conocimiento y credenciales de sostenibilidad.',
  claves:['RFI = información; RFP = propuesta (solución); RFQ = precio.','Fuente única requiere justificación formal.'],
  preguntas:[
   {p:'Necesitas comprar 500 laptops con especificación definida; solo importa el precio. Documento:', o:['RFI','RFP','RFQ','SOW'], c:2, e:'Cuando el precio es el factor principal se usa una solicitud de cotización.'},
   {p:'Aún no sabes qué soluciones existen en el mercado para tu necesidad. Primer documento:', o:['RFQ','RFI','Contrato de precio fijo','Orden de compra'], c:1, e:'La RFI sirve para recopilar información antes de pedir propuestas.'}
  ]},
 {titulo:'Tipos de contrato',
  resumen:'Precio fijo: certeza presupuestaria para el cliente; el riesgo de costos lo asume el vendedor (alcance debe estar claro). Costo reembolsable: el comprador paga costos más una tarifa; flexibilidad pero riesgo de sobrecostos para el comprador. Tiempo y materiales (T&M): pago por hora/material; flexible, requiere monitoreo; útil para trabajos pequeños o alcance incierto. Costo objetivo: se fija un costo meta y se comparten ahorros o sobrecostos. Tendencias: contratación ágil, contratos inteligentes (blockchain), basados en resultados, sostenibles y colaborativos.',
  claves:['Alcance claro → precio fijo.','Alcance incierto → costo reembolsable o T&M.','Riesgo del comprador: menor en precio fijo, mayor en costo reembolsable.'],
  preguntas:[
   {p:'El alcance está muy bien definido y el comprador quiere minimizar su riesgo de costos. Contrato:', o:['Costo reembolsable','Precio fijo','Tiempo y materiales','Costo objetivo'], c:1, e:'Con alcance claro, el precio fijo traslada el riesgo de costo al vendedor.'},
   {p:'Necesitas a un consultor unas semanas para un trabajo de alcance poco claro. Contrato más adecuado:', o:['Precio fijo','Tiempo y materiales','Fuente única','IPD'], c:1, e:'T&M da flexibilidad para trabajos pequeños o inciertos, con monitoreo.'}
  ]},
 {titulo:'Gestión de reclamos y disputas',
  resumen:'Escalera de resolución: negociación directa (preferida), mediación (tercero neutral facilita), arbitraje (tercero decide, más formal), comité de revisión de disputas, determinación de expertos y, como último recurso, litigio. El director debe cuidar la comunicación, seguir protocolos de escalamiento, mantener la confidencialidad y la imparcialidad, y documentar todo.',
  claves:['Negociación primero; litigio al final.','Documentar todo desde el inicio del reclamo.'],
  preguntas:[
   {p:'El proveedor presenta un reclamo por trabajo adicional. ¿Cuál es el método preferido para resolverlo?', o:['Litigio','Negociación entre las partes','Arbitraje inmediato','Cancelar el contrato'], c:1, e:'La negociación directa es la primera opción; los demás métodos se usan si no funciona.'},
   {p:'En la mediación, el tercero neutral:', o:['Impone una decisión obligatoria','Facilita la conversación para que las partes lleguen a un acuerdo','Representa al comprador','Es un juez'], c:1, e:'El mediador facilita; en el arbitraje, el árbitro decide.'}
  ]}
],
ia: [
 {titulo:'Estrategias de adopción de IA',
  resumen:'Según la complejidad de la tarea y la necesidad de supervisión humana: Automatización (tareas simples, poca intervención: informes, actas, resúmenes), Asistencia (la IA propone y el profesional revisa: borrador del registro de riesgos, cronograma con colchones) y Ampliación o aumento (tareas estratégicas y complejas: equilibrar el portafolio, pronósticos de riesgo; la IA es un socio de ideas). A mayor complejidad, más intervención humana.',
  claves:['Automatización < Asistencia < Ampliación en complejidad e intervención humana.','La salida de la IA siempre se verifica.'],
  preguntas:[
   {p:'El equipo usa IA para transcribir reuniones y generar actas automáticamente. ¿Qué estrategia es?', o:['Ampliación','Asistencia','Automatización','Ninguna'], c:2, e:'Tarea de baja complejidad con poca intervención humana: automatización.'},
   {p:'La IA genera un primer borrador del registro de riesgos que el director revisa y completa. Estrategia:', o:['Automatización','Asistencia','Ampliación','Delegación total'], c:1, e:'La IA asiste y el profesional valida y perfecciona el resultado.'}
  ]},
 {titulo:'Uso responsable y ética de la IA',
  resumen:'Riesgos a gestionar: sesgo (datos sesgados), privacidad (datos sensibles; preferir versiones que no reentrenen con tus datos), responsabilidad (quién responde por las decisiones), confiabilidad (verificar y validar, la IA puede equivocarse), seguridad, transparencia (cómo se usan los datos), derechos de autor y sostenibilidad (cada consulta consume energía y agua).',
  claves:['El humano sigue siendo responsable de la decisión.','No cargar información confidencial en herramientas sin garantías.'],
  preguntas:[
   {p:'Un miembro del equipo quiere subir el contrato confidencial del cliente a una herramienta de IA gratuita para resumirlo. ¿Qué haces?', o:['Aprobarlo, ahorra tiempo','Detenerlo y verificar las políticas de privacidad y de la organización antes de usar datos confidenciales','Pedirle que lo suba desde su casa','Subir solo la mitad'], c:1, e:'La privacidad y la confidencialidad son preocupaciones éticas clave; las versiones gratuitas pueden usar los datos para reentrenar.'},
   {p:'La IA recomienda cancelar un proyecto. El director:', o:['Lo cancela de inmediato','Analiza y valida la recomendación; la decisión y la responsabilidad siguen siendo humanas','Ignora la IA siempre','Pide a la IA que decida el reemplazo'], c:1, e:'La información de la IA debe verificarse; la rendición de cuentas es humana.'}
  ]}
]
};

/* ============================================================
   BANCO DE PREGUNTAS SITUACIONALES
   Para agregar una pregunta, copia un bloque { ... }, pégalo al final
   del arreglo (antes del corchete ]) y cambia los campos:
     id:   número único (el siguiente al último)
     t:    tema (uno de: fund, entorno, principios, ciclo, areas, gob,
           alc, cro, fin, int, rec, rie, adap, herr, adq, ia)
     p:    enunciado de la pregunta
     o:    las 4 opciones, en orden A, B, C, D
     c:    índice de la correcta (0 = A, 1 = B, 2 = C, 3 = D)
     e:    explicación
     src:  origen ('Claude' o 'Tavo')
   ============================================================ */
const BANCO = [
{id:1, t:'gob', src:'Claude', p:'Durante la ejecución, el cliente pide directamente a un desarrollador agregar un campo nuevo al formulario. El desarrollador lo comenta en la daily. ¿Qué debe hacer el director del proyecto?', o:['Pedir al desarrollador que lo agregue porque es pequeño','Indicar que la solicitud siga el proceso de cambios: registrarla y evaluar su impacto','Rechazar la solicitud porque el alcance está cerrado','Escalar al patrocinador de inmediato'], c:1, e:'Todo cambio debe registrarse y analizarse antes de decidir. Agregarlo sin control es corrupción del alcance; rechazarlo sin evaluar ignora el valor; escalar sin análisis es prematuro.'},
{id:2, t:'gob', src:'Claude', p:'Un proyecto predictivo recibió la aprobación de un cambio por parte del comité de control de cambios. ¿Qué sigue?', o:['Implementarlo y avisar al final','Actualizar el plan y las líneas base afectadas y comunicarlo a los interesados','Pedir una segunda aprobación al cliente','Registrar una lección aprendida y cerrar la solicitud'], c:1, e:'Tras aprobar un cambio se actualizan planes, líneas base y documentos, y se comunica. Luego se implementa y se verifica.'},
{id:3, t:'gob', src:'Claude', p:'El proyecto está a punto de cerrar. El cliente aceptó todos los entregables. ¿Qué actividad NO debe omitirse?', o:['Preparar una nueva acta','Recopilar lecciones aprendidas, cerrar contratos y archivar la documentación','Iniciar un nuevo análisis de riesgos','Rehacer la WBS'], c:1, e:'El cierre incluye transferencia, cierre de adquisiciones, liberación de recursos, archivo y lecciones aprendidas.'},
{id:4, t:'gob', src:'Claude', p:'Una auditoría muestra que el equipo no sigue el estándar de revisión de código de la organización. ¿En qué proceso se detecta esto?', o:['Validar el alcance','Gestionar el aseguramiento de la calidad','Monitorear los riesgos','Identificar a los interesados'], c:1, e:'El aseguramiento de la calidad revisa si los procesos se cumplen y son eficaces (auditorías de calidad).'},
{id:5, t:'alc', src:'Claude', p:'En la demostración del sprint, el dueño del producto rechaza una historia porque no cumple un criterio de aceptación. ¿Qué pasa con esa historia?', o:['Se cuenta como terminada en la velocidad','Vuelve al backlog del producto para ser repriorizada','Se libera igual a producción','Se elimina definitivamente'], c:1, e:'Lo que no cumple la definición de terminado no suma a la velocidad y regresa al backlog para que el dueño del producto lo priorice.'},
{id:6, t:'alc', src:'Claude', p:'Al revisar los entregables, notas que el equipo agregó animaciones que el cliente nunca pidió y que retrasaron una semana el trabajo. ¿Qué ocurrió?', o:['Corrupción del alcance por parte del cliente','Gold plating','Elaboración progresiva','Validación del alcance'], c:1, e:'Agregar extras no solicitados por iniciativa del equipo es gold plating.'},
{id:7, t:'alc', src:'Claude', p:'Los usuarios de un proyecto predictivo cambian sus requisitos cada semana. El patrocinador está preocupado. ¿Qué debería considerar el director?', o:['Congelar los requisitos y no aceptar ningún cambio','Evaluar con el patrocinador si un enfoque adaptativo o híbrido aporta más valor','Agregar más personal','Rehacer el acta'], c:1, e:'La alta volatilidad de requisitos sugiere adaptar el enfoque de desarrollo (adaptación y centrarse en el valor).'},
{id:8, t:'cro', src:'Claude', p:'El proyecto va atrasado y el patrocinador exige recuperar 2 semanas sin aumentar costos. ¿Qué es lo más adecuado?', o:['Intensificar (crashing) agregando recursos','Ejecución rápida de actividades de la ruta crítica, evaluando el riesgo de retrabajo','Reducir el alcance sin consultar','Usar la reserva de gestión'], c:1, e:'Fast tracking acorta sin costo directo adicional, aunque aumenta el riesgo. Crashing suma costo.'},
{id:9, t:'cro', src:'Claude', p:'Una actividad no crítica se retrasa 3 días y tiene 5 días de holgura total. ¿Cuál es el efecto sobre la fecha de fin del proyecto?', o:['Se retrasa 3 días','Se retrasa 2 días','No se retrasa','Se adelanta'], c:2, e:'Mientras el retraso no supere la holgura total, la fecha de fin no se ve afectada.'},
{id:10, t:'cro', src:'Claude', p:'El gráfico burndown de la iteración está plano durante los primeros 5 días. ¿Qué debe hacer el facilitador o líder?', o:['Esperar al final del sprint','Investigar con el equipo los impedimentos o si las tareas no se están actualizando','Agregar más historias','Cambiar la duración del sprint'], c:1, e:'Una línea plana indica que no se reporta trabajo completado: puede haber bloqueos o falta de actualización. Se investiga y se remueven impedimentos.'},
{id:11, t:'fin', src:'Claude', p:'Al mes 6, EV = 450 000, PV = 500 000, AC = 400 000. ¿Cómo está el proyecto?', o:['Atrasado y por debajo del presupuesto','Adelantado y sobre el presupuesto','Atrasado y sobre el presupuesto','Adelantado y por debajo del presupuesto'], c:0, e:'SV = 450−500 = −50k (atrasado). CV = 450−400 = +50k (bajo presupuesto). SPI 0,9; CPI 1,125.'},
{id:12, t:'fin', src:'Claude', p:'BAC = 200 000, EV = 80 000, AC = 100 000. La variación se debió a un evento único que no se repetirá. ¿Cuál es el EAC?', o:['250 000','220 000','200 000','180 000'], c:1, e:'Variación atípica: EAC = AC + (BAC − EV) = 100 000 + 120 000 = 220 000.'},
{id:13, t:'fin', src:'Claude', p:'Se materializa un riesgo identificado en el registro, con plan de contingencia y reserva asignada. ¿Quién autoriza usar la reserva de contingencia?', o:['El comité ejecutivo','El director del proyecto, según el plan','El cliente','La PMO'], c:1, e:'La reserva de contingencia está en la línea base y la administra el director para riesgos identificados. La de gestión requiere aprobación de la dirección.'},
{id:14, t:'fin', src:'Claude', p:'El área de finanzas informa que el presupuesto del proyecto debe gastarse dentro del año fiscal y no puede trasladarse. ¿Cómo lo trata el director?', o:['Como un riesgo positivo','Como una restricción financiera a considerar en la planificación del presupuesto y del cronograma','Como un supuesto sin impacto','Como un requisito del producto'], c:1, e:'La guía menciona los fondos limitados a un período (año fiscal) como restricción financiera.'},
{id:15, t:'int', src:'Claude', p:'A mitad del proyecto, un gerente regional de alto poder que no estaba identificado empieza a cuestionar el proyecto. ¿Qué debe hacer primero el director?', o:['Pedir al patrocinador que lo calle','Actualizar el registro de interesados, analizar su influencia y planificar cómo involucrarlo','Ignorarlo porque no está en el plan','Enviarle el plan completo por correo'], c:1, e:'Identificar interesados es continuo. Se actualiza el registro y se planifica el involucramiento.'},
{id:16, t:'int', src:'Claude', p:'Un interesado se queja de que recibe demasiados informes y no encuentra lo que necesita. ¿Qué es lo mejor?', o:['Dejar de enviarle información','Revisar con él sus necesidades y ajustar el plan de comunicaciones (formato, frecuencia, canal)','Enviarle un resumen adicional','Escalar al patrocinador'], c:1, e:'Monitorear las comunicaciones implica verificar que sean eficaces y ajustar el plan según las necesidades.'},
{id:17, t:'int', src:'Claude', p:'El patrocinador falta a las reuniones de comité y tarda semanas en tomar decisiones. Esto pone en riesgo los resultados. ¿Qué haces?', o:['Tomar las decisiones tú mismo','Reunirte con el patrocinador, explicar el impacto y acordar un mecanismo de decisión más ágil','Quejarte con su jefe','Cancelar el comité'], c:1, e:'Un patrocinador activo es un factor crítico de éxito. Se le involucra directamente y se ajusta la gobernanza.'},
{id:18, t:'rec', src:'Claude', p:'Dos miembros senior del equipo tienen un conflicto que está afectando las entregas. ¿Qué hace primero el director?', o:['Reemplazar a uno de ellos','Hablar con ambos para entender el problema y buscar una solución colaborativa','Escalar a recursos humanos','Esperar a que se resuelva solo'], c:1, e:'El conflicto se aborda primero directamente entre las partes buscando colaborar; escalar viene después.'},
{id:19, t:'rec', src:'Claude', p:'Un gerente funcional retira a un especialista clave del proyecto sin aviso. ¿Primera acción del director?', o:['Escalar al patrocinador inmediatamente','Hablar con el gerente funcional para entender la razón y negociar una solución, evaluando el impacto','Contratar un reemplazo externo','Ajustar la línea base'], c:1, e:'En entornos matriciales se negocia primero con el gerente de recursos; escalar si no hay acuerdo.'},
{id:20, t:'rec', src:'Claude', p:'Un equipo nuevo y con poca experiencia empieza un proyecto adaptativo. ¿Qué estilo de liderazgo es más adecuado al inicio?', o:['Laissez-faire total','Más dirección y coaching al inicio, delegando conforme el equipo madura','Solo control por indicadores','Autocrático durante todo el proyecto'], c:1, e:'El liderazgo se adapta a la madurez del equipo: más guía al inicio y empoderamiento creciente.'},
{id:21, t:'rie', src:'Claude', p:'El equipo identifica que un proveedor clave podría quebrar. El director contrata a un segundo proveedor como respaldo para entregar la mitad del material. ¿Qué respuesta es?', o:['Evitar','Transferir','Mitigar','Aceptar'], c:2, e:'Reduce el impacto potencial si el proveedor falla: mitigar. No elimina el riesgo (evitar) ni lo traslada (transferir).'},
{id:22, t:'rie', src:'Claude', p:'Se aplica una respuesta a un riesgo y, como consecuencia, aparece un nuevo riesgo. ¿Cómo se llama?', o:['Riesgo residual','Riesgo secundario','Riesgo emergente','Incidente'], c:1, e:'Un riesgo que surge de implementar una respuesta es un riesgo secundario. El residual es el que queda tras la respuesta.'},
{id:23, t:'rie', src:'Claude', p:'Se detecta que el disparador de un riesgo ya se activó. ¿Qué hace el director?', o:['Volver a identificar riesgos','Implementar el plan de respuesta acordado con el dueño del riesgo','Hacer un análisis cuantitativo','Esperar a que ocurra'], c:1, e:'Cuando el disparador se activa, se implementa la respuesta planificada (proceso de implementar respuestas).'},
{id:24, t:'rie', src:'Claude', p:'Existe la posibilidad de terminar antes y ganar un bono del cliente. El director asigna a sus mejores recursos para asegurar que suceda. ¿Qué estrategia es?', o:['Mejorar','Compartir','Aprovechar (explotar)','Aceptar'], c:2, e:'Asegurar que la oportunidad ocurra es aprovechar/explotar. Mejorar solo aumenta la probabilidad o el impacto.'},
{id:25, t:'rie', src:'Claude', p:'Un riesgo regulatorio afecta a varios proyectos de la empresa y su respuesta excede la autoridad del director. ¿Qué hace?', o:['Mitigarlo con su presupuesto','Escalarlo al nivel adecuado (programa, portafolio o gobernanza) y confirmar que lo asuman','Aceptarlo pasivamente','Transferirlo a un proveedor'], c:1, e:'Escalar es apropiado cuando el riesgo está fuera del alcance o autoridad del proyecto; el dueño debe aceptarlo.'},
{id:26, t:'principios', src:'Claude', p:'El equipo está bajo presión y propone omitir las pruebas de seguridad para cumplir la fecha. ¿Qué principio debe guiar al director?', o:['Centrarse en el valor: entregar a tiempo es lo único que importa','Incorporar la calidad y liderar con responsabilidad: no se omiten controles críticos y se analizan alternativas con el patrocinador','Empoderamiento: el equipo decide','Visión holística: dejarlo para la siguiente fase'], c:1, e:'Omitir controles críticos va contra la calidad incorporada y la responsabilidad. Se buscan alternativas y se escalan las decisiones de compromiso.'},
{id:27, t:'principios', src:'Claude', p:'Un proyecto de construcción generará residuos contaminantes. El equipo propone cambiar el diseño para no generarlos, aunque cuesta un poco más. Según la pirámide de sostenibilidad, esta opción:', o:['Es la de menor impacto','Compensa a los afectados','Evita el impacto, el nivel más alto','No aplica'], c:2, e:'Evitar la externalidad es el nivel más alto de la pirámide (compensar < minimizar < evitar).'},
{id:28, t:'ciclo', src:'Claude', p:'Una empresa debe implementar un sistema regulatorio con fecha legal fija y requisitos definidos por ley, pero la interfaz de usuario todavía no está clara. ¿Qué enfoque es más adecuado?', o:['Predictivo puro','Adaptativo puro','Híbrido: predictivo para lo regulatorio y adaptativo para la interfaz','Ninguno'], c:2, e:'Combinar según la naturaleza de cada componente es el enfoque híbrido.'},
{id:29, t:'adap', src:'Claude', p:'Una PMO exige 15 documentos para todo proyecto. Tu proyecto es pequeño, interno y de bajo riesgo. ¿Qué haces?', o:['Ignorar los documentos','Proponer a la PMO una adaptación justificada de los artefactos, respetando los obligatorios','Hacer los 15 documentos al detalle','Pedir al patrocinador que cancele los requisitos de la PMO'], c:1, e:'La adaptación se hace con la organización: se ajusta la formalidad al contexto sin saltarse lo obligatorio.'},
{id:30, t:'areas', src:'Claude', p:'El director compara el avance real contra la línea base y detecta una variación de 8 % en costos, sobre un umbral de 5 %. ¿En qué área de enfoque está trabajando?', o:['Iniciación','Planificación','Monitoreo y control','Cierre'], c:2, e:'Comparar el desempeño real contra el plan y analizar variaciones es monitoreo y control.'},
{id:31, t:'entorno', src:'Claude', p:'El director encuentra en el repositorio de la organización un análisis de riesgos de un proyecto similar. ¿Qué está usando?', o:['Un factor ambiental de la empresa','Un activo de los procesos organizacionales','Un supuesto','Una restricción'], c:1, e:'Los repositorios de conocimiento y lecciones aprendidas son activos de los procesos organizacionales.'},
{id:32, t:'fund', src:'Claude', p:'El patrocinador pregunta cómo se medirá el éxito del nuevo CRM. ¿Cuál es la mejor respuesta según la 8ª edición?', o:['Si se termina en plazo y presupuesto','Si los interesados coinciden en que el CRM entregó el valor que justificó la inversión (p. ej., mayor retención de clientes)','Si el equipo de TI lo aprueba','Si se cumplió el 100 % de la WBS'], c:1, e:'El éxito es la percepción consensuada de que el valor entregado justificó el esfuerzo y el gasto.'},
{id:33, t:'adq', src:'Claude', p:'Un contrato de precio fijo está en curso y el cliente pide una función adicional. El vendedor dice que costará más. ¿Qué debe hacer el director del lado comprador?', o:['Exigir que el vendedor la haga sin costo porque el precio es fijo','Gestionar la solicitud mediante el control de cambios del contrato y negociar el ajuste','Romper el contrato','Pedir al equipo interno que la haga en secreto'], c:1, e:'El precio fijo cubre el alcance acordado; un trabajo adicional es un cambio contractual que se evalúa y negocia.'},
{id:34, t:'adq', src:'Claude', p:'Un proveedor y tu empresa no se ponen de acuerdo sobre un pago. Ya negociaron sin éxito. ¿Cuál es el siguiente paso más adecuado?', o:['Ir directo a juicio','Proponer mediación o el mecanismo de resolución definido en el contrato','Suspender todos los pagos','Publicar el problema en redes'], c:1, e:'Tras la negociación se escala a métodos alternativos (mediación, arbitraje) según el contrato; el litigio es el último recurso.'},
{id:35, t:'adq', src:'Claude', p:'Vas a contratar el desarrollo de una solución innovadora cuyo alcance evolucionará. El comprador quiere compartir riesgos y recompensas con el proveedor. ¿Qué tipo de contrato conviene evaluar?', o:['Precio fijo cerrado','Costo objetivo o contrato colaborativo/ágil','Orden de compra simple','RFQ'], c:1, e:'Con alcance evolutivo, el costo objetivo o la contratación ágil/colaborativa reparten riesgos e incentivos.'},
{id:36, t:'ia', src:'Claude', p:'El equipo usa una herramienta de IA que sugiere priorizar el backlog. Un analista nota que siempre relega las funciones de accesibilidad. ¿Qué preocupación ética se evidencia?', o:['Sostenibilidad','Sesgo','Derechos de autor','Ninguna'], c:1, e:'Resultados sistemáticamente desfavorables a un grupo indican sesgo en datos o modelo; debe revisarse.'},
{id:37, t:'ia', src:'Claude', p:'La IA del proyecto pronostica que el hito 3 se retrasará, aunque el burndown se ve bien. ¿Qué hace el director?', o:['Ignorar la alerta porque el burndown está bien','Analizar la alerta con el equipo, validar los datos y preparar acciones si se confirma','Cambiar la fecha del hito de inmediato','Apagar la herramienta'], c:1, e:'Las señales de advertencia temprana de la IA se validan; la decisión sigue siendo humana.'},
{id:38, t:'herr', src:'Claude', p:'El equipo no logra decidir entre 5 diseños; votan y el diseño C obtiene 35 %, el mayor. Si el método acordado era mayoría, ¿qué pasa?', o:['Gana C','No hay decisión: nadie superó 50 %','Gana el diseño del director','Se elige al azar'], c:1, e:'La mayoría exige más de 50 %. Con 35 % solo ganaría por pluralidad.'},
{id:39, t:'herr', src:'Claude', p:'Los defectos de un proceso de fabricación están dentro de los límites de control, pero 7 puntos seguidos están por encima de la media. ¿Qué indica?', o:['El proceso está bajo control, no hacer nada','Posible tendencia o causa especial; investigar','Que el producto es perfecto','Que hay que cambiar los límites'], c:1, e:'Una racha de 7 puntos a un lado de la media se considera señal de fuera de control (regla de los siete) ◆.'},
{id:40, t:'herr', src:'Claude', p:'En la revisión del sprint, el patrocinador pide discutir por qué el equipo tiene problemas de comunicación interna. ¿Dónde debería tratarse esto?', o:['En la revisión del sprint','En la retrospectiva del equipo','En la daily','En el refinamiento del backlog'], c:1, e:'La revisión se centra en el producto; los temas de proceso y colaboración van a la retrospectiva.'},
{id:41, t:'cro', src:'Claude', p:'Tu cronograma tiene muchas actividades críticas, y el patrocinador pide saber dónde conviene invertir para acortarlo. ¿Qué dato es más útil?', o:['Holgura libre de actividades no críticas','Arrastre de la ruta crítica de cada actividad','Velocidad del equipo','Número de recursos'], c:1, e:'El arrastre indica cuánto aporta cada actividad crítica a la duración total; acortar las de mayor arrastre rinde más.'},
{id:42, t:'alc', src:'Claude', p:'En un proyecto predictivo, el cliente acepta formalmente los entregables pero luego pide una mejora no contemplada. ¿Cómo se trata?', o:['Como parte del alcance aceptado','Como una nueva solicitud de cambio o un nuevo proyecto','Como un defecto','Como gold plating'], c:1, e:'Lo no incluido en el alcance aprobado es un cambio que se evalúa, o puede ser trabajo futuro.'},
{id:43, t:'int', src:'Claude', p:'Tu equipo está en Lima, Madrid y Bangalore. Las reuniones siempre son en horario de Lima y la gente de Bangalore participa poco. ¿Qué haces?', o:['Nada, es su problema','Rotar horarios, usar comunicación asíncrona y verificar que todos tengan voz','Excluir a Bangalore','Hacer todo por correo'], c:1, e:'La conciencia cultural y la planificación de las comunicaciones para equipos distribuidos buscan inclusión y eficacia.'},
{id:44, t:'rec', src:'Claude', p:'Un integrante muy técnico tiene un desempeño bajo desde hace dos semanas y se ve desmotivado. ¿Primera acción del director?', o:['Reemplazarlo','Conversar en privado para entender la causa y ofrecer apoyo','Reportarlo a recursos humanos','Reasignar sus tareas sin decirle nada'], c:1, e:'La inteligencia emocional y el liderazgo de servicio llevan a comprender primero la situación en privado.'},
{id:45, t:'fin', src:'Claude', p:'El CPI es 1,1 y el SPI es 0,8. El patrocinador pregunta qué acción conviene. ¿Qué propones?', o:['Reducir presupuesto','Evaluar si conviene invertir parte del ahorro en acelerar las actividades críticas (p. ej., intensificar)','Nada, el costo va bien','Cancelar el proyecto'], c:1, e:'Hay holgura de costo y atraso en cronograma; usar recursos para recuperar plazo puede aportar más valor.'},
{id:46, t:'rie', src:'Claude', p:'El análisis muestra que el riesgo general del proyecto supera el umbral aceptado por la organización. ¿Qué respuesta a nivel del proyecto es apropiada primero?', o:['Aceptar sin más','Evitar: quitar del alcance los elementos de mayor riesgo para volver al umbral, y si no es posible, considerar cancelar','Transferir todo el proyecto a un tercero','Esperar al cierre'], c:1, e:'Para el riesgo general, evitar busca volver dentro de los umbrales; cancelar es el caso extremo.'},
{id:47, t:'gob', src:'Claude', p:'Un equipo autogobernado (adaptativo) quiere cambiar la prioridad de varias funciones. ¿Quién aprueba normalmente estos cambios?', o:['El comité de control de cambios formal','El dueño del producto, mediante el backlog','El patrocinador en cada caso','La PMO'], c:1, e:'En entornos adaptativos el dueño del producto aprueba dinámicamente cambios de prioridad sin un control formal.'}
];

/* Preguntas agregadas para que cada tema tenga al menos 5 (ids 48–81). */
BANCO.push(
{id:48, t:'fund', src:'Claude', p:'Un patrocinador quiere medir el proyecto de una nueva app solo por la cantidad de funciones entregadas. ¿Qué le recomiendas según la 8ª edición?', o:['Mantener esa medida: es objetiva','Medir también los resultados y beneficios que genera la app, porque el proyecto existe para crear valor','Medir solo el CPI','Medir las horas trabajadas'], c:1, e:'Las funciones son salidas. La 8ª edición pone el foco en el valor: resultados y beneficios que justifican la inversión.'},
{id:49, t:'fund', src:'Claude', p:'El equipo terminó de instalar un nuevo sistema de colas en agencias bancarias. Tres meses después, el tiempo de espera de los clientes bajó 40 %. ¿Qué representa la instalación del sistema?', o:['Un beneficio','Una salida (entregable)','El valor del proyecto','Un resultado negativo'], c:1, e:'La instalación es la salida. La reducción del tiempo de espera es el resultado/beneficio que esa salida produjo.'},
{id:50, t:'fund', src:'Claude', p:'Tras lanzar un nuevo proceso de atención, aumentan las quejas porque los clientes mayores no saben usar el canal digital. ¿Cómo se clasifica este efecto?', o:['Un beneficio','Un resultado negativo (beneficio negativo)','Una salida','Un requisito'], c:1, e:'Los resultados pueden ser positivos o negativos. Un efecto no deseado de los entregables es un beneficio negativo y debe gestionarse.'},
{id:51, t:'fund', src:'Claude', p:'Una empresa tiene 30 iniciativas y presupuesto para 10. ¿Qué nivel de gestión decide cuáles se ejecutan?', o:['Dirección del proyecto','Dirección de programas','Dirección de portafolios','Operaciones'], c:2, e:'Seleccionar y priorizar iniciativas según la estrategia y los recursos disponibles es dirección de portafolios.'},
{id:52, t:'entorno', src:'Claude', p:'La cultura de la organización castiga los errores y el equipo evita proponer mejoras. Para el proyecto, esta cultura es:', o:['Un activo de los procesos organizacionales','Un factor ambiental de la empresa interno','Un supuesto del acta','Un riesgo residual'], c:1, e:'La cultura es una condición interna que el equipo no controla directamente: factor ambiental interno.'},
{id:53, t:'entorno', src:'Claude', p:'Tu organización tiene una PMO directiva. ¿Qué es lo más probable?', o:['Solo ofrece plantillas opcionales','Gestiona directamente los proyectos y asigna a los directores','No participa en los proyectos','Solo audita al final'], c:1, e:'La PMO directiva tiene un alto nivel de control: toma el control de los proyectos y suele asignar a los directores.'},
{id:54, t:'entorno', src:'Claude', p:'En una organización orientada a proyectos, ¿cómo suele ser la autoridad del director?', o:['Baja: depende del gerente funcional','Alta: controla recursos y presupuesto del proyecto','Nula: decide la PMO','Igual que en una funcional'], c:1, e:'En estructuras orientadas a proyectos, el director tiene alta autoridad y el equipo suele dedicarse al proyecto.'},
{id:55, t:'entorno', src:'Claude', p:'Un nuevo director de proyecto quiere entender cómo se conectan los proyectos con la estrategia de la empresa. ¿Qué concepto del PMBOK 8 le sirve?', o:['La matriz RACI','El sistema para la entrega de valor','La estructura de desglose del trabajo','El diagrama de red'], c:1, e:'El sistema para la entrega de valor conecta portafolios, programas, proyectos, productos y operaciones con la estrategia.'},
{id:56, t:'principios', src:'Claude', p:'Un director decide todo él solo y el equipo espera instrucciones para cada tarea. ¿Qué principio debería reforzar?', o:['Centrarse en el valor','Construir una cultura de empoderamiento','Integrar la sostenibilidad','Incorporar la calidad'], c:1, e:'Empoderar implica delegar decisiones donde está el conocimiento y crear confianza para que el equipo actúe.'},
{id:57, t:'principios', src:'Claude', p:'Antes de cambiar el proveedor de transporte, el director analiza el efecto en almacenes, tiendas, costos y servicio al cliente. ¿Qué principio aplica?', o:['Visión holística','Liderar con responsabilidad','Sostenibilidad','Empoderamiento'], c:0, e:'Considerar el impacto de una decisión en todo el sistema es aplicar una visión holística.'},
{id:58, t:'principios', src:'Claude', p:'¿Qué dimensión de la mentalidad agrupa “liderar con responsabilidad” y “construir una cultura de empoderamiento”?', o:['Proactividad','Responsabilidad (propiedad)','Orientación al valor','Adaptación'], c:1, e:'La dimensión de responsabilidad (propiedad) agrupa esos dos principios.'},
{id:59, t:'ciclo', src:'Claude', p:'Un proyecto de app móvil tiene requisitos inciertos y el cliente quiere ver avances cada dos semanas. ¿Qué enfoque conviene?', o:['Predictivo','Adaptativo, con iteraciones cortas','Cascada con una sola entrega','Ninguno hasta tener todo definido'], c:1, e:'Requisitos inciertos y necesidad de retroalimentación frecuente favorecen un enfoque adaptativo.'},
{id:60, t:'ciclo', src:'Claude', p:'El equipo construye primero una versión básica y la mejora en cada ciclo según la retroalimentación. ¿Qué describe mejor esto?', o:['Desarrollo iterativo','Desarrollo predictivo','Fast tracking','Planificación gradual del costo'], c:0, e:'Iterativo es refinar mediante repeticiones. Si además entrega por partes utilizables, también es incremental.'},
{id:61, t:'ciclo', src:'Claude', p:'¿En qué momento del ciclo de vida la influencia de los interesados sobre el resultado es mayor?', o:['Al inicio','En la ejecución','En el cierre','Es igual siempre'], c:0, e:'Al inicio la influencia es alta y el costo de los cambios es bajo; con el avance se invierte.'},
{id:62, t:'ciclo', src:'Claude', p:'Un proyecto debe entregar un único producto final que no puede usarse por partes, como una planta industrial. ¿Qué cadencia de entrega corresponde?', o:['Entrega única','Entregas múltiples','Entrega continua','Entrega periódica'], c:0, e:'Cuando el valor solo se obtiene con el producto completo, la cadencia es de entrega única.'},
{id:63, t:'areas', src:'Claude', p:'El patrocinador firma el acta y se identifica a los interesados principales. ¿En qué área de enfoque ocurre?', o:['Iniciación','Planificación','Ejecución','Cierre'], c:0, e:'Iniciar el proyecto e identificar a los interesados son procesos de iniciación.'},
{id:64, t:'areas', src:'Claude', p:'El equipo adquiere recursos, lidera el trabajo y gestiona las comunicaciones. ¿Qué área de enfoque es?', o:['Planificación','Ejecución','Monitoreo y control','Cierre'], c:1, e:'Adquirir recursos, liderar al equipo y gestionar comunicaciones son procesos de ejecución.'},
{id:65, t:'areas', src:'Claude', p:'¿Cuántos procesos describe la 8ª edición en sus 7 dominios de desempeño?', o:['49','40','35','12'], c:1, e:'Son 40 procesos: Gobernanza 9, Alcance 6, Cronograma 3, Finanzas 4, Interesados 7, Recursos 5 y Riesgos 6.'},
{id:66, t:'areas', src:'Claude', p:'Se transfieren los entregables a operaciones, se cierran los contratos y se archivan las lecciones aprendidas. ¿Qué área de enfoque es?', o:['Ejecución','Monitoreo y control','Cierre','Iniciación'], c:2, e:'Formalizar la aceptación, transferir, cerrar contratos y archivar es el área de cierre.'},
{id:67, t:'alc', src:'Claude', p:'En la definición del alcance, el equipo lista explícitamente lo que el proyecto NO incluirá. ¿Para qué sirve?', o:['Para reducir el presupuesto','Para evitar malentendidos y gestionar expectativas sobre el alcance','Para cumplir con la PMO','No sirve: solo se lista lo que se hará'], c:1, e:'Las exclusiones explícitas aclaran los límites del alcance y previenen conflictos y corrupción del alcance.'},
{id:68, t:'cro', src:'Claude', p:'La actividad B no puede empezar hasta que termine la actividad A. ¿Qué relación lógica es?', o:['Inicio a inicio','Fin a inicio','Fin a fin','Inicio a fin'], c:1, e:'Fin a inicio (FS): la sucesora empieza cuando termina la predecesora. Es la relación más común.'},
{id:69, t:'int', src:'Claude', p:'Un interesado tiene alto interés pero poco poder sobre el proyecto. Según la matriz poder/interés, ¿qué estrategia aplicas?', o:['Gestionar de cerca','Mantener satisfecho','Mantener informado','Solo monitorear'], c:2, e:'Alto interés y bajo poder: mantener informado.'},
{id:70, t:'rec', src:'Claude', p:'Necesitas un especialista en un área donde la empresa no tiene personal disponible y el plazo es corto. ¿Qué opción de adquisición de recursos es más adecuada?', o:['Esperar a que se libere alguien','Adquirirlo externamente (contratar o subcontratar)','Asignar a alguien sin la habilidad','Eliminar la actividad'], c:1, e:'Cuando no hay capacidad interna, los recursos externos se obtienen mediante adquisiciones.'},
{id:71, t:'adap', src:'Claude', p:'Un proyecto regulado exige trazabilidad completa por ley. El equipo quiere eliminar la documentación porque “ágil no documenta”. ¿Qué haces?', o:['Eliminarla: ágil no documenta','Adaptar el enfoque manteniendo la documentación obligatoria por ley, con el formato más ligero posible','Cambiar a predictivo puro','Pedir una excepción al regulador'], c:1, e:'Adaptar no es saltarse los requisitos obligatorios: se ajusta la forma, no el cumplimiento.'},
{id:72, t:'adap', src:'Claude', p:'En la adaptación, después de seleccionar el enfoque de desarrollo inicial, ¿cuál es el siguiente paso?', o:['Implementar la mejora continua','Adaptarlo a la organización','Cerrar el proyecto','Adaptarlo al proyecto'], c:1, e:'El orden es: enfoque inicial, adaptar a la organización, adaptar al proyecto y mejora continua.'},
{id:73, t:'adap', src:'Claude', p:'Un equipo con experiencia y un proyecto de bajo riesgo pide menos reuniones de control. ¿Qué considera el director al adaptar?', o:['Mantener todas las reuniones por norma','El contexto del proyecto y del equipo para ajustar la gobernanza sin perder visibilidad','Eliminar todo control','Pedir permiso al cliente'], c:1, e:'La adaptación ajusta procesos y gobernanza al contexto (equipo, riesgo, tamaño), manteniendo lo necesario.'},
{id:74, t:'adap', src:'Claude', p:'¿Cuál es un beneficio esperado de adaptar el enfoque al proyecto?', o:['Eliminar la gestión de riesgos','Mayor compromiso del equipo y uso más eficiente de recursos','No necesitar patrocinador','Evitar la retroalimentación'], c:1, e:'Adaptar aumenta el compromiso, el foco en el cliente y la eficiencia en el uso de recursos.'},
{id:75, t:'herr', src:'Claude', p:'Al inicio del proyecto solo tienes información de un proyecto similar del año pasado y necesitas una estimación rápida. ¿Qué técnica usas?', o:['Ascendente','Análoga','Paramétrica','Monte Carlo'], c:1, e:'Con poca información y un proyecto similar como referencia, la estimación análoga es rápida aunque menos precisa.'},
{id:76, t:'herr', src:'Claude', p:'Quieres que todo el equipo y los interesados vean el estado del trabajo sin pedir informes. ¿Qué práctica aplicas?', o:['Radiador de información (tablero visible)','Informe mensual por correo','Reunión con el patrocinador','Auditoría de calidad'], c:0, e:'Los radiadores de información muestran el estado de forma visible y actualizada para todos.'},
{id:77, t:'adq', src:'Claude', p:'Solo un proveedor en el país tiene la patente de la tecnología que necesitas. ¿Qué método de selección corresponde y qué exige?', o:['Menor costo, sin justificación','Fuente única, con justificación formal','Licitación abierta obligatoria','Mayor puntuación técnica'], c:1, e:'Cuando solo hay un proveedor posible se usa fuente única, que requiere una justificación formal.'},
{id:78, t:'adq', src:'Claude', p:'En un contrato de costo reembolsable, ¿quién asume la mayor parte del riesgo de sobrecostos?', o:['El vendedor','El comprador','Ambos por igual siempre','El patrocinador del vendedor'], c:1, e:'El comprador paga los costos reales más una tarifa, por lo que asume el riesgo de sobrecostos.'},
{id:79, t:'ia', src:'Claude', p:'La IA del equipo analiza el portafolio completo y propone escenarios de priorización que el comité discute. ¿Qué estrategia de adopción es?', o:['Automatización','Asistencia','Ampliación (aumento)','Ninguna'], c:2, e:'En tareas estratégicas y complejas la IA actúa como socio de ideas: ampliación o aumento, con alta intervención humana.'},
{id:80, t:'ia', src:'Claude', p:'Un resumen generado por IA cita una cifra de avance que no coincide con el sistema. ¿Qué preocupación se evidencia?', o:['Confiabilidad: la salida debe verificarse','Sostenibilidad','Derechos de autor','Ninguna: la IA no se equivoca'], c:0, e:'La IA puede equivocarse; la confiabilidad exige verificar y validar sus resultados antes de usarlos.'},
{id:81, t:'ia', src:'Claude', p:'¿Quién es responsable de una decisión tomada con apoyo de una recomendación de IA?', o:['El proveedor de la IA','La herramienta','Las personas que toman la decisión','Nadie'], c:2, e:'La rendición de cuentas sigue siendo humana; la IA apoya, pero no asume responsabilidad.'}
);
