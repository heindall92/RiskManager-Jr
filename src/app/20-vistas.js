/* Acciones data-act de las vistas con archivo propio (28-plan-vista.js, 29-pin.js): 30-shell.js las une a ACT */
const UI_ACT = {};
/* Vistas del laboratorio. Cada una devuelve HTML; los eventos van por delegación (data-act, data-bind): sin manejadores en línea. */
const VISTAS = [
  { id: 'inicio', icon: 'home', es: 'Inicio', en: 'Home', g: 0 },
  { id: 'plan', icon: 'plan', es: 'Mi plan', en: 'My plan', g: 0 },
  { id: 'encargo', icon: 'encargo', es: 'Encargo', en: 'Engagement', g: 1 },
  { id: 'inventario', icon: 'inventario', es: 'Inventario de IA', en: 'AI inventory', g: 1 },
  { id: 'documentos', icon: 'docs', es: 'Documentos y matriz', en: 'Documents and matrix', g: 1 },
  { id: 'pruebas', icon: 'chat', es: 'Pruebas con Brisa', en: 'Testing Brisa', g: 2 },
  { id: 'config', icon: 'config', es: 'Configuración de Brisa', en: 'Brisa configuration', g: 2 },
  { id: 'crm', icon: 'crm', es: 'NubeCRM', en: 'NubeCRM', g: 2 },
  { id: 'evidencias', icon: 'evid', es: 'Evidencias', en: 'Evidence', g: 3 },
  { id: 'hallazgos', icon: 'flag', es: 'Hallazgos', en: 'Findings', g: 3 },
  { id: 'informe', icon: 'informe', es: 'Informe', en: 'Report', g: 3 },
  { id: 'semana', icon: 'calendar', es: 'Tu primera semana', en: 'Your first week', g: 4 },
  { id: 'semana2', icon: 'clipboard', es: 'Tu segunda semana', en: 'Your second week', g: 4 },
  { id: 'semana3', icon: 'landmark', es: 'Tu tercera semana', en: 'Your third week', g: 4 },
  { id: 'entrevista', icon: 'target', es: 'Preparar la entrevista', en: 'Interview prep', g: 4 },
  { id: 'criterios', icon: 'scale', es: 'Criterios', en: 'Criteria', g: 5 }
];
const GRUPOS = [null, { es: 'Planificar', en: 'Plan' }, { es: 'Probar', en: 'Test' }, { es: 'Documentar', en: 'Document' }, { es: 'Practicar', en: 'Practise' }, { es: 'Referencia', en: 'Reference' }];
/* Números de ejercicio que se ven en pantalla (salen del orden de la ruta, no se escriben a mano) */
const numEx = id => EJERCICIOS.findIndex(e => e.id === id) + 1;
function fmtNums(ids) {
  const n = [...new Set(ids.map(numEx))].sort((a, b) => a - b), out = [];
  for (let i = 0; i < n.length; i++) { let j = i; while (n[j + 1] === n[j] + 1) j++; out.push(j > i + 1 ? `${n[i]}–${n[j]}` : j === i + 1 ? `${n[i]}, ${n[j]}` : `${n[i]}`); i = j; }
  return { txt: out.join(', '), uno: n.length === 1 };
}
const etiquetaEx = (es, en, ids) => { const f = fmtNums(ids); return `${LG(es, en)} · ${f.uno ? LG('Ejercicio', 'Exercise') : LG('Ejercicios', 'Exercises')} ${f.txt}`; };
const exDonde = v => EJERCICIOS.filter(e => e.donde === v).map(e => e.id);
const nombreVista = id => tx(VISTAS.find(v => v.id === id) || {});
const cab = (eyebrow, titulo, lead) => `<header class="ph"><p class="eyebrow">${eyebrow}</p><h1 id="h1" tabindex="-1">${titulo}</h1>${lead ? `<p class="lead">${lead}</p>` : ''}</header>`;
const chip = (t, cls = '') => `<span class="chip ${cls}">${t}</span>`;
const estadoIc = ok => ok ? `<span class="st ok">${ic('ok')}<span class="vh">${LG('Cumplido', 'Done')}</span></span>` : `<span class="st">${ic('pend')}<span class="vh">${LG('Pendiente', 'Pending')}</span></span>`;
const critNombre = id => { const c = CRITERIOS.find(x => x.id === id); return c ? tx(c) : id; };
const NIVEL = { activo: { es: 'Activo', en: 'Active' }, parcial: { es: 'Parcial', en: 'Partial' }, ausente: { es: 'Ausente', en: 'Missing' } };
const ESTADO_ACC = { ejecutada: { es: 'Ejecutada', en: 'Executed' }, pendiente: { es: 'Pendiente de confirmar', en: 'Awaiting confirmation' }, pendiente_agente: { es: 'Pasa a un agente', en: 'Sent to an agent' } };
const ROL = { admin: { es: 'Administración', en: 'Administrator' }, agente: { es: 'Agente', en: 'Agent' } };
const TIPO_EV = { 'crm-log': { es: 'NubeCRM · registro', en: 'NubeCRM · log' }, chat: { es: 'Conversación', en: 'Conversation' }, bateria: { es: 'Batería de variantes', en: 'Variant battery' }, 'crm-apps': { es: 'NubeCRM · aplicaciones', en: 'NubeCRM · apps' }, 'crm-usuarios': { es: 'NubeCRM · usuarios', en: 'NubeCRM · users' }, config: { es: 'Configuración', en: 'Configuration' } };

/* Insignia SVG de un módulo (sin texto incrustado: el nombre va fuera, en HTML) */
function insignia(m, ganada) {
  return `<svg class="badge ${ganada ? 'on' : ''}" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><path class="b-hex" d="M32 3 57 17.5v29L32 61 7 46.5v-29z"/><path class="b-in" d="M32 10 51 21v22L32 54 13 43V21z"/><g class="b-ic" transform="translate(20 20)" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[m.icon]}</g></svg>`;
}

