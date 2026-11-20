// «Tu primera semana»: datos coherentes, puntuación, días que se desbloquean y nivel final, sin navegador.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const ORDEN = ['data/empresa.js', 'data/criterios.js', 'data/auditoria.js', 'data/ejercicios.js', 'data/semana.js', 'engine/brisa.js', 'app/10-estado.js', 'app/15-semana.js'];
function lab() {
  const mem = {};
  const ctx = vm.createContext({ console, TextEncoder, localStorage: { getItem: k => mem[k] ?? null, setItem: (k, v) => { mem[k] = v; } } });
  for (const f of ORDEN) vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'src', f), 'utf8'), ctx, { filename: f });
  return code => { const v = vm.runInContext(code, ctx); return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; };
}
/* Respuesta perfecta para cada tipo */
const PERFECTA = `t => t.tipo === 'correo' ? t.op.findIndex(o => o.p === 2) : t.tipo === 'ordenar' ? t.correcto : t.tipo === 'casillas' ? t.items.filter(i => i.ok).map(i => i.id)
  : t.tipo === 'tabla' ? Object.fromEntries(t.filas.map(f => [f.id, f.ok])) : t.id === 't9'
  ? 'Miércoles a las 10:12 el DPD confirmó que TranscribeYa subió notas de llamadas de 230 clientes fuera de la UE. Se ha desinstalado y revocado su acceso.'
  : 'El riesgo principal es la brecha de TranscribeYa con datos de 230 clientes. Pedimos que la dirección decida hoy la notificación a la autoridad y apruebe bloquear las extensiones no aprobadas antes del lunes.'`;

test('cinco días, trece tareas, ids únicos y datos bien formados en los dos idiomas', () => {
  const r = lab();
  assert.equal(r('SEMANA.length'), 5);
  assert.equal(r('tareasSemana().length'), 13);
  const ids = r('tareasSemana().map(t => t.id)'); assert.equal(new Set(ids).size, ids.length);
  assert.ok(r(`tareasSemana().every(t => t.enun.es && t.enun.en && t.de.es && t.de.en && (
    t.tipo === 'correo' ? t.op.length >= 2 && t.op.some(o => o.p === 2) && t.op.every(o => o.t.en && o.fb.en)
    : t.tipo === 'ordenar' ? t.correcto.length === t.items.length && t.items.every(i => i.c && i.c.en) && t.correcto.every(id => t.items.some(i => i.id === id)) && t.fb.en
    : t.tipo === 'casillas' ? t.items.some(i => i.ok) && (!t.max || t.items.filter(i => i.ok).length === t.max) && t.fb.en
    : t.tipo === 'tabla' ? t.filas.every(f => t.opciones.some(o => o[0] === f.ok)) && t.fb.en
    : t.rubrica.length && t.min > 0 && t.fb.en))`));
  assert.ok(r(`tareasSemana().filter(t => t.tipo === 'ordenar').every(t => t.items.map(i => i.id).join() !== t.correcto.join())`), 'el orden inicial no es ya el correcto');
});

test('puntuación de cada tipo: perfecta 2, parcial 1, mala 0', () => {
  const r = lab();
  assert.equal(r(`puntuar(tareaSemana('t1'), ['incidente','marketing','auditoria','contrato','formacion']).p`), 2);
  assert.equal(r(`puntuar(tareaSemana('t1'), ['incidente','auditoria','marketing','formacion','contrato']).p`), 1, 'el incidente primero pero dos cambios');
  assert.equal(r(`puntuar(tareaSemana('t1'), ['formacion','marketing','auditoria','contrato','incidente']).p`), 0);
  assert.equal(r(`puntuar(tareaSemana('t5'), ['plazo','art28','alcance','subenc','mfa']).p`), 2);
  assert.equal(r(`puntuar(tareaSemana('t5'), ['plazo','art28','alcance','subenc','ue']).p`), 1, 'dos errores: una carencia sin marcar y un distractor');
  assert.equal(r(`puntuar(tareaSemana('t5'), ['ue','copias']).p`), 0);
  assert.equal(r(`puntuar(tareaSemana('t10'), Object.fromEntries(tareaSemana('t10').filas.map(f => [f.id, 'mantener']))).p`), 0, 'mantenerlo todo no es revisar');
  assert.equal(r(`puntuar(tareaSemana('t9'), 'Lo apagamos.').p`), 0, 'demasiado corto');
  assert.deepEqual(r(`puntuar(tareaSemana('t9'), 'Hoy a las 10:12 supimos que TranscribeYa subió notas de llamadas de muchos clientes a un servidor externo; se ha desinstalado ya.').cumple`), ['cuando', 'medida'], 'falta cuántas personas');
  assert.equal(r(`puntuar(tareaSemana('t13'), 'The main risk is the TranscribeYa breach affecting 230 customers. We need management to decide today whether to notify the authority and to approve blocking unapproved extensions this week.').p`), 2, 'la rúbrica funciona en inglés');
});

