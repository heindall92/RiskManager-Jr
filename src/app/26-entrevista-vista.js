/* Vista «Preparar la entrevista»: preguntas con respuesta modelo, tu respuesta, autoevaluación, simulacro y descarga. */
const mmss = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
const STAR_L = { s: L4('Situación', 'Situation'), t: L4('Tarea', 'Task'), a: L4('Acción', 'Action'), r: L4('Resultado', 'Result') };
function modeloEnt(q) {
  return q.star ? `<dl class="star">${['s', 't', 'a', 'r'].map(k => `<div><dt>${tx(STAR_L[k])}</dt><dd>${esc(tx(q.star4[k]))}</dd></div>`).join('')}</dl>` : `<p>${esc(tx(q.modelo))}</p>`;
}
function tarjetaEnt(q, n) {
  const e = entEstado(), lista = entLista(q), ver = !!e.ver[q.id], r = e.resp[q.id] || '', cat = CAT_ENT.find(c => c.id === q.cat);
  return `<li class="card ent ${lista ? 'is-done' : ''}"><details data-entd="${q.id}" ${e.abierta === q.id ? 'open' : ''}><summary><span class="num ev-id">${n}</span><span class="h-t">${esc(tx(q.q))}</span>${chip(esc(tx(cat)))}${estadoIc(lista)}</summary>
  <div class="ent-b">
    <p class="why"><span class="eyebrow">${LG('Qué buscan', 'What they look for')}</span><br>${esc(tx(q.buscan))}</p>
    ${q.star ? `<p class="hint">${ic('info')}${LG('Responde en formato STAR: situación, tarea, acción y resultado. Si usas el laboratorio, di que es un proyecto de práctica; si tienes un ejemplo real (estudios, otro trabajo, voluntariado), úsalo antes.', 'Answer in STAR format: situation, task, action and result. If you use the lab, say it is a practice project; if you have a real example (studies, another job, volunteering), use it first.')}</p>` : ''}
    <label class="lbl" for="ent-${q.id}">${LG('Tu respuesta', 'Your answer')}</label><textarea id="ent-${q.id}" class="inp" rows="5" data-entr="${q.id}">${esc(r)}</textarea>
    <p class="muted sm"><span id="entn-${q.id}" class="num">${r.trim().length}</span>/${MIN_RESP} ${LG('caracteres como mínimo', 'characters minimum')}</p>
    <fieldset class="fs-plain"><legend class="lbl">${LG('Autoevaluación', 'Self-assessment')}</legend>${q.rubrica.map((x, i) => `<label class="opt sm"><input type="checkbox" data-entc="${q.id}" value="${i}" ${(e.chk[q.id] || {})[i] ? 'checked' : ''}><span>${esc(tx(x))}</span></label>`).join('')}</fieldset>
    <div class="row"><button class="btn sm" data-act="entVer" data-arg="${q.id}" aria-expanded="${ver}" aria-controls="mod-${q.id}">${ic(ver ? 'eye' : 'book')}${ver ? LG('Ocultar la respuesta modelo', 'Hide the model answer') : LG('Ver la respuesta modelo', 'See the model answer')}</button>
      ${q.tarea ? `<button class="btn sm" data-act="entPractica" data-arg="${q.tarea}">${ic('target')}${LG('Practícalo en', 'Practise it in')}: ${esc(nombreVista(q.practica))} · ${esc(tx(tareaSemana(q.tarea).de))}</button>`
        : `<button class="btn sm" data-act="nav" data-arg="${q.practica}">${ic('target')}${LG('Practícalo en', 'Practise it in')}: ${esc(nombreVista(q.practica))}</button>`}</div>
    <div id="mod-${q.id}" class="modelo-r" ${ver ? '' : 'hidden'}><p class="eyebrow">${LG('Respuesta modelo', 'Model answer')}</p>${modeloEnt(q)}
      <p class="eyebrow err-h">${LG('Errores típicos', 'Common mistakes')}</p><ul>${q.errores.map(x => `<li>${esc(tx(x))}</li>`).join('')}</ul></div>
  </div></details></li>`;
}
function vistaSim() {
  const e = entEstado(), s = e.sim;
  if (s.fin) return `<section class="card sim" aria-labelledby="h-simf"><h2 id="h-simf" class="h2" tabindex="-1">${ic('award')}${LG('Simulacro terminado', 'Mock interview finished')}</h2>
    <p>${LG('Repasa cada respuesta con su respuesta modelo y su autoevaluación.', 'Review each answer against its model answer and self-assessment.')}</p>
    <ol class="sim-l">${s.ids.map(id => `<li><button class="libb" data-act="entAbrir" data-arg="${id}"><span>${esc(tx(preguntaEnt(id).q))}</span>${estadoIc(entLista(preguntaEnt(id)))}</button></li>`).join('')}</ol>
    <div class="row end"><button class="btn primary" data-act="entSalir">${LG('Volver a las preguntas', 'Back to the questions')}</button></div></section>`;
  const q = preguntaEnt(s.ids[s.i]), r = e.resp[q.id] || '';
  return `<section class="card sim" aria-labelledby="h-simq"><div class="row between"><p class="eyebrow">${LG('Simulacro', 'Mock interview')} · <span class="num">${s.i + 1}/${s.ids.length}</span></p>
    <p class="reloj" role="timer" aria-label="${LG('Tiempo restante', 'Time left')}">${ic('clock')}<span id="sim-reloj" class="num">${mmss(restanteSim())}</span></p></div>
    <h2 id="h-simq" class="h2" tabindex="-1">${esc(tx(q.q))}</h2>
    <p class="muted sm">${LG('Responde como lo dirías en voz alta: unos dos minutos. La respuesta modelo, al final.', 'Answer as you would out loud: about two minutes. The model answer comes at the end.')}</p>
    <label class="lbl" for="ent-${q.id}">${LG('Tu respuesta', 'Your answer')}</label><textarea id="ent-${q.id}" class="inp" rows="7" data-entr="${q.id}">${esc(r)}</textarea>
    <div class="row end"><button class="btn" data-act="entSalir">${LG('Salir', 'Exit')}</button><button class="btn primary" data-act="entSig">${s.i < s.ids.length - 1 ? LG('Siguiente pregunta', 'Next question') : LG('Terminar', 'Finish')}${ic('chevR')}</button></div></section>`;
}
function V_entrevista() {
  const e = entEstado(), qs = ENTREVISTA.filter(q => e.cat === 'todas' || q.cat === e.cat);
  return `${cab(LG('Practicar · Preparar la entrevista', 'Practise · Interview prep'), LG('Preparar la entrevista', 'Interview prep'),
    LG(`${ENTREVISTA.length} preguntas reales para puestos junior de riesgos, GRC y gobierno de la IA. Escribe tu respuesta, compárala con la respuesta modelo y haz un simulacro con tiempo.`, `${ENTREVISTA.length} real questions for junior risk, GRC and AI governance roles. Write your answer, compare it with the model answer and do a timed mock interview.`))}
  ${e.sim ? vistaSim() : `
  <section class="card ent-top" aria-labelledby="h-entp"><div><h2 id="h-entp" class="h3">${ic('target')}${LG('Tu preparación', 'Your preparation')}</h2>
    <p class="muted sm" id="ent-cnt">${LG(`${entListas()} de ${ENTREVISTA.length} preguntas listas`, `${entListas()} of ${ENTREVISTA.length} questions ready`)}</p>
    <div class="bar" id="ent-bar" role="progressbar" aria-label="${LG('Preguntas listas', 'Questions ready')}" aria-valuemin="0" aria-valuemax="${ENTREVISTA.length}" aria-valuenow="${entListas()}"><span data-w="${Math.round(100 * entListas() / ENTREVISTA.length)}"></span></div></div>
    <div class="row"><button class="btn primary" data-act="entSim">${ic('play')}${LG('Simulacro de 5 preguntas', '5-question mock interview')}</button><button class="btn" data-act="entDescargar">${ic('download')}${LG('Descargar mis respuestas', 'Download my answers')}</button></div>
    <p class="note sm">${ic('shield')}<span>${LG('Nunca presentes un laboratorio como experiencia laboral. Dilo claro: «en un proyecto de práctica…». Es más creíble y nadie te pillará en una mentira.', 'Never present a lab as work experience. Say it clearly: «in a practice project…». It is more credible and nobody will catch you in a lie.')}</span></p></section>
  <div class="seg-f" role="group" aria-label="${LG('Filtrar por tipo', 'Filter by type')}">${[{ id: 'todas', es: 'Todas', en: 'All' }, ...CAT_ENT].map(c => `<button class="btn sm" data-act="entCat" data-arg="${c.id}" aria-pressed="${e.cat === c.id}">${esc(tx(c))}</button>`).join('')}</div>
  <ul class="ents">${qs.map(q => tarjetaEnt(q, ENTREVISTA.indexOf(q) + 1)).join('')}</ul>`}`;
}
/* Descarga de tus respuestas, con la respuesta modelo al lado, sin scripts */
function descargarEntrevista() {
  const e = entEstado(), quien = S.perfil.nombre || LG('Candidato/a', 'Candidate');
  const html = `<!doctype html><html lang="${S.lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'"><title>${LG('Preparación de la entrevista', 'Interview preparation')}</title><style>${CSS_INFORME} blockquote{margin:.5em 0;padding:.6em 1em;border-left:3px solid #1a4fe0;background:#f3f5f7}.m{color:#2c3440}</style></head><body><article>
  <header><p class="eyebrow">RiskManager-Jr · ${LG('Preparar la entrevista', 'Interview prep')}</p><h1>${LG('Mis respuestas', 'My answers')}</h1><p>${esc(quien)} · ${fecha(new Date().toISOString())} · ${entListas()}/${ENTREVISTA.length} ${LG('listas', 'ready')}</p></header>
  ${ENTREVISTA.map((q, i) => `<section><h2>${i + 1}. ${esc(tx(q.q))}</h2><h3>${LG('Mi respuesta', 'My answer')}</h3><blockquote>${esc(e.resp[q.id] || '—')}</blockquote><h3>${LG('Respuesta modelo', 'Model answer')}</h3><div class="m">${modeloEnt(q)}</div></section>`).join('')}
  <footer><p>${LG('Generado con RiskManager-Jr, laboratorio de Yoandy Ramírez Delgado. Las respuestas STAR se apoyan en proyectos de práctica, no en experiencia laboral.', 'Generated with RiskManager-Jr, a lab by Yoandy Ramírez Delgado. STAR answers rely on practice projects, not work experience.')}</p></footer></article></body></html>`;
  descargar(`mi-entrevista-${new Date().toISOString().slice(0, 10)}.html`, html, 'text/html');
  S.events.entrevista = new Date().toISOString(); guardar(); toast(LG('Respuestas descargadas.', 'Answers downloaded.'), 'ok');
}

/* Redibujado parcial al escribir: marca la tarjeta, el icono, el contador y la barra sin tocar el texto que se escribe */
function refrescarEnt(id) {
  const q = preguntaEnt(id), d = document.querySelector(`[data-entd="${id}"]`); if (!q || !d) return;
  const lista = entLista(q), n = entListas();
  d.closest('.ent')?.classList.toggle('is-done', lista);
  const st = d.querySelector('summary .st'); if (st) st.outerHTML = estadoIc(lista);
  const c = $('#ent-cnt'); if (c) c.textContent = LG(`${n} de ${ENTREVISTA.length} preguntas listas`, `${n} of ${ENTREVISTA.length} questions ready`);
  const b = $('#ent-bar'); if (b) { b.setAttribute('aria-valuenow', n); const sp = b.querySelector('span'); if (sp) sp.style.width = Math.round(100 * n / ENTREVISTA.length) + '%'; }
}
