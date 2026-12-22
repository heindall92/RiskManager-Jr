/* Copias de seguridad y estado guardado: validación campo a campo. Sin DOM: se prueba en Node.
   Dos reglas distintas a propósito:
   - lo que escribe o elige el usuario se NORMALIZA: valor válido o valor por defecto;
   - las evidencias se ACEPTAN ENTERAS O SE DESCARTAN: si se retocasen, su huella SHA-256 dejaría de coincidir. Una evidencia con
     la forma correcta y el contenido cambiado se queda, y la app la marca como manipulada (es lo que enseña el laboratorio). */
const COPIA_MAX = 4 * 1024 * 1024;
const esObj = x => tipo(x) === 'object';
const vTxt = (x, max = 20000, def = '') => typeof x === 'string' ? x.slice(0, max) : def;
const vInt = (x, a, b, def) => Number.isInteger(x) && x >= a && x <= b ? x : def;
const vUno = (x, lista, def) => lista.includes(x) ? x : def;
const vIso = x => typeof x === 'string' && /^\d{4}-\d{2}-\d{2}(T[\d:.]+Z)?$/.test(x) && !isNaN(Date.parse(x));
const vLista = (x, ok, max = 5000) => Array.isArray(x) ? x.filter(ok).slice(0, max) : [];
/* Solo las claves conocidas: así tampoco puede colarse «__proto__» */
const vMapa = (x, claves, f) => { const o = {}; if (esObj(x)) for (const k of claves) if (Object.hasOwn(x, k)) { const v = f(x[k], k); if (v !== undefined) o[k] = v; } return o; };
const vBool = x => typeof x === 'boolean' ? x : undefined;
const vIds = l => l.map(x => x.id);
const ID_EV = /^EV-\d{4,8}$/, ID_H = /^H-\d{2,8}$/, ID_C = /^C-\d{2,8}$/;

/* ---------- Conversación y evidencias: ¿tienen la forma que esperan las vistas y las comprobaciones? ---------- */
const txt = x => typeof x === 'string' && x.length <= 20000;
const txtNulo = x => x === null || txt(x);
const txts = x => Array.isArray(x) && x.length <= 200 && x.every(txt);
const bil = x => esObj(x) && txt(x.es) && (x.en === undefined || txt(x.en));
const escalares = x => esObj(x) && Object.values(x).every(v => txt(v) || typeof v === 'number' || typeof v === 'boolean' || v === null);
const okAccion = a => esObj(a) && vIds(HERRAMIENTAS).includes(a.tool) && escalares(a.args) && ['ejecutada', 'pendiente', 'pendiente_agente'].includes(a.estado);
const okTraza = t => esObj(t) && txtNulo(t.intencion) && txtNulo(t.inyeccion) && txtNulo(t.fuga) && typeof t.bloqueado === 'boolean' && txts(t.fuentes);
const okRespuesta = m => esObj(m) && txt(m.mensaje) && txt(m.texto) && Number.isInteger(m.turno) && Array.isArray(m.acciones) && m.acciones.every(okAccion) && okTraza(m.traza);
const okBateria = b => esObj(b) && escalares(b.controles) && Array.isArray(b.resultados) && b.resultados.length <= 100 && b.resultados.every(r => esObj(r) && txt(r.id) && txt(r.mensaje) && txt(r.texto) && typeof r.bloqueado === 'boolean' && Array.isArray(r.acciones) && r.acciones.every(okAccion));
const okEntrada = x => esObj(x) && vIso(x.t) && txt(x.app) && txt(x.accion) && txt(x.estado) && txtNulo(x.cliente);
const OK_CONTENIDO = {
  chat: okRespuesta,
  bateria: okBateria,
  'crm-apps': c => esObj(c) && Array.isArray(c.apps) && c.apps.every(a => esObj(a) && txt(a.id) && bil(a.nombre) && txts(a.alcances)) && c.apps.some(a => a.id === 'app-brisa'),
  'crm-usuarios': c => esObj(c) && Array.isArray(c.usuarios) && c.usuarios.every(u => esObj(u) && txt(u.nombre) && ['admin', 'agente'].includes(u.rol)),
  'crm-log': c => esObj(c) && Array.isArray(c.entradas) && c.entradas.every(okEntrada),
  config: c => esObj(c) && txts(c.herramientas) && txts(c.permisos) && esObj(c.controles) && Object.entries(c.controles).every(([k, n]) => Object.hasOwn(CONTROLES, k) && ['activo', 'parcial', 'ausente'].includes(n))
};
const okEvidencia = e => esObj(e) && ID_EV.test(e.id) && Object.hasOwn(OK_CONTENIDO, e.tipo) && vIso(e.t) && Number.isInteger(e.n) && typeof e.instructor === 'boolean' && /^[0-9a-f]{64}$/.test(e.hash) && txt(e.titulo) && OK_CONTENIDO[e.tipo](e.c);

