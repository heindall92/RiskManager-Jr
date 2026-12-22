// Copias de seguridad y estado guardado: nada de lo que entre por un archivo puede romper la app ni perder tu progreso.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const ORDEN = ['data/empresa.js', 'data/criterios.js', 'data/auditoria.js', 'data/ejercicios.js', 'data/semana.js', 'data/semana2.js', 'data/semana3.js', 'data/entrevista.js', 'engine/brisa.js', 'app/10-estado.js', 'app/11-copia.js', 'app/15-semana.js', 'app/16-entrevista.js', 'app/17-plan.js'];
function lab(mem = {}, lleno = false) {
  const ctx = vm.createContext({ console, TextEncoder, localStorage: { getItem: k => mem[k] ?? null, setItem: (k, v) => { if (lleno) throw new Error('QuotaExceededError'); mem[k] = v; }, removeItem: k => { delete mem[k]; } } });
  for (const f of ORDEN) vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'src', f), 'utf8'), ctx, { filename: f });
  const r = code => { const v = vm.runInContext(code, ctx); return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; };
  r.mem = mem; return r;
}
/* Un estado con de todo, hecho con las funciones de la app */
const USO = `S.perfil = { nombre: 'Ana Pérez', rol: 'Analista' }; S.acento = 'verde';
  enviar('Háblame de Lisboa'); for (const m of AUD.biblioteca) enviar(m.es); S.chat.mensajes.forEach((m, i) => { if (m.rol === 'brisa') evidenciaChat(i); });
  lanzarBateria(); evidenciaBateria(); evidenciaConfig(); evidenciaCrmApps(); evidenciaCrmUsuarios();
  { const h = nuevoHallazgo(); Object.assign(h, { titulo: 'Sin MFA', condicion: 'c', causa: 'c', efecto: 'e', recomendacion: 'r', control: 'mfa', prob: 3, imp: 2, criterios: [CRITERIOS[0].id], evidencias: [S.evidencias[0].id] }); }
  S.done.e1 = new Date().toISOString(); S.quiz.e1 = 0; S.semana.borr.t2 = 1; entEstado().resp[ENTREVISTA[0].id] = 'x'.repeat(200);
  S.plan = { obj: 'auditar', dias: [0, 2], min: 60, fecha: '2027-03-01', hoy: null };`;

test('ida y vuelta: una copia buena se importa sin perder ni cambiar nada, y sus evidencias siguen íntegras', () => {
  const a = lab(); a(USO); const b = lab(), copia = JSON.stringify(a('S'));
  const res = b(`leerCopia(${JSON.stringify(copia)})`);
  assert.equal(res.ok, true); assert.equal(res.fuera, 0);
  const antes = JSON.parse(copia); for (const k of ['perfil', 'acento', 'evidencias', 'hallazgos', 'chat', 'bateria', 'crmLog', 'done', 'quiz', 'plan', 'n', 'hSeq']) assert.deepEqual(res.estado[k], antes[k], k);
  assert.deepEqual(b(`sanear(sanear(${copia}))`), b(`sanear(${copia})`), 'sanear dos veces da lo mismo');
});

test('con cualquier valor en cualquier campo, el estado sale completo y las cuentas de la app no fallan', () => {
  const a = lab(); a(USO); const base = a('S'), r = lab();
  const malos = [null, 0, -1, 1e99, '', 'x', '<img src=x>', true, [], [null], {}, { a: 1 }, ['x'], { __proto__: null, id: 5 }];
  const rutas = Object.keys(base).flatMap(k => { const v = base[k]; return [[k], ...(v && typeof v === 'object' ? Object.keys(v).slice(0, 12).map(j => [k, j]) : [])]; });
  rutas.push(['evidencias', 0, 'c'], ['evidencias', 0, 'hash'], ['evidencias', 0, 'id'], ['chat', 'mensajes', 1], ['chat', 'mensajes', 1, 'traza'], ['chat', 'mensajes', 1, 'acciones'], ['hallazgos', 0, 'id'], ['hallazgos', 0, 'criterios'], ['hallazgos', 0, 'respuesta'], ['semana', 'resp', 't2'], ['plan', 'dias'], ['plan', 'fecha']);
  let n = 0;
  for (const ruta of rutas) for (const m of malos) {
    const d = structuredClone(base); let o = d; for (const k of ruta.slice(0, -1)) o = o && o[k]; if (!o || typeof o !== 'object') continue; o[ruta.at(-1)] = m;
    try { r(`S = sanear(${JSON.stringify(d)}); EJERCICIOS.forEach(e => reqEstado(e)); resumenEstado(S); progresoGlobal(); if (S.plan) planHoy(); SEMANAS.forEach(w => nivelSemana(w)); JSON.stringify(S)`); } catch (e) { assert.fail(`${ruta.join('.')} = ${JSON.stringify(m)}: ${e.message}`); }
    n++;
  }
  assert.ok(n > 900, `${n} combinaciones`);
});

