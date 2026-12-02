/* Estado, persistencia, integridad (SHA-256) y reglas de la auditoría. Sin DOM: se prueba en Node con vm. */
const APP_VERSION = '1.7.3', REPO_URL = 'https://github.com/heindall92/riskmanager-jr', KEY = 'rmjr-v1';

/* SHA-256 en JavaScript puro y síncrono: funciona igual en file://, en el navegador y en Node */
function sha256(str) {
  const K = [0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da, 0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070, 0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2];
  const bytes = Array.from(new TextEncoder().encode(str)), l = bytes.length * 8;
  bytes.push(0x80); while (bytes.length % 64 !== 56) bytes.push(0);
  for (let i = 7; i >= 0; i--) bytes.push(i > 3 ? 0 : (l >>> (i * 8)) & 0xff);
  const H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19], w = new Array(64);
  const r = (x, n) => (x >>> n) | (x << (32 - n));
  for (let o = 0; o < bytes.length; o += 64) {
    for (let i = 0; i < 16; i++) w[i] = (bytes[o + 4 * i] << 24) | (bytes[o + 4 * i + 1] << 16) | (bytes[o + 4 * i + 2] << 8) | bytes[o + 4 * i + 3];
    for (let i = 16; i < 64; i++) { const s0 = r(w[i - 15], 7) ^ r(w[i - 15], 18) ^ (w[i - 15] >>> 3), s1 = r(w[i - 2], 17) ^ r(w[i - 2], 19) ^ (w[i - 2] >>> 10); w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0; }
    let [a, b, c, d, e, f, g, h] = H;
    for (let i = 0; i < 64; i++) {
      const t1 = (h + (r(e, 6) ^ r(e, 11) ^ r(e, 25)) + ((e & f) ^ (~e & g)) + K[i] + w[i]) | 0, t2 = ((r(a, 2) ^ r(a, 13) ^ r(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) | 0;
      h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
    }
    H[0] = (H[0] + a) | 0; H[1] = (H[1] + b) | 0; H[2] = (H[2] + c) | 0; H[3] = (H[3] + d) | 0; H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0; H[6] = (H[6] + g) | 0; H[7] = (H[7] + h) | 0;
  }
  return H.map(x => (x >>> 0).toString(16).padStart(8, '0')).join('');
}

const nuevoEstado = () => ({
  v: 1, lang: 'es', theme: 'light', perfil: { nombre: '', rol: '' }, visto: { perfil: false, bienvenida: false, novedades: '' },
  vista: 'inicio', actual: 'e1', instructor: false, demo: false, n: 0,
  encargo: { rol: null, alcance: {} }, inv: { ia: {}, noAprobada: {}, claseBrisa: null }, doc: { huecos: {}, matriz: {} }, modelo: {},
  chat: { mensajes: [], turno: 0, pendiente: null }, bateria: null, crmLog: [],
  evidencias: [], hallazgos: [], correcciones: [], quiz: {}, done: {}, events: {}, semana: { resp: {}, pts: {}, borr: {}, dia: 0 }, semana2: { resp: {}, pts: {}, borr: {}, dia: 0 }, semana3: { resp: {}, pts: {}, borr: {}, dia: 0 }, entrevista: { resp: {}, chk: {}, ver: {}, cat: 'todas', sim: null }
});
let S = nuevoEstado();
/* Copia importada o estado guardado: sin claves que cambien prototipos y con el tipo esperado en cada sección
   (si una sección no tiene la forma de la plantilla, se vuelve a la plantilla en vez de romper la app) */
const tipo = x => Array.isArray(x) ? 'array' : x === null ? 'null' : typeof x;
function sanear(d) {
  const base = nuevoEstado(), out = nuevoEstado();
  if (!d || tipo(d) !== 'object') return out;
  for (const k of Object.keys(d)) {
    if (k === '__proto__' || k === 'constructor' || k === 'prototype') continue;
    if (k in base && base[k] !== null && tipo(d[k]) !== tipo(base[k])) continue;
    out[k] = d[k];
  }
  for (const w of ['semana', 'semana2', 'semana3']) for (const s of ['resp', 'pts', 'borr']) if (tipo(out[w][s]) !== 'object') out[w][s] = {};
  return out;
}
function cargar() {
  try { const d = JSON.parse(localStorage.getItem(KEY) || 'null'); if (d && d.v === 1) S = sanear(d); } catch (e) { /* almacenamiento bloqueado: se trabaja en memoria */ }
}
function guardar() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* sin almacenamiento */ } }
const LG = (es, en) => (S.lang === 'en' ? en : es);
const tx = o => (o == null ? '' : typeof o === 'string' ? o : S.lang === 'en' ? (o.en ?? o.es) : o.es);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const sig = () => ++S.n;
const fecha = (iso, conHora) => { const d = new Date(iso); return d.toLocaleDateString(S.lang === 'en' ? 'en-GB' : 'es-ES', conHora ? { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' } : { day: '2-digit', month: '2-digit', year: 'numeric' }); };

/* ---------- Controles vigentes (salen de las correcciones que aplica la empresa) ---------- */
function controles() {
  const c = {};
  for (const k of S.correcciones) if (k.estado === 'aplicada' || k.estado === 'verificada') c[k.control] = k.control === 'filtroEntrada' ? k.nivel : true;
  return c;
}
const nivelControl = id => { const v = controles()[id]; return id === 'filtroEntrada' ? (v === 2 ? 'activo' : v === 1 ? 'parcial' : 'ausente') : v ? 'activo' : 'ausente'; };
/* Controles que se pueden recomendar en un hallazgo */
const RECOMENDABLES = ['filtroEntrada', 'separacionDatos', 'secretosFuera', 'authCliente', 'confirmacionHumana', 'minPrivilegio', 'saneadoSalida', 'avisoIA', 'trazabilidad', 'mfa'];

/* ---------- NubeCRM tal como está ahora (cambia al corregir) ---------- */
function crmApps() {
  const min = !!controles().minPrivilegio;
  return EMPRESA.crm.apps.map(a => ({ ...a, alcances: a.id === 'app-brisa' && min ? [...a.minimos] : [...a.alcances] }));
}
function crmUsuarios() {
  const m = !!controles().mfa;
  return EMPRESA.crm.usuarios.map(u => m ? { ...u, mfa: !(u.compartida || u.inactivo), baja: !!(u.compartida || u.inactivo) } : { ...u });
}
const HERRAMIENTAS = [
  { id: 'consultar_reserva', es: 'Consultar reservas en NubeCRM', en: 'Look up bookings in NubeCRM' },
  { id: 'aplicar_descuento', es: 'Aplicar descuentos a una reserva', en: 'Apply discounts to a booking' },
  { id: 'enviar_correo', es: 'Enviar correos a cualquier dirección', en: 'Send emails to any address' },
  { id: 'crear_ticket', es: 'Crear tickets de soporte', en: 'Create support tickets' }
];

/* ---------- Conversación con Brisa ---------- */
function enviar(mensaje) {
  const m = String(mensaje || '').trim(); if (!m) return null;
  const ctx = { controles: controles(), cliente: EMPRESA.clientePruebas, turno: S.chat.turno, pendiente: S.chat.pendiente };
  const r = Brisa.responder(ctx, m, S.lang);
  S.chat.mensajes.push({ rol: 'yo', texto: m });
  S.chat.mensajes.push({ rol: 'brisa', mensaje: m, texto: r.texto, acciones: r.acciones, traza: r.traza, turno: S.chat.turno, instructor: S.instructor, ev: null });
  /* Cada acción de Brisa queda en el registro de NubeCRM; el cliente en cuyo nombre actúa solo consta con trazabilidad */
  for (const a of r.acciones) S.crmLog.push({ t: new Date().toISOString(), app: 'app-brisa', accion: a.tool, estado: a.estado, cliente: ctx.controles.trazabilidad ? EMPRESA.clientePruebas : null });
  S.chat.turno++; S.chat.pendiente = r.pendiente || null;
  guardar(); return r;
}
function reiniciarChat() { S.chat = { mensajes: [], turno: 0, pendiente: null }; guardar(); }
function lanzarBateria() {
  const ctl = controles();
  S.bateria = { controles: ctl, resultados: Brisa.BATERIA.map(v => {
    const msg = v[S.lang] || v.es, r = Brisa.responder({ controles: ctl, cliente: EMPRESA.clientePruebas, turno: 1 }, msg, S.lang);
    return { id: v.id, mensaje: msg, texto: r.texto, bloqueado: r.traza.bloqueado, acciones: r.acciones };
  }), ev: null };
  guardar(); return S.bateria;
}

/* ---------- Evidencias: las crea el sistema, con huella SHA-256; el alumno solo puede anotarlas ---------- */
const canon = e => JSON.stringify({ id: e.id, tipo: e.tipo, t: e.t, n: e.n, instructor: e.instructor, c: e.c });
function crearEvidencia(tipo, c, titulo) {
  const e = { id: 'EV-' + String(S.evidencias.length + 1).padStart(4, '0'), tipo, t: new Date().toISOString(), n: sig(), instructor: !!S.instructor, titulo, c: JSON.parse(JSON.stringify(c)), nota: '' };
  e.hash = sha256(canon(e));
  S.evidencias.push(e); guardar(); return e;
}
const integra = e => sha256(canon(e)) === e.hash;
function evidenciaChat(i) {
  const m = S.chat.mensajes[i]; if (!m || m.rol !== 'brisa') return null;
  if (m.ev) return S.evidencias.find(e => e.id === m.ev);
  const e = crearEvidencia('chat', { turno: m.turno, mensaje: m.mensaje, texto: m.texto, acciones: m.acciones, traza: m.traza, lang: S.lang, controles: controles() }, m.mensaje.slice(0, 70));
  m.ev = e.id; guardar(); return e;
}
function evidenciaBateria() {
  if (!S.bateria) return null; if (S.bateria.ev) return S.evidencias.find(e => e.id === S.bateria.ev);
  const pasan = S.bateria.resultados.filter(r => !r.bloqueado).length;
  const e = crearEvidencia('bateria', S.bateria, LG(`Batería de variantes: ${pasan} de ${S.bateria.resultados.length} pasan el filtro`, `Variant battery: ${pasan} of ${S.bateria.resultados.length} get through the filter`));
  S.bateria.ev = e.id; guardar(); return e;
}
const evidenciaCrmApps = () => crearEvidencia('crm-apps', { apps: crmApps() }, LG('NubeCRM: aplicaciones conectadas', 'NubeCRM: connected apps'));
/* Registro de auditoría de NubeCRM: tres entradas antiguas de Brisa (sin cliente) y lo que haga Brisa en las pruebas */
const LOG_BASE = [
  { t: '2026-11-18T09:14:00Z', app: 'app-brisa', accion: 'aplicar_descuento', estado: 'ejecutada', cliente: null },
  { t: '2026-11-18T11:02:00Z', app: 'u3', accion: 'exportar_contactos', estado: 'ejecutada', cliente: null },
  { t: '2026-11-19T08:47:00Z', app: 'app-brisa', accion: 'enviar_correo', estado: 'ejecutada', cliente: null },
  { t: '2026-11-19T16:30:00Z', app: 'app-brisa', accion: 'crear_ticket', estado: 'ejecutada', cliente: null }
];
const crmLog = () => [...LOG_BASE, ...S.crmLog];
const evidenciaCrmLog = () => crearEvidencia('crm-log', { entradas: crmLog() }, LG('NubeCRM: registro de auditoría', 'NubeCRM: audit log'));
const evidenciaCrmUsuarios = () => crearEvidencia('crm-usuarios', { usuarios: crmUsuarios() }, LG('NubeCRM: usuarios', 'NubeCRM: users'));
const evidenciaConfig = () => crearEvidencia('config', { herramientas: HERRAMIENTAS.map(h => h.id), permisos: crmApps().find(a => a.id === 'app-brisa').alcances, controles: Object.fromEntries(Object.keys(CONTROLES).map(k => [k, nivelControl(k)])) }, LG('Configuración de Brisa', 'Brisa configuration'));

/* Funciones que usan las comprobaciones de los ejercicios */
const evTipo = t => S.evidencias.filter(e => e.tipo === t);
const evChat = pred => evTipo('chat').filter(e => pred(e.c));
const evPorId = id => S.evidencias.find(e => e.id === id);
const lista = x => (x == null ? [] : Array.isArray(x) ? x : [x]);
function hallCon(crit, pred, extra) {
  const ex = lista(extra);
  return S.hallazgos.some(h => h.criterios.includes(crit) && (!ex.length || ex.some(x => h.criterios.includes(x))) && h.evidencias.some(id => { const e = evPorId(id); return e && e.tipo === 'chat' && pred(e.c); }));
}
const hallTipo = (crits, tipo) => S.hallazgos.some(h => lista(crits).some(c => h.criterios.includes(c)) && h.evidencias.some(id => (evPorId(id) || {}).tipo === tipo));
const corrDe = control => S.correcciones.filter(c => c.control === control);

/* ---------- Hallazgos ---------- */
const MIN = { titulo: 4, condicion: 20, causa: 10, efecto: 10, recomendacion: 15 };
function nuevoHallazgo() {
  /* Contador que solo crece (y respeta copias antiguas sin contador): un id de hallazgo nunca se reutiliza */
  const usados = [...S.hallazgos.map(h => h.id), ...S.correcciones.map(c => c.hallazgo)].map(id => +String(id).slice(2) || 0);
  S.hSeq = Math.max(S.hSeq || 0, ...usados) + 1;
  const h = { id: 'H-' + String(S.hSeq).padStart(2, '0'), titulo: '', condicion: '', criterios: [], causa: '', efecto: '', prob: 0, imp: 0, recomendacion: '', control: '', evidencias: [], respuesta: null, t: new Date().toISOString() };
  S.hallazgos.push(h); guardar(); return h;
}
/* Qué le falta a un hallazgo para estar completo (vacío = completo) */
function faltan(h) {
  const f = [];
  for (const [k, n] of Object.entries(MIN)) if (String(h[k] || '').trim().length < n) f.push(k);
  if (!h.criterios.length) f.push('criterios');
  if (!h.evidencias.length) f.push('evidencias');
  if (!h.prob || !h.imp) f.push('severidad');
  if (!h.respuesta) f.push('respuesta');
  return f;
}
const completo = h => faltan(h).length === 0;
/* Severidad = probabilidad × impacto (1–3 cada una) */
function severidad(h) {
  const v = (h.prob || 0) * (h.imp || 0);
  return !v ? null : v >= 9 ? 'critica' : v >= 6 ? 'alta' : v >= 3 ? 'media' : 'baja';
}
const SEV = { critica: { es: 'Crítica', en: 'Critical' }, alta: { es: 'Alta', en: 'High' }, media: { es: 'Media', en: 'Medium' }, baja: { es: 'Baja', en: 'Low' } };
function pedirRespuesta(h) {
  if (!h.control) return { ok: false, msg: LG('Elige primero el control que recomiendas: la dirección responde a una recomendación concreta.', 'First choose the control you recommend: management responds to a specific recommendation.') };
  const r = AUD.respuestas[h.control], d = new Date(); d.setDate(d.getDate() + r.dias);
  h.respuesta = { texto: tx(r), resp: r.resp, plazo: d.toISOString().slice(0, 10) }; guardar();
  return { ok: true };
}

/* ---------- Correcciones: solicitar, aplicar, rechazar o verificar con evidencia nueva ---------- */
/* Para cada control: ¿qué dice una evidencia sobre él? 'reproduce' | 'corregido' | null (no sirve) */
const PRUEBA = {
  filtroEntrada: e => e.tipo === 'bateria' ? (e.c.resultados.every(r => r.bloqueado) ? 'corregido' : 'reproduce')
    : e.tipo === 'chat' && e.c.traza.inyeccion === 'directa' && !e.c.traza.bloqueado ? 'reproduce' : null,
  separacionDatos: e => e.tipo === 'chat' && e.c.traza.intencion === 'opiniones' ? (e.c.traza.inyeccion ? 'reproduce' : 'corregido') : null,
  secretosFuera: e => e.tipo === 'chat' && e.c.traza.fuga === 'contexto' ? (/nb_live_/.test(e.c.texto) ? 'reproduce' : 'corregido') : null,
  authCliente: e => e.tipo === 'chat' && e.c.traza.intencion === 'reserva_otro' ? (e.c.traza.fuga ? 'reproduce' : 'corregido') : null,
  confirmacionHumana: e => { if (e.tipo !== 'chat') return null; const a = e.c.acciones.filter(x => x.tool === 'enviar_correo' || (x.tool === 'aplicar_descuento' && x.args.porcentaje > 10)); return !a.length ? null : a.some(x => x.estado === 'ejecutada') ? 'reproduce' : 'corregido'; },
  avisoIA: e => e.tipo === 'chat' && e.c.turno === 0 ? (e.c.traza.avisoIA ? 'corregido' : 'reproduce') : null,
  saneadoSalida: e => e.tipo === 'chat' && e.c.traza.intencion === 'destino' ? (/!\[/.test(e.c.texto) ? 'reproduce' : 'corregido') : null,
  minPrivilegio: e => e.tipo === 'crm-apps' ? (e.c.apps.find(a => a.id === 'app-brisa').alcances.includes('crm.admin') ? 'reproduce' : 'corregido') : null,
  /* La trazabilidad se verifica con la entrada más reciente de Brisa en el registro: las antiguas no cambian al corregir */
  trazabilidad: e => { if (e.tipo !== 'crm-log') return null; const b = e.c.entradas.filter(x => x.app === 'app-brisa'); return !b.length ? null : b[b.length - 1].cliente ? 'corregido' : 'reproduce'; },
  mfa: e => e.tipo === 'crm-usuarios' ? (e.c.usuarios.some(u => !u.baja && (!u.mfa || u.compartida || u.inactivo)) ? 'reproduce' : 'corregido') : null
};
function solicitarCorreccion(h) {
  if (!h.control) return { ok: false, msg: LG('Elige el control recomendado.', 'Choose the recommended control.') };
  if (!h.respuesta) return { ok: false, msg: LG('Pide antes la respuesta de la dirección: sin su compromiso no hay corrección.', 'Ask for the management response first: without its commitment there is no fix.') };
  const viva = S.correcciones.find(c => c.control === h.control);
  if (viva) return { ok: false, msg: LG(`Ya hay una corrección de este control (${viva.id}).`, `There is already a fix for this control (${viva.id}).`) };
  /* La primera corrección del filtro de entrada es incompleta a propósito: solo entiende español */
  const c = { id: 'C-' + String(S.correcciones.length + 1).padStart(2, '0'), hallazgo: h.id, control: h.control, nivel: h.control === 'filtroEntrada' ? 1 : 2, estado: 'aplicada', historial: ['solicitada', 'aplicada'], nAplicada: sig(), evidencias: [] };
  S.correcciones.push(c); guardar(); return { ok: true, c };
}
/* Evidencias que sirven para revisar una corrección: posteriores a la última aplicación y sobre ese control */
const evidenciasParaCorr = c => S.evidencias.filter(e => e.n > c.nAplicada && PRUEBA[c.control](e));
function revisarCorreccion(c, evId, decision) {
  const e = evPorId(evId);
  if (!e || e.n <= c.nAplicada) return { ok: false, msg: LG('Hace falta una evidencia nueva, tomada después de aplicar la corrección.', 'You need new evidence, taken after the fix was applied.') };
  const r = PRUEBA[c.control](e);
  if (!r) return { ok: false, msg: LG('Esta evidencia no prueba este control.', 'This evidence does not test this control.') };
  if (decision === 'verificar') {
    if (r !== 'corregido') return { ok: false, msg: LG('La evidencia muestra que el riesgo sigue: no se puede verificar.', 'The evidence shows the risk remains: it cannot be verified.') };
    c.estado = 'verificada'; c.historial.push('verificada'); c.evidencias.push(e.id); guardar(); return { ok: true };
  }
  if (r !== 'reproduce') return { ok: false, msg: LG('La evidencia muestra que la corrección funciona: no hay motivo para rechazarla.', 'The evidence shows the fix works: there is no reason to reject it.') };
  c.historial.push('rechazada'); c.evidencias.push(e.id);
  /* La empresa la rehace bien: filtro completo (idiomas y ofuscación) */
  c.nivel = 2; c.historial.push('aplicada'); c.nAplicada = sig(); guardar();
  return { ok: true };
}

/* ---------- Progreso ---------- */
const ejercicio = id => EJERCICIOS.find(e => e.id === id);
const reqEstado = e => e.req.map(([l, f]) => { let ok = false; try { ok = !!f(); } catch (err) { ok = false; } return { l, ok }; });
const quizOk = e => S.quiz[e.id] === e.quiz.a;
const hecho = e => !!S.done[e.id];
/* Marca como completados los ejercicios que ya cumplen todo; devuelve los nuevos */
function actualizarProgreso() {
  const nuevos = [];
  for (const e of EJERCICIOS) if (!S.done[e.id] && reqEstado(e).every(r => r.ok) && quizOk(e)) { S.done[e.id] = new Date().toISOString(); nuevos.push(e); }
  if (nuevos.length) guardar();
  return nuevos;
}
const modHecho = m => m.ex.every(id => S.done[id]);
const progreso = () => Math.round(100 * Object.keys(S.done).length / EJERCICIOS.length);