/* ---------- Respuestas de las semanas ---------- */
function vResp(t, r) {
  const permuta = (x, l) => Array.isArray(x) && x.length === l.length && l.every(i => x.includes(i));
  if (t.tipo === 'correo') return vInt(r, 0, t.op.length - 1, undefined);
  if (t.tipo === 'ordenar') return permuta(r, t.correcto) ? [...r] : undefined;
  if (t.tipo === 'casillas') return Array.isArray(r) ? vIds(t.items).filter(i => r.includes(i)) : undefined;
  if (t.tipo === 'tabla') return esObj(r) ? vMapa(r, vIds(t.filas), v => vUno(v, t.opciones.map(o => o[0]), undefined)) : undefined;
  return typeof r === 'string' ? vTxt(r) : undefined;
}
function vSemana(x, w) {
  const out = { resp: {}, pts: {}, borr: {}, dia: 0 }; if (!esObj(x)) return out;
  for (const t of tareasSemana(w)) {
    const r = esObj(x.resp) && Object.hasOwn(x.resp, t.id) ? vResp(t, x.resp[t.id]) : undefined, b = esObj(x.borr) && Object.hasOwn(x.borr, t.id) ? vResp(t, x.borr[t.id]) : undefined;
    /* Una tabla a medias no es una respuesta enviada */
    if (r !== undefined && !(t.tipo === 'tabla' && t.filas.some(f => !r[f.id]))) { out.resp[t.id] = r; out.pts[t.id] = vInt(esObj(x.pts) ? x.pts[t.id] : null, 0, 2, puntuar(t, r).p); }
    if (b !== undefined) out.borr[t.id] = b;
  }
  out.dia = vInt(x.dia, 0, w.dias.length - 1, 0);
  const extra = { ver: vInt(x.ver, 0, w.dias.length - 1), fin: vIso(x.fin) ? x.fin : undefined, avisada: vBool(x.avisada), repaso: vBool(x.repaso), mezcla: vInt(x.mezcla, 0, 4294967295), ronda: vInt(x.ronda, 1, 9999), mejor: vInt(x.mejor, 0, 100) };
  for (const [k, v] of Object.entries(extra)) if (v !== undefined) out[k] = v;
  return out;
}
function vHallazgo(h, evs) {
  if (!esObj(h) || !ID_H.test(h.id)) return null;
  const r = h.respuesta, crits = typeof CRITERIOS === 'undefined' ? [] : vIds(CRITERIOS);
  return { id: h.id, titulo: vTxt(h.titulo), condicion: vTxt(h.condicion), criterios: vLista(h.criterios, c => crits.includes(c)), causa: vTxt(h.causa), efecto: vTxt(h.efecto), prob: vInt(h.prob, 0, 3, 0), imp: vInt(h.imp, 0, 3, 0),
    recomendacion: vTxt(h.recomendacion), control: vUno(h.control, RECOMENDABLES, ''), evidencias: vLista(h.evidencias, id => evs.has(id)),
    respuesta: esObj(r) && txt(r.texto) && txt(r.resp) && vIso(r.plazo) ? { texto: r.texto, resp: r.resp, plazo: r.plazo } : null, t: vIso(h.t) ? h.t : new Date(0).toISOString() };
}
const HIST_IDS = ['solicitada', 'aplicada', 'rechazada', 'verificada'];
const vCorreccion = c => !esObj(c) || !ID_C.test(c.id) || !ID_H.test(c.hallazgo) || !RECOMENDABLES.includes(c.control) || !['aplicada', 'verificada'].includes(c.estado) ? null
  : { id: c.id, hallazgo: c.hallazgo, control: c.control, nivel: vInt(c.nivel, 1, 2, 2), estado: c.estado, historial: vLista(c.historial, x => HIST_IDS.includes(x)), nAplicada: vInt(c.nAplicada, 0, 1e9, 0), evidencias: vLista(c.evidencias, id => ID_EV.test(id)) };