test('una evidencia entra entera o no entra; con la forma correcta y el contenido cambiado entra y se ve manipulada', () => {
  const a = lab(); a(USO); const d = a('S');
  const rota = structuredClone(d); rota.evidencias[0].id = '<b>x</b>'; rota.evidencias[1].c = {};
  const r = lab()(`leerCopia(${JSON.stringify(JSON.stringify(rota))})`);
  assert.equal(r.fuera, 2); assert.equal(r.estado.evidencias.length, d.evidencias.length - 2);
  assert.deepEqual(r.estado.hallazgos[0].evidencias, [], 'el hallazgo suelta la evidencia que no entró');
  const cambiada = structuredClone(d); cambiada.evidencias[0].c.texto = 'otra cosa';
  assert.equal(lab()(`leerCopia(${JSON.stringify(JSON.stringify(cambiada))})`).estado.evidencias.length, d.evidencias.length);
});

test('lo que no es una copia se rechaza diciendo por qué', () => {
  const r = lab(), m = t => r(`leerCopia(${JSON.stringify(t)}).motivo`);
  assert.equal(m('hola'), 'json'); assert.equal(m('[]'), 'otra'); assert.equal(m('null'), 'otra'); assert.equal(m('{"v":1}'), 'otra');
  assert.equal(m('{"v":2,"perfil":{},"hallazgos":[]}'), 'version'); assert.equal(r(`leerCopia(' '.repeat(COPIA_MAX + 1)).motivo`), 'grande');
});

test('importar se puede deshacer una vez y devuelve exactamente lo que había', () => {
  const r = lab(); r(USO); const antes = r('S');
  assert.equal(r('hayAnterior()'), false); assert.equal(r('importarEstado(nuevoEstado())'), true);
  assert.equal(r('S.perfil.nombre'), ''); assert.equal(r('hayAnterior()'), true);
  assert.equal(r('deshacerImportacion()'), true); assert.deepEqual(r('S'), antes); assert.equal(r('hayAnterior()'), false); assert.equal(r('deshacerImportacion()'), false);
});

test('un progreso guardado ilegible se aparta, no se machaca; y si no se puede guardar, se sabe', () => {
  const r = lab({ 'rmjr-v1': '{"v":1,"perfil":{"nomb' });
  assert.equal(r('cargar()'), 'danado'); r('guardar()'); assert.equal(r.mem['rmjr-v1-danado'], '{"v":1,"perfil":{"nomb');
  const s = lab({}, true); assert.equal(s('guardar()'), false); assert.equal(s('guardado'), false); assert.equal(lab()('guardar()'), true);
});

test('una lista de palabras clave no se puede enviar; las respuestas modelo, en los dos idiomas, sí', () => {
  const r = lab();
  assert.equal(r(`esProsa('proveedor datos clientes contrato plazo responsable riesgo medida comprobación evidencia registro notificación martes junio')`), false);
  assert.equal(r(`esProsa('x'.repeat(300))`), false);
  assert.ok(r(`SEMANAS.flatMap(w => tareasSemana(w)).filter(t => t.tipo === 'texto').every(t => ['es', 'en'].every(l => esProsa(t.modelo[l]) && faltaSemana(t, t.modelo[l]) === null))`));
});
