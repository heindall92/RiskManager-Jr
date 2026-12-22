// «Preparar la entrevista»: contenido completo y honesto, preguntas listas y simulacro, sin navegador.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const ORDEN = ['data/empresa.js', 'data/criterios.js', 'data/auditoria.js', 'data/ejercicios.js', 'data/semana.js', 'data/semana2.js', 'data/semana3.js', 'data/entrevista.js', 'engine/brisa.js', 'app/10-estado.js', 'app/11-copia.js', 'app/15-semana.js', 'app/16-entrevista.js'];
function lab() {
  const mem = {};
  const ctx = vm.createContext({ console, TextEncoder, Date, Math, localStorage: { getItem: k => mem[k] ?? null, setItem: (k, v) => { mem[k] = v; } } });
  for (const f of ORDEN) vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'src', f), 'utf8'), ctx, { filename: f });
  return code => { const v = vm.runInContext(code, ctx); return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; };
}

test('19 preguntas, ids únicos, categorías válidas y todo en los dos idiomas', () => {
  const r = lab();
  assert.equal(r('ENTREVISTA.length'), 19);
  const ids = r('ENTREVISTA.map(q => q.id)'); assert.equal(new Set(ids).size, 19);
  assert.ok(r(`ENTREVISTA.every(q => CAT_ENT.some(c => c.id === q.cat) && q.q.es && q.q.en && q.buscan.en && q.errores.length >= 2 && q.errores.every(e => e.en)
    && q.rubrica.length === 3 && q.rubrica.every(x => x.en) && (q.star ? ['s','t','a','r'].every(k => q.star4[k].es && q.star4[k].en) : q.modelo.es && q.modelo.en))`));
  assert.ok(r(`CAT_ENT.every(c => ENTREVISTA.some(q => q.cat === c.id))`), 'cada categoría tiene preguntas');
});

test('honestidad: las respuestas STAR hablan de proyectos de práctica, nunca de un empleo', () => {
  const r = lab();
  for (const id of r(`ENTREVISTA.filter(q => q.star).map(q => q.id)`)) {
    const s = r(`(q => q.star4.s.es + ' ' + q.star4.s.en)(preguntaEnt('${id}'))`);
    assert.match(s, /práctica|simulación|laboratorio|practice|simulated|lab\b/i, `${id} dice que es práctica`);
    assert.doesNotMatch(s, /en mi (anterior )?(empresa|trabajo)|at my (previous )?(company|job)/i, `${id} no inventa un empleo`);
  }
  assert.match(r(`preguntaEnt('q14').modelo.es`), /no tengo experiencia laboral/);
});

test('una pregunta está lista con respuesta suficiente y la autoevaluación completa', () => {
  const r = lab();
  assert.equal(r(`entLista(preguntaEnt('q1'))`), false);
  r(`entEstado().resp.q1 = 'Corta'; entEstado().chk.q1 = { 0: true, 1: true, 2: true }`);
  assert.equal(r(`entLista(preguntaEnt('q1'))`), false, 'respuesta demasiado corta');
  r(`entEstado().resp.q1 = 'x'.repeat(MIN_RESP); entEstado().chk.q1 = { 0: true, 1: true }`);
  assert.equal(r(`entLista(preguntaEnt('q1'))`), false, 'falta un punto de la autoevaluación');
  r(`entEstado().chk.q1[2] = true`);
  assert.equal(r(`entLista(preguntaEnt('q1'))`), true);
  assert.equal(r('entListas()'), 1); assert.equal(r('entrevistaHecha()'), false);
  r(`for (const q of ENTREVISTA) { entEstado().resp[q.id] = 'x'.repeat(MIN_RESP); entEstado().chk[q.id] = { 0: true, 1: true, 2: true }; }`);
  assert.equal(r('entrevistaHecha()'), true);
});

test('simulacro: 5 preguntas distintas, avanza, termina y el reloj baja desde 2:00', () => {
  const r = lab();
  r('iniciarSim(5)');
  const ids = r('entEstado().sim.ids'); assert.equal(ids.length, 5); assert.equal(new Set(ids).size, 5);
  assert.equal(r('restanteSim(entEstado().sim.t0)'), 120);
  assert.equal(r('restanteSim(entEstado().sim.t0 + 61000)'), 59);
  assert.equal(r('restanteSim(entEstado().sim.t0 + 500000)'), 0, 'nunca baja de cero');
  for (let i = 0; i < 4; i++) r('sigSim()');
  assert.equal(r('entEstado().sim.i'), 4); assert.equal(r('entEstado().sim.fin'), false);
  r('sigSim()'); assert.equal(r('entEstado().sim.fin'), true);
  r('salirSim()'); assert.equal(r('entEstado().sim'), null);
});

test('las preguntas de ISO/IEC 27001 enlazan con la tarea de la segunda semana donde se practican', () => {
  const r = lab();
  assert.equal(r(`ENTREVISTA.filter(q => q.cat === 'iso').length`), 3);
  assert.deepEqual(r(`ENTREVISTA.filter(q => q.tarea).map(q => q.id)`), ['q16', 'q17', 'q18', 'q19']);
  assert.ok(r(`ENTREVISTA.filter(q => q.tarea).every(q => { const t = tareaSemana(q.tarea); return t && semDe(t).id === q.practica; })`), 'cada enlace apunta a una tarea que existe, en la semana que dice');
  assert.equal(r(`ENTREVISTA.filter(q => q.star).length`), 5);
});

test('ningún texto de la app escribe a mano cuántas preguntas hay: el número sale de los datos', () => {
  for (const f of fs.readdirSync(path.join(__dirname, '..', 'src', 'app'))) {
    const src = fs.readFileSync(path.join(__dirname, '..', 'src', 'app', f), 'utf8');
    assert.doesNotMatch(src, /[Qq]uince preguntas|[Ff]ifteen (real )?questions|'1[0-9] (preguntas|real questions)/, f);
  }
});
