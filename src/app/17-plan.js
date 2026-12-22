/* «Mi plan»: reparte lo que falta (ejercicios, días de las semanas y preguntas de la entrevista) entre los días que eliges.
   Las tareas no se marcan a mano: salen del progreso real. Sin DOM: se prueba en Node. */
const PLAN_MIN = [15, 30, 60];
const PLAN_OBJ = [
  { id: 'todo', es: 'Todo', en: 'Everything', d: { es: 'La ruta, las tres semanas y la entrevista.', en: 'The path, the three weeks and the interview.' } },
  { id: 'auditar', es: 'Auditar', en: 'Auditing', d: { es: 'Los ejercicios de la ruta y la segunda semana, con la auditoría de ISO/IEC 27001 (la primera la abre).', en: 'The path exercises and the second week, with the ISO/IEC 27001 audit (the first one unlocks it).' } },
  { id: 'entrevista', es: 'Entrevista', en: 'Interview', d: { es: 'Las preguntas primero y, después, la primera semana.', en: 'The questions first and then the first week.' } }
];
/* Fechas como 'AAAA-MM-DD' en hora local; las cuentas, en UTC para que el cambio de hora no mueva ningún día */
const diaISO = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const sumaDias = (iso, n) => { const d = new Date(iso + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const diaSem = iso => (new Date(iso + 'T00:00:00Z').getUTCDay() + 6) % 7; /* 0 = lunes */
const esDia = x => typeof x === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(x) && !isNaN(Date.parse(x + 'T00:00:00Z')) && sumaDias(x, 0) === x;
function vPlan(p) {
  if (!esObj(p) || !Array.isArray(p.dias)) return null;
  const dias = [0, 1, 2, 3, 4, 5, 6].filter(i => p.dias.includes(i)); if (!dias.length) return null;
  const hoy = esObj(p.hoy) && esDia(p.hoy.d) && txts(p.hoy.ids) ? { d: p.hoy.d, ids: p.hoy.ids } : null;
  return { obj: vUno(p.obj, vIds(PLAN_OBJ), 'todo'), dias, min: vUno(p.min, PLAN_MIN, 30), fecha: esDia(p.fecha) ? p.fecha : '', hoy };
}
function tareasPlan(p = S.plan) {
  const obj = p ? p.obj : 'todo';
  const ruta = EJERCICIOS.map((e, i) => ({ id: 'ex:' + e.id, tipo: 'ex', arg: e.id, icon: 'grad', min: e.id === 'e12' ? 40 : 15, hecha: hecho(e), t: `${LG('Ejercicio', 'Exercise')} ${i + 1} · ${tx(e.titulo)}` }));
  const sem = w => w.dias.map((d, i) => ({ id: `dia:${w.id}:${i}`, tipo: 'dia', arg: `${w.id}|${i}`, icon: w.icon, min: 6 * d.tareas.length, hecha: diaHecho(d), t: `${tx(w.nombre)} · ${tx(d.dia)}: ${tx(d.titulo)}` }));
  const ent = ENTREVISTA.map(q => ({ id: 'ent:' + q.id, tipo: 'ent', arg: q.id, icon: 'target', min: 8, hecha: entLista(q), t: tx(q.q) }));
  return obj === 'entrevista' ? [...ent, ...sem(SEMANAS[0])] : obj === 'auditar' ? [...ruta, ...sem(SEMANAS[0]), ...sem(SEMANAS[1])] : [...ruta, ...SEMANAS.flatMap(sem), ...ent];
}
/* Con fecha, el ritmo sale de los días de estudio que quedan hasta la víspera; sin fecha, de tus minutos por día.
   Cada tarea cae en el día que le toca según los minutos acumulados: una larga no arrastra retraso a las demás. */
function repartir(faltan, hoy, p) {
  const total = faltan.reduce((a, t) => a + t.min, 0), dias = {};
  const estudia = d => p.dias.includes(diaSem(d)), lista = [];
  const conFecha = !!p.fecha && p.fecha > hoy;
  if (conFecha) { for (let d = hoy; d < p.fecha && lista.length < 1100; d = sumaDias(d, 1)) if (estudia(d)) lista.push(d); }
  const caben = conFecha ? lista.length : 0;
  if (!lista.length) { const n = Math.max(1, Math.ceil(total / p.min)); for (let d = hoy; lista.length < n; d = sumaDias(d, 1)) if (estudia(d)) lista.push(d); }
  let acc = 0;
  for (const t of faltan) { const d = lista[Math.min(lista.length - 1, Math.floor(acc / total * lista.length))]; (dias[d] = dias[d] || []).push(t); acc += t.min; }
  const porDia = faltan.length ? Math.ceil(total / lista.length) : 0, usados = Object.keys(dias).sort();
  return { dias, total, porDia, fin: usados[usados.length - 1] || hoy, sesiones: usados.length, conFecha, caben, justo: !!p.fecha && faltan.length > 0 && (!caben || porDia > p.min * 1.2) };
}
/* La lista de hoy se fija la primera vez que se mira: lo que haces sigue ahí, marcado */
function planHoy(hoy = diaISO()) {
  const p = S.plan; if (!p) return null;
  const todas = tareasPlan(p), faltan = todas.filter(t => !t.hecha), r = repartir(faltan, hoy, p);
  if (!p.hoy || p.hoy.d !== hoy) { p.hoy = { d: hoy, ids: (r.dias[hoy] || []).map(t => t.id) }; guardar(); }
  const lista = p.hoy.ids.map(id => todas.find(t => t.id === id)).filter(Boolean);
  return { ...r, hoy, faltan, todas, lista, hechas: lista.filter(t => t.hecha).length };
}
/* Progreso de todo el laboratorio, para verlo en Inicio de un vistazo */
const progresoGlobal = () => [
  { id: 'ruta', vista: null, icon: 'grad', es: 'Ruta', en: 'Path', n: Object.keys(S.done).length, de: EJERCICIOS.length, u: { es: 'ejercicios', en: 'exercises' } },
  ...SEMANAS.map(w => ({ id: w.id, vista: w.id, icon: w.icon, es: w.nombre.es, en: w.nombre.en, n: Object.keys(semEstado(w).resp).length, de: tareasSemana(w).length, u: { es: 'decisiones', en: 'decisions' } })),
  { id: 'entrevista', vista: 'entrevista', icon: 'target', es: 'Entrevista', en: 'Interview', n: entListas(), de: ENTREVISTA.length, u: { es: 'preguntas', en: 'questions' } }
];
/* Archivo .ics con una cita de día completo por sesión: se abre con cualquier calendario y no hace falta red.
   Las líneas se parten a 75 octetos (RFC 5545) sin cortar un carácter por la mitad. */
function icsPlan(r, ahora = new Date()) {
  const e = s => String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
  const parte = l => { const out = []; let a = '', n = 0; for (const c of l) { const b = new TextEncoder().encode(c).length; if (n + b > 74) { out.push(a); a = ' '; n = 1; } a += c; n += b; } out.push(a); return out.join('\r\n'); };
  const f = iso => iso.replace(/-/g, ''), sello = ahora.toISOString().replace(/[-:]|\.\d+/g, '');
  const evs = Object.keys(r.dias).sort().map(d => ['BEGIN:VEVENT', `UID:${d}@riskmanager-jr`, `DTSTAMP:${sello}`, `DTSTART;VALUE=DATE:${f(d)}`, `DTEND;VALUE=DATE:${f(sumaDias(d, 1))}`, 'TRANSP:TRANSPARENT',
    `SUMMARY:${e(`RiskManager-Jr · ${r.dias[d].reduce((a, t) => a + t.min, 0)} min`)}`, `DESCRIPTION:${e(r.dias[d].map(t => '• ' + t.t).join('\n'))}`, 'END:VEVENT']);
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//RiskManager-Jr//Plan//ES', 'CALSCALE:GREGORIAN', ...evs.flat(), 'END:VCALENDAR'].map(parte).join('\r\n') + '\r\n';
}
