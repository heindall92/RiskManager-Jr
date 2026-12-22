// «Novedades»: el resumen por versión que ve quien vuelve. Sale del CHANGELOG: misma versión, misma fecha y la primera es la de la app.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const raiz = path.join(__dirname, '..');
const ctx = vm.createContext({ console, localStorage: { getItem: () => null, setItem: () => {} } });
for (const f of ['data/novedades.js']) vm.runInContext(fs.readFileSync(path.join(raiz, 'src', f), 'utf8'), ctx, { filename: f });
const NOV = vm.runInContext('NOVEDADES', ctx);
const APP = fs.readFileSync(path.join(raiz, 'src/app/10-estado.js'), 'utf8').match(/APP_VERSION = '([\d.]+)'/)[1];
const CHANGELOG = fs.readFileSync(path.join(raiz, 'CHANGELOG.md'), 'utf8');

test('la primera novedad es la versión de la app, y van de la más nueva a la más antigua', () => {
  assert.equal(NOV[0].v, APP);
  const n = v => v.split('.').map(Number).reduce((a, x) => a * 1000 + x, 0);
  for (let i = 1; i < NOV.length; i++) assert.ok(n(NOV[i - 1].v) > n(NOV[i].v), `${NOV[i - 1].v} antes que ${NOV[i].v}`);
});

test('cada versión está en el CHANGELOG con la misma fecha (una sola fuente: al publicar se actualizan los dos)', () => {
  for (const n of NOV) assert.ok(CHANGELOG.includes(`\n## ${n.v} · ${n.fecha}\n`), `## ${n.v} · ${n.fecha} en CHANGELOG.md`);
  assert.equal(CHANGELOG.match(/^## ([\d.]+) ·/m)[1], NOV[0].v, 'la última versión del CHANGELOG también está en las novedades');
});

test('de 1 a 5 puntos por versión (un parche puede tener uno), en los dos idiomas, con su tipo y sin pasarse de largo', () => {
  for (const n of NOV) {
    assert.ok(n.puntos.length >= 1 && n.puntos.length <= 5, `${n.v}: ${n.puntos.length} puntos`);
    for (const p of n.puntos) {
      assert.ok(['nuevo', 'corregido'].includes(p.tipo), p.tipo);
      assert.ok(p.t.es && p.t.en && p.t.es !== p.t.en, `${n.v}: falta un idioma`);
      assert.ok(p.t.es.length <= 200 && p.t.en.length <= 200, `${n.v}: un punto es un resumen, no el CHANGELOG`);
    }
  }
  const v172 = NOV.find(n => n.v === '1.7.2');
  assert.ok(v172.puntos.some(p => p.tipo === 'corregido' && /ejercicio 1/i.test(p.t.es)), 'la 1.7.2 cuenta el arreglo del ejercicio 1');
  assert.ok(v172.puntos.some(p => /42001/.test(p.t.es) && /inventario/i.test(p.t.es)), 'y el inventario de IA con responsables');
});

test('el README dice la versión de la app y el número real de pruebas en todos los sitios donde lo escribe', () => {
  const lee = f => fs.readFileSync(path.join(raiz, f), 'utf8'), md = lee('README.md');
  const n = fs.readdirSync(__dirname).filter(f => f.endsWith('.test.js')).reduce((a, f) => a + (lee('pruebas/' + f).match(/^test\(/gm) || []).length, 0);
  assert.ok(md.includes(`alt="Versión ${APP}"`) && md.includes(`version: ${APP}&nbsp;`) && md.includes(`### ${APP} · `));
  for (const t of [`node:test ${n} ·`, `(${n} pruebas)`, `${n} pruebas, ruta completa`, `| Motor y ruta (\`node:test\`) | ${n} |`]) assert.ok(md.includes(t), t);
  for (const f of ['package.json', 'pruebas/package.json']) assert.equal(JSON.parse(lee(f)).version, APP, f);
});
