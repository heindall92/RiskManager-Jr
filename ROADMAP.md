# Hoja de ruta de RiskManager-Jr

Este documento guía el trabajo de RiskManager-Jr: lo que ya está publicado, lo que viene, las mejoras y correcciones pendientes y las integraciones con el resto de herramientas del autor. Se actualiza en cada versión. Antes de proponer trabajo nuevo, léelo.

**Estados:** ✅ publicado · 🔨 en curso · ⏭️ siguiente · 💡 propuesta (sin fecha) · 🐞 corrección

## Reglas para cualquier versión

Una versión solo se da por terminada cuando cumple todo esto:

1. Rama `version/X.Y.Z` desde `main` y una PR hacia `main` que fusiona el autor.
2. `node scripts/build.mjs --check` en verde: el `index.html` subido es el que sale de `src/`. `node scripts/presupuesto.mjs` en verde: cabe en el techo de [docs/ALCANCE.md](docs/ALCANCE.md).
3. Pruebas en verde:
   - `node --test pruebas/*.test.js`;
   - `pruebas/e2e.js`, con axe (WCAG 2.2 AA) en claro y en oscuro;
   - `pruebas/idioma.js`, sin restos en español con la interfaz en inglés.
4. Cada corrección empieza por una prueba que falla y termina con la misma prueba en verde.
5. Capturas regeneradas y revisadas a mano. README, CHANGELOG, este documento y el diseño de la versión (`docs/designs/`) al día.
6. Sin red ni terceros:
   - un solo HTML;
   - CSP por hashes y `connect-src 'none'`;
   - iconos solo de Lucide.
7. Contenido:
   - de las normas ISO/IEC, solo el número y una etiqueta propia;
   - todo es ficticio;
   - el laboratorio se presenta como proyecto de práctica, nunca como experiencia laboral.

## Publicado

| Versión | Qué trajo |
|---|---|
| ✅ 1.0.0 | Laboratorio: 12 ejercicios en 5 módulos, Brisa (simulador determinista), NubeCRM, evidencias SHA-256, hallazgos, correcciones verificadas e informe. |
| ✅ 1.1.0 | «Tu primera semana»: 5 días y 13 decisiones; abre en claro; interruptores al estilo Apple. |
| ✅ 1.2.0 | Ejercicios de OWASP LLM10 y de trazabilidad (14 en total); insignias en PNG para LinkedIn. |
| ✅ 1.3.0 | «Preparar la entrevista»: 15 preguntas con respuesta modelo y simulacro; hero con la persona en la nube. |
| ✅ 1.3.1–1.3.2 | README con la estructura de Rosetta; la portada del README siempre en claro. |
| ✅ 1.4.0 | «Tu segunda semana»: la auditoría de certificación de ISO/IEC 27001 (12 decisiones). Además: motor común de semanas, respuestas de ejemplo, criterios por tarea, saneado de copias importadas y las correcciones del apartado 🐞. |
| ✅ 1.5.0 | Modo repaso, semanas barajadas al repetir (misma nota), criterios en la primera semana, textos de nivel por semana, mejor nota y mapa del código en `CLAUDE.md`. |
| ✅ 1.6.0 | Entrevista ampliada: bloque de ISO/IEC 27001 (no conformidades, Declaración de Aplicabilidad, etapas 1 y 2) y una pregunta STAR de auditoría; 19 preguntas, enlaces directos a las tareas y contadores que salen de los datos. |
| ✅ 1.7.0 | «Tu tercera semana»: preparar a Bruma para el Reglamento de IA (12 decisiones), con las fechas comprobadas en EUR-Lex y el art. 4 en la redacción del Reglamento (UE) 2026/1744; 49 criterios y 9 insignias. |
| ✅ 1.7.1 | Demo en vivo en el README, modo demostración para abrir las semanas sin hacerlas, textos neutros y techo de tamaño y alcance del monolito ([docs/ALCANCE.md](docs/ALCANCE.md)) comprobado en la CI. |
| ✅ 1.7.2 | El ejercicio 1 se puede responder en el móvil (tarjeta del ejercicio en cada vista) y, en la tercera semana, el inventario de IA con un responsable por sistema, cuya primera corrección hay que rechazar (ISO/IEC 42001 A.3 y A.4). «Novedades» una vez por versión a quien vuelve. |
| ✅ 1.7.3 | Parche: el pie de «Novedades» cabe en el móvil y quien se salta una versión ve todo lo publicado desde su última visita. |
| ✅ 1.8.0 | «Mi plan» con calendario y `.ics`, buscador, acentos, barra de pestañas en el móvil y ayudas; copias validadas campo a campo, con comparación previa y deshacer; las palabras clave sueltas ya no puntúan. |

## Siguientes versiones

### ⏭️ 1.9.0 · Protección de datos en Latinoamérica

- Variante del caso con un cliente de Bruma en México o en Colombia.
- Un ejercicio de transferencias internacionales y otro de notificación de incidentes con los plazos locales.

Pasó de la 1.8.0 a la 1.9.0: antes de añadir contenido había que arreglar que una copia dañada dejara la app en blanco.