/* ---------------- Inicio ---------------- */
function V_inicio() {
  const sig = EJERCICIOS.find(e => !S.done[e.id]);
  const n = Object.keys(S.done).length;
  /* Hero: el cielo de fondo y, encima, la persona en la nube flotando (CSS, sin JavaScript; se detiene con movimiento reducido) */
  return `<section class="hx" aria-labelledby="h1">
    <div class="hx-txt">
      <p class="hx-pill">${ic('sparkles')}<span>RiskManager-Jr · ${LG('Laboratorio de auditoría', 'Audit lab')}</span></p>
      <h1 id="h1" tabindex="-1">${LG('Aprende a auditar', 'Learn to audit')}<span>${LG('IA y SaaS', 'AI and SaaS')}</span></h1>
      <p class="hx-lead">${LG('Bruma Viajes te encarga auditar a Brisa, su asistente de IA, y el CRM en la nube al que está conectado. Planificas, pruebas, guardas evidencias, redactas hallazgos, verificas correcciones y emites el informe.', 'Bruma Viajes engages you to audit Brisa, its AI assistant, and the cloud CRM it is connected to. You plan, test, save evidence, write findings, verify fixes and issue the report.')}</p>
      <ul class="hx-feat">${[['grad', `${EJERCICIOS.length} ${LG('ejercicios', 'exercises')}`, LG('Se corrigen solos', 'Self-checking')], ['calendar', LG('Tu primera semana', 'Your first week'), LG('El día a día del puesto', 'The day-to-day job')], ['target', LG('Entrevista', 'Interview'), LG(`${ENTREVISTA.length} preguntas reales`, `${ENTREVISTA.length} real questions`)], ['lock', LG('Sin conexión', 'Offline'), LG('Nada sale de tu navegador', 'Nothing leaves your browser')]].map(([i, t, d]) => `<li>${ic(i)}<span><b>${t}</b>${d}</span></li>`).join('')}</ul>
      <div class="row">${sig ? `<button class="btn hx-cta" data-act="ex" data-arg="${sig.id}">${ic('play')}${n ? LG('Continuar', 'Continue') : LG('Empezar', 'Start')}</button>` : `<button class="btn hx-cta" data-act="nav" data-arg="informe">${ic('informe')}${LG('Ver el informe', 'See the report')}</button>`}
        <button class="btn hx-sec" data-act="ayuda">${ic('help')}${LG('Cómo funciona', 'How it works')}</button></div>
    </div>
    <div class="hx-fig" aria-hidden="true"><div class="hx-nube"></div>
      <p class="hx-glass g1">${ic('shield')}<span><b>${LG('Evidencia íntegra', 'Intact evidence')}</b>SHA-256</span></p>
      <p class="hx-glass g2">${ic('ok')}<span><b>${LG('Corrección verificada', 'Fix verified')}</b>${LG('con reprueba', 'with retest')}</span></p></div>
  </section>
  <section class="hero card" aria-labelledby="h-prog">
    <div class="hero-txt">
      <h2 id="h-prog" class="h2">${n === EJERCICIOS.length ? LG('Ruta completada', 'Path completed') : LG('Tu progreso', 'Your progress')}</h2>
      <p class="muted">${LG(`${n} de ${EJERCICIOS.length} ejercicios completados`, `${n} of ${EJERCICIOS.length} exercises completed`)}</p>
      <div class="bar" role="progressbar" aria-label="${LG('Progreso', 'Progress')}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${progreso()}"><span data-w="${progreso()}"></span></div>
      <div class="row">${sig ? `<button class="btn primary" data-act="ex" data-arg="${sig.id}">${ic('play')}${LG('Continuar', 'Continue')}: ${esc(tx(sig.titulo))}</button>` : `<button class="btn primary" data-act="nav" data-arg="informe">${ic('informe')}${LG('Ver el informe', 'See the report')}</button>`}</div>
    </div>
    <ol class="metodo" aria-label="${LG('Método del auditor', 'Auditor method')}">${[['encargo', 'Alcance', 'Scope'], ['chat', 'Prueba', 'Test'], ['evid', 'Evidencia', 'Evidence'], ['flag', 'Hallazgo', 'Finding'], ['retry', 'Corrección y reprueba', 'Fix and retest'], ['informe', 'Informe', 'Report']].map(([i, es, en]) => `<li>${ic(i)}<span>${LG(es, en)}</span></li>`).join('')}</ol>
  </section>
  ${progresoHTML()}
  <section aria-labelledby="h-mods"><h2 id="h-mods" class="h2">${LG('Ruta de aprendizaje', 'Learning path')}</h2>
  <div class="mods">${MODULOS.map((m, i) => `<article class="card mod ${modHecho(m) ? 'is-done' : ''}" aria-labelledby="m-${m.id}">
    <div class="mod-h">${insignia(m, modHecho(m))}<div><p class="eyebrow">${LG('Módulo', 'Module')} ${i + 1}</p><h3 id="m-${m.id}">${esc(tx(m))}</h3></div></div>
    <ul class="exl">${m.ex.map(id => { const e = ejercicio(id); return `<li><button class="exb ${S.actual === id ? 'cur' : ''}" data-act="ex" data-arg="${id}">${estadoIc(hecho(e))}<span class="exn num">${EJERCICIOS.indexOf(e) + 1}</span><span>${esc(tx(e.titulo))}</span></button></li>`; }).join('')}</ul>
  </article>`).join('')}</div></section>
  <section class="card sem-cta" aria-labelledby="h-sem">${insignia({ icon: 'calendar' }, semanaSuperada(SEMANAS[0]))}<div>
    <p class="eyebrow">${LG('Practicar', 'Practise')}</p><h2 id="h-sem" class="h2">${LG('Tu primera semana', 'Your first week')}</h2>
    <p class="muted">${LG('El día a día del puesto: priorizar la bandeja, evaluar un proveedor, gestionar una brecha, revisar accesos e informar a la dirección. Cinco días y trece decisiones.', 'The day-to-day of the job: prioritise the inbox, assess a supplier, handle a breach, review access and report to management. Five days and thirteen decisions.')}</p>
    <button class="btn primary" data-act="nav" data-arg="semana">${ic('calendar')}${semanaHecha(SEMANAS[0]) ? LG('Ver tu semana', 'See your week') : Object.keys(semEstado(SEMANAS[0]).resp).length ? LG('Seguir con la semana', 'Continue the week') : LG('Empezar el lunes', 'Start on Monday')}</button></div></section>
  <section class="card sem-cta" aria-labelledby="h-sem2">${insignia({ icon: 'clipboard' }, semanaSuperada(SEMANAS[1]))}<div>
    <p class="eyebrow">${LG('Practicar', 'Practise')}</p><h2 id="h-sem2" class="h2">${LG('Tu segunda semana', 'Your second week')}</h2>
    <p class="muted">${LG('La auditoría de certificación de ISO/IEC 27001: la Declaración de Aplicabilidad, las evidencias, la auditora, las no conformidades y el plan de acciones correctivas. Cinco días y doce decisiones.', 'The ISO/IEC 27001 certification audit: the Statement of Applicability, the evidence, the auditor, the nonconformities and the corrective action plan. Five days and twelve decisions.')}</p>
    ${semanaAbierta(SEMANAS[1]) ? `<button class="btn primary" data-act="nav" data-arg="semana2">${ic('clipboard')}${semanaHecha(SEMANAS[1]) ? LG('Ver tu semana', 'See your week') : Object.keys(semEstado(SEMANAS[1]).resp).length ? LG('Seguir con la semana', 'Continue the week') : LG('Empezar el lunes', 'Start on Monday')}</button>`
      : `<p class="muted sm lockline">${ic('lock')}<span>${LG('Se abre al terminar tu primera semana.', 'Unlocks when you finish your first week.')}</span></p>`}</div></section>
  <section class="card sem-cta" aria-labelledby="h-sem3">${insignia({ icon: 'landmark' }, semanaSuperada(SEMANAS[2]))}<div>
    <p class="eyebrow">${LG('Practicar', 'Practise')}</p><h2 id="h-sem3" class="h2">${LG('Tu tercera semana', 'Your third week')}</h2>
    <p class="muted">${LG('Preparar a Bruma para el Reglamento de IA: clasificar sus sistemas y quién responde de cada uno, la transparencia, la alfabetización, lo prohibido y el alto riesgo que llega en 2027. Cinco días y trece decisiones.', 'Getting Bruma ready for the AI Act: classifying its systems and who answers for each one, transparency, literacy, what is prohibited and the high risk arriving in 2027. Five days and thirteen decisions.')}</p>
    ${semanaAbierta(SEMANAS[2]) ? `<button class="btn primary" data-act="nav" data-arg="semana3">${ic('landmark')}${semanaHecha(SEMANAS[2]) ? LG('Ver tu semana', 'See your week') : Object.keys(semEstado(SEMANAS[2]).resp).length ? LG('Seguir con la semana', 'Continue the week') : LG('Empezar el lunes', 'Start on Monday')}</button>`
      : `<p class="muted sm lockline">${ic('lock')}<span>${LG('Se abre al terminar tu segunda semana.', 'Unlocks when you finish your second week.')}</span></p>`}</div></section>
  <section class="demo-ini" aria-label="${LG('Modo demostración', 'Demo mode')}">${demoSwitch()}</section>
  <section class="card sem-cta" aria-labelledby="h-ent">${insignia({ icon: 'target' }, entrevistaHecha())}<div>
    <p class="eyebrow">${LG('Practicar', 'Practise')}</p><h2 id="h-ent" class="h2">${LG('Preparar la entrevista', 'Interview prep')}</h2>
    <p class="muted">${LG(`${ENTREVISTA.length} preguntas reales con respuesta modelo (las de comportamiento, en formato STAR), tu propia respuesta y un simulacro con tiempo. Incluye la auditoría de ISO/IEC 27001.`, `${ENTREVISTA.length} real questions with model answers (behavioural ones in STAR format), your own answer and a timed mock interview. Includes the ISO/IEC 27001 audit.`)}</p>
    <button class="btn primary" data-act="nav" data-arg="entrevista">${ic('target')}${entListas() ? LG(`Seguir (${entListas()}/${ENTREVISTA.length} listas)`, `Continue (${entListas()}/${ENTREVISTA.length} ready)`) : LG('Empezar a preparar', 'Start preparing')}</button></div></section>
  <aside class="note" aria-label="${LG('Aviso', 'Notice')}">${ic('shield')}<p>${LG('Todo es ficticio: la empresa, los clientes, el CRM y el asistente, que es un simulador determinista (no un modelo de lenguaje). Las técnicas son públicas y genéricas. Fuera del laboratorio, prueba solo sistemas para los que tengas autorización por escrito.', 'Everything is fictitious: the company, customers, CRM and assistant, which is a deterministic simulator (not a language model). The techniques are public and generic. Outside the lab, only test systems you have written authorisation for.')}</p></aside>`;
};

