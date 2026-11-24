/* Lógica de las semanas de práctica («Tu primera semana» y «Tu segunda semana»): puntuación, días que se desbloquean
   y nivel final. Las dos semanas usan el mismo motor; cada una guarda su estado aparte. Sin DOM: se prueba en Node. */
const norm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const SEMANAS = [
  { id: 'semana', n: 1, est: 'semana', dias: SEMANA, icon: 'calendar', archivo: 'mi-primera-semana',
    nombre: { es: 'Tu primera semana', en: 'Your first week' }, sub: { es: 'Cinco días en el puesto', en: 'Five days on the job' },
    porta: { es: 'Mi primera semana como analista de riesgos y cumplimiento', en: 'My first week as risk and compliance analyst' } },
  { id: 'semana2', n: 2, est: 'semana2', dias: SEMANA2, icon: 'clipboard', archivo: 'mi-segunda-semana',
    nombre: { es: 'Tu segunda semana', en: 'Your second week' }, sub: { es: 'La auditoría de ISO/IEC 27001', en: 'The ISO/IEC 27001 audit' },
    porta: { es: 'Mi segunda semana: la auditoría de certificación de ISO/IEC 27001', en: 'My second week: the ISO/IEC 27001 certification audit' } }
];
/* La semana que se está viendo (la de la vista actual; fuera de ellas, la primera) */
const semActual = () => SEMANAS.find(w => w.id === S.vista) || SEMANAS[0];
const semDe = t => SEMANAS.find(w => w.dias.some(d => d.tareas.includes(t)));
const semDeDia = d => SEMANAS.find(w => w.dias.includes(d));
const tareasSemana = (w = semActual()) => w.dias.flatMap(d => d.tareas);
const tareaSemana = id => SEMANAS.flatMap(w => tareasSemana(w)).find(t => t.id === id);
const semEstado = (w = semActual()) => (S[w.est] = S[w.est] || { resp: {}, pts: {}, borr: {}, dia: 0 });