**Aceptación:** cada norma, con su fuente oficial y la fecha de comprobación en `criterios.js`.

**Antes de empezarla:** cabe en el presupuesto de [docs/ALCANCE.md](docs/ALCANCE.md) (una semana de cinco días y 12–13 decisiones con los cinco tipos de tarea de siempre, ≤ 36 KB y sin imágenes). Con ella el archivo quedará en unos 650 KB, justo en el aviso: conviene aligerar antes el cielo del hero. La quinta semana obliga a partir el monolito.

## Mejoras pendientes

| Estado | Mejora | Por qué |
|---|---|---|
| 💡 | Portafolio de las dos semanas en un solo archivo | Para enseñar el trabajo completo en una entrevista. |
| 💡 | Repaso imprimible o descargable (HTML sin scripts, como el portafolio) | Para estudiar sin la app abierta. |
| 💡 | Rúbricas de texto con contraejemplos | La 1.8.0 rechaza las listas de palabras clave, pero un texto con frases que las nombre sin sentido aún puede puntuar. Faltan frases que no deben aparecer. |
| 💡 | Cielo del hero en SVG o CSS | La nube ya pasó a AVIF en la 1.8.0 (de 103 a 51 KB). El cielo son otros 30 KB en el archivo. |
| 💡 | Separar `pruebas/e2e.js` por áreas: ruta, semanas, entrevista, móvil, seguridad | Roza las 600 líneas y una sola sesión de navegador encadena todo. La interfaz nueva ya va aparte (`interfaz.js`). |
| 💡 | Probar en Firefox y Safari | Las pruebas de navegador solo usan Chrome. |
| 💡 | Cifrado opcional del progreso con contraseña | El progreso vive sin cifrar en `localStorage`. |
| 💡 | Revisión de la tercera semana por una persona experta en el RIA y vigilancia de los actos delegados y guías de la Comisión | El contenido sigue el texto de EUR-Lex a 24-11-2026; las guías y los actos delegados pueden matizar la clasificación de algunos casos. |
| 💡 | Revisión de la segunda semana por una persona auditora jefe de ISO/IEC 27001 | Las clasificaciones de no conformidades se han escrito con criterio común del sector. Conviene contrastarlas con alguien que audite. |
| 💡 | Revisión del inventario de IA con responsables (tercera semana, viernes) por quien lo propuso | Lo sugirió un auditor jefe de ISO/IEC 27001 que prepara auditorías de ISO/IEC 42001; su revisión cerraría el círculo. |
| 💡 | El mismo patrón de «corrección incompleta» en un ejercicio de la ruta sobre el inventario | Hoy está en la tercera semana (decisión única); en la ruta tendría reprueba con evidencia, como el ejercicio 7. Cuesta un ejercicio 15 y su insignia. |

## 🐞 Correcciones

