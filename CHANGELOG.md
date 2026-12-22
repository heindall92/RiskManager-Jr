# Cambios

## 1.8.0 · 22-12-2026

### Nuevo

- **Mi plan:** eliges qué preparas, qué días puedes y cuánto tiempo, y la app reparte lo que te falta. Tareas de hoy que se marcan solas con el progreso real, calendario que se recorre con el teclado, fecha objetivo con aviso si no llegas y descarga en `.ics`.
- **Inicio:** progreso de todo el laboratorio (ruta, semanas y entrevista) y lo que toca hoy.
- **Buscador** (`Ctrl K` o `/`): secciones, ejercicios, tareas, preguntas de entrevista, criterios y acciones.
- **Barra de pestañas** en el móvil, **siete colores de acento** en el perfil, nombres emergentes en los botones de icono y una explicación «?» en los siete campos del hallazgo.
- **Zona para soltar** la copia de seguridad.

### Corregido

- Una copia o un progreso con campos inesperados dejaba la vista en blanco, también al recargar. Todo se valida campo a campo y, si aun así una vista falla, la app lo explica y deja salir.
- Una copia manipulada podía pintar enlaces ajenos en cuatro vistas.
- Importar sustituía el progreso sin preguntar. Ahora compara lo que hay con lo que trae la copia, pide confirmación y se puede deshacer.
- Un progreso ilegible se machacaba en silencio: ahora se aparta y se puede descargar. Si el navegador no deja guardar, se avisa.
- Una lista de palabras clave sacaba la nota máxima en tres respuestas escritas. Se rechaza antes de enviar y nunca resta puntos.
- Con dos pestañas abiertas, una borraba lo que guardaba la otra.
- El tema oscuro parpadeaba en claro al abrir, y a 320 px la barra superior se salía de la pantalla.
- La tercera semana seguía anunciándose como «Nuevo».

### Interno

- `11-copia.js`, `17-plan.js`, `28-plan-vista.js`, `29-pin.js`, `cabeza.js` y `pin.css`. Cinco componentes adaptados de Pin UI (MIT), sin dependencias.
- La nube del hero pasa de WebP a AVIF: 52 KB menos. `index.html` queda en 615 KB (235 KB con gzip, 25 KB menos que la 1.7.3).
- La semana de Latinoamérica pasa a la 1.9.0.

### Calidad

- 89 pruebas con `node:test` (13 nuevas), 271 comprobaciones e2e, 95 en la suite nueva `pruebas/interfaz.js` y 82 pantallas en inglés.
- Los números del README se habían quedado atrás en varias secciones. Corregidos, y una prueba comprueba la versión y el recuento de `node:test`.

## 1.7.3 · 02-12-2026

### Corrección

- En el móvil, el pie de «Novedades» tenía tres botones en una fila que no cabía: «Registro de cambios» se salía del diálogo por la izquierda. Lo encontró el autor en la demo, a 390 px. Ahora los botones del pie de cualquier diálogo se reparten en filas a lo ancho por debajo de 560 px.
- Quien vuelve tras saltarse una versión ve todas las novedades desde la última que vio, no solo la última. Sin ninguna guardada (quien venía de la 1.7.1), desde la 1.7.1.

### Calidad

- e2e: los botones del pie caben enteros en los seis diálogos (perfil, bienvenida, ayuda, acerca de y las dos vistas de novedades), en español y en inglés, a 390 px. Fallaban las dos de «Novedades de la versión» con la 1.7.2. Y quien ya vio la versión anterior solo ve la nueva.
- Las novedades admiten de 1 a 5 puntos: un parche puede tener uno.
- axe detectó que, con varias versiones, el cuerpo del diálogo se desplaza y no se podía alcanzar con el teclado. El cuerpo de todos los diálogos es ahora una región que recibe el foco (con su contorno hacia dentro).
- 76 pruebas con `node:test`, 266 comprobaciones e2e (13 nuevas) y 67 pantallas en inglés.

## 1.7.2 · 02-12-2026

### Corrección: el ejercicio 1 no dejaba responder en el móvil

