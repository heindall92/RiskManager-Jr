// Modo demostración: abre todas las semanas, sus días y sus soluciones sin tocar el progreso; es persistente y reversible.
// También comprueba que los textos que se dirigen a quien usa la app son neutros (sin femenino ni masculino fijo).
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const ORDEN = ['data/empresa.js', 'data/criterios.js', 'data/auditoria.js', 'data/ejercicios.js', 'data/semana.js', 'data/semana2.js', 'data/semana3.js', 'engine/brisa.js', 'app/10-estado.js', 'app/11-copia.js', 'app/15-semana.js'];
function lab(mem = {}) {
  const ctx = vm.createContext({ console, TextEncoder, localStorage: { getItem: k => mem[k] ?? null, setItem: (k, v) => { mem[k] = v; } } });
  for (const f of ORDEN) vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'src', f), 'utf8'), ctx, { filename: f });
  const r = code => { const v = vm.runInContext(code, ctx); return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; };
  r.mem = mem; return r;
}
const PERFECTA = `t => t.tipo === 'correo' ? t.op.findIndex(o => o.p === 2) : t.tipo === 'ordenar' ? t.correcto : t.tipo === 'casillas' ? t.items.filter(i => i.ok).map(i => i.id)
  : t.tipo === 'tabla' ? Object.fromEntries(t.filas.map(f => [f.id, f.ok])) : tx(t.modelo)`;
const hazSemana = (r, n) => r(`{ const f = ${PERFECTA}, w = SEMANAS[${n}]; for (const t of tareasSemana(w)) { semEstado(w).borr[t.id] = f(t); responderSemana(t.id); } }`);

test('apagado por defecto: el orden recomendado se mantiene tal cual', () => {
  const r = lab();
  assert.equal(r('S.demo'), false);
  assert.deepEqual(r('SEMANAS.map(w => semanaAbierta(w))'), [true, false, false]);
  assert.deepEqual(r('SEMANAS.map(w => w.dias.map((d, i) => diaAbierto(i, w)))'), r('SEMANAS.map(() => [true, false, false, false, false])'));
  assert.deepEqual(r('SEMANAS.map(w => puedeRepasar(w))'), [false, false, false]);
});

test('encendido: abre las tres semanas, todos sus días y sus soluciones', () => {
  const r = lab();
  assert.equal(r('ponerDemo(true)'), true);
  assert.deepEqual(r('SEMANAS.map(w => semanaAbierta(w))'), [true, true, true]);
  assert.ok(r('SEMANAS.every(w => w.dias.every((d, i) => diaAbierto(i, w)))'), 'todos los días abiertos');
  assert.deepEqual(r('SEMANAS.map(w => puedeRepasar(w))'), [true, true, true]);
  // Se puede responder el viernes de la tercera semana sin haber tocado nada antes
  const t = r(`SEMANAS[2].dias[4].tareas[0].id`);
  r(`{ const t = tareaSemana('${t}'); semEstado(SEMANAS[2]).borr[t.id] = (${PERFECTA})(t); }`);
  assert.equal(r(`responderSemana('${t}').ok`), true);
  assert.equal(r(`puntosSemana(SEMANAS[2])`), 2);
});

test('no toca el progreso: puntos, mejor nota, insignias ni respuestas cambian al encenderlo o apagarlo', () => {
  const r = lab();
  hazSemana(r, 0);
  r('repetirSemana(SEMANAS[0], 7)'); hazSemana(r, 0);
  const antes = r('JSON.stringify({ s: S.semana, s2: S.semana2, s3: S.semana3, done: S.done, ins: SEMANAS.map(w => semanaSuperada(w)) })');
  r('ponerDemo(true)'); r('ponerDemo(false)'); r('ponerDemo(true)'); r('ponerDemo(false)');
  assert.equal(r('JSON.stringify({ s: S.semana, s2: S.semana2, s3: S.semana3, done: S.done, ins: SEMANAS.map(w => semanaSuperada(w)) })'), antes);
  assert.equal(r('puntosSemana(SEMANAS[0])'), 26); assert.equal(r('S.semana.mejor'), 100); assert.equal(r('S.semana.ronda'), 2);
});

test('apagarlo devuelve el orden: lo no empezado se cierra, lo empezado sigue abierto y el repaso sin terminar se cierra', () => {
  const r = lab();
  r('ponerDemo(true)');
  const t = r(`SEMANAS[2].dias[0].tareas[0].id`);
  r(`{ const t = tareaSemana('${t}'); semEstado(SEMANAS[2]).borr[t.id] = (${PERFECTA})(t); responderSemana(t.id); }`);
  r('semEstado(SEMANAS[1]).repaso = true; semEstado(SEMANAS[2]).repaso = true');
  r('ponerDemo(false)');
  assert.equal(r('S.demo'), false);
  assert.equal(r('semanaAbierta(SEMANAS[1])'), false, 'la segunda, sin empezar, vuelve a cerrarse');
  assert.equal(r('semanaAbierta(SEMANAS[2])'), true, 'la tercera, ya empezada, no se vuelve a cerrar (misma regla que al repetir la primera)');
  assert.equal(r('diaAbierto(2, SEMANAS[2])'), false, 'los días vuelven a abrirse en orden');
  assert.equal(r(`S.semana3.resp['${t}'] !== undefined && S.semana3.pts['${t}'] === 2`), true, 'la respuesta dada en modo demostración se conserva');
  assert.deepEqual(r('SEMANAS.map(w => !!semEstado(w).repaso)'), [false, false, false]);
});

test('persistente: se guarda en el navegador y sobrevive a recargar; el saneado no acepta otro tipo', () => {
  const mem = {}, r = lab(mem);
  r('ponerDemo(true)');
  const r2 = lab(mem); r2('cargar()');
  assert.equal(r2('S.demo'), true);
  assert.equal(r2('semanaAbierta(SEMANAS[2])'), true);
  r2('ponerDemo(false)');
  const r3 = lab(mem); r3('cargar()');
  assert.equal(r3('S.demo'), false);
  assert.equal(r3(`sanear({ v: 1, demo: 'true' }).demo`), false, 'una copia con «demo» como texto vuelve a la plantilla');
  assert.equal(r3(`sanear({ v: 1, demo: true }).demo`), true);
  assert.equal(r3(`sanear({ v: 1 }).demo`), false, 'una copia antigua, sin el campo, empieza con el modo apagado');
});

test('una semana cerrada explica qué semana falta (también la tercera)', () => {
  const r = lab();
  const t2 = r('tareasSemana(SEMANAS[1])[0].id'), t3 = r('tareasSemana(SEMANAS[2])[0].id');
  assert.match(r(`responderSemana('${t2}').msg`), /primera semana/);
  assert.match(r(`responderSemana('${t3}').msg`), /segunda semana/);
  r(`S.lang = 'en'`);
  assert.match(r(`responderSemana('${t3}').msg`), /your second week/);
});

test('textos neutros: el nivel final y la bienvenida no dan por hecho el género de quien usa la app', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  assert.match(html, /A punto para el puesto/);
  for (const fijo of [/List[oa] para el puesto/, /Bienvenid[oa] a RiskManager/, /«Bienvenid[oa]\./, /(^|[^\w])Bienvenid[oa],/])
    assert.doesNotMatch(html, fijo, `texto con género fijo: ${fijo}`);
  const readme = fs.readFileSync(path.join(__dirname, '..', 'README.md'), 'utf8');
  assert.doesNotMatch(readme, /List[oa] para el puesto/, 'el README usa el mismo texto que la app');
  assert.match(readme, /A punto para el puesto/);
});
