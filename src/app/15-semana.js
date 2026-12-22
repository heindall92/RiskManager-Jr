/* Lógica de las semanas de práctica («Tu primera semana», «Tu segunda semana» y «Tu tercera semana»): puntuación, días que se desbloquean
   y nivel final. Las dos semanas usan el mismo motor; cada una guarda su estado aparte. Sin DOM: se prueba en Node. */
const norm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const SEMANAS = [
  { id: 'semana', n: 1, est: 'semana', dias: SEMANA, icon: 'calendar', archivo: 'mi-primera-semana',
    nombre: { es: 'Tu primera semana', en: 'Your first week' }, sub: { es: 'Cinco días en el puesto', en: 'Five days on the job' },
    porta: { es: 'Mi primera semana como analista de riesgos y cumplimiento', en: 'My first week as risk and compliance analyst' } },
  { id: 'semana2', n: 2, est: 'semana2', dias: SEMANA2, icon: 'clipboard', archivo: 'mi-segunda-semana',
    nombre: { es: 'Tu segunda semana', en: 'Your second week' }, sub: { es: 'La auditoría de ISO/IEC 27001', en: 'The ISO/IEC 27001 audit' },
    despues: { es: 'dos semanas después', en: 'two weeks later' },
    porta: { es: 'Mi segunda semana: la auditoría de certificación de ISO/IEC 27001', en: 'My second week: the ISO/IEC 27001 certification audit' },
    niveles: {
      listo: { es: 'Has preparado la auditoría con honestidad, sabes qué evidencia vale, cómo hablar con la auditora y cómo cerrar una no conformidad: lo que se espera de quien acompaña una certificación.', en: 'You prepared the audit honestly, you know which evidence is valid, how to talk to the auditor and how to close a nonconformity: what is expected of someone supporting a certification.' },
      bien: { es: 'Vas bien. Repasa las tareas en las que perdiste puntos, sobre todo la clasificación de los hallazgos y la acción correctiva, y repite la semana.', en: 'You are on track. Review the tasks where you lost points, especially grading the findings and the corrective action, and repeat the week.' },
      repite: { es: 'Varias decisiones habrían puesto en riesgo el certificado o la confianza de la auditora. Usa el modo repaso con calma y vuelve a empezar: para eso está el laboratorio.', en: 'Several decisions would have put the certificate or the auditor\'s trust at risk. Use review mode calmly and start again: that is what the lab is for.' }
    } },
  { id: 'semana3', n: 3, est: 'semana3', dias: SEMANA3, icon: 'landmark', archivo: 'mi-tercera-semana',
    nombre: { es: 'Tu tercera semana', en: 'Your third week' }, sub: { es: 'Preparar el Reglamento de IA', en: 'Getting ready for the AI Act' },
    despues: { es: 'un mes después de la auditoría', en: 'a month after the audit' },
    porta: { es: 'Mi tercera semana: preparar una empresa para el Reglamento de IA', en: 'My third week: getting a company ready for the AI Act' },
    niveles: {
      listo: { es: 'Sabes qué del RIA se aplica ya y qué llega en 2027, distingues lo prohibido de lo que solo pide transparencia y dejas las decisiones por escrito: lo que se espera de quien lleva el gobierno de la IA.', en: 'You know which parts of the AI Act already apply and what arrives in 2027, you tell the prohibited from what only needs transparency and you put decisions in writing: what is expected of someone running AI governance.' },
      bien: { es: 'Vas bien. Repasa las tareas en las que perdiste puntos, sobre todo la clasificación de los sistemas y las obligaciones del responsable del despliegue, y repite la semana.', en: 'You are on track. Review the tasks where you lost points, especially classifying the systems and the deployer\'s obligations, and repeat the week.' },
      repite: { es: 'Varias decisiones habrían dejado a Bruma con una práctica prohibida o sin cumplir lo que ya se aplica. Usa el modo repaso con calma y vuelve a empezar.', en: 'Several decisions would have left Bruma with a prohibited practice or failing what already applies. Use review mode calmly and start again.' }
    } }
];
/* La semana que se está viendo (la de la vista actual; fuera de ellas, la primera) */
const semActual = () => SEMANAS.find(w => w.id === S.vista) || SEMANAS[0];
const semDe = t => SEMANAS.find(w => w.dias.some(d => d.tareas.includes(t)));
const semDeDia = d => SEMANAS.find(w => w.dias.includes(d));
const tareasSemana = (w = semActual()) => w.dias.flatMap(d => d.tareas);
const tareaSemana = id => SEMANAS.flatMap(w => tareasSemana(w)).find(t => t.id === id);
const semEstado = (w = semActual()) => (S[w.est] = S[w.est] || { resp: {}, pts: {}, borr: {}, dia: 0 });

