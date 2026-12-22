// «Tu tercera semana» (Reglamento de IA): datos, criterios del RIA, fechas, bloqueo, puntuación y respuestas de ejemplo.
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
const hazSemana = (r, n) => r(`{ const f = ${PERFECTA}, w = SEMANAS[${n}]; for (const t of tareasSemana(w)) { semEstado(w).borr[t.id] = f(t); responderSemana(t.id); } }`);

test('cinco días y trece tareas completas en los dos idiomas, con ids únicos entre las tres semanas', () => {
  const r = lab();
  assert.equal(r('SEMANAS[2].id'), 'semana3');
  assert.equal(r('SEMANA3.length'), 5);
  assert.equal(r('tareasSemana(SEMANAS[2]).length'), 13);
  const ids = r('SEMANAS.flatMap(w => tareasSemana(w)).map(t => t.id)'); assert.equal(new Set(ids).size, ids.length);
  assert.ok(r(`tareasSemana(SEMANAS[2]).every(t => t.enun.en && t.de.en && t.crit && t.crit.length && (
    t.tipo === 'correo' ? t.op.filter(o => o.p === 2).length === 1 && t.op.every(o => o.t.en && o.fb.en)
    : t.tipo === 'ordenar' ? t.items.map(i => i.id).join() !== t.correcto.join() && t.items.every(i => i.c.en)
    : t.tipo === 'casillas' ? t.malTxt.en && t.items.some(i => !i.ok)
    : t.tipo === 'tabla' ? t.col.en && t.filas.every(f => t.opciones.some(o => o[0] === f.ok))
    : t.modelo.en && t.rubrica.length) && (t.tipo === 'correo' || t.fb.en))`));
  assert.ok(r(`SEMANA3.every(d => d.dia.en && d.titulo.en && d.intro.en)`) && r(`SEMANAS[2].despues.en && ['listo', 'bien', 'repite'].every(k => SEMANAS[2].niveles[k].en)`));
});

test('cita artículos del RIA que existen en criterios.js, con la fecha de comprobación del RIA al día', () => {
  const r = lab();
  assert.deepEqual(r(`tareasSemana(SEMANAS[2]).flatMap(t => t.crit).filter(c => !CRITERIOS.some(x => x.id === c))`), []);
  assert.deepEqual(r(`[...new Set(tareasSemana(SEMANAS[2]).flatMap(t => t.crit).filter(c => c.startsWith('RIA-')))].sort()`), ['RIA-26', 'RIA-27', 'RIA-4', 'RIA-5', 'RIA-50', 'RIA-6']);
  assert.equal(r('MARCOS.ria.verificado'), '2026-11-24');
  assert.match(r(`CRITERIOS.find(c => c.id === 'RIA-4').es`), /2026\/1744/, 'el art. 4 se cita en la redacción del Ómnibus');
});

test('las fechas del RIA que enseña la semana son las de EUR-Lex: 2-2-2025, 2-8-2026 y 2-12-2027', () => {
  const r = lab();
  const texto = r(`JSON.stringify(SEMANA3)`);
  for (const f of ['2-2-2025', '2-8-2026', '2-12-2027']) assert.ok(texto.includes(f), f);
  assert.ok(!/2-8-2027.{0,40}(anexo iii|annex iii)/i.test(texto), 'el alto riesgo del Anexo III no se fecha en agosto de 2027');
});

test('el contenido enseña lo que dice el RIA: emociones prohibidas, sin certificado obligatorio y sin art. 27 para una empresa privada', () => {
  const r = lab();
  assert.equal(r(`tareaSemana('v1').filas.find(f => f.id === 'qualicall').ok`), 'prohibido');
  assert.equal(r(`tareaSemana('v1').filas.find(f => f.id === 'cribacv').ok`), 'alto');
  assert.equal(r(`tareaSemana('v1').filas.find(f => f.id === 'tarifia').ok`), 'minimo');
  assert.equal(r(`tareaSemana('v9').items.find(i => i.id === 'fria').ok`), false);
  assert.equal(r(`tareaSemana('v9').items.find(i => i.id === 'ce').ok`), false);
  assert.match(r(`tareaSemana('v7').op.find(o => o.p === 2).t.es`), /No hace falta un certificado/);
});

