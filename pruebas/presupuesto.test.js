// Presupuesto de tamaño y alcance del monolito: el script de la CI, sus límites y docs/ALCANCE.md dicen lo mismo.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const cargar = () => import(pathToFileURL(path.join(__dirname, '..', 'scripts', 'presupuesto.mjs')).href);
const doc = fs.readFileSync(path.join(__dirname, '..', 'docs', 'ALCANCE.md'), 'utf8');
/* La fila de la tabla «El presupuesto» que empieza por esa medida */
const fila = medida => { const l = doc.split('\n').find(x => x.startsWith(`| ${medida} |`)); assert.ok(l, `falta la fila «${medida}» en docs/ALCANCE.md`); return l; };

test('el repositorio de hoy cabe en el presupuesto', async () => {
  const { medir, revisar } = await cargar();
  const r = revisar(medir());
  assert.deepEqual(r.fallos, []);
  assert.ok(r.filas.length >= 8);
});

test('docs/ALCANCE.md y PRESUPUESTO dicen los mismos límites', async () => {
  const { PRESUPUESTO: P } = await cargar();
  const kb = b => `**${b / 1024} KB**`;
  assert.ok(fila('`index.html`').includes(`${kb(P.total.limite)} (aviso a ${P.total.aviso / 1024} KB)`));
  assert.ok(fila('`index.html` con gzip').includes(kb(P.gzip.limite)));
  assert.ok(fila('Imágenes incrustadas (`src/assets/`)').includes(kb(P.imagenes.limite)));
  assert.ok(fila('Cada semana (`src/data/semana*.js`)').includes(kb(P.semana.limite)));
  assert.ok(fila('Cualquier otro archivo de `src/`').includes(kb(P.archivo.limite)));
  assert.ok(fila('Semanas dentro del monolito').includes(`**${P.semanas.limite}**`));
  assert.ok(fila('Líneas de `pruebas/e2e.js`').includes(`**${P.e2e.limite}**`));
});

test('detecta cada exceso y avisa antes de llegar al límite', async () => {
  const { medir, revisar, PRESUPUESTO: P } = await cargar();
  const m = medir();
  const gordo = { ...m, total: P.total.limite + 1, gzip: P.gzip.limite + 1, imagenes: P.imagenes.limite + 1, e2e: P.e2e.limite + 1,
    semanas: [...m.semanas, ...[4, 5, 6].map(n => ({ f: `src/data/semana${n}.js`, b: P.semana.limite + 1 }))], archivos: [...m.archivos, { f: 'src/app/99-enorme.js', b: P.archivo.limite + 1 }] };
  const f = revisar(gordo).fallos.join('\n');
  for (const x of ['index.html:', 'gzip', 'src/assets', 'semana4.js', 'Semanas en el monolito', 'e2e.js', '99-enorme.js']) assert.match(f, new RegExp(x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
  const aviso = revisar({ ...m, total: P.total.aviso + 1 });
  assert.deepEqual(aviso.fallos, []); assert.equal(aviso.avisos.length, 1);
});