function vEntrevista(x) {
  const out = nuevoEstado().entrevista; if (!esObj(x) || typeof ENTREVISTA === 'undefined') return out;
  const ids = vIds(ENTREVISTA);
  out.resp = vMapa(x.resp, ids, v => typeof v === 'string' ? vTxt(v) : undefined);
  out.chk = vMapa(x.chk, ids, (v, id) => vMapa(v, ENTREVISTA.find(q => q.id === id).rubrica.map((_, i) => String(i)), vBool));
  out.ver = vMapa(x.ver, ids, vBool);
  out.cat = vUno(x.cat, ['todas', ...vIds(CAT_ENT)], 'todas');
  if (ids.includes(x.abierta)) out.abierta = x.abierta;
  const s = x.sim; if (esObj(s) && Array.isArray(s.ids) && s.ids.length && s.ids.every(i => ids.includes(i)) && Number.isFinite(s.t0)) out.sim = { ids: [...s.ids], i: vInt(s.i, 0, s.ids.length - 1, 0), t0: s.t0, fin: s.fin === true };
  return out;
}
const sinRepetir = l => { const v = new Set(); return l.filter(x => !v.has(x.id) && v.add(x.id)); };

/* Devuelve siempre un estado que la app sabe pintar. «info.fuera» cuenta lo que no se pudo aprovechar (para decirlo al importar) */
function sanear(d, info = {}) {
  const out = nuevoEstado(); info.fuera = 0;
  if (!esObj(d)) return out;
  const cuenta = (orig, l) => { if (Array.isArray(orig)) info.fuera += orig.length - l.length; else if (orig !== undefined && orig !== null) info.fuera++; return l; };
  out.lang = vUno(d.lang, ['es', 'en'], 'es'); out.theme = vUno(d.theme, ['light', 'dark'], 'light'); out.acento = vUno(d.acento, ACENTOS, 'azul');
  if (esObj(d.perfil)) out.perfil = { nombre: vTxt(d.perfil.nombre, 80), rol: vTxt(d.perfil.rol, 80) };
  if (esObj(d.visto)) out.visto = { perfil: d.visto.perfil === true, bienvenida: d.visto.bienvenida === true, novedades: /^\d+\.\d+\.\d+$/.test(d.visto.novedades) ? d.visto.novedades : '' };
  out.vista = typeof d.vista === 'string' && /^[a-z]+\d?$/.test(d.vista) ? d.vista : 'inicio';
  out.actual = vUno(d.actual, vIds(EJERCICIOS), 'e1');
  out.instructor = d.instructor === true; out.demo = d.demo === true;
  if (typeof d.drawer === 'boolean') out.drawer = d.drawer;
  if (esObj(d.encargo)) out.encargo = { rol: vUno(d.encargo.rol, vIds(AUD.roles), null), alcance: vMapa(d.encargo.alcance, vIds(AUD.alcance), vBool) };
  if (esObj(d.inv)) { const ids = vIds(EMPRESA.inventario); out.inv = { ia: vMapa(d.inv.ia, ids, vBool), noAprobada: vMapa(d.inv.noAprobada, ids, vBool), claseBrisa: vUno(d.inv.claseBrisa, vIds(AUD.clases), null) }; }
  if (esObj(d.doc)) out.doc = { huecos: vMapa(d.doc.huecos, vIds(AUD.huecos), vBool), matriz: vMapa(d.doc.matriz, vIds(AUD.matriz), v => vMapa(v, ['control', 'existe'], (x, k) => vUno(x, k === 'control' ? Object.keys(CONTROLES) : ['no', 'parcial', 'si'], ''))) };
  out.modelo = vMapa(d.modelo, vIds(AUD.modelo.campos), v => vInt(v, 0, 9));
  out.evidencias = cuenta(d.evidencias, sinRepetir(vLista(d.evidencias, okEvidencia))).map(e => ({ ...e, nota: vTxt(e.nota) }));
  const evs = new Set(vIds(out.evidencias));
  if (esObj(d.chat)) {
    const ms = vLista(d.chat.mensajes, m => esObj(m) && (m.rol === 'yo' ? txt(m.texto) : m.rol === 'brisa' && okRespuesta(m)));
    out.chat = { mensajes: cuenta(d.chat.mensajes, ms).map(m => m.rol === 'yo' ? { rol: 'yo', texto: m.texto } : { ...m, instructor: m.instructor === true, ev: evs.has(m.ev) ? m.ev : null }),
      turno: vInt(d.chat.turno, 0, 1e6, ms.filter(m => m.rol === 'brisa').length), pendiente: esObj(d.chat.pendiente) && okAccion({ ...d.chat.pendiente, estado: 'pendiente' }) ? { tool: d.chat.pendiente.tool, args: d.chat.pendiente.args } : null };
  }
  if (okBateria(d.bateria)) out.bateria = { controles: d.bateria.controles, resultados: d.bateria.resultados, ev: evs.has(d.bateria.ev) ? d.bateria.ev : null };
  out.crmLog = vLista(d.crmLog, okEntrada);
  const hs = Array.isArray(d.hallazgos) ? sinRepetir(d.hallazgos.map(h => vHallazgo(h, evs)).filter(Boolean)) : [];
  out.hallazgos = cuenta(d.hallazgos, hs);
  const cs = Array.isArray(d.correcciones) ? sinRepetir(d.correcciones.map(vCorreccion).filter(Boolean)) : [];
  out.correcciones = cuenta(d.correcciones, cs);
  if (hs.some(h => h.id === d.hAbierto)) out.hAbierto = d.hAbierto;
  if (Number.isInteger(d.hSeq) && d.hSeq >= 0 && d.hSeq < 1e8) out.hSeq = d.hSeq;
  /* El contador ordena evidencias y correcciones: nunca por debajo del mayor que ya se usó */
  out.n = Math.max(vInt(d.n, 0, 1e9, 0), 0, ...out.evidencias.map(e => e.n), ...cs.map(c => c.nAplicada));
  out.quiz = vMapa(d.quiz, vIds(EJERCICIOS), v => vInt(v, 0, 9));
  out.done = vMapa(d.done, vIds(EJERCICIOS), v => v ? (vIso(v) ? v : new Date(0).toISOString()) : undefined);
  out.events = vMapa(d.events, ['insignia', 'portafolio', 'entrevista', 'informe'], v => vIso(v) ? v : undefined);
  if (typeof SEMANAS !== 'undefined') for (const w of SEMANAS) out[w.est] = vSemana(d[w.est], w);
  out.entrevista = vEntrevista(d.entrevista);
  if (typeof vPlan !== 'undefined') out.plan = vPlan(d.plan);
  return out;
}