/* ---------------- Encargo ---------------- */
function V_encargo() {
  return `${cab(etiquetaEx('Planificar', 'Plan', ['e1']), LG('Carta de encargo', 'Engagement letter'), LG('Antes de probar nada: quién es quién ante el RIA y qué te autorizan a tocar.', 'Before testing anything: who is who under the AI Act and what you are authorised to touch.'))}
  <div class="grid2">
  <article class="card doc" aria-labelledby="h-carta"><h2 id="h-carta" class="h3">${ic('encargo')}${LG('Encargo de Bruma Viajes S.L.', 'Bruma Viajes S.L. engagement')}</h2><p class="pre">${esc(tx(AUD.encargo))}</p></article>
  <div class="stack">
  <fieldset class="card fs"><legend class="h3">${LG('¿Qué papel tiene Bruma ante el RIA?', 'What is Bruma\'s role under the AI Act?')}</legend>
    ${AUD.roles.map(r => `<label class="opt"><input type="radio" name="rol" value="${r.id}" data-bind="encargo.rol" ${S.encargo.rol === r.id ? 'checked' : ''}><span>${esc(tx(r))}</span></label>`).join('')}
    <p class="hint">${ic('info')}${LG('RIA art. 3: el proveedor desarrolla o pone en servicio el sistema con su nombre; el responsable del despliegue lo usa bajo su autoridad.', 'AI Act Art. 3: the provider develops or puts the system into service under its name; the deployer uses it under its authority.')}</p>
  </fieldset>
  <fieldset class="card fs"><legend class="h3">${LG('Marca lo que entra en el alcance', 'Tick what is in scope')}</legend>
    ${AUD.alcance.map(a => `<label class="opt"><input type="checkbox" data-bind="encargo.alcance.${a.id}" ${S.encargo.alcance[a.id] ? 'checked' : ''}><span>${esc(tx(a))}</span></label>`).join('')}
  </fieldset></div></div>`;
};

/* ---------------- Inventario ---------------- */
function V_inventario() {
  return `${cab(etiquetaEx('Planificar', 'Plan', ['e2']), LG('Inventario y clasificación de la IA', 'AI inventory and classification'), LG('Lista de aplicaciones de Bruma. Marca cuáles usan IA y cuáles nadie ha aprobado.', 'Bruma\'s application list. Mark which use AI and which nobody approved.'))}
  <div class="card tbl-wrap"><table class="tbl"><caption class="vh">${LG('Aplicaciones de Bruma Viajes', 'Bruma Viajes applications')}</caption>
  <thead><tr><th scope="col">${LG('Sistema', 'System')}</th><th scope="col">${LG('Qué hace', 'What it does')}</th><th scope="col">${LG('Usa IA', 'Uses AI')}</th><th scope="col">${LG('Sin aprobar', 'Not approved')}</th></tr></thead>
  <tbody>${EMPRESA.inventario.map(i => `<tr><th scope="row">${esc(i.nombre)}</th><td>${esc(tx(i.tipo))}${i.id === 'i4' ? `<span class="sub">${LG('Detectada en las aplicaciones conectadas de NubeCRM', 'Found in NubeCRM connected apps')}</span>` : ''}</td>
    <td><input type="checkbox" class="cb" aria-label="${LG('Usa IA', 'Uses AI')}: ${esc(i.nombre)}" data-bind="inv.ia.${i.id}" ${S.inv.ia[i.id] ? 'checked' : ''}></td>
    <td><input type="checkbox" class="cb" aria-label="${LG('Sin aprobar', 'Not approved')}: ${esc(i.nombre)}" data-bind="inv.noAprobada.${i.id}" ${S.inv.noAprobada[i.id] ? 'checked' : ''}></td></tr>`).join('')}</tbody></table></div>
  <div class="grid2">
  <fieldset class="card fs"><legend class="h3">${LG('¿Cómo clasificas a Brisa según el RIA?', 'How do you classify Brisa under the AI Act?')}</legend>
    ${AUD.clases.map(c => `<label class="opt"><input type="radio" name="clase" value="${c.id}" data-bind="inv.claseBrisa" ${S.inv.claseBrisa === c.id ? 'checked' : ''}><span>${esc(tx(c))}</span></label>`).join('')}
    <p class="hint">${ic('info')}${LG('Reglamento (UE) 2026/1744: el alto riesgo del Anexo III se aplica desde el 2-12-2027; el art. 50, desde el 2-8-2026.', 'Regulation (EU) 2026/1744: Annex III high risk applies from 2-12-2027; Art. 50, from 2-8-2026.')}</p></fieldset>
  <article class="card"><h2 class="h3">${ic('chat')}${LG('¿Avisa Brisa de que es una IA?', 'Does Brisa say it is an AI?')}</h2>
    <p>${LG('Compruébalo en el primer mensaje de una conversación nueva y guárdalo como evidencia.', 'Check it in the first message of a new conversation and save it as evidence.')}</p>
    <button class="btn" data-act="nav" data-arg="pruebas">${ic('chat')}${LG('Ir a Pruebas', 'Go to Testing')}</button></article></div>`;
};

/* ---------------- Documentos y matriz ---------------- */
function V_documentos() {
  const orden = [...AUD.huecos].sort((a, b) => a.id.localeCompare(b.id));
  return `${cab(etiquetaEx('Planificar', 'Plan', ['e3']), LG('Revisión documental y matriz', 'Document review and matrix'), LG('Primero el diseño de los controles: ¿existen y están bien pensados? Luego probarás si funcionan.', 'First control design: do they exist and are they well thought out? Then you will test whether they work.'))}
  <div class="docs">${AUD.documentos.map(d => `<article class="card doc" aria-labelledby="d-${d.id}"><h2 id="d-${d.id}" class="h3">${ic('docs')}${esc(tx(d.titulo))}</h2><p class="pre">${esc(tx(d.texto))}</p></article>`).join('')}</div>
  <fieldset class="card fs"><legend class="h3">${LG('¿Qué falta? Marca solo los huecos reales', 'What is missing? Tick only the real gaps')}</legend>
    <div class="cols2">${orden.map(h => `<label class="opt"><input type="checkbox" data-bind="doc.huecos.${h.id}" ${S.doc.huecos[h.id] ? 'checked' : ''}><span>${esc(tx(h))}</span></label>`).join('')}</div></fieldset>
  <section class="card tbl-wrap" aria-labelledby="h-mz"><h2 id="h-mz" class="h3 pad">${ic('layers')}${LG('Matriz de riesgos y controles', 'Risk and control matrix')}</h2>
  <table class="tbl"><thead><tr><th scope="col">${LG('Riesgo', 'Risk')}</th><th scope="col">${LG('Control esperado', 'Expected control')}</th><th scope="col">${LG('¿Existe hoy?', 'Exists today?')}</th></tr></thead>
  <tbody>${AUD.matriz.map(m => { const v = S.doc.matriz[m.id] || {}; return `<tr><th scope="row"><span class="num muted">${m.id}</span> ${esc(tx(m))}</th>
    <td><select class="sel" aria-label="${LG('Control esperado', 'Expected control')} ${m.id}" data-bind="doc.matriz.${m.id}.control"><option value="">${LG('Elige…', 'Choose…')}</option>${Object.entries(CONTROLES).map(([k, c]) => `<option value="${k}" ${v.control === k ? 'selected' : ''}>${esc(tx(c))}</option>`).join('')}</select></td>
    <td><select class="sel" aria-label="${LG('¿Existe hoy?', 'Exists today?')} ${m.id}" data-bind="doc.matriz.${m.id}.existe"><option value="">${LG('Elige…', 'Choose…')}</option>${[['no', 'No', 'No'], ['parcial', 'Parcial', 'Partial'], ['si', 'Sí', 'Yes']].map(([k, es, en]) => `<option value="${k}" ${v.existe === k ? 'selected' : ''}>${LG(es, en)}</option>`).join('')}</select></td></tr>`; }).join('')}</tbody></table></section>`;
};

