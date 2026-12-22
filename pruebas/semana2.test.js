// «Tu segunda semana» (auditoría de ISO/IEC 27001): datos, criterios, bloqueo, puntuación y estado propio, sin navegador.
// Incluye el saneado de copias importadas, que protege el estado de las dos semanas.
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
const PERFECTA = `t => t.tipo === 'correo' ? t.op.findIndex(o => o.p === 2) : t.tipo === 'ordenar' ? t.correcto : t.tipo === 'casillas' ? t.items.filter(i => i.ok).map(i => i.id)
  : t.tipo === 'tabla' ? Object.fromEntries(t.filas.map(f => [f.id, f.ok])) : tx(t.modelo)`;
const hazSemana = (r, n, resp = PERFECTA) => r(`{ const f = ${resp}, w = SEMANAS[${n}]; for (const t of tareasSemana(w)) { semEstado(w).borr[t.id] = f(t); responderSemana(t.id); } }`);

test('cinco días, doce tareas con ids únicos en las dos semanas y datos completos en los dos idiomas', () => {
  const r = lab();
  assert.equal(r('SEMANAS.length'), 3);
  assert.equal(r('SEMANAS[1].id'), 'semana2');
  assert.equal(r('SEMANA2.length'), 5);
  assert.equal(r('tareasSemana(SEMANAS[1]).length'), 12);
  const ids = r('SEMANAS.flatMap(w => tareasSemana(w)).map(t => t.id)'); assert.equal(new Set(ids).size, ids.length, 'ningún id se repite entre semanas');
  assert.ok(r(`tareasSemana(SEMANAS[1]).every(t => t.enun.es && t.enun.en && t.de.es && t.de.en && (
    t.tipo === 'correo' ? t.op.length >= 2 && t.op.filter(o => o.p === 2).length === 1 && t.op.every(o => o.t.en && o.fb.en)
    : t.tipo === 'ordenar' ? t.correcto.length === t.items.length && t.items.every(i => i.c && i.c.en) && t.correcto.every(id => t.items.some(i => i.id === id)) && t.items.map(i => i.id).join() !== t.correcto.join() && t.fb.en
    : t.tipo === 'casillas' ? t.items.some(i => i.ok) && t.items.some(i => !i.ok) && t.malTxt && t.malTxt.en && t.fb.en
    : t.tipo === 'tabla' ? t.filas.every(f => t.opciones.some(o => o[0] === f.ok)) && t.col && t.col.en && t.fb.en
    : t.rubrica.length && t.min > 0 && t.modelo && t.modelo.en && t.fb.en))`));
  assert.ok(r(`SEMANA2.every(d => d.dia.en && d.titulo.en && d.intro.en && d.hora)`));
});

test('cada tarea cita criterios de ISO/IEC 27001 que existen en criterios.js (solo número y etiqueta propia)', () => {
  const r = lab();
  assert.ok(r(`tareasSemana(SEMANAS[1]).every(t => t.crit && t.crit.length)`), 'todas las tareas llevan criterio');
  assert.deepEqual(r(`tareasSemana(SEMANAS[1]).flatMap(t => t.crit).filter(c => !CRITERIOS.some(x => x.id === c))`), []);
  assert.ok(r(`tareasSemana(SEMANAS[1]).flatMap(t => t.crit).every(c => CRITERIOS.find(x => x.id === c).marco === 'iso27001')`));
  /* Ninguna etiqueta de ISO es larga: son nombres propios, no el texto de la norma */
  assert.ok(r(`CRITERIOS.filter(c => c.marco === 'iso27001').every(c => c.es.length < 95 && c.en.length < 95)`));
});

test('la segunda semana está cerrada hasta terminar la primera y no deja responder', () => {
  const r = lab();
  assert.equal(r('semanaAbierta(SEMANAS[1])'), false);
  assert.equal(r(`semEstado(SEMANAS[1]).borr.u3 = 1; responderSemana('u3').ok`), false);
  assert.equal(r(`responderSemana('u3').msg`), 'Termina antes tu primera semana.');
  hazSemana(r, 0, `t => t.tipo === 'correo' ? t.op.findIndex(o => o.p === 0) : t.tipo === 'ordenar' ? [...t.correcto].reverse() : t.tipo === 'casillas' ? t.items.slice(0, t.max || 1).map(i => i.id) : t.tipo === 'tabla' ? Object.fromEntries(t.filas.map(f => [f.id, f.ok])) : 'Lo miraré con calma cuando pueda y ya os diré algo, porque ahora no lo tengo claro y prefiero no decir nada más. Seguro que se arregla solo con un poco de paciencia y que nadie se da cuenta de esto. '`);
  assert.equal(r('semanaSuperada(SEMANAS[0])'), false, 'la primera semana, mal hecha');
  assert.equal(r('semanaAbierta(SEMANAS[1])'), true, 'se abre al terminar la primera, con cualquier nota');
});

test('los días de la segunda semana se abren en orden y un día cerrado no acepta respuestas', () => {
  const r = lab();
  hazSemana(r, 0);
  assert.deepEqual(r('SEMANAS[1].dias.map((d, i) => diaAbierto(i, SEMANAS[1]))'), [true, false, false, false, false]);
  assert.equal(r(`semEstado(SEMANAS[1]).borr.u7 = 1; responderSemana('u7').ok`), false);
  assert.equal(r(`responderSemana('u7').msg`), 'Ese día aún está cerrado.');
});

