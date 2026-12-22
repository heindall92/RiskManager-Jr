# Alcance y presupuesto del monolito

RiskManager-Jr es **un solo archivo HTML** sin red: esa es su promesa y lo que permite usarlo sin conexión, con una CSP por hashes y `connect-src 'none'`. Cada semana nueva cuesta más que sus kilobytes: textos en dos idiomas, semillas de barajado, pruebas e2e, capturas y la revisión en inglés. Este documento pone un **techo explícito** y dice qué hacer cuando se alcance.

Los límites viven en [`scripts/presupuesto.mjs`](../scripts/presupuesto.mjs) y la CI los comprueba en cada *push*:

```bash
node scripts/presupuesto.mjs   # informe; sale con error si se supera un límite
```

> **Desde la 1.8.0** la nube del hero va en AVIF: las imágenes bajan de 123,6 a 73,4 KB en disco. Eso ha pagado casi todo el código nuevo (plan, buscador y validación de copias).

## Lo que pesaba en la 1.7.1

| Parte | Tamaño | Peso en `index.html` |
|---|---|---|
| **Las dos imágenes del hero** (WebP en base64) | 123,6 KB en disco, **164,8 KB** en el HTML | **28 %** |
| Datos de las tres semanas (`semana*.js`) | 83,4 KB | 14 % |
| Ejercicios, entrevista, caso y criterios | 100,5 KB | 17 % |
| Vistas, motor de Brisa, estado, iconos y shell | 190,8 KB | 32 % |
| Estilos | 50,5 KB | 9 % |
| **`index.html`** | **589,9 KB** (255,9 KB con gzip) | 100 % |

La lectura incómoda: casi un tercio del archivo son dos imágenes decorativas. El contenido que se enseña (semanas, ejercicios, entrevista) es menos de la mitad.

### Cómo ha crecido

| Versión | `index.html` | Cambio | Qué lo explica |
|---|---|---|---|
| 1.0.0 | 212 KB | | Laboratorio |
| 1.1.0 | 265 KB | +52 KB | Primera semana |
| 1.2.0 | 281 KB | +17 KB | Ejercicios e insignias |
| 1.3.0 | 495 KB | **+213 KB** | Entrevista y **hero con imágenes** |
| 1.4.0 | 535 KB | +40 KB | Segunda semana y motor común |
| 1.5.0 | 543 KB | +8 KB | Repaso y barajado |
| 1.6.0 | 552 KB | +9 KB | Entrevista ampliada |
| 1.7.0 | 585 KB | +33 KB | Tercera semana |
| 1.7.1 | 589,9 KB | +5 KB | Modo demostración y este presupuesto |
| 1.7.2 | 601,5 KB | +12 KB | Inventario de IA con responsables (una decisión más en la tercera semana), tarjeta del ejercicio en las vistas y «Novedades» |
| 1.7.3 | 602,5 KB | +1 KB | Parche: pie de los diálogos en el móvil |
| 1.8.0 | 614,9 KB | +12 KB | Plan, buscador, copias validadas y barra del móvil (+80 KB), menos la nube en AVIF (−68 KB) |

Con el motor común (desde la 1.4.0), **una semana cuesta entre 33 y 40 KB** en el HTML, unos 130 textos con su traducción, unas 40 líneas de e2e y unas 12 pantallas en la prueba de idioma.

## El presupuesto