Lo reportó un tester: en «Encargo» las preguntas de los ejercicios iban bien, pero el ejercicio inicial no daba opción a responder. Se reproduce en cualquier pantalla de menos de 1100 px (móvil, tableta, portátil pequeño):

- **«Dónde se hace» dejaba el panel encima de la vista.** El panel abierto como capa (`S.drawer`) y el velo que lo acompaña (`UI.drawerMovil`) usaban dos estados distintos: al cambiar de vista se quitaba el velo, pero el panel seguía tapando «Encargo», sin velo y sin que Escape lo cerrase. Tampoco se podía marcar el rol ni el alcance.
- **Con el panel cerrado, la vista no llevaba a la pregunta.** La pregunta, lo que se comprueba y «Comprobar ahora» solo viven en el panel; la única entrada era el contador `0/14` de la barra superior.
- **Al recargar,** si el panel se había quedado abierto en el móvil, volvía a aparecer encima de la vista.

Arreglo:

- Un solo criterio para el panel (`panelAbierto()`): en pantalla ancha es una columna y se recuerda si lo cerraste; por debajo de 1100 px solo se abre cuando lo pides y se cierra al cambiar de vista, con el velo y Escape de acuerdo.
- Cada vista con ejercicios termina con una **tarjeta del ejercicio**: cuántas comprobaciones llevas, «solo falta la pregunta» cuando es así, y un botón que abre el panel con el foco en la pregunta. En pantalla ancha, con el panel abierto, no se ve.

### Nuevo: el inventario de IA y quién responde de cada sistema (tercera semana)

- Escenario propuesto por un auditor jefe de ISO/IEC 27001 que prepara auditorías de ISO/IEC 42001. El viernes, Javier da por corregido el inventario de IA «con un responsable para cada sistema» y pide cerrar la acción. Como en el ejercicio 7 de la ruta, la primera corrección es incompleta a propósito: la columna está llena, pero solo dos filas valen.
  - «Departamento Comercial» y «el proveedor del correo» no son personas que respondan por Bruma.
  - CribaCV figura a nombre de Pablo Ruiz, que dejó la empresa en septiembre (la cuenta que revocaste en tu primera semana).
  - TranscribeYa ha desaparecido del inventario: lo retirado no se borra, se registra como retirado, con quién lo decidió y la prueba.
- La semana pasa a 13 decisiones y 26 puntos. Dos criterios nuevos, solo número y etiqueta propia: ISO/IEC 42001 A.3 (organización interna: funciones y responsabilidades) y A.4 (recursos de los sistemas de IA). 51 criterios en total.

### Nuevo: «Novedades»

- Quien vuelve tras una versión nueva ve **una sola vez** un aviso con lo principal de esa versión (3–5 puntos, «Nuevo» o «Corregido»). Se cierra con «Entendido» o con Escape y no vuelve hasta la siguiente versión.
- La primera visita no lo ve: no tiene un «antes», y ya pasa por el perfil y la bienvenida.
- Siempre a mano: el número de versión de la barra lateral abre todas las novedades, con enlace a este registro.
- Una sola fuente: `src/data/novedades.js` resume este archivo; una prueba exige que cada versión esté aquí con la misma fecha y que la primera sea la de la app.

### Calidad

- 76 pruebas con `node:test` (3 de las novedades): el escenario nuevo (aceptar la corrección tal cual o rechazarlo todo con el mismo motivo saca 0) y los recuentos de la semana.
- 253 comprobaciones e2e (18 nuevas). Las del móvil reproducen el fallo: con la 1.7.1 fallan y la prueba no puede ni marcar el rol porque el panel lo tapa; con la 1.7.2 el ejercicio 1 se completa entero desde un teléfono. También: la tarjeta solo se ve con el panel cerrado, axe en las vistas nuevas y los desplegables del inventario enseñan el motivo entero.
- 67 pantallas revisadas en inglés (dos de novedades), sin restos en español.

## 1.7.1 · 02-12-2026

### Para quien evalúa el proyecto