| Estado | Corrección | Prueba que la cubre |
|---|---|---|
| ✅ 1.8.0 | Una copia (o un progreso guardado) con campos inesperados dejaba la vista en blanco, también al recargar. De 14 casos probados con la 1.7.3 fallaban 8. | `copia.test.js`: «con cualquier valor en cualquier campo»; interfaz: «Copias y estado dañados». |
| ✅ 1.8.0 | Una copia manipulada colaba HTML en cuatro vistas (un enlace falso de «Inicia sesión»). La CSP impedía ejecutar código, no pintarlo. | interfaz: «HTML en una herramienta», «…en un identificador», «…en un hallazgo» y «…en una semana». |
| ✅ 1.8.0 | Importar sustituía el progreso sin avisar ni poder volver atrás. | interfaz: «Importar»; `copia.test.js`: «importar se puede deshacer». |
| ✅ 1.8.0 | Un progreso guardado ilegible se machacaba en silencio, y si el navegador no dejaba guardar no se avisaba. | `copia.test.js` e interfaz: «progreso ilegible» y «almacenamiento bloqueado». |
| ✅ 1.8.0 | Una lista de palabras clave sacaba 2 de 2 en tres respuestas escritas de las semanas. | `copia.test.js`: «una lista de palabras clave no se puede enviar». |
| ✅ 1.8.0 | Con dos pestañas abiertas, la última en guardar borraba lo de la otra. | interfaz: «Dos pestañas». |
| ✅ 1.8.0 | La página parpadeaba en claro al abrirla con el tema oscuro. | interfaz: «puestos antes de pintar el cuerpo». |
| ✅ 1.8.0 | A 320 px la barra superior se salía de la pantalla. | interfaz: «320 px: la barra de arriba y la de abajo caben enteras». |
| ✅ 1.7.3 | A 390 px, el pie de «Novedades de la versión» (tres botones) se salía del diálogo y «Registro de cambios» quedaba cortado. Lo encontró el autor en la demo. | e2e: «390 px: los botones del pie caben enteros en el diálogo» (seis diálogos, ES y EN). Con la 1.7.2 fallan las dos de novedades. |
| ✅ 1.7.2 | Por debajo de 1100 px, el ejercicio 1 no dejaba responder: «Dónde se hace» dejaba el panel encima de «Encargo» (sin velo ni Escape), al recargar volvía a taparla y, cerrado el panel, la vista no llevaba a la pregunta. Reportado por un tester. | e2e: «móvil: «Dónde se hace» cierra el panel…», «…solo falta la pregunta», «el ejercicio 1 se completa entero desde el teléfono» y «al recargar, el panel no aparece tapando la vista». Con la 1.7.1 fallan. |
| ✅ 1.7.1 | La tercera semana cerrada respondía «Termina antes tu primera semana». | `demo.test.js`: «una semana cerrada explica qué semana falta». |
| ✅ 1.7.1 | Con el panel del ejercicio abierto se cortaban los nombres de algunos días. | e2e: «los nombres de los días caben enteros… con el panel abierto». |
| ✅ 1.7.1 | Textos con género fijo («Lista para el puesto», «Bienvenida»). | `demo.test.js`: «textos neutros». |
| ✅ 1.6.0 | En móvil, el botón «Practícalo en…» de una pregunta abierta sacaba la entrevista de la pantalla; la prueba medía las vistas con todo cerrado. | e2e: «390 px sin desbordar con todo desplegado» (14 vistas) y la entrevista con todas las respuestas modelo. |
| ✅ 1.5.0 | Al volver del modo repaso el foco se perdía (el título del resultado no podía recibirlo). | e2e: «volver del repaso deja el foco en el resultado de la semana». |
| ✅ 1.5.0 | Repetir una semana superada quitaba su insignia hasta volver a terminarla. | `repaso.test.js`: «rondas y mejor nota». |
| ✅ 1.4.0 | La ayuda decía «Doce ejercicios» desde la 1.2 (son 14). Ahora sale de los datos. | e2e: «la ayuda cuenta los ejercicios que hay de verdad». |
| ✅ 1.4.0 | Una copia de seguridad manipulada con `__proto__` cambiaba el prototipo del estado al importarla. | `semana2.test.js`: «saneado de copias». |
| ✅ 1.4.0 | Una copia con una sección de otro tipo (por ejemplo, `semana` como texto) rompía la app; ahora vuelve a la plantilla. | `semana2.test.js`: «saneado de copias». |
| ✅ 1.4.0 | Una vista que no existe (copia antigua o manipulada) dejaba la app en blanco; ahora abre Inicio. | `render()` comprueba la vista. |
| ✅ 1.4.0 | El e2e tenía la lista de vistas escrita a mano y no se enteraba de las nuevas. | e2e: «la prueba recorre todas las vistas de la app». |
| ✅ 1.4.0 | Las capturas de página completa partían la imagen con las barras laterales fijas y los avisos encima (afectaba a la de la primera semana del README). | Capturas de pantalla, sin avisos. |
| ✅ 1.4.0 | Los desplegables de las tablas de decisión cortaban la opción elegida («No conformidad may…»). | e2e: «los desplegables… muestran la opción entera». |

## Integraciones con el ecosistema

Todas las integraciones siguen la regla de la casa:

- **Sin red:** se intercambian archivos que el usuario descarga e importa.
- **Formato:** cada archivo lleva versión y validación.
- **Prueba de ida y vuelta:** lo que sale de una herramienta vuelve a entrar igual.

| Estado | Con | Qué | Aceptación |
|---|---|---|---|
| 💡 | [Rosetta](https://github.com/heindall92/rosetta_multinorma) | Exportar los hallazgos del informe y las no conformidades de la segunda semana como evidencias de controles de ISO/IEC 27001, enlazados por el número del control. | Formato acordado con el importador de Rosetta; prueba de ida y vuelta en los dos repositorios. |
| 💡 | [Atlas GRC](https://github.com/heindall92/atlas-grc) | Desde cada criterio de ISO/IEC 27001 de la segunda semana, un enlace a la lección de Atlas que lo explica. | Tabla de correspondencias en `criterios.js` y una prueba de que cada enlace apunta a una lección existente. |
| 💡 | [Astrolabio](https://github.com/heindall92/astrolabio) | Exportar las respuestas STAR de la entrevista como historias de Astrolabio. | El archivo se importa en Astrolabio sin pérdidas; la marca de «proyecto de práctica» se conserva. |
| 💡 | [ARGOS](https://github.com/heindall92/argos-grc) | Compartir preguntas de simulacro de GRC con el mismo formato. | Un banco común con identificadores únicos y prueba de esquema en los dos lados. |
| 💡 | [KAIROS](https://github.com/heindall92/kairos) | Una semana futura de continuidad de negocio (análisis de impacto, pruebas de recuperación) con datos de ejemplo de KAIROS. | Depende de la 1.7.0; mismo motor de semanas. |
| 💡 | [WhiteFox](https://github.com/heindall92/WhiteFox) | Usar una vulnerabilidad del laboratorio de WhiteFox como evidencia de gestión de vulnerabilidades técnicas (ISO/IEC 27001 A.8.8) en una tarea de auditoría. | Archivo de ejemplo fijo en el repositorio y prueba de importación. |

## Cómo proponer algo

Abre una *issue* en el repositorio con el problema, a quién ayuda y cómo sabremos que está hecho (criterio de aceptación). Lo que entre se añade aquí con su estado.