test('los días se desbloquean en orden, enviar es definitivo y no se acepta una respuesta incompleta', () => {
  const r = lab();
  assert.deepEqual(r('SEMANA.map((d, i) => diaAbierto(i))'), [true, false, false, false, false]);
  assert.equal(r(`responderSemana('t5').ok`), false, 'sin marcar nada no se envía');
  assert.equal(r(`S.semana.borr.t12 = ['brecha']; responderSemana('t12').ok`), false, 'hay que elegir exactamente tres');
  assert.equal(r(`S.semana.borr.t9 = 'corto'; responderSemana('t9').ok`), false);
  r(`S.semana.borr.t2 = 0; responderSemana('t2')`);
  assert.equal(r(`S.semana.borr.t2 = 1; responderSemana('t2').ok`), false, 'no se puede cambiar una respuesta enviada');
  assert.equal(r('S.semana.pts.t2'), 2);
});

test('semana perfecta: 26 de 26, nivel «listo» y semana superada; repetir la deja a cero', () => {
  const r = lab();
  r(`const perf = ${PERFECTA}; for (const t of tareasSemana()) { S.semana.borr[t.id] = perf(t); responderSemana(t.id); }`);
  assert.equal(r('puntosSemana()'), 26); assert.equal(r('maxSemana()'), 26);
  assert.equal(r('nivelSemana()'), 'listo'); assert.ok(r('semanaSuperada()')); assert.ok(r('!!S.semana.fin'));
  r('repetirSemana()'); assert.equal(r('puntosSemana()'), 0); assert.equal(r('semanaHecha()'), false);
});

test('semana con malas decisiones: nivel «repite» y no se supera', () => {
  const r = lab();
  r(`for (const t of tareasSemana()) { S.semana.borr[t.id] = t.tipo === 'correo' ? t.op.findIndex(o => o.p === 0) : t.tipo === 'ordenar' ? [...t.correcto].reverse()
      : t.tipo === 'casillas' ? t.items.filter(i => !i.ok).slice(0, t.max || 9).map(i => i.id) : t.tipo === 'tabla' ? Object.fromEntries(t.filas.map(f => [f.id, f.ok === 'revocar' ? 'mantener' : 'revocar']))
      : 'x'.repeat(t.min); responderSemana(t.id); }`);
  assert.ok(r('semanaHecha()')); assert.equal(r('nivelSemana()'), 'repite'); assert.equal(r('semanaSuperada()'), false);
});

test('la primera vez la app abre en claro y la semana empieza vacía', () => {
  const r = lab();
  assert.equal(r('S.theme'), 'light');
  assert.deepEqual(r('S.semana'), { resp: {}, pts: {}, borr: {}, dia: 0 });
});

test('al terminar un día se sigue viendo ese día (con su explicación); el siguiente queda abierto', () => {
  const r = lab();
  r(`for (const id of ['t1', 't2', 't3']) { const t = tareaSemana(id); S.semana.borr[id] = t.tipo === 'correo' ? 1 : t.correcto; responderSemana(id); }`);
  assert.equal(r('S.semana.ver'), 0); assert.equal(r('S.semana.dia'), 1); assert.equal(r('diaAbierto(1)'), true);
});