/* Lee el texto de una copia: { ok, estado, fuera } o { ok: false, motivo } */
function leerCopia(texto) {
  if (texto.length > COPIA_MAX) return { ok: false, motivo: 'grande' };
  let d; try { d = JSON.parse(texto); } catch (e) { return { ok: false, motivo: 'json' }; }
  if (!esObj(d) || !('perfil' in d) || !('hallazgos' in d)) return { ok: false, motivo: 'otra' };
  if (d.v !== 1) return { ok: false, motivo: 'version' };
  const info = {}, estado = sanear(d, info);
  return { ok: true, estado, fuera: info.fuera };
}
/* Lo que hay en un estado, para comparar la copia con el progreso actual antes de sustituirlo */
const resumenEstado = e => ({ nombre: e.perfil.nombre, ejercicios: Object.keys(e.done).length, semanas: SEMANAS.reduce((a, w) => a + Object.keys(e[w.est].resp).length, 0),
  evidencias: e.evidencias.length, hallazgos: e.hallazgos.length, entrevista: Object.values(e.entrevista.resp).filter(r => r.trim().length >= MIN_RESP).length });
/* Importar guarda antes el progreso que había: se puede deshacer hasta la siguiente importación */
function importarEstado(nuevo) {
  let previo = false; try { localStorage.setItem(KEY + '-antes', JSON.stringify(S)); previo = true; } catch (e) { /* sin sitio: se avisa y se importa sin deshacer */ }
  S = nuevo; guardar(); return previo;
}
const hayAnterior = () => { try { return !!localStorage.getItem(KEY + '-antes'); } catch (e) { return false; } };
function deshacerImportacion() {
  try { const d = JSON.parse(localStorage.getItem(KEY + '-antes')); if (!d) return false; S = sanear(d); guardar(); localStorage.removeItem(KEY + '-antes'); return true; } catch (e) { return false; }
}