/* Distancia entre dos órdenes: número de pares invertidos (0 = idéntico) */
function inversiones(a, b) {
  const pos = Object.fromEntries(b.map((x, i) => [x, i])); let n = 0;
  for (let i = 0; i < a.length; i++) for (let j = i + 1; j < a.length; j++) if (pos[a[i]] > pos[a[j]]) n++;
  return n;
}
/* Puntúa una respuesta (0–2) y devuelve el detalle para la explicación */
function puntuar(t, r) {
  if (t.tipo === 'correo') return { p: t.op[r].p };
  if (t.tipo === 'ordenar') {
    const inv = inversiones(r, t.correcto);
    return { p: (r[0] === t.correcto[0] ? 1 : 0) + (inv <= 1 ? 1 : 0), inv };
  }
  if (t.tipo === 'casillas') {
    const errores = t.items.filter(i => !!r.includes(i.id) !== i.ok).length;
    return { p: errores === 0 ? 2 : errores <= 2 ? 1 : 0, errores };
  }
  if (t.tipo === 'tabla') {
    const bien = t.filas.filter(f => r[f.id] === f.ok).length;
    return { p: bien === t.filas.length ? 2 : bien >= t.filas.length - 2 ? 1 : 0, bien };
  }
  /* texto: longitud mínima y los elementos de la rúbrica */
  const n = norm(r), cumple = t.rubrica.filter(x => new RegExp(x.rx).test(n)).map(x => x.id);
  const largo = String(r).trim().length >= t.min;
  return { p: !largo ? 0 : cumple.length === t.rubrica.length ? 2 : cumple.length >= t.rubrica.length - 1 ? 1 : 0, cumple, largo };
}
/* ¿Se puede enviar ya esta respuesta? Devuelve null o el motivo */
function faltaSemana(t, r) {
  if (t.tipo === 'correo') return r == null ? LG('Elige una respuesta.', 'Choose an answer.') : null;
  if (t.tipo === 'ordenar') return null;
  if (t.tipo === 'casillas') return !r || !r.length ? LG('Marca al menos una opción.', 'Tick at least one option.') : t.max && r.length !== t.max ? LG(`Elige exactamente ${t.max}.`, `Choose exactly ${t.max}.`) : null;
  if (t.tipo === 'tabla') return t.filas.some(f => !(r || {})[f.id]) ? LG('Decide todas las filas.', 'Decide every row.') : null;
  return String(r || '').trim().length < t.min ? LG(`Escribe al menos ${t.min} caracteres.`, `Write at least ${t.min} characters.`) : null;
}
/* Respuesta en borrador (la que se ve antes de enviar) */
function borrador(t) {
  const b = semEstado(semDe(t)).borr;
  if (b[t.id] !== undefined) return b[t.id];
  return t.tipo === 'ordenar' ? t.items.map(i => i.id) : t.tipo === 'casillas' ? [] : t.tipo === 'tabla' ? {} : t.tipo === 'texto' ? '' : null;
}
const diaHecho = d => { const st = semEstado(semDeDia(d)); return d.tareas.every(t => st.resp[t.id] !== undefined); };
const diaAbierto = (i, w = semActual()) => i === 0 || diaHecho(w.dias[i - 1]);
const semanaHecha = (w = semActual()) => w.dias.every(diaHecho);
/* La segunda semana se abre al terminar la primera (con cualquier nota): en la historia pasa dos semanas después */
/* Una vez empezada no se vuelve a cerrar, aunque se repita la primera */
const semanaAbierta = (w = semActual()) => w.n === 1 || semanaHecha(SEMANAS[w.n - 2]) || Object.keys(semEstado(w).resp).length > 0;
const puntosSemana = (w = semActual()) => Object.values(semEstado(w).pts).reduce((a, b) => a + b, 0);
const maxSemana = (w = semActual()) => tareasSemana(w).length * 2;
const pctSemana = (w = semActual()) => Math.round(100 * puntosSemana(w) / maxSemana(w));
const nivelSemana = (w = semActual()) => { const p = pctSemana(w); return p >= 85 ? 'listo' : p >= 60 ? 'bien' : 'repite'; };
const semanaSuperada = (w = semActual()) => semanaHecha(w) && pctSemana(w) >= 60;
/* Enviar es definitivo, como en el trabajo real: se puede repetir la semana entera, no una tarea */
function responderSemana(id) {
  const t = tareaSemana(id); if (!t) return { ok: false, msg: LG('Esa tarea no existe.', 'That task does not exist.') };
  const w = semDe(t), st = semEstado(w);
  if (!semanaAbierta(w)) return { ok: false, msg: LG('Termina antes tu primera semana.', 'Finish your first week first.') };
  if (st.resp[id] !== undefined) return { ok: false, msg: LG('Ya respondiste esta tarea.', 'You already answered this task.') };
  const d = w.dias.find(x => x.tareas.includes(t)), i = w.dias.indexOf(d);
  if (!diaAbierto(i, w)) return { ok: false, msg: LG('Ese día aún está cerrado.', 'That day is still locked.') };
  const r = borrador(t), f = faltaSemana(t, r);
  if (f) return { ok: false, msg: f };
  st.resp[id] = JSON.parse(JSON.stringify(r)); st.pts[id] = puntuar(t, r).p;
  /* Se sigue viendo el día de la tarea (y su explicación) hasta que se pulse «Siguiente día» */
  st.ver = i;
  if (diaHecho(d)) st.dia = Math.min(w.dias.length - 1, i + 1);
  if (semanaHecha(w) && !st.fin) st.fin = new Date().toISOString();
  guardar(); return { ok: true, p: st.pts[id] };
}
function repetirSemana(w = semActual()) { S[w.est] = { resp: {}, pts: {}, borr: {}, dia: 0 }; guardar(); }
