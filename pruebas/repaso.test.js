// 1.5.0: semanas barajadas al repetir (misma puntuación), criterios en las dos semanas, rondas, mejor nota y niveles por semana.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const ORDEN = ['data/empresa.js', 'data/criterios.js', 'data/auditoria.js', 'data/ejercicios.js', 'data/semana.js', 'data/semana2.js', 'data/semana3.js', 'engine/brisa.js', 'app/10-estado.js', 'app/11-copia.js', 'app/15-semana.js'];
function lab() {
  const mem = {};
  const ctx = vm.createContext({ console, TextEncoder, localStorage: { getItem: k => mem[k] ?? null, setItem: (k, v) => { mem[k] = v; } } });
  for (const f of ORDEN) vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'src', f), 'utf8'), ctx, { filename: f });
  return code => { const v = vm.runInContext(code, ctx); return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; };
}
/* Respuesta perfecta construida a partir de lo que se ve: el orden barajado no debe cambiar nada */
const PERFECTA = `t => t.tipo === 'correo' ? t.op.findIndex(o => o.p === 2) : t.tipo === 'ordenar' ? t.correcto : t.tipo === 'casillas' ? t.items.filter(i => i.ok).map(i => i.id)
  : t.tipo === 'tabla' ? Object.fromEntries(t.filas.map(f => [f.id, f.ok])) : tx(t.modelo)`;
const hazSemana = (r, n) => r(`{ const f = ${PERFECTA}, w = SEMANAS[${n}]; for (const t of tareasSemana(w)) { semEstado(w).borr[t.id] = f(t); responderSemana(t.id); } }`);
const todas = 'SEMANAS.flatMap(w => tareasSemana(w))';

test('la primera vez todo sale en su orden natural', () => {
  const r = lab();
  assert.ok(r(`${todas}.every(t => { const n = t.op ? t.op.length : t.items ? t.items.length : t.filas ? t.filas.length : 0; return ordenVista(t, n).join() === [...Array(n).keys()].join(); })`));
});

test('al repetir, el orden es una permutación estable de la semilla y cambia en la mayoría de tareas', () => {
  const r = lab();
  hazSemana(r, 0);
  r('repetirSemana(SEMANAS[0], 12345)');
  const ordenes = r(`tareasSemana(SEMANAS[0]).filter(t => t.tipo !== 'texto').map(t => { const n = (t.op || t.items || t.filas).length; return [ordenVista(t, n), n]; })`);
  assert.ok(ordenes.every(([o, n]) => o.length === n && [...o].sort((a, b) => a - b).join() === [...Array(n).keys()].join()), 'cada orden es una permutación completa');
  assert.ok(ordenes.filter(([o]) => o.join() !== [...o].sort((a, b) => a - b).join()).length >= ordenes.length - 2, 'casi todas cambian de orden');
  assert.deepEqual(r(`ordenVista(tareaSemana('t2'), 3)`), r(`ordenVista(tareaSemana('t2'), 3)`), 'misma semilla, mismo orden');
  r('repetirSemana(SEMANAS[0], 999)');
  assert.notDeepEqual(r(`tareasSemana(SEMANAS[0]).map(t => ordenVista(t, (t.op || t.items || t.filas || []).length).join())`), ordenes.map(([o]) => o.join()), 'otra semilla, otro orden');
});

test('barajar no cambia la nota: las dos semanas perfectas tras repetir siguen sacando 26 y 24', () => {
  const r = lab();
  hazSemana(r, 0); hazSemana(r, 1);
  for (const s of [1, 7, 2026, 4294967295]) {
    r(`repetirSemana(SEMANAS[0], ${s}); repetirSemana(SEMANAS[1], ${s})`);
    hazSemana(r, 0); hazSemana(r, 1);
    assert.equal(r('puntosSemana(SEMANAS[0])'), 26, `semilla ${s}`);
    assert.equal(r('puntosSemana(SEMANAS[1])'), 24, `semilla ${s}`);
  }
});

test('en las tareas de ordenar, el orden inicial barajado nunca es ya el correcto', () => {
  const r = lab();
  hazSemana(r, 0); hazSemana(r, 1);
  for (let s = 0; s < 300; s++) {
    r(`repetirSemana(SEMANAS[0], ${s}); repetirSemana(SEMANAS[1], ${s})`);
    assert.equal(r(`${todas}.filter(t => t.tipo === 'ordenar').some(t => borrador(t).join() === t.correcto.join())`), false, `semilla ${s}`);
  }
});

test('rondas y mejor nota: repetir una semana superada no quita la insignia ni abre de nuevo el bloqueo', () => {
  const r = lab();
  hazSemana(r, 0);
  assert.ok(r('semanaSuperada(SEMANAS[0])'));
  r('repetirSemana(SEMANAS[0], 5)');
  assert.equal(r('S.semana.ronda'), 2); assert.equal(r('S.semana.mejor'), 100);
  assert.equal(r('semanaHecha(SEMANAS[0])'), false);
  assert.ok(r('semanaSuperada(SEMANAS[0])'), 'la insignia ganada se conserva');
  r('repetirSemana(SEMANAS[0], 6)'); assert.equal(r('S.semana.ronda'), 3);
  assert.equal(r('S.semana.repaso'), undefined, 'repetir sale del modo repaso');
});

test('las 38 tareas de las tres semanas citan criterios que existen en criterios.js', () => {
  const r = lab();
  assert.equal(r(`${todas}.length`), 38);
  assert.deepEqual(r(`${todas}.filter(t => !t.crit || !t.crit.length).map(t => t.id)`), []);
  assert.deepEqual(r(`${todas}.flatMap(t => t.crit).filter(c => !CRITERIOS.some(x => x.id === c))`), []);
});

test('cada semana tiene sus textos de nivel final en los dos idiomas', () => {
  const r = lab();
  assert.ok(r(`['listo', 'bien', 'repite'].every(k => SEMANAS[1].niveles[k].es && SEMANAS[1].niveles[k].en)`));
  assert.ok(r(`SEMANAS[1].niveles.repite.es !== SEMANAS[1].niveles.listo.es`));
});