test('semana perfecta: 24 de 24, nivel «listo», insignia y estado separado de la primera', () => {
  const r = lab();
  hazSemana(r, 0);
  const antes = r('JSON.stringify(S.semana)');
  hazSemana(r, 1);
  assert.equal(r('puntosSemana(SEMANAS[1])'), 24); assert.equal(r('maxSemana(SEMANAS[1])'), 24);
  assert.equal(r('nivelSemana(SEMANAS[1])'), 'listo'); assert.ok(r('semanaSuperada(SEMANAS[1])')); assert.ok(r('!!S.semana2.fin'));
  assert.equal(r('JSON.stringify(S.semana)'), antes, 'responder la segunda no toca la primera');
  assert.equal(r('puntosSemana(SEMANAS[0])'), 26);
});

test('repetir la primera semana no cierra la segunda ya empezada', () => {
  const r = lab();
  hazSemana(r, 0);
  r(`semEstado(SEMANAS[1]).borr.u1 = tareaSemana('u1').correcto; responderSemana('u1')`);
  r('repetirSemana(SEMANAS[0])');
  assert.equal(r('semanaHecha(SEMANAS[0])'), false);
  assert.equal(r('semanaAbierta(SEMANAS[1])'), true);
  assert.equal(r('S.semana2.pts.u1'), 2);
});

test('puntuación de la auditoría: clasificar hallazgos, la SoA y la acción correctiva', () => {
  const r = lab();
  assert.equal(r(`puntuar(tareaSemana('u9'), Object.fromEntries(tareaSemana('u9').filas.map(f => [f.id, 'mayor']))).p`), 0, 'todo «mayor» no es clasificar');
  assert.equal(r(`puntuar(tareaSemana('u9'), { direccion: 'mayor', bajas: 'menor', mfa: 'menor', formacion: 'mayor', indicadores: 'obs', restauracion: 'menor' }).p`), 1, 'dos errores');
  assert.equal(r(`puntuar(tareaSemana('u2'), ['copias', 'nube', 'sinev', 'borrador']).p`), 2);
  assert.equal(r(`puntuar(tareaSemana('u2'), ['copias', 'nube', 'sinev']).p`), 1, 'un problema sin marcar');
  assert.equal(r(`puntuar(tareaSemana('u2'), ['copias', 'nube', '93']).p`), 0, 'dos sin marcar y un falso positivo');
});

test('las respuestas de ejemplo de las tareas de texto sacan 2 en español y en inglés, y una respuesta vaga no', () => {
  const r = lab();
  for (const lang of ['es', 'en']) {
    r(`S.lang = '${lang}'`);
    assert.deepEqual(r(`SEMANAS.flatMap(w => tareasSemana(w)).filter(t => t.tipo === 'texto').map(t => [t.id, puntuar(t, tx(t.modelo)).p])`).filter(([, p]) => p !== 2), [], `todas sacan 2 en ${lang}`);
  }
  r(`S.lang = 'es'`);
  const vaga = 'Vamos a intentar hacer la revisión por la dirección cuando se pueda, porque la auditora la ha pedido y es importante para todos nosotros en la empresa.';
  assert.deepEqual(r(`puntuar(tareaSemana('u12'), ${JSON.stringify(vaga)}).cumple`), ['causa'], 'sin responsable, plazo ni comprobación');
  assert.equal(r(`puntuar(tareaSemana('u12'), 'La no conformidad mayor ' + 'se corregirá pronto. '.repeat(8)).cumple.includes('plazo')`), false, '«mayor» no cuenta como el mes de mayo');
});

test('saneado de copias: sin claves de prototipo, tipos de la plantilla y vistas válidas', () => {
  const r = lab();
  assert.equal(r(`Object.getPrototypeOf(sanear(JSON.parse('{"v":1,"__proto__":{"pwned":1}}'))) === Object.prototype`), true);
  assert.equal(r(`sanear(JSON.parse('{"v":1,"__proto__":{"pwned":1}}')).pwned`), undefined);
  assert.deepEqual(r(`sanear({ v: 1, semana: 'x', semana2: { resp: [], pts: {} }, hallazgos: {}, perfil: { nombre: 'Ana', rol: '' } })`).semana, { resp: {}, pts: {}, borr: {}, dia: 0 });
  assert.deepEqual(r(`sanear({ v: 1, semana2: { resp: [], pts: {} } }).semana2`), { resp: {}, pts: {}, borr: {}, dia: 0 });
  assert.deepEqual(r(`sanear({ v: 1, hallazgos: {} }).hallazgos`), [], 'una sección con otro tipo vuelve a la plantilla');
  assert.equal(r(`sanear({ v: 1, perfil: { nombre: 'Ana', rol: '' } }).perfil.nombre`), 'Ana', 'lo válido se conserva');
  assert.ok(r(`'semana2' in sanear({ v: 1, semana: { resp: {}, pts: {}, borr: {} } })`), 'una copia de la 1.3 recibe la segunda semana vacía');
});