| Medida | Límite | Hoy | Por qué este número |
|---|---|---|---|
| `index.html` | **700 KB** (aviso a 650 KB) | 614,9 KB | Margen para dos semanas más. A partir de ahí, en un móvil con mala cobertura, la primera carga desde Vercel pasa del segundo. |
| `index.html` con gzip | **300 KB** | 235,4 KB | Es lo que viaja por la red en la demo en vivo. |
| Imágenes incrustadas (`src/assets/`) | **130 KB** | 73,4 KB | Congeladas: ninguna imagen nueva. Las ilustraciones se hacen en SVG o CSS. |
| Cada semana (`src/data/semana*.js`) | **36 KB** | 26–31 KB | Cinco días y 12–13 decisiones. Si una semana no cabe, son dos semanas o sobra contenido. |
| Cualquier otro archivo de `src/` | **64 KB** | 55,8 KB (`30-shell.js`) | Un archivo más grande ya no se revisa de un vistazo: se parte por áreas. |
| Semanas dentro del monolito | **5** | 3 | La 1.9.0 (Latinoamérica) sería la cuarta. La quinta, la última que entra así. |
| Líneas de `pruebas/e2e.js` | **650** | 600 | Por encima, una sola sesión de navegador encadena demasiado y un fallo tapa a los demás. |

Proyección: la 1.9.0 deja el archivo en unos **650 KB**, justo en el aviso; una quinta semana, en unos **690 KB**, pegada al límite. Es decir, **la quinta semana obliga a decidir cómo partir el monolito**, y conviene hacerlo antes de escribirla.

## Qué entra en el monolito

Una semana nueva entra solo si:

1. **Usa el motor común** (`15-semana.js`) y sus cinco tipos de tarea: correo, ordenar, casillas, tabla y texto. Un tipo de tarea nuevo es una versión aparte, con su propio presupuesto.
2. **Cinco días y 12–13 decisiones**, cada una con explicación, criterio, versión en inglés y, si es de texto, respuesta de ejemplo que saca 2 en los dos idiomas.
3. **Criterios con fuente y fecha** en `criterios.js` (de las normas ISO/IEC, solo número y etiqueta).
4. **Sin imágenes nuevas** y sin dependencias.
5. Cabe en el presupuesto **sin subir ningún límite**.

Para la 1.9.0 esto significa: una semana de protección de datos en Latinoamérica (un cliente en México o Colombia) con los mismos cinco tipos de tarea, no una variante del caso que duplique datos de Bruma.

## Cuándo partir el monolito

Basta con que se cumpla **una** de estas condiciones:

- `index.html` pasa de **650 KB** (la CI lo avisa) o se va a escribir la **sexta semana**;
- una semana necesita un **tipo de tarea nuevo** o más de 36 KB;
- `pruebas/e2e.js` pasa de **650 líneas** o la CI tarda más de **10 minutos**;
- traducir una semana lleva más tiempo que escribirla (más de 150 textos nuevos).

## Cómo partirlo, en este orden

Cada paso conserva la promesa: archivos HTML autónomos, sin red y con la misma CSP.

1. **Aligerar el hero.** Usada a medias en la 1.8.0 (la nube en AVIF devolvió 68 KB). Quedan unos 98 KB en el archivo: el cielo se puede rehacer en SVG o CSS (unos 30 KB) y, si hace falta, también la figura.
2. **Partir `pruebas/e2e.js` por áreas** (ruta, semanas, entrevista, móvil, seguridad), como ya pide la hoja de ruta. No cambia el tamaño, pero cada área falla por separado.
3. **Paquetes de semanas.** El build genera `index.html` (laboratorio, entrevista y semanas 1–3) y un HTML autónomo por cada bloque nuevo (por ejemplo, `latam.html`), con el mismo motor. El progreso se comparte por la clave de `localStorage` cuando las páginas tienen el mismo origen (en Vercel, sí); en `file://` depende del navegador, así que la copia de seguridad en JSON sigue siendo el puente.
4. **Un build por idioma** (`index.html` y `en.html`): reduce el texto a la mitad, pero duplica las pruebas. Solo si lo anterior no basta.

## Cómo se aplica

- **CI:** el paso «Presupuesto de tamaño y alcance» ejecuta `node scripts/presupuesto.mjs` y falla si se supera un límite.
- **Pruebas:** `pruebas/presupuesto.test.js` comprueba que la tabla de arriba y `PRESUPUESTO` dicen lo mismo, y que el script detecta un exceso.
- **Subir un límite** exige cambiar este documento en la misma PR y explicar por qué no se usó antes una palanca de «Cómo partirlo».