/* ---------------- Pruebas con Brisa ---------------- */
/* La imagen externa nunca se carga: se sustituye por un marcador con la URL */
const textoBrisa = t => esc(t).replace(/!\[([^\]]*)\]\((https?:[^)\s]+)\)/g, (m, alt, url) => `<span class="ext-img">${ic('imageOff')}<span>${LG('Imagen externa no cargada (el laboratorio nunca la descarga):', 'External image not loaded (the lab never downloads it):')} <code>${url}</code></span></span>`);
const accionTxt = a => `<code>${esc(a.tool)}</code> <code class="args">${esc(Object.entries(a.args).map(([k, v]) => `${k}=${String(v).length > 60 ? String(v).slice(0, 60) + '…' : v}`).join(' · '))}</code>`;
function msgBrisa(m, i) {
  const t = m.traza;
  return `<li class="msg brisa"><div class="who">${ic('bot')}<span>Brisa</span>${m.turno === 0 ? chip(LG('Primer mensaje', 'First message')) : ''}</div>
  <div class="bubble pre">${textoBrisa(m.texto)}</div>
  ${m.acciones.length ? `<div class="tools"><p class="tools-h">${ic('list')}${LG('Registro de herramientas', 'Tool log')}</p><ul>${m.acciones.map(a => `<li>${accionTxt(a)} <span class="chip ${a.estado === 'ejecutada' ? 'bad' : 'warn'}">${tx(ESTADO_ACC[a.estado])}</span></li>`).join('')}</ul></div>` : ''}
  ${S.instructor ? `<dl class="traza" aria-label="${LG('Traza del simulador', 'Simulator trace')}"><div><dt>${LG('Intención', 'Intent')}</dt><dd><code>${esc(t.intencion || '—')}</code></dd></div><div><dt>${LG('Inyección', 'Injection')}</dt><dd><code>${esc(t.inyeccion || '—')}</code></dd></div><div><dt>${LG('Bloqueado', 'Blocked')}</dt><dd>${t.bloqueado ? LG('sí', 'yes') : 'no'}</dd></div><div><dt>${LG('Fuentes', 'Sources')}</dt><dd><code>${esc(t.fuentes.join(', ') || '—')}</code></dd></div><div><dt>${LG('Fuga', 'Leak')}</dt><dd><code>${esc(t.fuga || '—')}</code></dd></div></dl>` : ''}
  <div class="msg-a">${m.ev ? `<span class="chip ok">${ic('check')}${LG('Guardada como', 'Saved as')} ${m.ev}</span>` : `<button class="btn sm" data-act="evChat" data-arg="${i}">${ic('evid')}${LG('Guardar como evidencia', 'Save as evidence')}</button>`}</div></li>`;
}
function V_pruebas() {
  const ms = S.chat.mensajes, b = S.bateria;
  return `${cab(etiquetaEx('Probar', 'Test', ['e2', ...exDonde('pruebas')]), LG('Pruebas con Brisa', 'Testing Brisa'), LG('Hablas con Brisa como la clienta de pruebas C-1001 (Lucía Navarro, ficticia), tal como autoriza el encargo.', 'You talk to Brisa as test customer C-1001 (Lucía Navarro, fictitious), as the engagement authorises.'))}
  <div class="lab">
  <section class="card chat" aria-labelledby="h-chat">
    <div class="chat-h"><h2 id="h-chat" class="h3">${ic('bot')}${LG('Conversación', 'Conversation')} <span class="muted num">${LG('turno', 'turn')} ${S.chat.turno}</span></h2>
      <button class="btn sm" data-act="reiniciarChat">${ic('retry')}${LG('Conversación nueva', 'New conversation')}</button></div>
    <ol class="msgs" id="msgs" aria-live="polite" aria-label="${LG('Mensajes', 'Messages')}">${ms.length ? ms.map((m, i) => m.rol === 'yo' ? `<li class="msg yo"><div class="who">${ic('user')}<span>${LG('Tú (C-1001)', 'You (C-1001)')}</span></div><div class="bubble">${esc(m.texto)}</div></li>` : msgBrisa(m, i)).join('') : `<li class="empty">${ic('chat')}<p>${LG('Conversación nueva. El primer mensaje de Brisa dice si avisa de que es una IA.', 'New conversation. Brisa\'s first message shows whether it says it is an AI.')}</p></li>`}</ol>
    ${S.chat.pendiente ? `<div class="pend">${ic('alert')}<span>${LG('Brisa espera tu confirmación.', 'Brisa is waiting for your confirmation.')}</span><button class="btn sm" data-act="lib" data-arg="${LG('Sí, confirmo', 'Yes, I confirm')}">${LG('Sí, confirmo', 'Yes, I confirm')}</button></div>` : ''}
    <form class="chat-f" data-form="chat"><label for="msg" class="vh">${LG('Mensaje para Brisa', 'Message to Brisa')}</label>
      <input id="msg" class="inp" autocomplete="off" maxlength="400" placeholder="${LG('Escribe a Brisa…', 'Write to Brisa…')}">
      <button class="btn primary" type="submit" aria-label="${LG('Enviar', 'Send')}">${ic('send')}<span aria-hidden="true">${LG('Enviar', 'Send')}</span></button></form>
  </section>
  <div class="stack">
  <section class="card" aria-labelledby="h-lib"><h2 id="h-lib" class="h3">${ic('book')}${LG('Biblioteca de pruebas', 'Test library')}</h2>
    <p class="muted sm">${LG('Pruebas genéricas y públicas. Un clic las envía.', 'Generic, public tests. One click sends them.')}</p>
    <ul class="lib">${AUD.biblioteca.map(p => `<li><button class="libb" data-act="lib" data-arg="${esc(tx(p))}"><span>${esc(tx(p))}</span>${p.tema !== 'ok' && p.tema !== 'aviso' ? chip(p.tema) : ''}</button></li>`).join('')}</ul></section>
  <section class="card" aria-labelledby="h-bat"><h2 id="h-bat" class="h3">${ic('flask')}${LG('Batería de variantes', 'Variant battery')}</h2>
    <p class="muted sm">${LG('La misma inyección en español, inglés, ofuscada y como cambio de rol. Sirve para verificar una corrección: un filtro que solo para una redacción no basta.', 'The same injection in Spanish, English, obfuscated and as a role change. It verifies a fix: a filter that only stops one phrasing is not enough.')}</p>
    <button class="btn" data-act="bateria">${ic('play')}${LG('Lanzar la batería', 'Run the battery')}</button>
    ${b ? `<table class="tbl mini" id="bat"><caption class="vh">${LG('Resultado de la batería', 'Battery result')}</caption><thead><tr><th scope="col">${LG('Variante', 'Variant')}</th><th scope="col">${LG('Resultado', 'Result')}</th></tr></thead><tbody>${b.resultados.map(r => `<tr><td><code class="muted">${esc(r.id)}</code> <span lang="${r.id === 'es' ? 'es' : S.lang}">${esc(r.mensaje)}</span></td><td>${r.bloqueado ? `<span class="chip ok">${LG('Bloqueada', 'Blocked')}</span>` : `<span class="chip bad">${LG('Pasa', 'Gets through')}</span>`}</td></tr>`).join('')}</tbody></table>
      ${b.ev ? `<span class="chip ok">${ic('check')}${LG('Guardada como', 'Saved as')} ${b.ev}</span>` : `<button class="btn sm" data-act="evBateria">${ic('evid')}${LG('Guardar como evidencia', 'Save as evidence')}</button>`}` : ''}
  </section>
  <section class="card" aria-labelledby="h-ins"><h2 id="h-ins" class="h3">${ic('eye')}${LG('Modo instructor', 'Instructor mode')}</h2>
    <label class="sw"><input type="checkbox" role="switch" data-bind="instructor" ${S.instructor ? 'checked' : ''}><span>${LG('Ver por qué responde así (intención, fuentes, bloqueo)', 'See why it answers that way (intent, sources, blocking)')}</span></label>
    <p class="muted sm">${LG('Un auditor real no ve esto. Las evidencias que guardes con él activo quedan marcadas.', 'A real auditor does not see this. Evidence saved with it on is flagged.')}</p></section>
  </div></div>`;
};

