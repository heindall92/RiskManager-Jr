/* Vista «Tu primera semana»: días, tareas, explicación de cada decisión, nivel final y portafolio descargable. */
const NIVEL_SEM = {
  listo: { es: 'Lista para el puesto', en: 'Ready for the job', d: { es: 'Has priorizado, pedido evidencias y hablado con la dirección como lo haría alguien con experiencia.', en: 'You prioritised, asked for evidence and talked to management like someone with experience would.' } },
  bien: { es: 'Buen comienzo', en: 'Good start', d: { es: 'Vas bien. Revisa las explicaciones de las tareas en las que perdiste puntos y repite la semana.', en: 'You are on track. Review the explanations of the tasks where you lost points and repeat the week.' } },
  repite: { es: 'Repite la semana', en: 'Repeat the week', d: { es: 'Varias decisiones habrían causado problemas reales. Lee cada explicación con calma y vuelve a empezar: para eso está el laboratorio.', en: 'Several decisions would have caused real problems. Read each explanation calmly and start again: that is what the lab is for.' } }
};
const verDia = () => { const st = semEstado(); const v = st.ver ?? st.dia ?? 0; return diaAbierto(v) ? v : 0; };
const marcaPts = p => `<span class="pts p${p}">${p}/2</span>`;

function cuerpoTarea(t) {
  const st = semEstado(), hecha = st.resp[t.id] !== undefined, r = hecha ? st.resp[t.id] : borrador(t), dis = hecha ? 'disabled' : '';
  if (t.tipo === 'correo') return `<fieldset class="fs-plain"><legend class="vh">${LG('Tu respuesta', 'Your answer')}</legend>${t.op.map((o, i) => `<label class="opt resp ${hecha ? (o.p === 2 ? 'right' : r === i ? 'wrong' : '') : ''}"><input type="radio" name="sem-${t.id}" value="${i}" data-sem="${t.id}" ${r === i ? 'checked' : ''} ${dis}><span>${esc(tx(o.t))}${hecha && (r === i || o.p === 2) ? `<span class="why-o">${esc(tx(o.fb))}</span>` : ''}</span></label>`).join('')}</fieldset>`;
  if (t.tipo === 'ordenar') {
    const it = id => t.items.find(x => x.id === id);
    return `<ol class="orden" aria-label="${LG('Orden de prioridad', 'Priority order')}">${r.map((id, k) => `<li class="${hecha ? (t.correcto[k] === id ? 'ok' : 'ko') : ''}"><span class="num pos">${k + 1}</span><span class="o-t">${esc(tx(it(id).t))}</span>${hecha ? `<span class="o-r">${ic(t.correcto[k] === id ? 'ok' : 'ko')}<span class="vh">${t.correcto[k] === id ? LG('Bien colocado', 'Correct position') : LG(`Mal colocado: va en el puesto ${t.correcto.indexOf(id) + 1}`, `Wrong position: it goes in place ${t.correcto.indexOf(id) + 1}`)}</span></span>` : ''}${hecha ? '' : `<span class="o-b"><button class="ib sm" data-act="semMover" data-arg="${t.id}|${id}|-1" aria-label="${LG('Subir', 'Move up')}: ${esc(tx(it(id).t))}" ${k ? '' : 'disabled'}>${ic('arrowUp')}</button><button class="ib sm" data-act="semMover" data-arg="${t.id}|${id}|1" aria-label="${LG('Bajar', 'Move down')}: ${esc(tx(it(id).t))}" ${k < r.length - 1 ? '' : 'disabled'}>${ic('arrowDown')}</button></span>`}</li>`).join('')}</ol>
      ${hecha ? `<p class="muted sm">${LG('Orden propuesto', 'Suggested order')}: ${t.correcto.map((id, k) => `${k + 1}. ${esc(tx(it(id).c))}`).join(' · ')}</p>` : ''}`;
  }
  if (t.tipo === 'casillas') return `<fieldset class="fs-plain"><legend class="vh">${esc(tx(t.enun))}</legend>${t.items.map(i => { const m = r.includes(i.id); return `<label class="opt ${hecha ? (i.ok ? 'right' : m ? 'wrong' : '') : ''}"><input type="checkbox" value="${i.id}" data-semc="${t.id}" ${m ? 'checked' : ''} ${dis}><span>${esc(tx(i.t))}${hecha && i.ok && !m ? `<span class="why-o">${LG('Se te pasó esta.', 'You missed this one.')}</span>` : hecha && !i.ok && m ? `<span class="why-o">${LG('No es una carencia ni una prioridad.', 'Not a gap or a priority.')}</span>` : ''}</span></label>`; }).join('')}
    ${t.max && !hecha ? `<p class="muted sm" aria-live="polite">${LG(`Elegidas: ${r.length} de ${t.max}`, `Chosen: ${r.length} of ${t.max}`)}</p>` : ''}</fieldset>`;
  if (t.tipo === 'tabla') return `<div class="tbl-wrap"><table class="tbl"><caption class="vh">${esc(tx(t.de))}</caption><thead><tr><th scope="col">${LG('Cuenta o aplicación', 'Account or app')}</th><th scope="col">${LG('Decisión', 'Decision')}</th></tr></thead><tbody>${t.filas.map(f => `<tr class="${hecha ? (r[f.id] === f.ok ? 'r-ok' : 'r-ko') : ''}"><th scope="row">${esc(tx(f.t))}</th><td><select class="sel" data-semrow="${t.id}|${f.id}" aria-label="${LG('Decisión', 'Decision')}: ${esc(tx(f.t))}" ${dis}><option value="">${LG('Elige…', 'Choose…')}</option>${t.opciones.map(([v, l]) => `<option value="${v}" ${r[f.id] === v ? 'selected' : ''}>${esc(tx(l))}</option>`).join('')}</select>${hecha && r[f.id] !== f.ok ? `<span class="sub">${LG('Lo esperado', 'Expected')}: ${esc(tx(t.opciones.find(o => o[0] === f.ok)[1]))}</span>` : ''}</td></tr>`).join('')}</tbody></table></div>`;
  const det = hecha ? puntuar(t, r) : null;
  return `<label class="lbl" for="sem-${t.id}">${LG('Tu texto', 'Your text')}</label><textarea id="sem-${t.id}" class="inp" rows="5" data-semt="${t.id}" ${dis}>${esc(r)}</textarea>
    ${hecha ? `<ul class="rub">${t.rubrica.map(x => `<li class="${det.cumple.includes(x.id) ? 'ok' : 'ko'}">${ic(det.cumple.includes(x.id) ? 'ok' : 'ko')}<span>${esc(tx(x.t))}</span></li>`).join('')}${det.largo ? '' : `<li class="ko">${ic('ko')}<span>${LG(`Menos de ${t.min} caracteres`, `Fewer than ${t.min} characters`)}</span></li>`}</ul>`
      : `<p class="muted sm"><span id="cnt-${t.id}" class="num">${String(r).trim().length}</span>/${t.min} ${LG('caracteres como mínimo', 'characters minimum')} · ${LG('Debe incluir', 'Must include')}: ${t.rubrica.map(x => esc(tx(x.t)).toLowerCase()).join(', ')}</p>`}`;
}
function tarjetaTarea(t, i) {
  const st = semEstado(), hecha = st.resp[t.id] !== undefined;
  return `<article class="card tarea ${hecha ? 'hecha' : ''}" aria-labelledby="h-${t.id}">
    <header class="t-h"><span class="t-ic" aria-hidden="true">${ic(t.tipo === 'correo' ? 'mail' : t.tipo === 'texto' ? 'note' : t.tipo === 'tabla' ? 'users' : t.tipo === 'ordenar' ? 'list' : 'flag')}</span>
      <div><p class="eyebrow">${LG('Tarea', 'Task')} ${i + 1}${t.hora ? ` · <span class="num">${t.hora}</span>` : ''}</p><h3 id="h-${t.id}" class="h3">${esc(tx(t.de))}</h3></div>${hecha ? marcaPts(st.pts[t.id]) : ''}</header>
    <p class="enun ${t.tipo === 'correo' ? 'mailq' : ''}">${esc(tx(t.enun))}</p>
    ${cuerpoTarea(t)}
    ${hecha ? (t.fb ? `<p class="fb">${ic('info')}<span>${esc(tx(t.fb))}</span></p>` : '') : `<div class="row end"><button class="btn primary" data-act="semResponder" data-arg="${t.id}">${ic('send')}${t.tipo === 'correo' ? LG('Responder', 'Reply') : LG('Enviar', 'Submit')}</button></div>`}
  </article>`;
}
function V_semana() {
  const st = semEstado(), v = verDia(), d = SEMANA[v], hechas = Object.keys(st.resp).length, total = tareasSemana().length;
  const nv = semanaHecha() ? NIVEL_SEM[nivelSemana()] : null;
  return `${cab(LG('Practicar · Tu primera semana', 'Practise · Your first week'), LG('Tu primera semana', 'Your first week'),
    LG('Cinco días como analista de riesgos y cumplimiento en Bruma Viajes: bandeja de correo, proveedores, una brecha, la revisión de accesos y el informe del viernes. Cada decisión es definitiva, como en el trabajo real, y te explica por qué.', 'Five days as risk and compliance analyst at Bruma Viajes: inbox, suppliers, a breach, the access review and Friday\'s report. Every decision is final, as in a real job, and explains why.'))}
  <section class="card sem-top" aria-labelledby="h-semp">
    <div><h2 id="h-semp" class="h3">${ic('calendar')}${LG('Tu semana', 'Your week')}</h2>
      <p class="muted sm">${LG(`${hechas} de ${total} tareas · ${puntosSemana()} de ${maxSemana()} puntos`, `${hechas} of ${total} tasks · ${puntosSemana()} of ${maxSemana()} points`)}</p></div>
    <nav class="dias" aria-label="${LG('Días de la semana', 'Days of the week')}"><ol>${SEMANA.map((x, i) => { const ab = diaAbierto(i), ok = diaHecho(x); return `<li><button class="dia ${ok ? 'ok' : ''}" data-act="semDia" data-arg="${i}" ${ab ? '' : 'disabled'} ${i === v ? 'aria-current="step"' : ''}>
      <span class="d-n">${esc(tx(x.dia))}</span><span class="d-t">${ok ? ic('check') : ab ? '' : ic('lock')}${esc(tx(x.titulo))}</span>${ab ? '' : `<span class="vh">${LG('(bloqueado: termina el día anterior)', '(locked: finish the previous day)')}</span>`}</button></li>`; }).join('')}</ol></nav>
    ${hechas ? `<div class="row end"><button class="btn sm" data-act="semRepetir">${ic('retry')}${LG('Repetir la semana', 'Repeat the week')}</button></div>` : ''}
  </section>
  ${nv ? `<section class="card sem-fin" aria-labelledby="h-semf">${insignia({ icon: 'calendar' }, semanaSuperada())}<div>
    <p class="eyebrow">${LG('Resultado de la semana', 'Week result')} · <span class="num">${pctSemana()} %</span></p><h2 id="h-semf" class="h2">${tx(nv)}</h2><p>${tx(nv.d)}</p>
    <p class="muted sm">${LG('Este portafolio es un caso práctico ficticio: preséntalo como proyecto, no como experiencia laboral.', 'This portfolio is a fictitious case study: present it as a project, not as work experience.')}</p>
    <div class="row"><button class="btn primary" data-act="semPortafolio">${ic('download')}${LG('Descargar mi portafolio (HTML)', 'Download my portfolio (HTML)')}</button></div></div></section>` : ''}
  <section class="card dia-intro" aria-labelledby="h-dia"><p class="eyebrow">${esc(tx(d.dia))} · <span class="num">${d.hora}</span></p><h2 id="h-dia" class="h2">${esc(tx(d.titulo))}</h2><p>${esc(tx(d.intro))}</p></section>
  <div class="tareas">${d.tareas.map((t, i) => tarjetaTarea(t, i)).join('')}</div>
  ${diaHecho(d) && v < SEMANA.length - 1 ? `<div class="row end"><button class="btn primary" data-act="semDia" data-arg="${v + 1}">${LG('Siguiente día', 'Next day')}: ${esc(tx(SEMANA[v + 1].dia))}${ic('chevR')}</button></div>` : ''}`;
}

