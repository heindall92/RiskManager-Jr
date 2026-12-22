/* Vista «Mi plan»: tareas de hoy, calendario y ajustes. También el progreso global y la tarjeta de hoy en Inicio.
   Adapted from Pin UI (MIT, © Rachit Thakur): Task Card, Calendar Card y Liquid Tabs, reescritos sin React ni Motion. */
const horas = m => m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ''}`;
const fechaL = (iso, o = { day: 'numeric', month: 'long' }) => new Date(iso + 'T12:00:00').toLocaleDateString(S.lang === 'en' ? 'en-GB' : 'es-ES', o);
const planForm = () => S.plan || (UI.planF = UI.planF || { obj: 'todo', dias: [0, 1, 2, 3, 4], min: 30, fecha: '', hoy: null });
const TIPO_PLAN = { ex: { es: 'Ruta', en: 'Path' }, dia: { es: 'Semana de práctica', en: 'Practice week' }, ent: { es: 'Entrevista', en: 'Interview' } };

/* Grupo de opciones con pestañas líquidas: la gota la coloca liquido() después de pintar */
const pestanas = (act, etiqueta, ops, valor) => `<div class="ptabs" role="group" aria-label="${etiqueta}" data-liquid="${act}">${ops.map(([v, t]) => `<button type="button" data-act="${act}" data-arg="${v}" aria-pressed="${v === valor}">${t}</button>`).join('')}</div>`;

const filaPlan = t => `<li class="ptask-r ${t.hecha ? 'done' : ''}"><span class="ptask-i" aria-hidden="true">${ic(t.hecha ? 'check' : t.icon)}</span><span class="ptask-t"><b>${esc(t.t)}</b><small>${tx(TIPO_PLAN[t.tipo])} · ${t.hecha ? LG('hecha', 'done') : `${t.min} min`}</small></span>${t.hecha ? '' : `<button class="btn sm" data-act="planIr" data-arg="${t.id}" aria-label="${LG('Empezar', 'Start')}: ${esc(t.t)}">${LG('Empezar', 'Start')}</button>`}</li>`;
function tarjetaHoy(r, compacta) {
  const lista = compacta ? r.lista.filter(t => !t.hecha).slice(0, 3) : r.lista;
  return `<section class="card ptask" aria-labelledby="h-hoy"><div class="ptask-h"><h2 id="h-hoy" class="h3">${ic('list')}${LG('Para hoy', 'For today')}</h2>${r.lista.length ? `<span class="muted sm num">${r.hechas}/${r.lista.length}</span>` : ''}${compacta ? `<button class="lnk sm" data-act="nav" data-arg="plan">${LG('Ver el plan', 'See the plan')}</button>` : ''}</div>
    ${r.lista.length ? `<div class="bar" role="progressbar" aria-label="${LG('Tareas de hoy', 'Today\'s tasks')}" aria-valuemin="0" aria-valuemax="${r.lista.length}" aria-valuenow="${r.hechas}"><span data-w="${Math.round(100 * r.hechas / r.lista.length)}"></span></div>` : ''}
    ${lista.length ? `<ul>${lista.map(filaPlan).join('')}</ul>` : `<p class="muted">${!r.faltan.length ? LG('No te queda nada pendiente en este plan.', 'There is nothing left in this plan.') : r.lista.length ? LG('Lo de hoy está hecho. Si te sobra un rato, adelanta lo del próximo día.', 'Today is done. If you have some time left, get ahead on the next day.') : LG('Hoy no toca estudiar. El calendario dice cuándo sigues.', 'No study today. The calendar shows when you continue.')}</p>`}</section>`;
}
/* Progreso de todo el laboratorio en un vistazo (Inicio) */
function progresoHTML() {
  const g = progresoGlobal(), n = g.reduce((a, x) => a + x.n, 0), de = g.reduce((a, x) => a + x.de, 0);
  const sig = EJERCICIOS.find(e => !S.done[e.id]);
  return `<section class="card pglob" aria-labelledby="h-glob"><div class="row between"><h2 id="h-glob" class="h3">${ic('gauge')}${LG('Todo el laboratorio', 'The whole lab')}</h2><span class="muted sm num">${Math.round(100 * n / de)} %</span></div>
  <ul>${g.map(x => `<li><button data-act="${x.vista ? 'nav' : 'ex'}" data-arg="${x.vista || (sig || EJERCICIOS[0]).id}"><span class="pg-t">${ic(x.icon)}<b>${tx(x)}</b></span><span class="bar" aria-hidden="true"><span data-w="${Math.round(100 * x.n / x.de)}"></span></span><span class="muted sm">${LG(`${x.n} de ${x.de}`, `${x.n} of ${x.de}`)} ${tx(x.u)}</span></button></li>`).join('')}</ul></section>
  ${S.plan ? tarjetaHoy(planHoy(), true) : `<section class="card pcta" aria-labelledby="h-pcta"><span class="t-ic" aria-hidden="true">${ic('plan')}</span><div><h2 id="h-pcta" class="h3">${LG('¿Por dónde sigo y cuándo termino?', 'What comes next and when will I finish?')}</h2><p class="muted sm">${LG('Di cuánto tiempo tienes y el plan reparte lo que te falta en el calendario.', 'Say how much time you have and the plan spreads what is left over the calendar.')}</p></div><button class="btn" data-act="nav" data-arg="plan">${ic('plan')}${LG('Hacer mi plan', 'Make my plan')}</button></section>`}`;
}

/* ---------- Calendario ---------- */
function calendarioHTML(r) {
  const hoy = diaISO(), c = UI.cal = UI.cal || { m: hoy.slice(0, 7), d: hoy }, [y, m] = c.m.split('-').map(Number), n = new Date(y, m, 0).getDate(), hueco = diaSem(c.m + '-01');
  const act = {}; for (const [id, iso] of Object.entries(S.done)) { const d = diaISO(new Date(iso)); if (d > '2000') (act[d] = act[d] || []).push(id); }
  const info = d => ({ hechos: act[d] || [], tareas: !r ? [] : d === hoy ? r.lista.filter(t => !t.hecha) : r.dias[d] || [], meta: !!S.plan && S.plan.fecha === d });
  const di = i => [i.meta ? LG('tu fecha objetivo', 'your target date') : '', i.hechos.length ? LG(`${i.hechos.length} ${i.hechos.length === 1 ? 'ejercicio completado' : 'ejercicios completados'}`, `${i.hechos.length} ${i.hechos.length === 1 ? 'exercise' : 'exercises'} completed`) : '', i.tareas.length ? LG(`${i.tareas.length} ${i.tareas.length === 1 ? 'tarea' : 'tareas'}`, `${i.tareas.length} ${i.tareas.length === 1 ? 'task' : 'tasks'}`) : ''].filter(Boolean).join(', ');
  const foco = c.d.startsWith(c.m) ? c.d : c.m + '-01', sel = info(c.d), largo = { weekday: 'long', day: 'numeric', month: 'long' };
  return `<section class="card pcal" aria-labelledby="h-cal"><div class="pcal-h"><h2 id="h-cal" class="h3" aria-live="polite">${esc(fechaL(c.m + '-01', { month: 'long', year: 'numeric' }))}</h2>
    <button class="ib" data-act="calMes" data-arg="-1" aria-label="${LG('Mes anterior', 'Previous month')}">${ic('chevL')}</button><button class="ib" data-act="calMes" data-arg="1" aria-label="${LG('Mes siguiente', 'Next month')}">${ic('chevR')}</button></div>
    <div class="pcal-w" aria-hidden="true">${[0, 1, 2, 3, 4, 5, 6].map(k => `<span>${fechaL(`2024-01-0${k + 1}`, { weekday: 'narrow' })}</span>`).join('')}</div>
    <div class="pcal-g g${hueco}">${Array.from({ length: n }, (_, k) => { const d = `${c.m}-${String(k + 1).padStart(2, '0')}`, i = info(d), w = di(i);
      return `<button class="pcal-d ${d === hoy ? 'hoy' : ''} ${i.meta ? 'meta' : ''} ${i.hechos.length ? 'act' : ''}" data-act="calDia" data-arg="${d}" tabindex="${d === foco ? 0 : -1}" aria-pressed="${d === c.d}" ${d === hoy ? 'aria-current="date"' : ''} aria-label="${esc(fechaL(d, largo))}${w ? `: ${w}` : ''}"><span>${k + 1}</span>${i.tareas.length ? '<i></i>' : ''}</button>`; }).join('')}</div>
    <p class="pcal-l muted sm" aria-hidden="true"><span><i class="a"></i>${LG('Completaste algo', 'You completed something')}</span><span><i class="t"></i>${LG('Tareas del plan', 'Plan tasks')}</span></p>
    <div class="pcal-x"><p class="muted sm">${esc(fechaL(c.d, largo))}</p>${sel.tareas.length || sel.hechos.length ? `<ul>${sel.hechos.map(id => `<li>${ic('check')}<span>${LG('Ejercicio', 'Exercise')} ${numEx(id)} · ${esc(tx(ejercicio(id).titulo))}</span></li>`).join('')}${sel.tareas.map(t => `<li>${ic(t.icon)}<span>${esc(t.t)}</span></li>`).join('')}</ul>` : `<p>${sel.meta ? LG('Tu fecha objetivo.', 'Your target date.') : LG('Sin tareas ni actividad.', 'No tasks or activity.')}</p>`}</div></section>`;
}

function V_plan() {
  const p = planForm(), r = S.plan ? planHoy() : null, hoy = diaISO(), pasada = !!p.fecha && p.fecha <= hoy;
  const dato = (l, v) => `<div class="pdato"><dt>${l}</dt><dd>${v}</dd></div>`;
  const ajustes = `<section class="card pset" aria-labelledby="h-pset"><h2 id="h-pset" class="h3">${ic('config')}${S.plan ? LG('Ajustar el plan', 'Adjust the plan') : LG('Crea tu plan', 'Create your plan')}</h2>
    <div class="fld"><p class="lbl">${LG('Qué quieres preparar', 'What you want to prepare')}</p>${pestanas('planObj', LG('Qué quieres preparar', 'What you want to prepare'), PLAN_OBJ.map(o => [o.id, tx(o)]), p.obj)}<p class="muted sm">${tx(PLAN_OBJ.find(o => o.id === p.obj).d)}</p></div>
    <div class="fld"><p class="lbl">${LG('Días que puedes', 'Days you can study')}</p><div class="pdias" role="group" aria-label="${LG('Días que puedes', 'Days you can study')}">${[0, 1, 2, 3, 4, 5, 6].map(k => { const f = `2024-01-0${k + 1}`; return `<button type="button" data-act="planDia" data-arg="${k}" aria-pressed="${p.dias.includes(k)}" aria-label="${esc(fechaL(f, { weekday: 'long' }))}">${esc(fechaL(f, { weekday: 'short' }))}</button>`; }).join('')}</div></div>
    <div class="fld"><p class="lbl">${LG('Tiempo por día', 'Time per day')}</p>${pestanas('planMin', LG('Tiempo por día', 'Time per day'), PLAN_MIN.map(m => [m, `${m} min`]), p.min)}</div>
    <div class="fld"><label class="lbl" for="plan-f">${LG('Fecha objetivo (opcional)', 'Target date (optional)')}</label><input id="plan-f" type="date" class="inp" min="${sumaDias(hoy, 1)}" max="${sumaDias(hoy, 730)}" value="${p.fecha}" data-planf="1" aria-describedby="plan-fd"><p id="plan-fd" class="muted sm">${LG('Por ejemplo, el día de la entrevista. La víspera es la última sesión.', 'For example, the day of the interview. The day before is the last session.')}</p></div>
    <div class="row">${S.plan ? `<button class="btn" data-act="planIcs" ${r.faltan.length ? '' : 'disabled'}>${ic('download')}${LG('Llevar a mi calendario (.ics)', 'Add to my calendar (.ics)')}</button><button class="btn danger" data-act="planQuitar">${ic('trash')}${LG('Quitar el plan', 'Remove the plan')}</button>` : `<button class="btn primary" data-act="planCrear">${ic('plan')}${LG('Crear mi plan', 'Create my plan')}</button>`}</div></section>`;
  return `${cab(LG('Tu ritmo', 'Your pace'), LG('Mi plan', 'My plan'), LG('Lo que te falta, repartido entre los días que puedes. Las tareas se marcan solas al hacerlas, y si un día no puedes, el resto se vuelve a repartir.', 'What is left, spread over the days you can study. Tasks tick themselves when you do them, and if you miss a day, the rest is spread again.'))}
  ${r ? `<dl class="pdatos">${dato(LG('Terminas el', 'You finish on'), r.faltan.length ? esc(fechaL(r.fin)) : '—')}${dato(LG('Te falta', 'Time left'), horas(r.total))}${dato(LG('Por sesión', 'Per session'), r.porDia ? `${r.porDia} min` : '—')}${dato(LG('Tareas', 'Tasks'), r.faltan.length)}</dl>` : ''}
  ${r && pasada ? `<p class="note">${ic('info')}<span>${LG('Tu fecha objetivo ya ha llegado. Pon otra o quítala: mientras tanto, el plan usa tus minutos por día.', 'Your target date has arrived. Set another one or clear it: meanwhile, the plan uses your minutes per day.')}</span></p>`
    : r && r.justo ? `<p class="note pjusto">${ic('alert')}<span>${r.caben ? LG(`No llegas a ese ritmo: elegiste ${p.min} minutos y hacen falta ${r.porDia} por sesión. Añade días, sube el tiempo o mueve la fecha.`, `You will not make it at that pace: you chose ${p.min} minutes and ${r.porDia} per session are needed. Add days, raise the time or move the date.`) : LG('No hay ningún día de estudio antes de esa fecha. Añade días o muévela.', 'There is no study day before that date. Add days or move it.')}</span></p>` : ''}
  <div class="pgrid">${r ? tarjetaHoy(r) : ajustes}${calendarioHTML(r)}${r ? ajustes : ''}</div>`;
}
/* Abre lo que toca de una tarea del plan */
function abrirTareaPlan(id) {
  const t = tareasPlan({ ...planForm(), obj: 'todo' }).find(x => x.id === id); if (!t) return;
  if (t.tipo === 'ex') return ACT.ex(t.arg);
  if (t.tipo === 'ent') { S.vista = 'entrevista'; ir('entrevista'); return ACT.entAbrir(t.arg); }
  const [wid, i] = t.arg.split('|'), w = SEMANAS.find(x => x.id === wid);
  if (semanaAbierta(w) && diaAbierto(+i, w)) { const st = semEstado(w); st.ver = +i; st.repaso = false; }
  ir(wid);
}
function cambiarPlan(cambio, foco) { const p = planForm(); cambio(p); p.hoy = null; if (S.plan) guardar(); render(foco ? { foco: false } : {}); if (foco) $(foco)?.focus(); }
Object.assign(UI_ACT, {
  planObj: v => cambiarPlan(p => { p.obj = v; }), planMin: v => cambiarPlan(p => { p.min = +v; }),
  planDia: v => { const p = planForm(), k = +v; if (p.dias.length === 1 && p.dias[0] === k) return toast(LG('Deja al menos un día.', 'Keep at least one day.')); cambiarPlan(q => { q.dias = q.dias.includes(k) ? q.dias.filter(x => x !== k) : [...q.dias, k].sort(); }); },
  planCrear: () => { S.plan = planForm(); UI.planF = null; UI.cal = null; guardar(); render({ foco: false }); window.scrollTo(0, 0); $('#h1').focus({ preventScroll: true }); toast(LG('Plan creado.', 'Plan created.'), 'ok'); },
  planQuitar: () => confirmar(LG('¿Quitar el plan?', 'Remove the plan?'), LG('Solo se borra el reparto. Tu progreso no cambia.', 'Only the schedule is deleted. Your progress does not change.'), LG('Quitar', 'Remove'), () => { S.plan = null; guardar(); render({ foco: false }); $('#h1').focus({ preventScroll: true }); }),
  planIr: id => abrirTareaPlan(id),
  planIcs: () => { descargar('riskmanager-jr-plan.ics', icsPlan(planHoy()), 'text/calendar;charset=utf-8'); toast(LG('Archivo descargado: ábrelo con tu calendario.', 'File downloaded: open it with your calendar.'), 'ok'); },
  calMes: k => { const [y, m] = UI.cal.m.split('-').map(Number); UI.cal.m = diaISO(new Date(y, m - 1 + +k, 1, 12)).slice(0, 7); render(); },
  calDia: d => { UI.cal.d = d; render(); }
});
/* Flechas en el calendario: día a día y semana a semana, también al cambiar de mes */
function teclaCalendario(ev) {
  const b = ev.target.closest('.pcal-d'), k = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[ev.key]; if (!b || !k) return;
  ev.preventDefault(); const d = sumaDias(b.dataset.arg, k); UI.cal = { d, m: d.slice(0, 7) }; render({ foco: false }); $(`.pcal-d[data-arg="${d}"]`)?.focus();
}