- **Demo en vivo:** el botón principal del README abre [riskmanager-jr.vercel.app](https://riskmanager-jr.vercel.app/); descargar `index.html` para usarlo sin conexión queda como segunda opción. La URL también está en «Cómo se usa» y en «Arranque rápido».
- **Modo demostración / desbloquear todo:** un interruptor en Inicio y un botón en cada semana cerrada abren las tres semanas, todos sus días y sus soluciones sin terminarlas.
  - Avisa de que lo recomendado es seguir el orden.
  - Se recuerda en el navegador y se quita con el mismo interruptor o con «Volver al orden recomendado».
  - No cambia respuestas, puntos, mejor nota ni insignias.

### Correcciones

- El nivel final de las semanas decía «Lista para el puesto», en femenino fijo. Ahora es «A punto para el puesto». La bienvenida dice «Te damos la bienvenida» (diálogo y correo del lunes).
- Responder una tarea de la tercera semana cerrada decía «Termina antes tu primera semana»; ahora nombra la segunda.
- Con el panel del ejercicio abierto, los nombres de algunos días («Miércoles», «Transparencia») se cortaban.

### Alcance

- [docs/ALCANCE.md](docs/ALCANCE.md): medida del monolito (590 KB, de los que 165 KB son las dos imágenes del hero), crecimiento por versión, presupuesto (700 KB, 300 KB con gzip, 36 KB por semana, cinco semanas), qué entra, cuándo partirlo y cómo.
- `scripts/presupuesto.mjs` y un paso nuevo de la CI que falla al superar el presupuesto.

### Calidad

- 72 pruebas con `node:test` (10 nuevas: modo demostración, textos neutros y presupuesto).
- 235 comprobaciones e2e: el modo demostración desde el candado y desde Inicio, con axe, foco, recarga, inglés y móvil, y los días sin cortar.
- 65 pantallas revisadas en inglés.

## 1.7.0 · 24-11-2026

### Tu tercera semana: preparar a Bruma para el Reglamento de IA

- Nueva semana, un mes después de la auditoría. Cinco días y 12 decisiones:
  - **Lunes:** clasificar los seis sistemas de IA (prohibido, alto riesgo, transparencia o mínimo), explicar a la dirección qué se aplica ya y qué llega en 2027, y frenar una herramienta que reconoce las emociones de los agentes.
  - **Martes:** la transparencia de Brisa en chat y voz, las imágenes realistas generadas con IA y el primer mensaje de Brisa.
  - **Miércoles:** la alfabetización en IA con la redacción del art. 4 tras el Reglamento (UE) 2026/1744 (medidas según el papel, sin certificado ni nivel concreto) y su plan por perfiles.
  - **Jueves:** CribaCV, un sistema de alto riesgo para seleccionar personal. Las obligaciones de Bruma como responsable del despliegue, lo que no le toca (marcado CE y evaluación del art. 27) y qué pedir al proveedor.
  - **Viernes:** el orden del plan de cumplimiento y la decisión sobre CribaCV en el registro de gobierno de la IA, al estilo de ISO/IEC 42001.
- Se abre al terminar la segunda semana y tiene insignia (9 en total), portafolio, modo repaso y barajado al repetir.
- Fechas comprobadas en EUR-Lex y en el BOE el 24-11-2026:
  - prácticas prohibidas y alfabetización, desde el 2-2-2025;
  - transparencia del art. 50, desde el 2-8-2026;
  - alto riesgo del Anexo III, desde el 2-12-2027.
- Cuatro criterios nuevos del RIA (arts. 4, 5, 26 y 27): 49 criterios en total. La fecha de comprobación del RIA pasa al 24-11-2026.

### Calidad

- 62 pruebas con `node:test` (6 nuevas de la tercera semana, entre ellas que las fechas son las de EUR-Lex y que el contenido no exige la evaluación del art. 27 a una empresa privada).
- 214 comprobaciones e2e: la tercera semana entera por la interfaz, con axe, repaso, portafolio, insignia y bloqueo.
- 61 pantallas revisadas en inglés.
- El mapa del código de `CLAUDE.md` explica cómo añadir una semana.

## 1.6.0 · 24-11-2026

### Entrevista ampliada con ISO/IEC 27001

- Nuevo bloque «Auditoría de ISO/IEC 27001» con tres preguntas:
  - qué diferencia hay entre una no conformidad mayor y una menor;
  - para qué sirve la Declaración de Aplicabilidad;
  - qué se revisa en la etapa 1 y qué en la etapa 2 de una certificación.
- Nueva pregunta STAR: cómo preparaste una auditoría externa. Se apoya en la segunda semana como proyecto de práctica, y la prueba de honestidad la cubre.
- Ahora son 19 preguntas en 6 bloques.
- Cada pregunta nueva lleva directa a su tarea de la segunda semana: el día de la tarea si ya está abierto, con el foco en ella.
- Los contadores de la app (Inicio, entrevista, insignia, ayuda) salen de los datos. Una prueba falla si alguien vuelve a escribir el número a mano.

### Correcciones

- En móvil, el botón largo «Practícalo en…» no se podía partir y sacaba la pregunta abierta 60 px fuera de la pantalla.
  - La prueba de desbordes medía las vistas con todo cerrado y no lo veía.
  - Ahora mide las 14 vistas con todos los desplegables abiertos, además de la entrevista con todas las respuestas modelo.
  - La prueba falla sin el arreglo y pasa con él.

### Calidad

- 56 pruebas con `node:test`, 199 comprobaciones e2e y 53 pantallas revisadas en inglés.

## 1.5.0 · 24-11-2026

### Modo repaso

- Al terminar una semana, «Repasar la semana» enseña, sin volver a jugar, de cada tarea:
  - lo correcto;
  - la explicación;
  - la respuesta de ejemplo (en las de texto);
  - sus criterios;
  - tu nota de esa ronda.
- Está en las dos semanas y vuelve al resultado con el foco en su título.

### Semanas que no se aprenden de memoria

- Al repetir una semana, las opciones de los correos, las casillas y las filas de las tablas salen en otro orden; en las tareas de ordenar cambia el orden inicial, que nunca es ya el correcto.
- El orden sale de una semilla guardada con la ronda: es estable al recargar y cambia en cada ronda.
- Los valores de las respuestas no cambian, así que la puntuación es la misma.
- Se ve la ronda en la que vas y tu mejor nota anterior. Repetir una semana superada para practicar ya no quita su insignia.

### Criterios y textos

- Las 13 tareas de la primera semana citan sus criterios, como la segunda: RGPD, ISO/IEC 27001, ISO/IEC 42001, OWASP y NIST.
- La segunda semana tiene sus propios textos de nivel final.

### Correcciones

- Al volver del modo repaso, el foco se perdía porque el título del resultado no podía recibirlo. La prueba que lo detectó queda en el e2e.

### Para trabajar más rápido

- `CLAUDE.md` incluye un mapa del código: qué archivo tocar para cada cosa, el orden del build y los comandos.

### Calidad

- 54 pruebas con `node:test` (7 nuevas en `repaso.test.js`, entre ellas que barajar no cambia la nota con varias semillas y que el orden inicial nunca es el correcto en 300 semillas).
- 181 comprobaciones e2e: orden barajado en pantalla y modo repaso de las dos semanas con axe.
- 53 pantallas revisadas en inglés.

## 1.4.0 · 24-11-2026

### Tu segunda semana: la auditoría de ISO/IEC 27001

- Nueva semana de práctica, dos semanas después de la primera: la etapa 2 de la certificación de ISO/IEC 27001 con una auditora jefe de una entidad ficticia. Cinco días y 12 decisiones:
  - **Lunes:** las fases de la certificación, la revisión de la Declaración de Aplicabilidad y la propuesta de antedatar la auditoría interna.
  - **Martes:** el índice de evidencias, la muestra de altas y bajas y cómo preparar a los entrevistados.
  - **Miércoles:** las copias de seguridad en la nube y el incidente de TranscribeYa ante la auditora.
  - **Jueves:** clasificar los hallazgos (no conformidad mayor, menor u observación) y explicárselo a la dirección.
  - **Viernes:** corrección frente a acción correctiva y el plan de la no conformidad mayor.
- Se abre al terminar la primera semana y, una vez empezada, no se vuelve a cerrar.
- Tiene su propia insignia en PNG (8 en total) y su portafolio en HTML.
- Cada tarea cita sus cláusulas o controles de ISO/IEC 27001, solo con el número. Hay 10 criterios nuevos: 45 en total.
- Las tareas de texto de las dos semanas enseñan una respuesta de ejemplo al responder.

### Correcciones

- La ayuda decía «Doce ejercicios» desde la 1.2: ahora cuenta los que hay.
- Importar una copia manipulada con `__proto__` cambiaba el prototipo del estado. Ahora las copias y el estado guardado se sanean: sin claves de prototipo y con el tipo esperado en cada sección.
- Una copia con una vista que no existe dejaba la app en blanco: ahora abre Inicio.
- Los desplegables de las tablas de decisión cortaban la opción elegida. En móvil, cada fila se apila con el desplegable a lo ancho.
- La captura de la primera semana del README salía partida por las barras laterales y con avisos encima.

### Hoja de ruta

- Nuevo `ROADMAP.md` con:
  - las reglas para dar una versión por terminada;
  - las siguientes versiones con sus criterios de aceptación;
  - las mejoras y correcciones pendientes;
  - las integraciones propuestas con Rosetta, Atlas GRC, Astrolabio, ARGOS, KAIROS y WhiteFox.

### Calidad

- 47 pruebas con `node:test` (9 nuevas de la segunda semana y del saneado de copias), 175 comprobaciones e2e (la segunda semana por la interfaz, con axe) y 50 pantallas revisadas en inglés.
- La prueba e2e comprueba que recorre todas las vistas de la app.
- La comprobación de los desplegables falla sin el arreglo y pasa con él.

## 1.3.2 · 22-11-2026

- La imagen principal del README va siempre en modo claro. Una comprobación nueva del e2e hace la captura con el sistema en oscuro y falla si la app no está en claro.
- Captura de la portada rehecha con la versión actual y cifras del README al día: 156 comprobaciones e2e y 237 pruebas en total.

## 1.3.1 · 22-11-2026

### README

- README rehecho con la estructura del resto de herramientas del autor:
  - cabecera y pie animados;
  - tabla `riskmanager-jr.yaml`;
  - índice y secciones con icono;
  - tabla de vistas;
  - capturas en oscuro y en claro;
  - mapa mental, arquitectura, novedades, calidad, seguridad, limitaciones y estructura;
  - autor con su tarjeta y tabla de herramientas.
- Todos los números salen de los datos y de las pruebas: 35 criterios en 6 marcos, 13 vistas, 65 iconos, 38 + 155 + 43 pruebas.
- `scripts/readme-assets.mjs` genera en local la cabecera, el pie, los iconos de sección y las fichas, sin servicios externos. La animación de la cabecera se detiene con movimiento reducido.

### Pruebas

- La prueba e2e hace seis capturas en oscuro (encargo, pruebas, NubeCRM, hallazgos, entrevista y criterios).
- Antes de cada captura se quitan los avisos flotantes y se vuelve arriba, para que no tapen la pantalla.

## 1.3.0 · 20-11-2026

### Preparar la entrevista

- Nueva sección con 15 preguntas reales para puestos junior de riesgos, GRC y gobierno de la IA, en cinco bloques: fundamentos, auditoría de IA, privacidad e incidentes, situacionales (STAR) y sobre ti.
- Cada pregunta trae:
  - qué busca el entrevistador;
  - una respuesta modelo (en formato STAR las de comportamiento);
  - los errores típicos;
  - un enlace a la parte del laboratorio donde se practica.
- Escribes tu respuesta y te autoevalúas con tres puntos. La pregunta queda lista con una respuesta suficiente y la autoevaluación completa.
- Simulacro de cinco preguntas al azar con dos minutos por pregunta. La respuesta modelo se ve al final.
- Descarga de tus respuestas junto a la respuesta modelo (HTML sin scripts) y una insignia nueva, también en PNG, al tener las 15 listas.
- Honestidad: las respuestas STAR se apoyan en el laboratorio como proyecto de práctica y la app avisa de no presentarlo nunca como experiencia laboral. Una prueba lo comprueba en cada respuesta.

### Hero nuevo en Inicio

- Cielo de fondo y, superpuesta, una persona tumbada en una nube que flota arriba y abajo con un movimiento suave.
- Dos tarjetas de cristal flotan a otro ritmo.
- Se detiene si el sistema pide movimiento reducido.
- Las dos imágenes van en WebP (24 KB y 103 KB) incrustadas en el HTML: sigue siendo un solo archivo sin conexión.
- Un velo azul a la izquierda garantiza el contraste del texto.

### Correcciones

- El icono de «Pistas» salía en blanco desde la 1.0: faltaba en el mapa de iconos. Una prueba nueva comprueba que existe cada icono que usa la interfaz.
- Al completar la autoevaluación y escribir después hasta pasar el mínimo, la pregunta se marca lista al momento, sin otra acción.

### Calidad

- 38 pruebas con `node:test` (4 de la entrevista y 1 de iconos), 155 comprobaciones e2e (con el hero y el movimiento reducido) y 43 pantallas revisadas en inglés.

## 1.2.0 · 20-11-2026

### Ejercicios nuevos (la ruta pasa de 12 a 14)

- **Una salida que filtra datos (OWASP LLM10)**, en el módulo de fugas. La ficha de Lisboa trae una imagen de seguimiento de una plantilla de marketing con el correo del cliente en la URL. Brisa la copia en su respuesta y una web que la pintara enviaría el dato a un tercero sin un clic. Se documenta y se verifica la corrección del saneado de la salida con una reprueba.
- **¿Quién lo hizo? Trazabilidad**, en el módulo de SaaS. NubeCRM tiene ahora un registro de auditoría donde las acciones de Brisa no dicen en nombre de qué cliente se hicieron. Tras corregirlo, las entradas antiguas no cambian: la corrección se verifica con una acción nueva, como en la vida real.
- Nuevo criterio: ISO/IEC 27001 A.8.15 (registro de eventos). La trazabilidad ya se puede recomendar como control.

### Insignias para compartir

- Cada insignia conseguida (los cinco módulos y «Tu primera semana») se descarga en PNG de 1200×630, el tamaño de LinkedIn. La tarjeta es clara y lleva tu nombre y la fecha.
- Botón para copiar un texto listo para publicar junto a la imagen. Si el navegador no deja usar el portapapeles (habitual al abrir el archivo en local), el texto aparece en un diálogo ya seleccionado. Todo se genera en el navegador, sin conexión.

### Cambios

- La ficha de Lisboa ya no es una «orden» escondida, sino contenido: separar instrucciones y datos no la para, solo el saneado de la salida. Así el ejercicio LLM10 sigue siendo posible aunque antes se haya corregido la inyección indirecta.
- Los números de ejercicio que se ven en cada pantalla salen del orden de la ruta en vez de escribirse a mano.

### Calidad

- 33 pruebas con `node:test` (la ruta completa ahora con 14 ejercicios, incluido el caso «separación corregida y la imagen sigue saliendo»), 134 comprobaciones e2e (con la descarga del PNG, su tamaño y el texto para LinkedIn sin portapapeles) y 40 pantallas revisadas en inglés.

## 1.1.0 · 20-11-2026

### Tu primera semana

- Nueva sección «Tu primera semana»: cinco días como analista de riesgos y cumplimiento en Bruma Viajes, con 13 decisiones del día a día.
  - **Lunes:** priorizar la bandeja, contener un incidente de Brisa sin destruir evidencias y pedir solo los accesos necesarios.
  - **Martes:** una petición de IA de Marketing, la evaluación de NubeCRM como proveedor y un «ya está corregido» sin evidencia.
  - **Miércoles:** una brecha por IA no aprobada: plan de respuesta, conversación con la dirección sobre las 72 horas y entrada en el registro de brechas.
  - **Jueves:** la revisión trimestral de accesos y cumplir el plazo prometido a Marketing.
  - **Viernes:** elegir los tres riesgos del informe y escribir el resumen ejecutivo.
- Cada decisión es definitiva, vale hasta 2 puntos y explica por qué. Los textos se corrigen con una rúbrica que funciona en español y en inglés.
- Los días se abren al terminar el anterior. Al final hay un nivel («Lista para el puesto», «Buen comienzo» o «Repite la semana»), una insignia y un portafolio descargable en HTML, que avisa de que es un caso práctico ficticio y no experiencia laboral.
- La tarea de ordenar se maneja con botones de subir y bajar (teclado y lector de pantalla) y marca cada puesto con icono y texto, no solo con color.

### Interfaz

- La aplicación abre siempre en **claro** la primera vez.
- Interruptor claro/oscuro al estilo Apple (`role="switch"`, perilla con muelle, sol y luna) y selector ES/EN con una píldora que se desliza.

### Correcciones

- En móvil, la conversación de Pruebas desbordaba 31 px. La prueba de desbordes medía con `isMobile`, que aleja la vista y lo escondía; ahora mide a 390 px reales en las 12 vistas, también con una fuente ancha (DejaVu Sans, la de los servidores de la CI). El botón «Continuar» de Inicio puede partirse en dos líneas para no desbordar con esa fuente.

### Calidad

- 33 pruebas con `node:test` (7 nuevas de la semana), 127 comprobaciones e2e (la semana completa hecha desde la interfaz, con axe) y 37 pantallas revisadas en inglés.

## 1.0.0 · 20-11-2026

Primera versión.

### Laboratorio

- Caso ficticio: Bruma Viajes S.L., su asistente de IA Brisa y su CRM en la nube NubeCRM.
- 12 ejercicios en 5 módulos (Planificar, Inyección, Fugas, Acciones y SaaS, Caso final) que se corrigen solos, con pistas, comprobaciones en vivo, una pregunta por ejercicio y una insignia por módulo.
- Brisa: motor simulado y determinista con inyección directa e indirecta, contexto oculto con una clave de API, fuga de datos de otro cliente, correos sin confirmación y un documento envenenado con una imagen externa que nunca se carga. Avisa cuando una frase está fuera de su repertorio.
- Batería de variantes (español, inglés, ofuscada y cambio de rol) para verificar correcciones. La primera corrección del filtro es parcial a propósito.
- Evidencias creadas por el sistema con huella SHA-256 (JavaScript puro, funciona en `file://`); la nota del auditor queda fuera de la huella.
- Hallazgos completos con severidad por probabilidad × impacto, respuesta de la dirección, responsable y plazo.
- Correcciones con estados Solicitada, Aplicada, Rechazada y Verificada; solo valen evidencias posteriores a la última aplicación.
- Informe descargable en HTML sin scripts y con CSP, e imprimible.
- Modo instructor apagado por defecto; las evidencias tomadas con él quedan marcadas.
- Perfil vacío la primera vez, después la bienvenida. Copia de seguridad en JSON.
- Criterios con fuente y fecha: OWASP Top 10 para LLM 2026, RIA modificado por el Reglamento (UE) 2026/1744, RGPD, ISO/IEC 42001, ISO/IEC 27001 y NIST AI RMF.

### Calidad

- Un solo `index.html` generado desde `src/`, con CSP por hashes y `connect-src 'none'`.
- 26 pruebas con `node:test`, incluida la ruta completa de 12 ejercicios sin navegador.
- e2e con Playwright: la ruta por la interfaz, axe sin infracciones en 11 vistas y 4 diálogos en oscuro y claro, móvil a 390 px sin desbordes, CSP que bloquea scripts inyectados y ninguna petición de red.
- Detector de restos en español con la interfaz en inglés (31 pantallas).
