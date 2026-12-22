# Instrucciones para Claude Code

## Autoría

- El autor de todo el trabajo es **Yoandy Ramírez Delgado** (`yoandyramirezdelgado@gmail.com`). Siempre debe aparecer él, nunca Claude.
- Antes del primer commit en cualquier clon: `git config user.name "Yoandy Ramírez Delgado"` y `git config user.email "yoandyramirezdelgado@gmail.com"`. Comprueba con `git log -1 --format='%an <%ae>'`.
- No añadas `Co-Authored-By` ni otras líneas que atribuyan la autoría a una IA en commits, PR, código o documentación.

## Flujo de trabajo

- Una PR por versión: rama `version/X.Y.Z` desde `main`, pruebas y axe en verde, PR hacia `main`. La fusiona Yoandy.
- Se edita `src/`; `index.html` se genera con `node scripts/build.mjs` y se sube generado (la CI comprueba que está al día).
- Antes de cada push: `node scripts/presupuesto.mjs`, `node --test pruebas/*.test.js`, `cd pruebas && npm test && npm run interfaz && npm run idioma`.

## Mapa del código

Para ir directo al archivo correcto sin explorar el repositorio. Actualízalo cuando cambie la estructura.

| Para… | Mira |
|---|---|
| Añadir un archivo JS a la app | `ORDEN` en `scripts/build.mjs` (el orden importa: datos → motor → estado → vistas → shell). Añádelo también al `ORDEN` de las pruebas `pruebas/*.test.js` que lo necesiten |
| Datos del caso (empresa, clientes, NubeCRM) | `src/data/empresa.js`; encargo, documentos e inventario en `src/data/auditoria.js` |
| Criterios (normas, solo número y etiqueta) | `src/data/criterios.js` (`MARCOS` y `CRITERIOS`); las tareas los citan por `id` en `crit` |
| Ejercicios de la ruta y sus comprobaciones | `src/data/ejercicios.js` (`MODULOS`, `EJERCICIOS`); reglas en `src/app/10-estado.js` |
| Copias de seguridad: validar, importar y deshacer | `src/app/11-copia.js` (puro). **Todo campo nuevo del estado se añade a `nuevoEstado()` y a `sanear()`**, o se perderá al recargar |
| «Mi plan», progreso global y `.ics` | Cuentas: `src/app/17-plan.js` (puro); vista: `src/app/28-plan-vista.js` |
| Buscador, zona para soltar, pestañas líquidas y ayudas (`ayudaB`, `data-tip`) | `src/app/29-pin.js`; estilos en `src/pin.css`. Lo nuevo que deba encontrarse va en `indiceBus()` |
| Tema, acento e idioma antes de pintar | `src/cabeza.js` |
| Lo que responde Brisa | `src/engine/brisa.js` (puro, sin DOM) |
| Las semanas de práctica | Datos: `src/data/semana.js` (1), `src/data/semana2.js` (2, ISO/IEC 27001) y `src/data/semana3.js` (3, RIA). Para añadir una semana: su archivo de datos, una entrada en `SEMANAS`, la vista en `VISTAS` y `V_<id>`, su estado en `nuevoEstado`/`sanear`, la tarjeta de Inicio y su `id` en la lista de vistas de `pruebas/e2e.js`. Motor común: `src/app/15-semana.js` (`SEMANAS`, `puntuar`, `ordenVista`, `repetirSemana`). Vista, repaso y portafolio: `src/app/25-semana-vista.js` |
| La entrevista | `src/data/entrevista.js`, `src/app/16-entrevista.js`, `src/app/26-entrevista-vista.js` |
| Vistas de la ruta e Inicio | `src/app/20-vistas.js` (`VISTAS`, `V_<id>`) |
| Modo demostración (desbloquear todo) | `modoDemo`, `ponerDemo` y `puedeRepasar` en `src/app/15-semana.js`; interruptor y aviso (`demoSwitch`, `demoAviso`) en `src/app/25-semana-vista.js`; acción `demo` y `cambiarDemo` en `30-shell.js` |
| Techo de tamaño y alcance | `docs/ALCANCE.md` y `scripts/presupuesto.mjs` (`PRESUPUESTO`). Si cambias un límite, cambia los dos: `pruebas/presupuesto.test.js` lo comprueba |
| Insignias PNG | `src/app/27-insignias.js` |
| Barra lateral, diálogos, acciones `data-act`, eventos, importar copias, barra del móvil (`DOCK`) | `src/app/30-shell.js` (`ACT`, `render`, `iniciarEventos`); acciones de las vistas con archivo propio, en `UI_ACT` |
| Panel del ejercicio y tarjeta del ejercicio al pie de cada vista | `src/app/30-shell.js`: `panelAbierto()` (columna ≥ 1100 px con `S.drawer`; capa por debajo con `UI.drawerMovil`, que se cierra al cambiar de vista), `htmlDrawer`, `htmlExVista` y `ACT.exq` (abre el panel en la pregunta) |
| Novedades (aviso una vez por versión) | `src/data/novedades.js` (`NOVEDADES`, resumen del CHANGELOG: al publicar una versión, añade su entrada arriba; `pruebas/novedades.test.js` lo exige) y `dlgNovedades` en `30-shell.js` |
| Iconos | `scripts/iconos.mjs` (`MAPA`) → genera `src/app/00-iconos.js`. Solo Lucide |
| Estilos | `src/styles.css` (tokens `--color-*`; móvil por debajo de 860 px) y `src/pin.css` |
| Imágenes del README | `scripts/readme-assets.mjs` → `docs/assets/`; capturas en `pruebas/capturas/` (las genera `pruebas/e2e.js`) y se copian a `docs/capturas/` |

**Comandos:**

```bash
node scripts/build.mjs        # genera index.html
node scripts/presupuesto.mjs  # tamaño y alcance frente al techo
node --test pruebas/*.test.js # pruebas sin navegador
cd pruebas && npm test        # e2e con axe
cd pruebas && npm run interfaz # copias dañadas, importar, buscador, plan, acentos, móvil
cd pruebas && npm run idioma  # sin restos en español
```

Cuando una función nueva tenga vista, añade su `id` a `VISTAS` en `pruebas/e2e.js`: hay una comprobación que avisa si falta.

## Contenido

- Todo es ficticio (Bruma Viajes, Brisa, NubeCRM). Dominios `.test`, DNI de ejemplo no válidos.
- De las normas ISO/IEC solo el número y una etiqueta propia; nunca su texto. Cada marco lleva fuente y fecha en `src/data/criterios.js`.
- El perfil empieza vacío: nunca con los datos del autor.
- Sin peticiones de red: CSP con `connect-src 'none'`; la imagen externa del documento envenenado nunca se carga.

## Siguiente paso

- Cada versión: su entrada en `CHANGELOG.md` y su resumen (3–5 puntos, ES/EN) en `src/data/novedades.js`.
- La hoja de ruta, las mejoras, las correcciones pendientes y las integraciones están en `ROADMAP.md`. Léelo antes de proponer trabajo nuevo y actualízalo en cada versión.