/* Barajado estable: la primera vez todo sale en su orden; al repetir una semana se guarda una semilla y cada tarea
   enseña sus opciones, casillas y filas en otro orden (siempre el mismo para esa semilla). Los valores no cambian,
   así que la puntuación es idéntica. */
const hashTxt = x => { let h = 2166136261; for (const c of String(x)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
function azar(semilla) {
  let a = semilla >>> 0;
  return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
function ordenVista(t, n) {
  const idx = [...Array(n).keys()], semilla = semEstado(semDe(t)).mezcla;
  if (semilla == null) return idx;
  const r = azar(semilla ^ hashTxt(t.id));
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  return idx;
}
const nuevaSemilla = () => (Math.random() * 4294967296) >>> 0;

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
/* Una lista de palabras clave no es un texto: la prosa en español o en inglés siempre lleva artículos, preposiciones y verbos
   auxiliares. Solo se usa ANTES de enviar (la respuesta es definitiva), así que un aviso de más nunca quita puntos. */
const NEXOS = new Set('a al ante como con cuando de del desde donde e el ella ellos en entre es esta este esto estan fue ha han hasta hay la las le les lo los mas me mi muy nada nadie ni no nos nuestro o para pero por porque puedo que quien se ser si sin sobre son su sus tambien te tras tu u un una uno y ya an and any are as at be been before but by can could for from had has have he her his i if in into is it its me my not of on or our she should so than that the their them then there they this to was we were what when which who will with would you your'.split(' '));
function esProsa(r) {
  const ps = norm(r).match(/[a-z]+/g) || [];
  return ps.filter(p => NEXOS.has(p)).length >= ps.length * 0.18 && new Set(ps).size >= ps.length * 0.3;
}
/* ¿Se puede enviar ya esta respuesta? Devuelve null o el motivo */
function faltaSemana(t, r) {
  if (t.tipo === 'correo') return r == null ? LG('Elige una respuesta.', 'Choose an answer.') : null;
  if (t.tipo === 'ordenar') return null;
  if (t.tipo === 'casillas') return !r || !r.length ? LG('Marca al menos una opción.', 'Tick at least one option.') : t.max && r.length !== t.max ? LG(`Elige exactamente ${t.max}.`, `Choose exactly ${t.max}.`) : null;
  if (t.tipo === 'tabla') return t.filas.some(f => !(r || {})[f.id]) ? LG('Decide todas las filas.', 'Decide every row.') : null;
  return String(r || '').trim().length < t.min ? LG(`Escribe al menos ${t.min} caracteres.`, `Write at least ${t.min} characters.`)
    : !esProsa(r) ? LG('Parece una lista de palabras clave. Escribe frases completas, como si lo fuera a leer otra persona.', 'It looks like a list of keywords. Write full sentences, as if someone else were going to read it.') : null;
}
/* Respuesta en borrador (la que se ve antes de enviar) */
function borrador(t) {
  const b = semEstado(semDe(t)).borr;
  if (b[t.id] !== undefined) return b[t.id];
  if (t.tipo === 'ordenar') {
    /* Orden inicial: el del archivo o, al repetir, barajado; nunca el correcto (si toca, el primero pasa al final) */
    const o = ordenVista(t, t.items.length).map(i => t.items[i].id);
    return o.join() === t.correcto.join() ? [...o.slice(1), o[0]] : o;
  }
  return t.tipo === 'casillas' ? [] : t.tipo === 'tabla' ? {} : t.tipo === 'texto' ? '' : null;
}
const diaHecho = d => { const st = semEstado(semDeDia(d)); return d.tareas.every(t => st.resp[t.id] !== undefined); };
/* Modo demostración: abre todas las semanas y todos sus días para echar un vistazo (por ejemplo, en una entrevista).
   No toca respuestas, puntos, mejor nota ni insignias: solo quita los candados. Se desactiva igual que se activa. */
const modoDemo = () => S.demo === true;
function ponerDemo(on) {
  S.demo = !!on;
  /* Al volver al orden normal, el repaso de una semana sin terminar ya no tiene sentido: se cierra */
  if (!S.demo) for (const w of SEMANAS) { const st = semEstado(w); if (st.repaso && !semanaHecha(w)) st.repaso = false; }
  guardar(); return S.demo;
}
const diaAbierto = (i, w = semActual()) => i === 0 || modoDemo() || diaHecho(w.dias[i - 1]);
const semanaHecha = (w = semActual()) => w.dias.every(diaHecho);
/* La segunda semana se abre al terminar la primera (con cualquier nota): en la historia pasa dos semanas después */
/* Una vez empezada no se vuelve a cerrar, aunque se repita la primera ni aunque se quite el modo demostración */
const semanaAbierta = (w = semActual()) => w.n === 1 || modoDemo() || semanaHecha(SEMANAS[w.n - 2]) || Object.keys(semEstado(w).resp).length > 0;
/* El repaso (las soluciones) se abre al terminar la semana; en modo demostración, siempre */
const puedeRepasar = (w = semActual()) => semanaHecha(w) || modoDemo();
const puntosSemana = (w = semActual()) => Object.values(semEstado(w).pts).reduce((a, b) => a + b, 0);
const maxSemana = (w = semActual()) => tareasSemana(w).length * 2;
const pctSemana = (w = semActual()) => Math.round(100 * puntosSemana(w) / maxSemana(w));
const nivelSemana = (w = semActual()) => { const p = pctSemana(w); return p >= 85 ? 'listo' : p >= 60 ? 'bien' : 'repite'; };
/* Superada si esta ronda llega al 60 % o alguna anterior lo hizo: repetir para practicar no quita la insignia */
const semanaSuperada = (w = semActual()) => (semanaHecha(w) && pctSemana(w) >= 60) || (semEstado(w).mejor || 0) >= 60;
/* Enviar es definitivo, como en el trabajo real: se puede repetir la semana entera, no una tarea */
function responderSemana(id) {
  const t = tareaSemana(id); if (!t) return { ok: false, msg: LG('Esa tarea no existe.', 'That task does not exist.') };
  const w = semDe(t), st = semEstado(w);
  if (!semanaAbierta(w)) { const prev = tx(SEMANAS[w.n - 2].nombre).toLowerCase(); return { ok: false, msg: LG(`Termina antes ${prev}.`, `Finish ${prev} first.`) }; }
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
/* Repetir empieza de cero con otra ronda y otro orden; la mejor nota se conserva para el progreso */
function repetirSemana(w = semActual(), semilla = nuevaSemilla()) {
  const prev = semEstado(w), ronda = (prev.ronda || 1) + 1;
  const mejor = Math.max(prev.mejor || 0, semanaHecha(w) ? pctSemana(w) : 0);
  S[w.est] = { resp: {}, pts: {}, borr: {}, dia: 0, mezcla: semilla >>> 0, ronda, ...(mejor ? { mejor } : {}) };
  guardar();
}