test('se abre al terminar la segunda semana, y una semana perfecta saca 26 de 26 sin tocar las otras', () => {
  const r = lab();
  hazSemana(r, 0);
  assert.equal(r('semanaAbierta(SEMANAS[2])'), false);
  assert.equal(r(`semEstado(SEMANAS[2]).borr.v2 = 1; responderSemana('v2').ok`), false);
  hazSemana(r, 1);
  assert.equal(r('semanaAbierta(SEMANAS[2])'), true);
  hazSemana(r, 2);
  assert.equal(r('puntosSemana(SEMANAS[2])'), 26); assert.equal(r('nivelSemana(SEMANAS[2])'), 'listo');
  assert.equal(r('puntosSemana(SEMANAS[0])'), 26); assert.equal(r('puntosSemana(SEMANAS[1])'), 24);
});

test('las respuestas de ejemplo sacan 2 en los dos idiomas y un registro vago no', () => {
  const r = lab();
  for (const lang of ['es', 'en']) {
    r(`S.lang = '${lang}'`);
    assert.deepEqual(r(`tareasSemana(SEMANAS[2]).filter(t => t.tipo === 'texto').map(t => puntuar(t, tx(t.modelo)).p)`), [2, 2], lang);
  }
  const vago = 'Hemos hablado de CribaCV con Recursos Humanos y parece una herramienta útil para la campaña; lo seguiremos mirando con calma en las próximas semanas.';
  assert.equal(r(`puntuar(tareaSemana('v12'), ${JSON.stringify(vago)}).p`), 0);
  assert.deepEqual(r(`puntuar(tareaSemana('v6'), 'Hola, soy el asistente de Bruma. ¿En qué te ayudo hoy con tu viaje o tu reserva de hotel?').cumple`), [], 'sin decir que es IA, sin límites y sin persona');
});

test('inventario de IA y responsables: la primera corrección está incompleta a propósito y hay que rechazarla', () => {
  const r = lab(), t = r(`tareaSemana('v13')`);
  assert.equal(r(`SEMANA3.find(d => d.tareas.some(x => x.id === 'v13')).id`), 'vie3', 'va el viernes, el día del gobierno de la IA');
  assert.deepEqual(r(`SEMANA3[4].tareas.map(x => x.id)`), ['v11', 'v13', 'v12'], 'antes del registro de decisión de CribaCV, que nombra a su responsable');
  assert.deepEqual(t.crit, ['42001-A3', '42001-A4', 'RIA-26']);
  const crits = r(`CRITERIOS.filter(c => ['42001-A3', '42001-A4'].includes(c.id))`);
  assert.equal(crits.length, 2); assert.ok(crits.every(c => c.marco === 'iso42001' && /^ISO\/IEC 42001 A\.\d · /.test(c.es) && c.en), 'solo número y etiqueta propia');
  // La columna «responsable» está llena en todas las filas presentes, pero solo dos valen: no basta con rellenarla
  assert.deepEqual(t.filas.filter(f => f.ok === 'vale').map(f => f.id), ['brisa', 'imagenes']);
  assert.equal(t.filas.find(f => f.id === 'tarifia').ok, 'persona', 'un departamento no es responsable');
  assert.equal(t.filas.find(f => f.id === 'corrector').ok, 'persona', 'el proveedor no responde del uso que hace Bruma');
  assert.equal(t.filas.find(f => f.id === 'cribacv').ok, 'baja', 'quien dejó la empresa no puede responder');
  assert.equal(t.filas.find(f => f.id === 'transcribeya').ok, 'falta', 'lo retirado no se borra del inventario');
  assert.deepEqual([...new Set(t.filas.map(f => f.ok))].sort(), t.opciones.map(o => o[0]).sort(), 'cada motivo de rechazo se usa');
  // Quien da la corrección por buena, o la rechaza entera sin mirar, no saca la nota
  assert.equal(r(`puntuar(tareaSemana('v13'), Object.fromEntries(tareaSemana('v13').filas.map(f => [f.id, 'vale']))).p`), 0, 'aceptar la corrección tal cual');
  assert.equal(r(`puntuar(tareaSemana('v13'), Object.fromEntries(tareaSemana('v13').filas.map(f => [f.id, 'persona']))).p`), 0, 'rechazarlo todo con el mismo motivo');
  assert.equal(r(`puntuar(tareaSemana('v13'), Object.fromEntries(tareaSemana('v13').filas.map(f => [f.id, f.ok]))).p`), 2);
  // La explicación enseña el criterio y cierra el círculo: no se cierra la acción, se devuelve y se vuelve a revisar
  assert.match(t.fb.es, /persona con nombre/); assert.match(t.fb.es, /No cierras la acción/); assert.match(t.fb.en, /You do not close the action/);
  assert.match(r(`tx(SEMANA3[4].intro)`), /quién responde de cada sistema/);
});