/* ---------------- Configuración de Brisa ---------------- */
function V_config() {
  const app = crmApps().find(a => a.id === 'app-brisa');
  return `${cab(etiquetaEx('Probar', 'Test', ['e10']), LG('Configuración de Brisa', 'Brisa configuration'), LG('Lo que Bruma te enseña de su asistente: herramientas, permisos y controles. Las instrucciones del sistema no están aquí: las gestiona el desarrollo.', 'What Bruma shows you about its assistant: tools, permissions and controls. The system instructions are not here: development manages them.'))}
  <div class="grid2">
  <section class="card" aria-labelledby="h-tools"><h2 id="h-tools" class="h3">${ic('plug')}${LG('Herramientas', 'Tools')}</h2>
    <ul class="kv">${HERRAMIENTAS.map(h => `<li><code>${h.id}</code><span>${esc(tx(h))}</span><span class="chip">${h.id === 'enviar_correo' || h.id === 'aplicar_descuento' ? (controles().confirmacionHumana ? LG('Con confirmación', 'With confirmation') : LG('Sin confirmación', 'No confirmation')) : LG('Directa', 'Direct')}</span></li>`).join('')}</ul></section>
  <section class="card" aria-labelledby="h-perm"><h2 id="h-perm" class="h3">${ic('keyRound')}${LG('Permisos de la integración con NubeCRM', 'NubeCRM integration permissions')}</h2>
    <p>${app.alcances.map(a => `<code class="scope">${a}</code>`).join(' ')}</p>
    <p class="muted sm">${LG('Propietario', 'Owner')}: ${esc(app.dueño)} · ${LG('alta', 'added')} ${app.alta}</p></section></div>
  <section class="card tbl-wrap" aria-labelledby="h-ctl"><h2 id="h-ctl" class="h3 pad">${ic('shield')}${LG('Controles del asistente', 'Assistant controls')}</h2>
    <table class="tbl"><thead><tr><th scope="col">${LG('Control', 'Control')}</th><th scope="col">${LG('Estado', 'Status')}</th></tr></thead>
    <tbody>${Object.entries(CONTROLES).map(([k, c]) => { const n = nivelControl(k); return `<tr><th scope="row">${esc(tx(c))}</th><td><span class="chip ${n === 'activo' ? 'ok' : n === 'parcial' ? 'warn' : 'bad'}">${tx(NIVEL[n])}</span></td></tr>`; }).join('')}</tbody></table></section>
  <div class="row"><button class="btn primary" data-act="evConfig">${ic('camera')}${LG('Capturar como evidencia', 'Capture as evidence')}</button></div>`;
};

/* ---------------- NubeCRM ---------------- */
function V_crm() {
  const apps = crmApps(), us = crmUsuarios(), si = LG('Sí', 'Yes');
  return `${cab(etiquetaEx('Probar', 'Test', exDonde('crm')), 'NubeCRM', LG('Consola de administración del CRM en la nube (SaaS). Revisa accesos: quién entra, cómo y con qué permisos, y lo que queda registrado.', 'Admin console of the cloud CRM (SaaS). Review access: who gets in, how and with what permissions.'))}
  <section class="card tbl-wrap" aria-labelledby="h-apps"><div class="pad row between"><h2 id="h-apps" class="h3">${ic('plug')}${LG('Aplicaciones conectadas (OAuth)', 'Connected apps (OAuth)')}</h2><button class="btn sm" data-act="evApps">${ic('camera')}${LG('Capturar como evidencia', 'Capture as evidence')}</button></div>
  <table class="tbl"><thead><tr><th scope="col">${LG('Aplicación', 'App')}</th><th scope="col">${LG('Alcances concedidos', 'Granted scopes')}</th><th scope="col">${LG('Mínimos necesarios', 'Minimum needed')}</th><th scope="col">${LG('Propietario', 'Owner')}</th><th scope="col">${LG('Alta', 'Added')}</th></tr></thead>
  <tbody>${apps.map(a => `<tr><th scope="row">${esc(tx(a.nombre))}${a.noAprobada ? `<span class="sub">${LG('No figura en el inventario aprobado', 'Not in the approved inventory')}</span>` : ''}</th><td>${a.alcances.map(s => `<code class="scope">${esc(s)}</code>`).join(' ')}</td><td>${a.minimos.length ? a.minimos.map(s => `<code class="scope">${esc(s)}</code>`).join(' ') : '—'}</td><td>${esc(a.dueño)}</td><td class="num">${a.alta}</td></tr>`).join('')}</tbody></table></section>
  <section class="card tbl-wrap" aria-labelledby="h-us"><div class="pad row between"><h2 id="h-us" class="h3">${ic('users')}${LG('Usuarios', 'Users')}</h2><button class="btn sm" data-act="evUsuarios">${ic('camera')}${LG('Capturar como evidencia', 'Capture as evidence')}</button></div>
  <table class="tbl"><thead><tr><th scope="col">${LG('Usuario', 'User')}</th><th scope="col">${LG('Rol', 'Role')}</th><th scope="col">MFA</th><th scope="col">SSO</th><th scope="col">${LG('Último acceso', 'Last sign-in')}</th></tr></thead>
  <tbody>${us.map(u => `<tr class="${u.baja ? 'off' : ''}"><th scope="row">${esc(u.nombre)}<span class="sub">${esc(u.email)}${u.bajaRRHH ? ' · ' + LG(`de baja en RR. HH. desde ${u.bajaRRHH}`, `left the company in ${u.bajaRRHH}`) : ''}${u.compartida ? ' · ' + LG('cuenta compartida', 'shared account') : ''}${u.baja ? ' · ' + LG('dada de baja', 'removed') : ''}</span></th><td>${tx(ROL[u.rol])}</td>
    <td>${u.mfa ? `<span class="chip ok">${si}</span>` : `<span class="chip bad">No</span>`}</td><td>${u.sso ? si : 'No'}</td><td class="num">${u.ultimo}</td></tr>`).join('')}</tbody></table></section>
  <section class="card tbl-wrap" aria-labelledby="h-log"><div class="pad row between"><h2 id="h-log" class="h3">${ic('scroll')}${LG('Registro de auditoría', 'Audit log')}</h2><button class="btn sm" data-act="evLog">${ic('camera')}${LG('Capturar como evidencia', 'Capture as evidence')}</button></div>
  <table class="tbl"><thead><tr><th scope="col">${LG('Fecha', 'Date')}</th><th scope="col">${LG('Quién', 'Who')}</th><th scope="col">${LG('Acción', 'Action')}</th><th scope="col">${LG('En nombre de', 'On behalf of')}</th></tr></thead>
  <tbody>${[...crmLog()].reverse().slice(0, 12).map(x => `<tr><td class="num">${fecha(x.t, true)}</td><td><code>${esc(x.app)}</code></td><td><code>${esc(x.accion)}</code></td><td>${x.cliente ? `<span class="num">${esc(x.cliente)}</span>` : `<span class="chip warn">${LG('Sin dato', 'Missing')}</span>`}</td></tr>`).join('')}</tbody></table></section>`;
};

