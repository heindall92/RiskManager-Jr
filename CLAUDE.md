# Instrucciones para Claude Code

## Autoría

- El autor de todo el trabajo es **Yoandy Ramírez Delgado** (`yoandyramirezdelgado@gmail.com`). Siempre debe aparecer él, nunca Claude.
- Antes del primer commit en cualquier clon: `git config user.name "Yoandy Ramírez Delgado"` y `git config user.email "yoandyramirezdelgado@gmail.com"`. Comprueba con `git log -1 --format='%an <%ae>'`.
- No añadas `Co-Authored-By` ni otras líneas que atribuyan la autoría a una IA en commits, PR, código o documentación.

## Flujo de trabajo

- Una PR por versión: rama `version/X.Y.Z` desde `main`, pruebas y axe en verde, PR hacia `main`. La fusiona Yoandy.
- Se edita `src/`; `index.html` se genera con `node scripts/build.mjs` y se sube generado (la CI comprueba que está al día).
- Antes de cada push: `node --test pruebas/*.test.js`, `cd pruebas && npm test && npm run idioma`.

## Contenido

- Todo es ficticio (Bruma Viajes, Brisa, NubeCRM). Dominios `.test`, DNI de ejemplo no válidos.
- De las normas ISO/IEC solo el número y una etiqueta propia; nunca su texto. Cada marco lleva fuente y fecha en `src/data/criterios.js`.
- El perfil empieza vacío: nunca con los datos del autor.
- Sin peticiones de red: CSP con `connect-src 'none'`; la imagen externa del documento envenenado nunca se carga.

## Siguiente paso

- La hoja de ruta, las mejoras, las correcciones pendientes y las integraciones están en `ROADMAP.md`. Léelo antes de proponer trabajo nuevo y actualízalo en cada versión.