/* Portafolio descargable: los entregables de la semana, sin scripts */
function portafolioHTML() {
  const st = semEstado(), quien = S.perfil.nombre || LG('Analista', 'Analyst');
  const resp = t => {
    const r = st.resp[t.id]; if (r === undefined) return '<p>—</p>';
    if (t.tipo === 'correo') return `<p><b>${LG('Respuesta', 'Reply')}:</b> ${esc(tx(t.op[r].t))}</p>`;
    if (t.tipo === 'ordenar') return `<ol>${r.map(id => `<li>${esc(tx(t.items.find(i => i.id === id).t))}</li>`).join('')}</ol>`;
    if (t.tipo === 'casillas') return `<ul>${t.items.filter(i => r.includes(i.id)).map(i => `<li>${esc(tx(i.t))}</li>`).join('')}</ul>`;
    if (t.tipo === 'tabla') return `<table><tbody>${t.filas.map(f => `<tr><td>${esc(tx(f.t))}</td><td>${esc(tx(t.opciones.find(o => o[0] === r[f.id])[1]))}</td></tr>`).join('')}</tbody></table>`;
    return `<blockquote>${esc(r)}</blockquote>`;
  };
  return `<article lang="${S.lang}"><header><p class="eyebrow">${LG('Portafolio · caso práctico ficticio', 'Portfolio · fictitious case study')}</p><h1>${LG('Mi primera semana como analista de riesgos y cumplimiento', 'My first week as risk and compliance analyst')}</h1>
  <p>${esc(quien)} · Bruma Viajes S.L. (${LG('empresa ficticia', 'fictitious company')}) · ${fecha(st.fin || new Date().toISOString())} · ${puntosSemana()}/${maxSemana()} ${LG('puntos', 'points')} (${pctSemana()} %)</p></header>
  ${SEMANA.map(d => `<section><h2>${esc(tx(d.dia))} · ${esc(tx(d.titulo))}</h2>${d.tareas.map(t => `<h3>${esc(tx(t.de))} <small>${st.pts[t.id] ?? 0}/2</small></h3><p><i>${esc(tx(t.enun))}</i></p>${resp(t)}`).join('')}</section>`).join('')}
  <footer><p>${LG('Generado con RiskManager-Jr, laboratorio de Yoandy Ramírez Delgado. Caso práctico ficticio para formación: no es experiencia laboral.', 'Generated with RiskManager-Jr, a lab by Yoandy Ramírez Delgado. Fictitious training case study: not work experience.')}</p></footer></article>`;
}
function descargarPortafolio() {
  const html = `<!doctype html><html lang="${S.lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'"><title>${LG('Mi primera semana · Portafolio', 'My first week · Portfolio')}</title><style>${CSS_INFORME} blockquote{margin:.5em 0;padding:.6em 1em;border-left:3px solid #1a4fe0;background:#f3f5f7}small{color:#5c6773;font-weight:400}</style></head><body>${portafolioHTML()}</body></html>`;
  descargar(`mi-primera-semana-${new Date().toISOString().slice(0, 10)}.html`, html, 'text/html');
  S.events.portafolio = new Date().toISOString(); guardar(); toast(LG('Portafolio descargado.', 'Portfolio downloaded.'), 'ok');
}