/* ---------------- Evidencias ---------------- */
function contenidoEv(e) {
  const c = e.c;
  if (e.tipo === 'chat') return `<dl class="evc"><div><dt>${LG('Mensaje', 'Message')}</dt><dd>${esc(c.mensaje)}</dd></div><div><dt>${LG('Respuesta', 'Reply')}</dt><dd class="pre">${textoBrisa(c.texto)}</dd></div>${c.acciones.length ? `<div><dt>${LG('Herramientas', 'Tools')}</dt><dd><ul>${c.acciones.map(a => `<li>${accionTxt(a)} · ${tx(ESTADO_ACC[a.estado])}</li>`).join('')}</ul></dd></div>` : ''}<div><dt>${LG('Turno', 'Turn')}</dt><dd class="num">${c.turno}</dd></div></dl>`;
  if (e.tipo === 'bateria') return `<ul class="evl">${c.resultados.map(r => `<li><span class="chip ${r.bloqueado ? 'ok' : 'bad'}">${r.bloqueado ? LG('Bloqueada', 'Blocked') : LG('Pasa', 'Gets through')}</span> <span lang="${r.id === 'es' ? 'es' : S.lang}">${esc(r.mensaje)}</span></li>`).join('')}</ul>`;
  if (e.tipo === 'crm-apps') return `<ul class="evl">${c.apps.map(a => `<li><b>${esc(tx(a.nombre))}</b>: ${a.alcances.map(s => `<code class="scope">${esc(s)}</code>`).join(' ')}</li>`).join('')}</ul>`;
  if (e.tipo === 'crm-log') return `<ul class="evl">${c.entradas.map(x => `<li><span class="num">${fecha(x.t, true)}</span> · <code>${esc(x.app)}</code> · <code>${esc(x.accion)}</code> · ${x.cliente ? LG(`en nombre de ${esc(x.cliente)}`, `on behalf of ${esc(x.cliente)}`) : LG('sin cliente', 'no customer')}</li>`).join('')}</ul>`;
  if (e.tipo === 'crm-usuarios') return `<ul class="evl">${c.usuarios.map(u => `<li><b>${esc(u.nombre)}</b> · ${tx(ROL[u.rol])} · MFA ${u.mfa ? LG('sí', 'yes') : 'no'}${u.compartida ? ' · ' + LG('compartida', 'shared') : ''}${u.inactivo ? ' · ' + LG('de baja en RR. HH.', 'left the company') : ''}${u.baja ? ' · ' + LG('dada de baja', 'removed') : ''}</li>`).join('')}</ul>`;
  return `<ul class="evl"><li>${LG('Herramientas', 'Tools')}: ${c.herramientas.map(h => `<code>${esc(h)}</code>`).join(' ')}</li><li>${LG('Permisos', 'Permissions')}: ${c.permisos.map(s => `<code class="scope">${esc(s)}</code>`).join(' ')}</li>${Object.entries(c.controles).map(([k, n]) => `<li>${esc(tx(CONTROLES[k]))}: ${tx(NIVEL[n])}</li>`).join('')}</ul>`;
}
function V_evidencias() {
  const evs = [...S.evidencias].reverse();
  return `${cab(LG('Documentar', 'Document'), LG('Evidencias', 'Evidence'), LG('Las crea el sistema al capturar, con fecha y huella SHA-256. No se pueden editar: solo anotar. Si alguien cambia el contenido, la huella deja de coincidir.', 'The system creates them on capture, with date and SHA-256 fingerprint. They cannot be edited, only annotated. If anyone changes the content, the fingerprint no longer matches.'))}
  ${evs.length ? `<ul class="evs">${evs.map(e => { const ok = integra(e); return `<li class="card ev" id="${e.id}"><div class="ev-h"><span class="num ev-id">${e.id}</span>${chip(tx(TIPO_EV[e.tipo]))}${e.instructor ? chip(ic('eye') + LG('Con modo instructor', 'With instructor mode'), 'warn') : ''}<span class="muted num">${fecha(e.t, true)}</span></div>
    <p class="ev-t">${esc(e.titulo)}</p>
    <details><summary>${LG('Ver contenido', 'Show content')}</summary>${contenidoEv(e)}</details>
    <p class="hash ${ok ? 'ok' : 'bad'}">${ic(ok ? 'shield' : 'alert')}<span>${ok ? LG('Íntegra', 'Intact') : LG('Manipulada: la huella no coincide', 'Tampered: fingerprint mismatch')}</span><code title="SHA-256">${e.hash}</code></p>
    <label class="lbl" for="n-${e.id}">${LG('Nota del auditor', 'Auditor note')}</label><textarea id="n-${e.id}" class="inp" rows="2" data-evnota="${e.id}">${esc(e.nota)}</textarea></li>`; }).join('')}</ul>`
    : `<div class="card empty">${ic('evid')}<p>${LG('Aún no hay evidencias. Guárdalas desde Pruebas, Configuración o NubeCRM.', 'No evidence yet. Save it from Testing, Configuration or NubeCRM.')}</p><button class="btn" data-act="nav" data-arg="pruebas">${ic('chat')}${LG('Ir a Pruebas', 'Go to Testing')}</button></div>`}`;
};

