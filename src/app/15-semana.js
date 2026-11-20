/* Lógica de «Tu primera semana»: puntuación, días que se desbloquean y nivel final. Sin DOM: se prueba en Node. */
const norm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const tareasSemana = () => SEMANA.flatMap(d => d.tareas);
const tareaSemana = id => tareasSemana().find(t => t.id === id);
const semEstado = () => (S.semana = S.semana || { resp: {}, pts: {}, borr: {} });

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
  const b = semEstado().borr;
  if (b[t.id] !== undefined) return b[t.id];
  return t.tipo === 'ordenar' ? t.items.map(i => i.id) : t.tipo === 'casillas' ? [] : t.tipo === 'tabla' ? {} : t.tipo === 'texto' ? '' : null;
}
/* Enviar es definitivo, como en el trabajo real: se puede repetir la semana entera, no una tarea */
function responderSemana(id) {
  const t = tareaSemana(id), st = semEstado();
  if (st.resp[id] !== undefined) return { ok: false, msg: LG('Ya respondiste esta tarea.', 'You already answered this task.') };
  const r = borrador(t), f = faltaSemana(t, r);
  if (f) return { ok: false, msg: f };
  st.resp[id] = JSON.parse(JSON.stringify(r)); st.pts[id] = puntuar(t, r).p;
  /* Se sigue viendo el día de la tarea (y su explicación) hasta que se pulse «Siguiente día» */
  const d = SEMANA.find(x => x.tareas.includes(t)), i = SEMANA.indexOf(d);
  st.ver = i;
  if (diaHecho(d)) st.dia = Math.min(SEMANA.length - 1, i + 1);
  if (semanaHecha() && !st.fin) st.fin = new Date().toISOString();
  guardar(); return { ok: true, p: st.pts[id] };
}
const diaHecho = d => d.tareas.every(t => semEstado().resp[t.id] !== undefined);
const diaAbierto = i => i === 0 || diaHecho(SEMANA[i - 1]);
const semanaHecha = () => SEMANA.every(diaHecho);
const puntosSemana = () => Object.values(semEstado().pts).reduce((a, b) => a + b, 0);
const maxSemana = () => tareasSemana().length * 2;
const pctSemana = () => Math.round(100 * puntosSemana() / maxSemana());
const nivelSemana = () => { const p = pctSemana(); return p >= 85 ? 'listo' : p >= 60 ? 'bien' : 'repite'; };
const semanaSuperada = () => semanaHecha() && pctSemana() >= 60;
function repetirSemana() { S.semana = { resp: {}, pts: {}, borr: {}, dia: 0 }; guardar(); }
