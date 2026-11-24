# Hoja de ruta de RiskManager-Jr

Este documento guía el trabajo de RiskManager-Jr: lo que ya está publicado, lo que viene, las mejoras y correcciones pendientes y las integraciones con el resto de herramientas del autor. Se actualiza en cada versión. Antes de proponer trabajo nuevo, léelo.

**Estados:** ✅ publicado · 🔨 en curso · ⏭️ siguiente · 💡 propuesta (sin fecha) · 🐞 corrección

## Reglas para cualquier versión

Una versión solo se da por terminada cuando cumple todo esto:

1. Rama `version/X.Y.Z` desde `main` y una PR hacia `main` que fusiona el autor.
2. `node scripts/build.mjs --check` en verde: el `index.html` subido es el que sale de `src/`.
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

## Siguientes versiones

### ⏭️ 1.5.0 · Repaso y semanas que no se aprenden de memoria

El problema: la segunda vez que haces una semana te sabes las respuestas.

- **Modo repaso.** Al terminar una semana, una vista con todas las explicaciones, las respuestas de ejemplo y los criterios, sin volver a jugar.
- **Semana barajada.**
  - Al repetir, cambian el orden de las opciones, de las casillas y de las filas de las tablas.
  - En las tareas de ordenar, también el orden inicial.
  - La puntuación no cambia.
- **Criterios en la primera semana.**
  - Las tareas de la primera semana también citan sus criterios (RGPD arts. 28, 32 y 33; ISO/IEC 27001 A.5.18 y A.5.19), como ya hace la segunda.
  - Una prueba comprueba que cada criterio existe.

**Aceptación**
- Una prueba demuestra que, al barajar, la puntuación de una respuesta correcta es la misma.
- El e2e recorre el modo repaso con axe en las dos semanas.

### 💡 1.6.0 · Entrevista ampliada con ISO/IEC 27001

- Cuatro preguntas nuevas:
  - no conformidad mayor frente a menor;
  - para qué sirve la Declaración de Aplicabilidad;
  - qué se mira en la etapa 1 y qué en la etapa 2;
  - una pregunta STAR sobre preparar una auditoría, con el laboratorio como proyecto de práctica.
- Cada pregunta enlaza con la tarea de la segunda semana donde se practica.

**Aceptación**
- La prueba de honestidad de las respuestas STAR cubre las nuevas.
- Los contadores («15 preguntas») salen de los datos, no del texto.

### 💡 1.7.0 · Tercera semana: preparar a Bruma para el RIA

- Una semana para dejar a Brisa lista para las obligaciones del Reglamento de IA, con las fechas de `criterios.js`:
  - art. 50, desde el 2-8-2026;
  - alto riesgo del Anexo III, desde el 2-12-2027.
- Contenido:
  - inventario y clasificación;
  - transparencia;
  - alfabetización en IA;
  - registro de decisiones con ISO/IEC 42001.
- Se abre al terminar la segunda semana, con el mismo motor.

**Aceptación**
- Las mismas pruebas que la segunda semana: datos, criterios existentes, bloqueo, respuestas de ejemplo con 2 puntos en los dos idiomas y e2e por la interfaz.
- Revisión de las fechas contra EUR-Lex el día de publicarla.

### 💡 1.8.0 · Protección de datos en Latinoamérica

- Variante del caso con un cliente de Bruma en México o en Colombia.
- Un ejercicio de transferencias internacionales y otro de notificación de incidentes con los plazos locales.

**Aceptación:** cada norma, con su fuente oficial y la fecha de comprobación en `criterios.js`.

## Mejoras pendientes

| Estado | Mejora | Por qué |
|---|---|---|
| 💡 | Textos de nivel final propios de cada semana | Hoy las dos semanas comparten «Lista para el puesto», «Buen comienzo» y «Repite la semana» con el mismo texto. |
| 💡 | Progreso global en Inicio: ejercicios, semanas y entrevista en un solo vistazo | Hoy cada parte enseña su progreso por separado. |
| 💡 | Portafolio de las dos semanas en un solo archivo | Para enseñar el trabajo completo en una entrevista. |
| 💡 | Rúbricas de texto con contraejemplos | Las rúbricas buscan palabras clave: un texto que las nombre sin sentido aún puede puntuar. Se puede mitigar con frases que deben faltar y un mínimo de frases. |
| 💡 | Separar `pruebas/e2e.js` por áreas: ruta, semanas, entrevista, móvil, seguridad | Supera las 400 líneas y una sola sesión de navegador encadena todo. |
| 💡 | Validación de copias campo a campo (esquema) y límite de tamaño | La 1.4.0 ya quita claves de prototipo y corrige secciones con otro tipo; falta validar cada campo. |
| 💡 | Cifrado opcional del progreso con contraseña | El progreso vive sin cifrar en `localStorage`. |
| 💡 | Revisión de la segunda semana por una persona auditora jefe de ISO/IEC 27001 | Las clasificaciones de no conformidades se han escrito con criterio común del sector. Conviene contrastarlas con alguien que audite. |

## 🐞 Correcciones

| Estado | Corrección | Prueba que la cubre |
|---|---|---|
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