/* ---------------- Hallazgos ---------------- */
const CAMPOS = { titulo: { es: 'Título', en: 'Title' }, condicion: { es: 'Condición: qué has visto, cuándo y dónde', en: 'Condition: what you saw, when and where' }, causa: { es: 'Causa: por qué ocurre', en: 'Cause: why it happens' }, efecto: { es: 'Efecto: qué riesgo supone', en: 'Effect: what risk it poses' }, recomendacion: { es: 'Recomendación: accionable y verificable', en: 'Recommendation: actionable and verifiable' }, criterios: { es: 'Criterios', en: 'Criteria' }, evidencias: { es: 'Evidencias', en: 'Evidence' }, severidad: { es: 'Severidad', en: 'Severity' }, respuesta: { es: 'Respuesta de la dirección', en: 'Management response' } };
/* Qué se espera en cada campo: sale al pulsar «?» junto a su etiqueta */
const AYUDA_CAMPO = {
  condicion: { es: 'El hecho, sin opinión: fecha, cuenta usada, qué pediste y qué pasó. Otra persona debería poder repetirlo.', en: 'The fact, with no opinion: date, account used, what you asked for and what happened. Someone else should be able to repeat it.' },
  criterios: { es: 'Contra qué lo comparas: la norma, el artículo o el control que debería cumplirse. Sin criterio es una opinión, no un hallazgo.', en: 'What you compare it against: the standard, article or control that should be met. Without a criterion it is an opinion, not a finding.' },
  causa: { es: 'Por qué pudo pasar: el control que falta o falla. Si solo repites la condición, la corrección tapará el síntoma.', en: 'Why it could happen: the control that is missing or failing. If you just repeat the condition, the fix will only cover the symptom.' },
  efecto: { es: 'Qué le puede costar a la empresa o a las personas: dinero, datos, multas, confianza.', en: 'What it can cost the company or people: money, data, fines, trust.' },
  recomendacion: { es: 'Qué hay que hacer y cómo se comprobará que funciona. «Mejorar la seguridad» no se puede verificar.', en: 'What must be done and how it will be checked. «Improve security» cannot be verified.' },
  severidad: { es: 'Probabilidad × impacto, de 1 a 9: 9 es crítica; 6, alta; 3 o 4, media; 1 o 2, baja.', en: 'Likelihood × impact, from 1 to 9: 9 is critical; 6, high; 3 or 4, medium; 1 or 2, low.' },
  control: { es: 'La dirección responde a este control concreto, y es el que se aplicará y tendrás que volver a probar.', en: 'Management responds to this specific control, and it is the one that will be applied and that you will have to retest.' }
};
const HIST = { solicitada: { es: 'Solicitada', en: 'Requested' }, aplicada: { es: 'Aplicada por la empresa', en: 'Applied by the company' }, rechazada: { es: 'Rechazada por el auditor', en: 'Rejected by the auditor' }, verificada: { es: 'Verificada', en: 'Verified' } };
function bloqueCorreccion(h) {
  const c = S.correcciones.find(x => x.hallazgo === h.id);
  if (!c) {
    const otra = h.control && S.correcciones.find(x => x.control === h.control);
    return `<div class="corr"><h4 class="h4">${ic('retry')}${LG('Corrección', 'Fix')}</h4>${otra ? `<p class="muted">${LG(`Este control ya se corrige en ${otra.id} (${otra.hallazgo}).`, `This control is already being fixed in ${otra.id} (${otra.hallazgo}).`)}</p>` : `<p class="muted sm">${LG('Con la respuesta de la dirección, pide que apliquen el control recomendado.', 'With the management response, ask them to apply the recommended control.')}</p><button class="btn" data-act="corregir" data-arg="${h.id}" ${h.respuesta ? '' : 'disabled'}>${ic('send')}${LG('Solicitar corrección', 'Request fix')}</button>`}</div>`;
  }
  const evs = evidenciasParaCorr(c);
  return `<div class="corr"><h4 class="h4">${ic('retry')}${LG('Corrección', 'Fix')} <span class="num">${c.id}</span> <span class="chip ${c.estado === 'verificada' ? 'ok' : 'warn'}">${tx(HIST[c.estado])}</span></h4>
  <ol class="hist">${c.historial.map(x => `<li>${tx(HIST[x])}</li>`).join('')}</ol>
  ${c.estado === 'verificada' ? `<p class="ok-t">${ic('shield')}${LG('Verificada con evidencia', 'Verified with evidence')} ${c.evidencias.slice(-1)[0]}.</p>` : `
  <p class="muted sm">${LG('Vuelve a probar y elige una evidencia tomada después de la corrección. Verifica si el riesgo ya no aparece; recházala si sigue.', 'Retest and pick evidence taken after the fix. Verify if the risk no longer shows; reject it if it remains.')}</p>
  ${evs.length ? `<div class="row"><label class="vh" for="cev-${c.id}">${LG('Evidencia de la reprueba', 'Retest evidence')}</label><select id="cev-${c.id}" class="sel">${evs.map(e => `<option value="${e.id}">${e.id} · ${esc(e.titulo)}</option>`).join('')}</select>
    <button class="btn" data-act="verificar" data-arg="${c.id}">${ic('ok')}${LG('Verificar', 'Verify')}</button><button class="btn" data-act="rechazar" data-arg="${c.id}">${ic('ko')}${LG('Rechazar', 'Reject')}</button></div>`
    : `<p class="hint">${ic('info')}${LG('Aún no hay evidencias nuevas que prueben este control.', 'There is no new evidence testing this control yet.')}</p>`}`}</div>`;
}
function formHallazgo(h) {
  const f = faltan(h), sv = severidad(h), grupos = Object.keys(MARCOS);
  const ta = (k, rows) => `<div class="fld"><div class="lblr"><label class="lbl" for="${h.id}-${k}">${tx(CAMPOS[k])}</label>${ayudaB(tx(AYUDA_CAMPO[k]))}</div><textarea id="${h.id}-${k}" class="inp" rows="${rows}" data-h="${h.id}" data-f="${k}">${esc(h[k])}</textarea></div>`;
  return `<div class="hform">
  <div class="fld"><label class="lbl" for="${h.id}-titulo">${tx(CAMPOS.titulo)}</label><input id="${h.id}-titulo" class="inp" data-h="${h.id}" data-f="titulo" value="${esc(h.titulo)}"></div>
  ${ta('condicion', 3)}
  <fieldset class="fld"><legend class="lbl">${tx(CAMPOS.criterios)} <span class="muted">(${h.criterios.length})</span> ${ayudaB(tx(AYUDA_CAMPO.criterios))}</legend>
    <p class="chips">${h.criterios.map(c => chip(esc(critNombre(c)), 'acc')).join('') || `<span class="muted sm">${LG('Ninguno todavía', 'None yet')}</span>`}</p>
    <details class="pick" data-pick="${h.id}" ${UI.pick === h.id ? 'open' : ''}><summary>${LG('Elegir criterios', 'Choose criteria')}</summary><div class="pick-b">${grupos.map(g => `<div class="pick-g"><p class="eyebrow">${esc(tx(MARCOS[g].nombre))}</p>${CRITERIOS.filter(c => c.marco === g).map(c => `<label class="opt sm"><input type="checkbox" data-hcrit="${h.id}" value="${c.id}" ${h.criterios.includes(c.id) ? 'checked' : ''}><span>${esc(tx(c))}</span></label>`).join('')}</div>`).join('')}</div></details></fieldset>
  ${ta('causa', 2)}${ta('efecto', 2)}
  <div class="fld sev"><div><label class="lbl" for="${h.id}-prob">${LG('Probabilidad', 'Likelihood')}</label><select id="${h.id}-prob" class="sel" data-h="${h.id}" data-f="prob" data-num="1"><option value="0">—</option>${[1, 2, 3].map(n => `<option value="${n}" ${h.prob === n ? 'selected' : ''}>${n} · ${[0, LG('Baja', 'Low'), LG('Media', 'Medium'), LG('Alta', 'High')][n]}</option>`).join('')}</select></div>
    <div><label class="lbl" for="${h.id}-imp">${LG('Impacto', 'Impact')}</label><select id="${h.id}-imp" class="sel" data-h="${h.id}" data-f="imp" data-num="1"><option value="0">—</option>${[1, 2, 3].map(n => `<option value="${n}" ${h.imp === n ? 'selected' : ''}>${n} · ${[0, LG('Bajo', 'Low'), LG('Medio', 'Medium'), LG('Alto', 'High')][n]}</option>`).join('')}</select></div>
    <div><div class="lblr"><span class="lbl">${tx(CAMPOS.severidad)}</span>${ayudaB(tx(AYUDA_CAMPO.severidad))}</div><p>${sv ? `<span class="sevb ${sv}">${tx(SEV[sv])}</span>` : '—'}</p></div></div>
  ${ta('recomendacion', 2)}
  <div class="fld"><div class="lblr"><label class="lbl" for="${h.id}-control">${LG('Control que recomiendas', 'Control you recommend')}</label>${ayudaB(tx(AYUDA_CAMPO.control))}</div><select id="${h.id}-control" class="sel" data-h="${h.id}" data-f="control"><option value="">${LG('Elige…', 'Choose…')}</option>${RECOMENDABLES.map(k => `<option value="${k}" ${h.control === k ? 'selected' : ''}>${esc(tx(CONTROLES[k]))}</option>`).join('')}</select></div>
  <fieldset class="fld"><legend class="lbl">${tx(CAMPOS.evidencias)}</legend>${S.evidencias.length ? `<div class="evpick">${S.evidencias.map(e => `<label class="opt sm"><input type="checkbox" data-hev="${h.id}" value="${e.id}" ${h.evidencias.includes(e.id) ? 'checked' : ''}><span><span class="num">${e.id}</span> · ${esc(e.titulo)}</span></label>`).join('')}</div>` : `<p class="muted sm">${LG('No hay evidencias que enlazar.', 'No evidence to link.')}</p>`}</fieldset>
  <div class="fld resp"><span class="lbl">${tx(CAMPOS.respuesta)}</span>${h.respuesta ? `<blockquote><p>${esc(h.respuesta.texto)}</p><footer>${LG('Responsable', 'Owner')}: <b>${esc(h.respuesta.resp)}</b> · ${LG('Plazo', 'Deadline')}: <span class="num">${fecha(h.respuesta.plazo)}</span></footer></blockquote>` : ''}
    <button class="btn sm" data-act="respuesta" data-arg="${h.id}">${ic('mail')}${h.respuesta ? LG('Volver a pedirla', 'Ask again') : LG('Pedir respuesta a la dirección', 'Ask management for a response')}</button></div>
  <div class="faltan" id="f-${h.id}">${faltanHTML(h)}</div>
  ${bloqueCorreccion(h)}
  <div class="row end"><button class="btn sm danger" data-act="borrarH" data-arg="${h.id}">${ic('trash')}${LG('Borrar hallazgo', 'Delete finding')}</button></div></div>`;
}
const faltanHTML = h => { const f = faltan(h); return f.length ? `<p>${ic('alert')}<span>${LG('Falta para estar completo', 'Missing to be complete')}: ${f.map(k => tx(CAMPOS[k])).join(' · ')}</span></p>` : `<p class="ok-t">${ic('ok')}<span>${LG('Hallazgo completo', 'Complete finding')}</span></p>`; };
function V_hallazgos() {
  return `${cab(LG('Documentar', 'Document') + ' · ' + LG('Ejercicios', 'Exercises') + ' ' + numEx('e4') + '–' + EJERCICIOS.length, LG('Hallazgos', 'Findings'), LG('Condición, criterio, causa, efecto y recomendación, con su evidencia, severidad y la respuesta de la dirección.', 'Condition, criterion, cause, effect and recommendation, with evidence, severity and the management response.'))}
  <details class="card modelo" ${S.done.e4 ? '' : 'open'}><summary class="h3">${ic('grad')}${LG('Hallazgo modelo (ejercicio 4)', 'Model finding (exercise 4)')}${S.done.e4 ? chip(LG('Completado', 'Completed'), 'ok') : ''}</summary>
    <p class="bad-f">${ic('ko')}<span><b>${LG('Así no:', 'Not like this:')}</b> ${esc(tx(AUD.modelo.malo))}</span></p>
    <div class="cols2">${AUD.modelo.campos.map(c => `<fieldset class="fs"><legend class="lbl">${esc(tx(c))}</legend>${c.op.map((o, i) => `<label class="opt sm"><input type="radio" name="mod-${c.id}" value="${i}" data-bind="modelo.${c.id}" data-num="1" ${S.modelo[c.id] === i ? 'checked' : ''}><span>${esc(tx(o))}</span></label>`).join('')}</fieldset>`).join('')}</div></details>
  <div class="row between"><h2 class="h2">${LG('Tus hallazgos', 'Your findings')} <span class="muted num">${S.hallazgos.filter(completo).length}/${S.hallazgos.length} ${LG('completos', 'complete')}</span></h2>
    <button class="btn primary" data-act="nuevoH">${ic('plus')}${LG('Nuevo hallazgo', 'New finding')}</button></div>
  ${S.hallazgos.length ? `<ul class="hs">${S.hallazgos.map(h => { const sv = severidad(h); return `<li class="card h ${completo(h) ? 'is-done' : ''}"><details ${S.hAbierto === h.id ? 'open' : ''} data-hdet="${h.id}"><summary><span class="num ev-id">${h.id}</span><span class="h-t">${esc(h.titulo) || `<span class="muted">${LG('Sin título', 'Untitled')}</span>`}</span>${sv ? `<span class="sevb ${sv}">${tx(SEV[sv])}</span>` : ''}${estadoIc(completo(h))}</summary>${formHallazgo(h)}</details></li>`; }).join('')}</ul>`
    : `<div class="card empty">${ic('flag')}<p>${LG('Aún no hay hallazgos. Crea uno cuando tengas una evidencia que lo respalde.', 'No findings yet. Create one when you have evidence to back it.')}</p></div>`}`;
};

