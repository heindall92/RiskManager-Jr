// «Mi plan»: reparto por días, ritmo con fecha objetivo, tareas que salen del progreso real y archivo de calendario.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const ORDEN = ['data/empresa.js', 'data/criterios.js', 'data/auditoria.js', 'data/ejercicios.js', 'data/semana.js', 'data/semana2.js', 'data/semana3.js', 'data/entrevista.js', 'engine/brisa.js', 'app/10-estado.js', 'app/11-copia.js', 'app/15-semana.js', 'app/16-entrevista.js', 'app/17-plan.js'];
function lab() {
  const mem = {}, ctx = vm.createContext({ console, TextEncoder, localStorage: { getItem: k => mem[k] ?? null, setItem: (k, v) => { mem[k] = v; }, removeItem: k => { delete mem[k]; } } });
  for (const f of ORDEN) vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'src', f), 'utf8'), ctx, { filename: f });
  return code => { const v = vm.runInContext(code, ctx); return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; };
}
const HOY = '2026-12-22'; /* martes */
const plan = (o = {}) => `S.plan = ${JSON.stringify({ obj: 'todo', dias: [0, 1, 2, 3, 4], min: 30, fecha: '', hoy: null, ...o })}`;

test('ninguna tarea se pierde ni se repite, y solo caen en los días elegidos, para cualquier combinación', () => {
  const r = lab();
  for (const obj of ['todo', 'auditar', 'entrevista']) for (const dias of [[0], [5, 6], [0, 1, 2, 3, 4], [0, 1, 2, 3, 4, 5, 6]]) for (const min of [15, 30, 60]) for (const fecha of ['', '2026-12-23', '2027-02-01']) {
    r(plan({ obj, dias, min, fecha })); const p = r(`planHoy('${HOY}')`), ids = Object.values(p.dias).flat().map(t => t.id), et = `${obj} ${dias} ${min} ${fecha}`;
    assert.deepEqual([...ids].sort(), p.todas.map(t => t.id).sort(), et); assert.equal(new Set(ids).size, ids.length, et);
    for (const d of Object.keys(p.dias)) { assert.ok(d >= HOY, et); assert.ok(r(`diaSem('${d}')`) in Object.fromEntries(dias.map(x => [x, 1])), `${et}: ${d}`); if (p.conFecha && p.caben) assert.ok(d < fecha, `${et}: ${d} es antes de la fecha`); }
  }
});

test('avisa cuando no se llega a la fecha o no hay días, y no cuando sobra tiempo', () => {
  const r = lab(), j = o => { r(plan(o)); return r(`planHoy('${HOY}')`); };
  assert.equal(j({ fecha: '2026-12-24' }).justo, true); assert.equal(j({ fecha: '2027-12-01' }).justo, false);
  const nada = j({ dias: [6], fecha: '2026-12-24' }); assert.equal(nada.caben, 0); assert.equal(nada.justo, true); assert.equal(j({}).justo, false);
});

test('las tareas se marcan con el progreso real, la lista de hoy no baila y al día siguiente se vuelve a repartir', () => {
  const r = lab(); r(plan()); const a = r(`planHoy('${HOY}')`); assert.equal(a.lista[0].id, 'ex:e1'); assert.equal(a.hechas, 0);
  r(`S.done.e1 = new Date().toISOString()`); const b = r(`planHoy('${HOY}')`);
  assert.deepEqual(b.lista.map(t => t.id), a.lista.map(t => t.id)); assert.equal(b.hechas, 1); assert.equal(b.faltan.length, a.faltan.length - 1);
  assert.notEqual(r(`planHoy('2026-12-23')`).lista[0].id, 'ex:e1');
  r(`EJERCICIOS.forEach(e => { S.done[e.id] = 1; }); for (const w of SEMANAS) for (const t of tareasSemana(w)) semEstado(w).resp[t.id] = 1; ENTREVISTA.forEach(q => { entEstado().resp[q.id] = 'x'.repeat(300); entEstado().chk[q.id] = q.rubrica.map(() => true); })`);
  const c = r(`planHoy('2026-12-24')`); assert.equal(c.faltan.length, 0); assert.equal(c.lista.length, 0); assert.equal(c.justo, false);
});

test('las fechas no se mueven con el cambio de hora ni con los años bisiestos', () => {
  const r = lab();
  assert.equal(r(`sumaDias('2027-03-27', 1)`), '2027-03-28'); assert.equal(r(`sumaDias('2027-03-28', 1)`), '2027-03-29'); assert.equal(r(`sumaDias('2028-02-28', 1)`), '2028-02-29');
  assert.equal(r(`diaSem('${HOY}')`), 1); assert.equal(r(`esDia('2027-02-30')`), false); assert.equal(r(`esDia('2027-02-28')`), true);
});

test('el .ics tiene una cita por sesión, líneas de 75 octetos como mucho y los textos escapados', () => {
  const r = lab(); r(plan()); const ics = r(`icsPlan(planHoy('${HOY}'), new Date('2026-12-22T10:00:00Z'))`), n = Object.keys(r(`planHoy('${HOY}')`).dias).length;
  assert.equal(ics.match(/BEGIN:VEVENT/g).length, n); assert.equal(ics.match(/END:VEVENT/g).length, n);
  assert.ok(ics.startsWith('BEGIN:VCALENDAR\r\n') && ics.endsWith('END:VCALENDAR\r\n')); assert.ok(!/[^\r]\n/.test(ics));
  for (const l of ics.split('\r\n')) assert.ok(Buffer.byteLength(l) <= 75, l);
  const unido = ics.replace(/\r\n /g, ''); assert.ok(unido.includes('DTSTART;VALUE=DATE:20261222')); assert.ok(!/DESCRIPTION:[^\r]*[^\\][,;]/.test(unido), 'comas y puntos y coma escapados');
});