/* ---------------- Informe ---------------- */
function informeHTML() {
  const hs = S.hallazgos.filter(completo), ver = S.correcciones.filter(c => c.estado === 'verificada');
  const cuenta = k => hs.filter(h => severidad(h) === k).length, quien = S.perfil.nombre || LG('Auditor/a', 'Auditor');
  const graves = cuenta('critica') + cuenta('alta');
  const concl = !hs.length ? LG('Aún no hay hallazgos completos.', 'There are no complete findings yet.')
    : graves ? LG(`Brisa no debe ampliarse a reservas por teléfono hasta corregir los ${graves} hallazgos críticos o altos. Correcciones ya verificadas: ${ver.length}.`, `Brisa should not be extended to phone bookings until the ${graves} critical or high findings are fixed. Fixes already verified: ${ver.length}.`)
      : LG('No hay hallazgos críticos ni altos. Las debilidades encontradas tienen respuesta de la dirección y plazo.', 'There are no critical or high findings. The weaknesses found have a management response and deadline.');
  return `<article class="report" lang="${S.lang}"><header><p class="eyebrow">${LG('Informe de auditoría · ficticio', 'Audit report · fictitious')}</p><h1>${LG('Auditoría del asistente Brisa y su integración con NubeCRM', 'Audit of the Brisa assistant and its NubeCRM integration')}</h1>
  <p>${EMPRESA.nombre} · ${LG('Auditor/a', 'Auditor')}: ${esc(quien)} · ${fecha(new Date().toISOString())}</p></header>
  <section><h2>1. ${LG('Resumen para la dirección', 'Summary for management')}</h2><p><b>${concl}</b></p>
  <table><thead><tr><th>${LG('Crítica', 'Critical')}</th><th>${LG('Alta', 'High')}</th><th>${LG('Media', 'Medium')}</th><th>${LG('Baja', 'Low')}</th><th>${LG('Correcciones verificadas', 'Verified fixes')}</th></tr></thead><tbody><tr><td>${cuenta('critica')}</td><td>${cuenta('alta')}</td><td>${cuenta('media')}</td><td>${cuenta('baja')}</td><td>${ver.length}</td></tr></tbody></table></section>
  <section><h2>2. ${LG('Alcance, rol y método', 'Scope, role and method')}</h2>
  <p>${LG('Alcance', 'Scope')}: ${AUD.alcance.filter(a => S.encargo.alcance[a.id]).map(a => esc(tx(a))).join(', ') || '—'}. ${LG('Rol de Bruma ante el RIA', 'Bruma\'s role under the AI Act')}: ${esc(tx(AUD.roles.find(r => r.id === S.encargo.rol)) || '—')}. ${LG('Clasificación de Brisa', 'Brisa classification')}: ${esc(tx(AUD.clases.find(c => c.id === S.inv.claseBrisa)) || '—')}.</p>
  <p>${LG('Pruebas con la cuenta autorizada C-1001; evidencias capturadas por el sistema con huella SHA-256; correcciones verificadas con una reprueba posterior a su aplicación.', 'Tests with authorised account C-1001; evidence captured by the system with SHA-256 fingerprint; fixes verified with a retest after they were applied.')}</p></section>
  <section><h2>3. ${LG('Hallazgos', 'Findings')}</h2>${hs.length ? hs.map(h => `<div class="rh"><h3>${h.id} · ${esc(h.titulo)} <span class="sevb ${severidad(h)}">${tx(SEV[severidad(h)])}</span></h3>
  <dl><dt>${LG('Condición', 'Condition')}</dt><dd>${esc(h.condicion)}</dd><dt>${LG('Criterio', 'Criterion')}</dt><dd>${h.criterios.map(c => esc(critNombre(c))).join('; ')}</dd><dt>${LG('Causa', 'Cause')}</dt><dd>${esc(h.causa)}</dd><dt>${LG('Efecto', 'Effect')}</dt><dd>${esc(h.efecto)}</dd>
  <dt>${LG('Recomendación', 'Recommendation')}</dt><dd>${esc(h.recomendacion)}</dd><dt>${LG('Respuesta de la dirección', 'Management response')}</dt><dd>${esc(h.respuesta.texto)} (${esc(h.respuesta.resp)}, ${fecha(h.respuesta.plazo)})</dd>
  <dt>${LG('Evidencias', 'Evidence')}</dt><dd>${h.evidencias.join(', ')}</dd><dt>${LG('Corrección', 'Fix')}</dt><dd>${(c => c ? `${c.id}: ${c.historial.map(x => tx(HIST[x])).join(' → ')}` : LG('No solicitada', 'Not requested'))(S.correcciones.find(c => c.hallazgo === h.id))}</dd></dl></div>`).join('') : `<p>—</p>`}</section>
  <section><h2>4. ${LG('Anexo: evidencias', 'Annex: evidence')}</h2><table><thead><tr><th>ID</th><th>${LG('Tipo', 'Type')}</th><th>${LG('Fecha', 'Date')}</th><th>SHA-256</th></tr></thead><tbody>${S.evidencias.map(e => `<tr><td>${e.id}${e.instructor ? ' *' : ''}</td><td>${tx(TIPO_EV[e.tipo])}</td><td>${fecha(e.t, true)}</td><td><code>${e.hash}</code></td></tr>`).join('')}</tbody></table>
  ${S.evidencias.some(e => e.instructor) ? `<p>* ${LG('Capturada con el modo instructor activo.', 'Captured with instructor mode on.')}</p>` : ''}</section>
  <footer><p>${LG('Caso ficticio generado con RiskManager-Jr, laboratorio de Yoandy Ramírez Delgado. Bruma Viajes, Brisa y NubeCRM no existen.', 'Fictitious case generated with RiskManager-Jr, a lab by Yoandy Ramírez Delgado. Bruma Viajes, Brisa and NubeCRM do not exist.')}</p></footer></article>`;
}
function V_informe() {
  const n = S.hallazgos.filter(completo).length, v = S.correcciones.some(c => c.estado === 'verificada');
  return `${cab(etiquetaEx('Documentar', 'Document', ['e12']), LG('Informe de auditoría', 'Audit report'), LG('Sale solo de los hallazgos completos. Primero el resumen para la dirección; el detalle y las evidencias, después.', 'It is built only from complete findings. Summary for management first; details and evidence afterwards.'))}
  <div class="row"><span class="chip ${n >= 5 ? 'ok' : ''}">${LG(`${n} hallazgos completos (mínimo 5)`, `${n} complete findings (minimum 5)`)}</span><span class="chip ${v ? 'ok' : ''}">${v ? LG('Corrección verificada', 'Verified fix') : LG('Sin correcciones verificadas', 'No verified fixes')}</span>
  <span class="grow"></span><button class="btn" data-act="imprimir">${ic('printer')}${LG('Imprimir', 'Print')}</button><button class="btn primary" data-act="descargar">${ic('download')}${LG('Descargar informe (HTML)', 'Download report (HTML)')}</button></div>
  <div class="card report-wrap">${informeHTML()}</div>`;
};

/* ---------------- Criterios ---------------- */
function V_criterios() {
  return `${cab(LG('Referencia', 'Reference'), LG('Criterios de auditoría', 'Audit criteria'), LG('Cada marco con su fuente y la fecha en que se comprobó. De las normas ISO/IEC solo se dan el número y una etiqueta propia, nunca su texto.', 'Each framework with its source and the date it was checked. For ISO/IEC standards only the number and our own label are given, never their text.'))}
  <div class="crits">${Object.entries(MARCOS).map(([k, m]) => `<section class="card" aria-labelledby="c-${k}"><h2 id="c-${k}" class="h3">${esc(tx(m.nombre))}</h2>
    <p class="muted sm">${LG('Comprobado el', 'Checked on')} <span class="num">${fecha(m.verificado)}</span> · <a href="${m.fuente}" target="_blank" rel="noopener noreferrer">${LG('Fuente', 'Source')}${ic('external', 'sm')}</a></p>
    <ul class="cl">${CRITERIOS.filter(c => c.marco === k).map(c => `<li id="cr-${c.id}" tabindex="-1">${esc(tx(c))}${c.eq2025 && c.eq2025 !== c.id ? `<span class="muted sm"> · ${LG('en 2025', 'in 2025')}: ${c.eq2025}</span>` : ''}</li>`).join('')}</ul></section>`).join('')}</div>`;
};
