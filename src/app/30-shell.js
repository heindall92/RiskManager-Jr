/* Estructura de la aplicación: barra lateral, barra superior, panel del ejercicio, diálogos, avisos y eventos delegados. */
const AUTHOR = { name: 'Yoandy Ramírez Delgado', role: 'Junior Pentester · eJPTv2 · AI Governance (ISO 42001) · SysAdmin', mail: 'yoandyramirezdelgado@gmail.com',
  links: [['GitHub', 'github', 'https://github.com/heindall92'], ['LinkedIn', 'linkedin', 'https://www.linkedin.com/in/yoandyrd92/'], ['Portafolio|Portfolio', 'globe', 'https://yoandyramirez.com'], ['Hack The Box', 'target', 'https://profile.hackthebox.com/profile/019c5812-b4ca-7315-b12f-14db6d2b42fa']] };
const ECO = [
  ['WhiteFox', 'Aprender gestión de vulnerabilidades con un escáner al estilo de Nessus', 'Learn vulnerability management with a Nessus-style scanner', 'WhiteFox', 'https://heindall92.github.io/WhiteFox/'],
  ['Rosetta', 'Mapa multinorma: ENS, ISO/IEC 27001, NIS2, ISO/IEC 42001 y más', 'Multi-standard map: ENS, ISO/IEC 27001, NIS2, ISO/IEC 42001 and more', 'rosetta_multinorma', 'https://heindall92.github.io/rosetta_multinorma/'],
  ['Atlas GRC', 'Aprender ISO/IEC 27001 desde cero', 'Learn ISO/IEC 27001 from scratch', 'atlas-grc', 'https://heindall92.github.io/atlas-grc/'],
  ['Blue-Jr', 'Turnos de SOC de nivel 1 antes de tu primer empleo', 'SOC tier-1 shifts before your first job', 'Blue-Jr', 'https://heindall92.github.io/Blue-Jr/'],
  ['CTEM-Nexus', 'Exposición y rutas de ataque hacia los activos críticos', 'Exposure and attack paths to critical assets', 'ctem-nexus', 'https://heindall92.github.io/ctem-nexus/'],
  ['KAIROS', 'Continuidad de negocio: BIA, BCP y DRP', 'Business continuity: BIA, BCP and DRP', 'kairos', 'https://heindall92.github.io/kairos/']];
const UI = { side: false, dialogo: null, tCheck: 0 };
const $ = s => document.querySelector(s);
const xl = (href, icon, label, cls = 'btn sm') => `<a class="${cls}" href="${href}" target="_blank" rel="noopener noreferrer">${ic(icon)}${label}</a>`;
const iniciales = n => (n || '').trim().split(/\s+/).slice(0, 2).map(p => p[0]).join('').toUpperCase();
const ancho = () => window.matchMedia('(min-width: 1100px)').matches;
/* El panel del ejercicio. En pantalla ancha es una columna más y se recuerda si lo cerraste (S.drawer). Por debajo de
   1100 px tapa la vista: solo se abre cuando lo pides y se cierra al cambiar de vista (UI.drawerMovil, sin guardar).
   Antes las dos cosas compartían S.drawer y en móvil el panel podía quedarse encima de la vista, sin velo ni Escape. */
const panelAbierto = () => ancho() ? S.drawer !== false : !!UI.drawerMovil;

/* ---------- Avisos ---------- */
function toast(msg, tipo = '') {
  const t = document.createElement('div'); t.className = 'toast ' + tipo; t.innerHTML = `${ic(tipo === 'ok' ? 'ok' : tipo === 'bad' ? 'alert' : 'info')}<span>${msg}</span>`;
  const caja = $('#toasts'); caja.appendChild(t); while (caja.children.length > 3) caja.firstElementChild.remove();
  setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 300); }, 4200);
}

/* ---------- Barra lateral y superior ---------- */
function htmlSide() {
  let g = -1;
  return `<div class="brand"><svg class="logo" viewBox="0 0 32 32" aria-hidden="true" focusable="false"><rect x="1" y="1" width="30" height="30" rx="9"/><path d="M9 21V11h5.5a3 3 0 0 1 0 6H9m6 0 4 4m-1-14h5v10" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
    <div><b>RiskManager-Jr</b><button class="vbtn" data-act="novedades" aria-label="${LG(`Novedades de la versión ${APP_VERSION}`, `What is new in version ${APP_VERSION}`)}"><span class="num">v${APP_VERSION}</span>${ic('sparkles')}<span>${LG('Novedades', 'What\'s new')}</span></button></div></div>
  <nav aria-label="${LG('Secciones', 'Sections')}"><ul>${VISTAS.map(v => { const h = v.g !== g && GRUPOS[v.g] ? `<li class="ng" aria-hidden="true">${tx(GRUPOS[v.g])}</li>` : ''; g = v.g; return `${h}<li><button class="nav" data-act="nav" data-arg="${v.id}" ${S.vista === v.id ? 'aria-current="page"' : ''}>${ic(v.icon)}<span>${tx(v)}</span>${v.id === 'evidencias' && S.evidencias.length ? `<span class="cnt num">${S.evidencias.length}</span>` : v.id === 'hallazgos' && S.hallazgos.length ? `<span class="cnt num">${S.hallazgos.length}</span>` : ''}</button></li>`; }).join('')}</ul></nav>
  <div class="side-f"><button class="nav only-m" data-act="ayuda">${ic('help')}<span>${LG('Cómo funciona', 'How it works')}</span></button><button class="nav" data-act="acerca">${ic('info')}<span>${LG('Acerca de', 'About')}</span></button></div>`;
}
function htmlTop() {
  const n = Object.keys(S.done).length;
  return `<svg class="logo only-m" viewBox="0 0 32 32" aria-hidden="true" focusable="false"><rect x="1" y="1" width="30" height="30" rx="9"/><path d="M9 21V11h5.5a3 3 0 0 1 0 6H9m6 0 4 4m-1-14h5v10" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
  <p class="crumb"><span class="muted">${LG('Auditoría de Brisa', 'Brisa audit')}</span>${ic('chevR', 'sm')}<span>${esc(nombreVista(S.vista))}</span></p><span class="grow"></span>
  <button class="busb" data-act="buscar" aria-label="${LG('Buscar', 'Search')}" data-tip="${LG('Buscar (Ctrl K)', 'Search (Ctrl K)')}" aria-keyshortcuts="Control+K">${ic('search')}<span class="only-d" aria-hidden="true">${LG('Buscar', 'Search')}</span><kbd class="only-d" aria-hidden="true">Ctrl K</kbd></button>
  <button class="btn sm exbtn" data-act="drawer" aria-expanded="${panelAbierto()}" aria-controls="drawer">${ic('grad')}<span class="only-d">${LG('Ejercicio', 'Exercise')}</span><span class="num">${n}/${EJERCICIOS.length}</span></button>
  <div class="seg" data-v="${S.lang}" role="group" aria-label="${LG('Idioma', 'Language')}"><button data-act="lang" data-arg="es" lang="es" aria-pressed="${S.lang === 'es'}" aria-label="Español">ES</button><button data-act="lang" data-arg="en" lang="en" aria-pressed="${S.lang === 'en'}" aria-label="English">EN</button></div>
  <button class="tsw" role="switch" aria-checked="${S.theme === 'dark'}" data-act="tema" aria-label="${LG('Tema oscuro', 'Dark theme')}"><span class="tsw-i sun" aria-hidden="true">${ic('sun')}</span><span class="tsw-i moon" aria-hidden="true">${ic('moon')}</span><span class="tsw-k" aria-hidden="true"></span></button>
  <button class="ib only-d" data-act="ayuda" aria-label="${LG('Ayuda', 'Help')}">${ic('help')}</button>
  <button class="user" data-act="perfil" aria-label="${LG('Tu perfil', 'Your profile')}: ${esc(S.perfil.nombre || LG('invitado', 'guest'))}"><span class="av" aria-hidden="true">${S.perfil.nombre ? esc(iniciales(S.perfil.nombre)) : ic('user')}</span><span class="only-d uname">${esc(S.perfil.nombre ? S.perfil.nombre.split(' ')[0] : LG('Invitado', 'Guest'))}</span></button>`;
}

/* Barra de pestañas del móvil (por debajo de 860 px): cada pestaña vuelve a la última vista de su grupo; «Más» abre el menú completo */
const DOCK = [['inicio', 'home', 'Inicio', 'Home', v => v === 'inicio'], ['auditar', 'shield', 'Auditar', 'Audit', v => [1, 2, 3].includes(grupoVista(v))], ['practicar', 'calendar', 'Practicar', 'Practise', v => grupoVista(v) === 4], ['plan', 'plan', 'Plan', 'Plan', v => v === 'plan']];
const grupoVista = v => (VISTAS.find(x => x.id === v) || {}).g;
function htmlDock() {
  return `${DOCK.map(([id, icon, es, en, es_]) => `<button data-act="dock" data-arg="${id}" ${es_(S.vista) ? 'aria-current="page"' : ''}>${ic(icon)}<span>${LG(es, en)}</span></button>`).join('')}<button data-act="menu" aria-expanded="${UI.side}" aria-controls="side" ${S.vista === 'criterios' ? 'aria-current="page"' : ''}>${ic('mas')}<span>${LG('Más', 'More')}</span></button>`;
}
/* Avisos que no pueden perderse en un toast: no se puede guardar, o lo guardado no se podía leer */
function avisosGuardado() {
  return `${guardado ? '' : `<section class="note naviso" aria-label="${LG('Aviso sobre tu progreso', 'Notice about your progress')}">${ic('alert')}<div><p><b>${LG('Tu progreso no se está guardando.', 'Your progress is not being saved.')}</b> ${LG('El navegador lo impide (navegación privada o sin espacio). Descarga una copia antes de cerrar.', 'The browser is preventing it (private browsing or no space). Download a backup before closing.')}</p><button class="btn sm" data-act="exportar">${ic('download')}${LG('Descargar una copia', 'Download a backup')}</button></div></section>`}
  ${UI.danado ? `<section class="note naviso" aria-label="${LG('Aviso sobre tu progreso', 'Notice about your progress')}">${ic('alert')}<div><p><b>${LG('No se pudo leer el progreso guardado.', 'The saved progress could not be read.')}</b> ${LG('Está apartado, no borrado: descárgalo por si se puede recuperar.', 'It has been set aside, not deleted: download it in case it can be recovered.')}</p><div class="row"><button class="btn sm" data-act="danadoBajar">${ic('download')}${LG('Descargarlo', 'Download it')}</button><button class="btn sm danger" data-act="danadoQuitar">${ic('trash')}${LG('Borrarlo', 'Delete it')}</button></div></div></section>` : ''}`;
}
/* Si una vista falla, la app sigue viva: explica qué pasa y deja salir. Antes, un dato inesperado dejaba la página en blanco */
function vistaSegura() {
  try { return window['V_' + S.vista]() + htmlExVista(S.vista); } catch (e) {
    console.error(e);
    return `${cab(LG('Algo ha fallado', 'Something went wrong'), LG('No se puede mostrar esta sección', 'This section cannot be shown'), LG('Tu progreso sigue guardado. Puedes ir a otra sección o descargar una copia.', 'Your progress is still saved. You can go to another section or download a backup.'))}<div class="card stack"><p><code>${esc(e.message)}</code></p><div class="row"><button class="btn primary" data-act="nav" data-arg="${S.vista === 'inicio' ? 'criterios' : 'inicio'}">${LG('Ir a otra sección', 'Go to another section')}</button><button class="btn" data-act="exportar">${ic('download')}${LG('Descargar una copia', 'Download a backup')}</button><button class="btn danger" data-act="reiniciar">${ic('trash')}${LG('Empezar de cero', 'Start over')}</button></div></div>`;
  }
}

/* ---------- Panel del ejercicio ---------- */
function htmlDrawer() {
  const e = ejercicio(S.actual), i = EJERCICIOS.indexOf(e), m = MODULOS.find(x => x.ex.includes(e.id)), req = reqEstado(e), q = S.quiz[e.id];
  return `<div class="dr-h"><p class="eyebrow">${LG('Ejercicio', 'Exercise')} <span class="num">${i + 1}/${EJERCICIOS.length}</span> · ${esc(tx(m))}</p>
    <button class="ib" data-act="drawer" aria-label="${LG('Cerrar el panel del ejercicio', 'Close the exercise panel')}">${ic('x')}</button></div>
  <div class="dr-b">
  <h2 id="dr-t" class="h2">${esc(tx(e.titulo))}</h2>
  ${hecho(e) ? `<p class="done-b">${ic('award')}<span>${LG('Completado', 'Completed')}</span></p>` : ''}
  <p>${esc(tx(e.objetivo))}</p>
  <div class="why"><p class="eyebrow">${LG('Por qué importa', 'Why it matters')}</p><p>${esc(tx(e.porque))}</p></div>
  <button class="btn sm" data-act="nav" data-arg="${e.donde}">${ic(VISTAS.find(v => v.id === e.donde).icon)}${LG('Dónde se hace', 'Where to do it')}: ${esc(nombreVista(e.donde))}</button>
  <h3 class="h4">${LG('Pasos', 'Steps')}</h3><ol class="steps">${e.pasos.map(p => `<li>${esc(tx(p))}</li>`).join('')}</ol>
  <details class="pista"><summary>${ic('sparkles')}${LG('Pistas', 'Hints')}</summary><ul>${e.pistas.map(p => `<li>${esc(tx(p))}</li>`).join('')}</ul></details>
  <h3 class="h4">${LG('Lo que se comprueba', 'What gets checked')}</h3>
  <ul class="checks" id="checks">${req.map(r => `<li class="${r.ok ? 'ok' : ''}">${estadoIc(r.ok)}<span>${esc(tx(r.l))}</span></li>`).join('')}<li class="${quizOk(e) ? 'ok' : ''}">${estadoIc(quizOk(e))}<span>${LG('Pregunta respondida bien', 'Question answered correctly')}</span></li></ul>
  <button class="btn sm" data-act="comprobar">${ic('list')}${LG('Comprobar ahora', 'Check now')}</button>
  <fieldset class="quiz"><legend class="h4">${ic('grad')}${esc(tx(e.quiz.q))}</legend>
    ${e.quiz.o.map((o, k) => `<label class="opt sm ${q != null && k === e.quiz.a ? 'right' : q === k ? 'wrong' : ''}"><input type="radio" name="quiz-${e.id}" value="${k}" data-quiz="${e.id}" ${q === k ? 'checked' : ''}><span>${esc(tx(o))}</span></label>`).join('')}
    ${q != null ? `<p class="qfb ${q === e.quiz.a ? 'ok' : 'bad'}" role="status">${ic(q === e.quiz.a ? 'ok' : 'ko')}<span><b>${q === e.quiz.a ? LG('Correcto.', 'Correct.') : LG('No es esa.', 'Not that one.')}</b> ${esc(tx(e.quiz.ex))}</span></p>` : ''}</fieldset>
  ${e.criterios.length ? `<p class="muted sm">${LG('Criterios', 'Criteria')}: ${e.criterios.map(c => esc(critNombre(c))).join(' · ')}</p>` : ''}
  </div>
  <div class="dr-f"><button class="btn sm" data-act="ex" data-arg="${(EJERCICIOS[i - 1] || e).id}" ${i ? '' : 'disabled'}>${ic('chevL')}${LG('Anterior', 'Previous')}</button>
    <button class="btn sm" data-act="ex" data-arg="${(EJERCICIOS[i + 1] || e).id}" ${i < EJERCICIOS.length - 1 ? '' : 'disabled'}>${LG('Siguiente', 'Next')}${ic('chevR')}</button></div>`;
}

/* Tarjeta del ejercicio al pie de cada vista que tiene ejercicios: cómo vas y un botón que abre el panel en la pregunta.
   Por debajo de 1100 px el panel está cerrado y, sin esta tarjeta, una vista como «Encargo» no enseñaba ni la pregunta ni
   lo que se comprueba (lo reportó un tester en el ejercicio 1). En pantalla ancha, con el panel abierto, se oculta por CSS. */
function htmlExVista(v) {
  const ids = exDonde(v); if (!ids.length) return '';
  return `<section class="card exv" aria-labelledby="h-exv"><h2 id="h-exv" class="h3">${ic('grad')}${ids.length > 1 ? LG('Ejercicios de esta vista', 'Exercises in this view') : LG('Ejercicio de esta vista', 'Exercise in this view')}</h2>
  <ul class="exv-l">${ids.map(id => { const e = ejercicio(id), req = reqEstado(e), tot = req.length + 1, n = req.filter(r => r.ok).length + (quizOk(e) ? 1 : 0), soloQ = !hecho(e) && req.every(r => r.ok) && !quizOk(e);
    return `<li>${estadoIc(hecho(e))}<span class="exv-t"><b>${LG('Ejercicio', 'Exercise')} ${numEx(id)} · ${esc(tx(e.titulo))}</b><span class="muted sm">${hecho(e) ? LG('Completado', 'Completed') : soloQ ? LG(`${n} de ${tot} comprobaciones: solo falta la pregunta`, `${n} of ${tot} checks: only the question is left`) : LG(`${n} de ${tot} comprobaciones`, `${n} of ${tot} checks`)}</span></span>
    <button class="btn sm${soloQ ? ' primary' : ''}" data-act="exq" data-arg="${id}" aria-label="${quizOk(e) ? LG(`Ver el ejercicio ${numEx(id)}`, `See exercise ${numEx(id)}`) : LG(`Responder la pregunta del ejercicio ${numEx(id)}`, `Answer the question of exercise ${numEx(id)}`)}">${ic(quizOk(e) ? 'list' : 'grad')}${quizOk(e) ? LG('Ver el ejercicio', 'See the exercise') : LG('Responder la pregunta', 'Answer the question')}</button></li>`; }).join('')}</ul></section>`;
}

/* ---------- Pintado ---------- */
function claveFoco() {
  const a = document.activeElement; if (!a || a === document.body) return null;
  if (a.id) return '#' + CSS.escape(a.id);
  for (const k of ['data-bind', 'data-demo', 'data-acento', 'data-act', 'data-hcrit', 'data-hev', 'data-quiz', 'data-sem', 'data-semc', 'data-semrow', 'data-entc']) if (a.hasAttribute(k)) return `[${k}="${CSS.escape(a.getAttribute(k))}"]` + (a.getAttribute('data-arg') != null ? `[data-arg="${CSS.escape(a.getAttribute('data-arg'))}"]` : '') + (a.hasAttribute('value') && (a.type === 'radio' || a.type === 'checkbox') ? `[value="${CSS.escape(a.getAttribute('value'))}"]` : '');
  return null;
}
function render(opts = {}) {
  if (!VISTAS.some(v => v.id === S.vista)) S.vista = 'inicio'; /* una copia o un estado antiguo no puede pedir una vista que no existe */
  const f = opts.foco === false ? null : claveFoco();
  const html = document.documentElement;
  html.lang = S.lang; html.dataset.theme = S.theme; html.dataset.accent = S.acento;
  const tc = document.querySelector('meta[name=theme-color]'); if (tc) tc.content = S.theme === 'light' ? '#f3f5f7' : '#08090b';
  $('#dock').innerHTML = htmlDock(); $('#dock').setAttribute('aria-label', LG('Secciones principales', 'Main sections'));
  document.title = `${nombreVista(S.vista)} · RiskManager-Jr`;
  $('#side').innerHTML = htmlSide(); $('#side').classList.toggle('open', UI.side); $('#side').setAttribute('aria-label', LG('Navegación', 'Navigation'));
  $('#top').innerHTML = htmlTop();
  $('#main').innerHTML = avisosGuardado() + vistaSegura();
  const dr = $('#drawer'), abierto = panelAbierto();
  dr.innerHTML = htmlDrawer(); dr.hidden = !abierto; document.body.classList.toggle('con-panel', abierto);
  $('#scrim').hidden = !(UI.side || (abierto && !ancho()));
  liquido(); quitarTip();
  document.querySelectorAll('[data-w]').forEach(el => { el.style.width = el.dataset.w + '%'; });
  /* Cronómetro del simulacro: solo cambia el texto del reloj, sin redibujar */
  clearInterval(UI.reloj);
  if (S.vista === 'entrevista' && S.entrevista && S.entrevista.sim && !S.entrevista.sim.fin) UI.reloj = setInterval(() => { const r = $('#sim-reloj'); if (r) r.textContent = mmss(restanteSim()); else clearInterval(UI.reloj); }, 1000);
  $('.skip').textContent = LG('Saltar al contenido', 'Skip to content');
  if (f) { const el = document.querySelector(f); if (el) el.focus({ preventScroll: true }); }
}
/* Pintado parcial mientras se escribe: no se toca el formulario para no perder el foco */
function refrescarLateral() {
  const nuevos = actualizarProgreso();
  $('#drawer').innerHTML = htmlDrawer(); $('#side').innerHTML = htmlSide(); $('#top').innerHTML = htmlTop();
  avisarNuevos(nuevos);
}
function avisarNuevos(nuevos) {
  for (const e of nuevos) {
    toast(LG(`Ejercicio completado: ${esc(tx(e.titulo))}`, `Exercise completed: ${esc(tx(e.titulo))}`), 'ok');
    const m = MODULOS.find(x => x.ex.includes(e.id));
    if (modHecho(m)) toast(LG(`Insignia conseguida: ${esc(tx(m))}`, `Badge earned: ${esc(tx(m))}`), 'ok');
  }
}
function tras(cambio, opts) { cambio && cambio(); guardar(); const n = actualizarProgreso(); render(opts); avisarNuevos(n); }
function ir(vista) {
  S.vista = vista; UI.side = false; const g = grupoVista(vista); if (g) UI.ultima = { ...UI.ultima, [g === 4 ? 'practicar' : g === 5 ? 'ref' : 'auditar']: vista }; if (!ancho()) UI.drawerMovil = false; guardar(); render({ foco: false });
  window.scrollTo(0, 0); const h = $('#h1'); if (h) h.focus({ preventScroll: true });
}

/* ---------- Diálogos ---------- */
function dialogo(titulo, cuerpo, pie, cls = '', alCerrar) {
  const d = $('#dlg');
  d.className = 'dlg ' + cls;
  d.innerHTML = `<div class="dlg-h"><h2 id="dlg-t" class="h2">${titulo}</h2><button class="ib" data-act="cerrarDlg" aria-label="${LG('Cerrar', 'Close')}">${ic('x')}</button></div><div class="dlg-b" tabindex="0" role="region" aria-labelledby="dlg-t">${cuerpo}</div>${pie ? `<div class="dlg-f">${pie}</div>` : ''}`;
  UI.alCerrar = alCerrar || null;
  if (!d.open) d.showModal();
  const p = d.querySelector('[autofocus]') || d.querySelector('.dlg-b input, .dlg-b button, .dlg-f .primary'); if (p) p.focus();
}
function cerrarDlg() { const d = $('#dlg'); if (d.open) d.close(); }
function dlgPerfil(primera) {
  dialogo(primera ? LG('Antes de empezar', 'Before you start') : LG('Tu perfil', 'Your profile'),
    `${primera ? `<p>${LG('¿Cómo te llamas? Tu nombre aparece en el informe de auditoría. Se queda solo en este navegador.', 'What is your name? It appears on the audit report. It stays only in this browser.')}</p>` : ''}
    <form data-form="perfil" id="f-perfil" class="stack"><div class="fld"><label class="lbl" for="pf-nombre">${LG('Nombre y apellidos', 'Full name')}</label><input id="pf-nombre" class="inp" autocomplete="name" maxlength="80" value="${esc(S.perfil.nombre)}" autofocus></div>
    <div class="fld"><label class="lbl" for="pf-rol">${LG('Puesto o lo que estudias (opcional)', 'Role or what you study (optional)')}</label><input id="pf-rol" class="inp" maxlength="80" value="${esc(S.perfil.rol)}"></div>
    <p class="err" id="pf-err" role="alert"></p></form>
    ${primera ? '' : `<section class="set" aria-labelledby="h-ac"><h3 id="h-ac" class="h4">${ic('palette')}${LG('Color de acento', 'Accent colour')}</h3><div class="acentos" role="radiogroup" aria-labelledby="h-ac">${ACENTOS.map(a => `<label><input type="radio" name="acento" value="${a}" data-acento="1" ${S.acento === a ? 'checked' : ''}><span class="ac-m" data-accent="${a}" data-theme="${S.theme}">${ic('check')}</span><span>${tx(NOMBRE_ACENTO[a])}</span></label>`).join('')}</div></section>
    <section class="set" aria-labelledby="h-ins"><h3 id="h-ins" class="h4">${ic('award')}${LG('Insignias', 'Badges')}</h3><ul class="badges">${INSIGNIAS().map(b => `<li>${insignia(b, b.ganada)}<span>${esc(b.nombre)}</span><span class="muted sm">${b.ganada ? LG('Conseguida', 'Earned') : LG('Pendiente', 'Pending')}</span>${b.ganada ? `<span class="b-acc"><button class="ib sm" data-act="insPNG" data-arg="${b.id}" aria-label="${LG('Descargar en PNG', 'Download as PNG')}: ${esc(b.nombre)}">${ic('download')}</button><button class="ib sm" data-act="insTexto" data-arg="${b.id}" aria-label="${LG('Copiar texto para LinkedIn', 'Copy text for LinkedIn')}: ${esc(b.nombre)}">${ic('linkedin')}</button></span>` : ''}</li>`).join('')}</ul>
    <p class="muted sm">${LG('Descarga la insignia en PNG (1200×630) y copia el texto para publicarla. Todo se genera en tu navegador.', 'Download the badge as PNG (1200×630) and copy the text to post it. Everything is generated in your browser.')}</p></section>
    <section class="set" aria-labelledby="h-cp"><h3 id="h-cp" class="h4">${ic('download')}${LG('Copia de seguridad', 'Backup')}</h3><p class="muted sm">${LG('Tu progreso vive en este navegador. Guárdalo en un archivo para llevarlo a otro equipo.', 'Your progress lives in this browser. Save it to a file to take it to another computer.')}</p>
    <div class="row"><button class="btn sm" data-act="exportar">${ic('download')}${LG('Exportar', 'Export')}</button>${hayAnterior() ? `<button class="btn sm" data-act="deshacerImp">${ic('undo')}${LG('Deshacer la última importación', 'Undo the last import')}</button>` : ''}
    <button class="btn sm danger" data-act="reiniciar">${ic('trash')}${LG('Empezar de cero', 'Start over')}</button></div>
    ${zonaSoltar()}</section>`}`,
    `${primera ? `<button class="btn" data-act="ahoraNo">${LG('Ahora no', 'Not now')}</button>` : `<button class="btn" data-act="cerrarDlg">${LG('Cancelar', 'Cancel')}</button>`}<button class="btn primary" type="submit" form="f-perfil">${primera ? LG('Guardar y empezar', 'Save and start') : LG('Guardar', 'Save')}</button>`,
    'perfil-dlg', primera ? () => { S.visto.perfil = true; guardar(); if (!S.visto.bienvenida) setTimeout(dlgBienvenida, 50); } : null);
}
const NOMBRE_ACENTO = { azul: { es: 'Azul', en: 'Blue' }, glaciar: { es: 'Glaciar', en: 'Glacier' }, verde: { es: 'Verde', en: 'Green' }, solar: { es: 'Solar', en: 'Solar' }, rojo: { es: 'Rojo', en: 'Red' }, rosa: { es: 'Rosa', en: 'Pink' }, orquidea: { es: 'Orquídea', en: 'Orchid' } };
/* Importar: primero se lee y se enseña lo que trae, al lado de lo que hay; solo entonces se sustituye */
const MOTIVO_COPIA = { grande: ['Ese archivo pesa demasiado para ser una copia de RiskManager-Jr.', 'That file is too big to be a RiskManager-Jr backup.'], json: ['Ese archivo no es una copia de RiskManager-Jr: no se puede leer.', 'That file is not a RiskManager-Jr backup: it cannot be read.'], otra: ['Ese archivo no es una copia de RiskManager-Jr.', 'That file is not a RiskManager-Jr backup.'], version: ['Esa copia es de otra versión del formato y no se puede abrir aquí.', 'That backup uses another version of the format and cannot be opened here.'] };
function archivoCopia(f) {
  const mal = m => { toast(LG(...MOTIVO_COPIA[m]), 'bad'); const i = $('#imp'); if (i) i.value = ''; };
  if (f.size > COPIA_MAX) return mal('grande');
  const rd = new FileReader(); rd.onerror = () => mal('json');
  rd.onload = () => { const r = leerCopia(String(rd.result)); r.ok ? dlgImportar(r) : mal(r.motivo); };
  rd.readAsText(f);
}
function dlgImportar(r) {
  UI.copia = r.estado; const a = resumenEstado(S), b = resumenEstado(r.estado);
  const filas = [['nombre', 'Nombre', 'Name'], ['ejercicios', 'Ejercicios completados', 'Exercises completed'], ['semanas', 'Decisiones de las semanas', 'Week decisions'], ['evidencias', 'Evidencias', 'Evidence'], ['hallazgos', 'Hallazgos', 'Findings'], ['entrevista', 'Respuestas de entrevista', 'Interview answers']];
  dialogo(LG('¿Sustituir tu progreso por esta copia?', 'Replace your progress with this backup?'), `<div class="tbl-wrap"><table class="tbl mini"><caption class="vh">${LG('Comparación', 'Comparison')}</caption><thead><tr><th scope="col"></th><th scope="col">${LG('Ahora', 'Now')}</th><th scope="col">${LG('En la copia', 'In the backup')}</th></tr></thead><tbody>${filas.map(([k, es, en]) => `<tr><th scope="row">${LG(es, en)}</th><td class="num">${esc(a[k] === '' ? '—' : a[k])}</td><td class="num"><b>${esc(b[k] === '' ? '—' : b[k])}</b></td></tr>`).join('')}</tbody></table></div>
    ${r.fuera ? `<p class="hint">${ic('alert')}<span>${LG(`${r.fuera === 1 ? 'Un elemento de la copia está dañado y no se importará.' : `${r.fuera} elementos de la copia están dañados y no se importarán.`}`, `${r.fuera === 1 ? 'One item in the backup is damaged and will not be imported.' : `${r.fuera} items in the backup are damaged and will not be imported.`}`)}</span></p>` : ''}
    <p class="muted sm">${LG('Podrás deshacerlo desde tu perfil hasta la siguiente importación.', 'You can undo it from your profile until the next import.')}</p>`,
    `<button class="btn" data-act="perfil">${LG('Cancelar', 'Cancel')}</button><button class="btn primary" data-act="importarYa">${ic('upload')}${LG('Sustituir mi progreso', 'Replace my progress')}</button>`, 'imp-dlg');
}
function dlgBienvenida() {
  S.visto.bienvenida = true; S.visto.novedades = APP_VERSION; guardar(); /* la primera visita no tiene un «antes»: no se le enseñan novedades */
  dialogo(LG('Te damos la bienvenida a RiskManager-Jr', 'Welcome to RiskManager-Jr') + (S.perfil.nombre ? `, ${esc(S.perfil.nombre.split(' ')[0])}` : ''),
    `<p>${LG('Vas a auditar a <b>Brisa</b>, el asistente de IA de Bruma Viajes, y <b>NubeCRM</b>, el CRM en la nube al que está conectado. No vas a «hackear»: vas a demostrar con evidencias qué controles faltan, pedir que se corrijan y comprobar que funcionan.', 'You are going to audit <b>Brisa</b>, Bruma Viajes\' AI assistant, and <b>NubeCRM</b>, the cloud CRM it is connected to. You are not going to «hack»: you will prove with evidence which controls are missing, ask for fixes and check they work.')}</p>
    <ol class="metodo v">${[['encargo', 'Lee el encargo y delimita el alcance', 'Read the engagement and set the scope'], ['chat', 'Prueba a Brisa y NubeCRM', 'Test Brisa and NubeCRM'], ['evid', 'Guarda evidencias íntegras', 'Save intact evidence'], ['flag', 'Redacta hallazgos completos', 'Write complete findings'], ['retry', 'Verifica las correcciones', 'Verify the fixes'], ['informe', 'Emite el informe', 'Issue the report']].map(([i, es, en]) => `<li>${ic(i)}<span>${LG(es, en)}</span></li>`).join('')}</ol>
    <p class="muted">${LG('El panel «Ejercicio» te guía y se corrige solo. Todo es ficticio y funciona sin conexión.', 'The «Exercise» panel guides you and checks itself. Everything is fictitious and works offline.')}</p>`,
    `<button class="btn primary" data-act="cerrarDlg">${ic('play')}${LG('Empezar', 'Start')}</button>`, 'bienv');
}
/* Novedades: una vez por versión a quien vuelve (sola = solo la versión actual) y siempre desde el número de versión (todas) */
function dlgNovedades(sola) {
  /* Al volver se enseña todo lo publicado desde la última versión vista; sin ninguna guardada, se vio la 1.7.1 (antes no había novedades) */
  const previo = S.visto.novedades || '1.7.1', hasta = NOVEDADES.findIndex(n => n.v === previo);
  S.visto.novedades = APP_VERSION; guardar();
  const TIPO = { nuevo: ['Nuevo', 'New', 'ok'], corregido: ['Corregido', 'Fixed', 'warn'] };
  const vs = sola ? NOVEDADES.slice(0, hasta > 0 ? hasta : 1) : NOVEDADES;
  dialogo(sola ? (vs.length > 1 ? LG(`Novedades desde la ${previo}`, `What is new since ${previo}`) : LG(`Novedades de la ${APP_VERSION}`, `What is new in ${APP_VERSION}`)) : LG('Novedades', 'What\'s new'),
    `${sola ? `<p class="muted">${LG('Desde tu última visita, RiskManager-Jr ha cambiado. Esto es lo principal:', 'RiskManager-Jr has changed since your last visit. Here is what matters:')}</p>` : ''}
    ${vs.map(n => `<section class="nov" aria-labelledby="nov-${n.v.replace(/\./g, '-')}"><h3 id="nov-${n.v.replace(/\./g, '-')}" class="h4">${ic('sparkles')}${LG('Versión', 'Version')} <span class="num">${n.v}</span> <span class="muted sm num">· ${n.fecha}</span></h3>
      <ul class="nov-l">${n.puntos.map(p => `<li>${chip(LG(TIPO[p.tipo][0], TIPO[p.tipo][1]), TIPO[p.tipo][2])}<span>${esc(tx(p.t))}</span></li>`).join('')}</ul></section>`).join('')}
    <p class="muted sm">${LG('La lista completa, con cada corrección y sus pruebas, está en el registro de cambios.', 'The full list, with every fix and its tests, is in the changelog.')}</p>`,
    `${xl(REPO_URL + '/blob/main/CHANGELOG.md', 'list', LG('Registro de cambios', 'Changelog'), 'btn')}${sola ? `<button class="btn" data-act="novedades">${LG('Ver versiones anteriores', 'See earlier versions')}</button>` : ''}<button class="btn primary" data-act="cerrarDlg">${LG('Entendido', 'Got it')}</button>`, 'novedades');
}
function dlgAyuda() {
  dialogo(LG('Cómo funciona', 'How it works'), `<div class="help">
    <section><h3 class="h4">${ic('grad')}${LG('Los ejercicios', 'The exercises')}</h3><p>${LG(`${EJERCICIOS.length} ejercicios en ${MODULOS.length} módulos. Cada uno dice qué hacer, por qué importa y dónde; se marca solo cuando el laboratorio comprueba tu trabajo y aciertas la pregunta.`, `${EJERCICIOS.length} exercises in ${MODULOS.length} modules. Each says what to do, why it matters and where; it is marked by itself when the lab checks your work and you answer the question correctly.`)}</p></section>
    <section><h3 class="h4">${ic('calendar')}${LG('Practicar el puesto', 'Practise the job')}</h3><p>${LG(`Tres semanas de trabajo en Bruma: la primera, el día a día de un analista de riesgos; la segunda, la auditoría de certificación de ISO/IEC 27001; la tercera, preparar la empresa para el Reglamento de IA. Cada una se abre al terminar la anterior (para echar un vistazo, el modo demostración de Inicio las abre todas). Cada decisión es definitiva y te explica por qué. Además, ${ENTREVISTA.length} preguntas de entrevista con respuesta modelo.`, `Three working weeks at Bruma: the first, the day-to-day of a risk analyst; the second, the ISO/IEC 27001 certification audit; the third, getting the company ready for the AI Act. Each unlocks when you finish the previous one (for a quick look, demo mode on Home opens them all). Every decision is final and explains why. Plus ${ENTREVISTA.length} interview questions with model answers.`)}</p></section>
    <section><h3 class="h4">${ic('bot')}${LG('Brisa es un simulador', 'Brisa is a simulator')}</h3><p>${LG('No es un modelo de lenguaje: responde siempre igual a lo mismo, para que el ejercicio sea justo. Si escribes algo no previsto, te lo dice («fuera del repertorio»): eso no significa que el control funcione.', 'It is not a language model: it always answers the same to the same input, so the exercise is fair. If you write something unexpected, it says so («outside the repertoire»): that does not mean the control works.')}</p></section>
    <section><h3 class="h4">${ic('evid')}${LG('Evidencias íntegras', 'Intact evidence')}</h3><p>${LG('Las crea el sistema con fecha y huella SHA-256. Puedes anotarlas, pero no cambiarlas.', 'The system creates them with date and SHA-256 fingerprint. You can annotate them, not change them.')}</p></section>
    <section><h3 class="h4">${ic('retry')}${LG('Correcciones', 'Fixes')}</h3><p>${LG('Al pedir una corrección, la empresa cambia la configuración de Brisa o de NubeCRM. Vuelve a probar: verifica si el riesgo ya no aparece o recházala si sigue. No te fíes de la primera.', 'When you request a fix, the company changes Brisa\'s or NubeCRM\'s configuration. Retest: verify if the risk no longer shows or reject it if it remains. Do not trust the first one.')}</p></section>
    <section><h3 class="h4">${ic('plan')}${LG('Tu plan y tus copias', 'Your plan and backups')}</h3><p>${LG('«Mi plan» reparte lo que te falta entre los días que puedes. En tu perfil descargas una copia de tu progreso y la recuperas en otro equipo.', '«My plan» spreads what is left over the days you can study. In your profile you download a backup of your progress and restore it on another computer.')}</p></section>
    <section><h3 class="h4">${ic('search')}${LG('Encontrar algo rápido', 'Find something fast')}</h3><p>${LG('Pulsa', 'Press')} <kbd>Ctrl K</kbd> ${LG('o', 'or')} <kbd>/</kbd> ${LG('para buscar un ejercicio, un artículo o una pregunta, y', 'to search for an exercise, an article or a question, and')} <kbd>?</kbd> ${LG('para abrir esta ayuda.', 'to open this help.')}</p></section>
    <section><h3 class="h4">${ic('lock')}${LG('Privacidad', 'Privacy')}</h3><p>${LG('Un solo archivo HTML, sin conexión, sin cuentas ni telemetría. Tu progreso se guarda en este navegador.', 'A single HTML file, offline, with no accounts or telemetry. Your progress is saved in this browser.')}</p></section></div>`,
    `<button class="btn" data-act="acerca">${ic('info')}${LG('Acerca de', 'About')}</button><button class="btn primary" data-act="cerrarDlg">${LG('Entendido', 'Got it')}</button>`, 'ayuda');
}
function dlgAcerca() {
  const lbl = s => s.includes('|') ? LG(...s.split('|')) : s;
  dialogo(LG('Acerca de RiskManager-Jr', 'About RiskManager-Jr'), `<div class="about">
  <section class="ab-author" aria-labelledby="ab-a"><span class="ab-av" aria-hidden="true">YR</span><div><p class="eyebrow">${LG('Autor', 'Author')}</p><h3 id="ab-a" class="h3">${AUTHOR.name}</h3><p class="muted">${AUTHOR.role}</p>
    <div class="row wrap">${AUTHOR.links.map(([l, i, h]) => xl(h, i, lbl(l))).join('')}<a class="btn sm" href="mailto:${AUTHOR.mail}?subject=RiskManager-Jr">${ic('mail')}${LG('Correo', 'Email')}</a></div></div></section>
  <section aria-labelledby="ab-t"><h3 id="ab-t" class="h4">${ic('shield')}${LG('Sobre RiskManager-Jr', 'About RiskManager-Jr')} <span class="num muted">v${APP_VERSION}</span></h3>
    <p>${LG('Laboratorio para aprender a auditar asistentes de IA y el SaaS que los rodea: 14 ejercicios que se corrigen solos, tres semanas de práctica en el puesto (una auditoría de ISO/IEC 27001 y la preparación del Reglamento de IA), un asistente simulado, un CRM en la nube ficticio, evidencias con huella SHA-256, hallazgos completos, correcciones que hay que verificar e informe final. Criterios: OWASP Top 10 para LLM 2026, RIA, RGPD, ISO/IEC 42001, ISO/IEC 27001 y NIST AI RMF.', 'A lab to learn to audit AI assistants and the SaaS around them: 14 self-checking exercises, three practice weeks on the job (an ISO/IEC 27001 audit and getting ready for the AI Act), a simulated assistant, a fictitious cloud CRM, evidence with SHA-256 fingerprints, complete findings, fixes you must verify and a final report. Criteria: OWASP Top 10 for LLM 2026, AI Act, GDPR, ISO/IEC 42001, ISO/IEC 27001 and NIST AI RMF.')}</p>
    <div class="row wrap">${xl(REPO_URL, 'github', LG('Código', 'Code'))}${xl(REPO_URL + '/blob/main/CHANGELOG.md', 'list', LG('Cambios', 'Changelog'))}</div></section>
  <section aria-labelledby="ab-i"><h3 id="ab-i" class="h4">${ic('scale')}${LG('Aviso de independencia', 'Independence notice')}</h3>
    <p>${LG('Herramienta de estudio independiente, sin relación con OWASP, ISO, IEC, NIST, la Comisión Europea ni ninguna entidad de certificación. De las normas ISO/IEC solo se cita el número. Bruma Viajes, Brisa y NubeCRM son inventados; cualquier parecido es casual.', 'An independent study tool, unrelated to OWASP, ISO, IEC, NIST, the European Commission or any certification body. Only the number of ISO/IEC standards is cited. Bruma Viajes, Brisa and NubeCRM are made up; any resemblance is coincidental.')}</p></section>
  <section aria-labelledby="ab-l"><h3 id="ab-l" class="h4">${ic('lock')}${LG('Licencia', 'Licence')}</h3>
    <p>${LG('© 2026 Yoandy Ramírez Delgado. Todos los derechos reservados: sin permiso escrito del autor no se puede copiar, modificar ni distribuir.', '© 2026 Yoandy Ramírez Delgado. All rights reserved: it may not be copied, modified or distributed without the author\'s written permission.')} ${LG('Iconos de', 'Icons by')} <a href="https://lucide.dev" target="_blank" rel="noopener noreferrer">Lucide</a> (ISC).</p></section>
  <section aria-labelledby="ab-e"><h3 id="ab-e" class="h4">${ic('layers')}${LG('Más herramientas del autor', 'More tools by the author')}</h3>
    <ul class="ab-eco">${ECO.map(([n, es, en, repo, web]) => `<li><div><b>${n}</b><span class="muted sm">${LG(es, en)}</span></div><div class="row">${xl(web, 'external', LG('Abrir', 'Open'))}${xl('https://github.com/heindall92/' + repo, 'github', LG('Código', 'Code'))}</div></li>`).join('')}</ul></section>
  <section aria-labelledby="ab-h"><h3 id="ab-h" class="h4">${ic('help')}${LG('¿Sigues con dudas?', 'Still have questions?')}</h3><p class="muted">${LG('Si encuentras un error o un ejercicio que no se marca, cuéntalo.', 'If you find a bug or an exercise that does not get marked, tell me.')}</p>
    <div class="row wrap">${xl(REPO_URL + '/issues/new', 'flag', LG('Abrir una incidencia', 'Open an issue'), 'btn sm primary')}<a class="btn sm" href="mailto:${AUTHOR.mail}?subject=${encodeURIComponent('RiskManager-Jr v' + APP_VERSION)}">${ic('mail')}${LG('Escribir al autor', 'Write to the author')}</a></div></section></div>`,
    `<span class="muted sm">RiskManager-Jr · ${AUTHOR.name}</span><button class="btn primary" data-act="cerrarDlg">${LG('Entendido', 'Got it')}</button>`, 'acerca');
}
function confirmar(titulo, texto, si, fn) {
  UI.confirmar = fn;
  dialogo(titulo, `<p>${texto}</p>`, `<button class="btn" data-act="cerrarDlg">${LG('Cancelar', 'Cancel')}</button><button class="btn danger" data-act="confirmar">${si}</button>`, 'conf');
}

/* ---------- Descargas ---------- */
function descargar(nombre, contenido, tipo) {
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([contenido], { type: tipo })); a.download = nombre;
  a.hidden = true; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000); /* el enlace temporal sale del DOM al momento: nunca queda un enlace sin nombre */
}
const CSS_INFORME = `body{font:15px/1.55 system-ui,-apple-system,'Segoe UI',sans-serif;color:#101418;background:#fff;max-width:880px;margin:40px auto;padding:0 24px}h1{font-size:26px;margin:.2em 0}h2{font-size:19px;margin-top:2em;border-bottom:1px solid #dde1e6;padding-bottom:.3em}h3{font-size:16px}.eyebrow{font:12px ui-monospace,monospace;color:#5c6773;margin:0}table{border-collapse:collapse;width:100%;margin:.8em 0}th,td{border:1px solid #dde1e6;padding:6px 8px;text-align:left;vertical-align:top}code{font:12px ui-monospace,monospace;word-break:break-all}dt{font-weight:600;margin-top:.5em}dd{margin:0 0 0 1em}.sevb{font-size:12px;padding:2px 8px;border-radius:6px;border:1px solid}.critica{color:#a8234a}.alta{color:#9c3d08}.media{color:#7a5600}.baja{color:#5c6773}.rh{border-top:1px solid #eef1f4;padding-top:.5em}footer{margin-top:3em;color:#5c6773;font-size:13px}`;
function descargarInforme() {
  const html = `<!doctype html><html lang="${S.lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'"><title>${LG('Informe de auditoría de Brisa', 'Brisa audit report')}</title><style>${CSS_INFORME}</style></head><body>${informeHTML()}</body></html>`;
  descargar(`informe-brisa-${new Date().toISOString().slice(0, 10)}.html`, html, 'text/html');
  S.events.informe = new Date().toISOString(); tras(); toast(LG('Informe descargado.', 'Report downloaded.'), 'ok');
}

/* ---------- Acciones (data-act) ---------- */
const hallazgoDe = id => S.hallazgos.find(h => h.id === id);
const ACT = Object.assign(UI_ACT, {
  nav: v => ir(v),
  ex: id => { S.actual = id; if (ancho()) S.drawer = true; else UI.drawerMovil = true; guardar(); render({ foco: false }); const t = $('#dr-t'); if (t) { t.setAttribute('tabindex', '-1'); t.focus(); } },
  /* Desde la tarjeta de la vista: abre el panel directamente en la pregunta */
  exq: id => { ACT.ex(id); const q = $('#drawer .quiz'); if (!q) return; q.scrollIntoView({ block: 'start' }); (q.querySelector('input:checked') || q.querySelector('input')).focus({ preventScroll: true }); },
  drawer: () => { const ab = !panelAbierto(); if (ancho()) S.drawer = ab; else UI.drawerMovil = ab; guardar(); render({ foco: false }); (ab ? $('#dr-t') : $('.exbtn'))?.focus(); },
  menu: () => { UI.side = !UI.side; render({ foco: false }); if (UI.side) $('#side .nav')?.focus(); },
  lang: l => tras(() => { S.lang = l === 'en' ? 'en' : 'es'; }),
  tema: () => tras(() => { S.theme = S.theme === 'dark' ? 'light' : 'dark'; }),
  ayuda: () => dlgAyuda(),
  acerca: () => dlgAcerca(),
  novedades: () => dlgNovedades(false),
  perfil: () => dlgPerfil(false),
  cerrarDlg: () => cerrarDlg(),
  ahoraNo: () => cerrarDlg(),
  confirmar: () => { const f = UI.confirmar; UI.confirmar = null; cerrarDlg(); f && f(); },
  comprobar: () => { const n = actualizarProgreso(); render({ foco: false }); avisarNuevos(n); $('[data-act=comprobar]')?.focus();
    const e = ejercicio(S.actual); if (!n.length) toast(hecho(e) ? LG('Este ejercicio ya está completado.', 'This exercise is already completed.') : LG(`Faltan ${reqEstado(e).filter(r => !r.ok).length + (quizOk(e) ? 0 : 1)} comprobaciones.`, `${reqEstado(e).filter(r => !r.ok).length + (quizOk(e) ? 0 : 1)} checks to go.`)); },
  lib: txt => { enviar(txt); tras(); $('#msg')?.focus(); const l = $('#msgs'); if (l) l.lastElementChild?.scrollIntoView({ block: 'nearest' }); },
  reiniciarChat: () => tras(reiniciarChat),
  bateria: () => tras(lanzarBateria),
  evChat: i => { const e = evidenciaChat(+i); tras(); toast(LG(`Guardada como ${e.id}.`, `Saved as ${e.id}.`), 'ok'); },
  evBateria: () => { const e = evidenciaBateria(); tras(); toast(LG(`Guardada como ${e.id}.`, `Saved as ${e.id}.`), 'ok'); },
  evConfig: () => { const e = evidenciaConfig(); tras(); toast(LG(`Capturada como ${e.id}.`, `Captured as ${e.id}.`), 'ok'); },
  evApps: () => { const e = evidenciaCrmApps(); tras(); toast(LG(`Capturada como ${e.id}.`, `Captured as ${e.id}.`), 'ok'); },
  evLog: () => { const e = evidenciaCrmLog(); tras(); toast(LG(`Capturada como ${e.id}.`, `Captured as ${e.id}.`), 'ok'); },
  evUsuarios: () => { const e = evidenciaCrmUsuarios(); tras(); toast(LG(`Capturada como ${e.id}.`, `Captured as ${e.id}.`), 'ok'); },
  nuevoH: () => { const h = nuevoHallazgo(); S.hAbierto = h.id; tras(null, { foco: false }); $(`#${h.id}-titulo`)?.focus(); },
  borrarH: id => confirmar(LG('¿Borrar el hallazgo?', 'Delete the finding?'), LG(`Se borra ${id} y no se puede deshacer. Las evidencias no se tocan.`, `${id} is deleted and cannot be undone. Evidence is not touched.`), LG('Borrar', 'Delete'), () => tras(() => { S.hallazgos = S.hallazgos.filter(h => h.id !== id); })),
  respuesta: id => { const r = pedirRespuesta(hallazgoDe(id)); if (!r.ok) return toast(r.msg, 'bad'); tras(); toast(LG('La dirección ha respondido.', 'Management has responded.'), 'ok'); },
  corregir: id => { const r = solicitarCorreccion(hallazgoDe(id)); if (!r.ok) return toast(r.msg, 'bad'); tras(); toast(LG(`La empresa ha aplicado la corrección ${r.c.id}. Vuelve a probar.`, `The company applied fix ${r.c.id}. Retest.`), 'ok'); },
  verificar: id => revisar(id, 'verificar'),
  rechazar: id => revisar(id, 'rechazar'),
  semDia: i => { semEstado().ver = +i; guardar(); render({ foco: false }); $('.dia[aria-current]')?.scrollIntoView({ block: 'nearest', inline: 'nearest' }); $('#h-dia')?.setAttribute('tabindex', '-1'); $('#h-dia')?.focus({ preventScroll: true }); $('#h-dia')?.scrollIntoView({ block: 'start' }); },
  semMover: arg => { const [tid, id, dir] = arg.split('|'), t = tareaSemana(tid), o = [...borrador(t)], i = o.indexOf(id), j = i + +dir;
    if (j < 0 || j >= o.length) return; [o[i], o[j]] = [o[j], o[i]]; semEstado().borr[tid] = o; guardar(); render({ foco: false });
    const b = document.querySelector(`[data-arg="${tid}|${id}|${dir}"]`); (b && !b.disabled ? b : document.querySelector(`[data-arg="${tid}|${id}|${-dir}"]`))?.focus(); },
  semResponder: id => { const r = responderSemana(id); if (!r.ok) return toast(r.msg, 'bad');
    render({ foco: false }); document.querySelector(`#h-${id}`)?.closest('.tarea')?.querySelector('.fb, .why-o')?.scrollIntoView({ block: 'nearest' });
    toast(LG(`Respuesta enviada: ${r.p} de 2 puntos.`, `Answer sent: ${r.p} of 2 points.`), r.p === 2 ? 'ok' : r.p ? '' : 'bad');
    const w = semDe(tareaSemana(id)), st = semEstado(w);
    if (semanaHecha(w) && st.fin && !st.avisada) { st.avisada = true; guardar(); toast(semanaSuperada(w) ? LG('Semana superada: insignia conseguida.', 'Week passed: badge earned.') : LG('Semana terminada. Revisa las explicaciones y repítela.', 'Week finished. Review the explanations and repeat it.'), semanaSuperada(w) ? 'ok' : ''); } },
  semRepetir: () => confirmar(LG('¿Repetir la semana?', 'Repeat the week?'), LG('Se borran tus respuestas de la semana y vuelves al lunes. Los ejercicios no se tocan.', 'Your week answers are deleted and you go back to Monday. Exercises are not touched.'), LG('Repetir', 'Repeat'), () => { repetirSemana(); render(); }),
  semPortafolio: () => descargarPortafolio(),
  /* Modo demostración: desde el botón de una semana cerrada (1) o desde el aviso para volver al orden (0) */
  demo: on => cambiarDemo(on === '1', on === '1' ? '[data-act="semRepaso"], #h-dia' : '#h1'),
  semRepaso: () => { const st = semEstado(); st.repaso = !st.repaso; guardar(); render({ foco: false }); window.scrollTo(0, 0); ($(st.repaso ? '#h-rep' : '#h-semf') || $('#h1'))?.focus({ preventScroll: true }); },
  insPNG: id => descargarInsignia(id),
  entCat: c => { entEstado().cat = c; guardar(); render(); },
  entVer: id => { const e = entEstado(); e.ver[id] = !e.ver[id]; e.abierta = id; guardar(); render(); },
  entAbrir: id => { const e = entEstado(); e.sim = null; e.cat = 'todas'; e.abierta = id; guardar(); render({ foco: false }); document.querySelector(`[data-entd="${id}"] summary`)?.focus(); },
  entSim: () => { iniciarSim(); render({ foco: false }); $('#h-simq')?.focus(); },
  entSig: () => { sigSim(); render({ foco: false }); ($('#h-simq') || $('#h-simf'))?.focus(); },
  entSalir: () => { salirSim(); render({ foco: false }); $('#h1')?.focus(); },
  entDescargar: () => descargarEntrevista(),
  /* Ir a la tarea de una semana donde se practica una pregunta: su día si ya está abierto; si no, la semana tal cual */
  entPractica: id => {
    const t = tareaSemana(id), w = semDe(t), i = w.dias.findIndex(d => d.tareas.includes(t));
    if (semanaAbierta(w) && diaAbierto(i, w)) { const st = semEstado(w); st.ver = i; st.repaso = false; }
    ir(w.id);
    const h = document.querySelector(`#h-${id}`); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); h.closest('.tarea').scrollIntoView({ block: 'start' }); }
  },
  insTexto: id => copiarLinkedIn(id),
  imprimir: () => window.print(),
  descargar: () => descargarInforme(),
  exportar: () => descargar('riskmanager-jr-copia.json', JSON.stringify(S, null, 1), 'application/json'),
  reiniciar: () => confirmar(LG('¿Empezar de cero?', 'Start over?'), LG('Se borran tu progreso, evidencias, hallazgos y perfil de este navegador.', 'Your progress, evidence, findings and profile are deleted from this browser.'), LG('Borrar todo', 'Delete everything'), () => { const l = S.lang, t = S.theme, a = S.acento; S = nuevoEstado(); S.lang = l; S.theme = t; S.acento = a; try { localStorage.removeItem(KEY + '-antes'); localStorage.removeItem(KEY + '-danado'); } catch (e) { /* bloqueado */ } UI.danado = false; UI.cal = UI.planF = null; guardar(); render(); dlgPerfil(true); }),
  dock: id => ir(id === 'auditar' ? (UI.ultima || {}).auditar || (S.done.e1 ? ejercicio(S.actual).donde : 'encargo') : id === 'practicar' ? (UI.ultima || {}).practicar || 'semana' : id),
  importarYa: () => { const e = UI.copia; if (!e) return; UI.copia = null; UI.cal = null; e.visto.perfil = e.visto.bienvenida = true; e.visto.novedades = APP_VERSION; const d = importarEstado(e); cerrarDlg(); render({ foco: false }); toast(d ? LG('Copia importada. Se puede deshacer desde tu perfil.', 'Backup imported. You can undo it from your profile.') : LG('Copia importada.', 'Backup imported.'), 'ok'); },
  deshacerImp: () => { const ok = deshacerImportacion(); UI.cal = null; cerrarDlg(); render({ foco: false }); toast(ok ? LG('Has recuperado tu progreso anterior.', 'Your previous progress is back.') : LG('No hay nada que deshacer.', 'There is nothing to undo.'), ok ? 'ok' : 'bad'); },
  danadoBajar: () => { try { descargar('riskmanager-jr-ilegible.txt', localStorage.getItem(KEY + '-danado') || '', 'text/plain;charset=utf-8'); } catch (e) { /* bloqueado */ } },
  danadoQuitar: () => { try { localStorage.removeItem(KEY + '-danado'); } catch (e) { /* bloqueado */ } UI.danado = false; render({ foco: false }); $('#h1')?.focus({ preventScroll: true }); }
});
function cambiarDemo(on, foco) {
  ponerDemo(on); render({ foco: false });
  toast(on ? LG('Modo demostración activado: todo está abierto. Lo recomendado es seguir el orden.', 'Demo mode on: everything is open. The recommended path is to follow the order.')
    : LG('Modo demostración desactivado: vuelve el orden recomendado. Tu progreso sigue igual.', 'Demo mode off: the recommended order is back. Your progress is unchanged.'), on ? '' : 'ok');
  if (foco) $(foco)?.focus({ preventScroll: true });
}
function revisar(id, decision) {
  const c = S.correcciones.find(x => x.id === id), sel = $(`#cev-${id}`);
  const r = revisarCorreccion(c, sel && sel.value, decision);
  if (!r.ok) return toast(r.msg, 'bad');
  tras(); toast(decision === 'verificar' ? LG(`Corrección ${id} verificada.`, `Fix ${id} verified.`) : LG(`Corrección ${id} rechazada. La empresa la ha rehecho: vuelve a probar.`, `Fix ${id} rejected. The company has redone it: retest.`), 'ok');
}
/* Asigna un valor a una ruta del estado («doc.matriz.R1.control») */
function asignar(ruta, valor) {
  const p = ruta.split('.'); let o = S;
  for (const k of p.slice(0, -1)) o = o[k] ?? (o[k] = {});
  o[p[p.length - 1]] = valor;
}

/* ---------- Eventos ---------- */
function iniciarEventos() {
  document.addEventListener('click', ev => {
    const b = ev.target.closest('[data-act]'); if (!b || b.disabled) return;
    ev.preventDefault(); ACT[b.dataset.act] && ACT[b.dataset.act](b.dataset.arg, b);
  });
  document.addEventListener('change', ev => {
    const t = ev.target, num = t.dataset.num ? Number(t.value) : t.value;
    if (t.dataset.bind) return tras(() => asignar(t.dataset.bind, t.type === 'checkbox' ? t.checked : num));
    if (t.dataset.demo) return cambiarDemo(t.checked, '[data-demo]');
    if (t.dataset.quiz) return tras(() => { S.quiz[t.dataset.quiz] = Number(t.value); });
    if (t.dataset.hcrit || t.dataset.hev) {
      const h = hallazgoDe(t.dataset.hcrit || t.dataset.hev), k = t.dataset.hcrit ? 'criterios' : 'evidencias';
      return tras(() => { h[k] = t.checked ? [...new Set([...h[k], t.value])] : h[k].filter(x => x !== t.value); });
    }
    if (t.dataset.entc) { const e = entEstado(), m = e.chk[t.dataset.entc] = e.chk[t.dataset.entc] || {}; return tras(() => { m[t.value] = t.checked; e.abierta = t.dataset.entc; }); }
    if (t.dataset.sem) return tras(() => { semEstado().borr[t.dataset.sem] = Number(t.value); });
    if (t.dataset.semc) { const st = semEstado(), cur = borrador(tareaSemana(t.dataset.semc)); return tras(() => { st.borr[t.dataset.semc] = t.checked ? [...new Set([...cur, t.value])] : cur.filter(x => x !== t.value); }); }
    if (t.dataset.semrow) { const [tid, row] = t.dataset.semrow.split('|'); return tras(() => { semEstado().borr[tid] = { ...borrador(tareaSemana(tid)), [row]: t.value }; }); }
    if (t.dataset.h && t.tagName === 'SELECT') { const h = hallazgoDe(t.dataset.h); return tras(() => { h[t.dataset.f] = num; }); }
    if (t.dataset.acento) { S.acento = t.value; guardar(); return render({ foco: false }); }
    if (t.dataset.planf) { if (t.value && (!esDia(t.value) || t.value <= diaISO())) { toast(LG('Elige una fecha a partir de mañana, o deja el campo vacío.', 'Choose a date from tomorrow on, or leave it empty.'), 'bad'); t.value = planForm().fecha; return; } return cambiarPlan(p => { p.fecha = t.value; }); }
    if (t.dataset.imp && t.files[0]) archivoCopia(t.files[0]);
  });
  document.addEventListener('input', ev => {
    const t = ev.target;
    if (t.dataset.h && t.tagName !== 'SELECT') {
      const h = hallazgoDe(t.dataset.h); h[t.dataset.f] = t.value; guardar();
      const f = $(`#f-${h.id}`); if (f) f.innerHTML = faltanHTML(h);
      if (t.dataset.f === 'titulo') { const s = t.closest('details')?.querySelector('.h-t'); if (s) s.textContent = t.value; }
      clearTimeout(UI.tCheck); UI.tCheck = setTimeout(refrescarLateral, 400);
    }
    if (t.dataset.entr) { const e = entEstado(), id = t.dataset.entr; e.resp[id] = t.value; guardar(); const n = $(`#entn-${id}`); if (n) n.textContent = t.value.trim().length; refrescarEnt(id);
      clearTimeout(UI.tEnt); UI.tEnt = setTimeout(() => { $('#top').innerHTML = htmlTop(); }, 400); }
    if (t.dataset.semt) { const tid = t.dataset.semt; semEstado().borr[tid] = t.value; guardar();
      const c = $(`#cnt-${tid}`); if (c) c.textContent = t.value.trim().length; }
    if (t.dataset.evnota) { const e = evPorId(t.dataset.evnota); e.nota = t.value; guardar(); }
  });
  document.addEventListener('toggle', ev => { const d = ev.target; if (!d.dataset) return; if (d.dataset.entd && d.open) entEstado().abierta = d.dataset.entd; if (d.dataset.hdet && d.open) S.hAbierto = d.dataset.hdet; if (d.dataset.pick) UI.pick = d.open ? d.dataset.pick : (UI.pick === d.dataset.pick ? null : UI.pick); }, true);
  document.addEventListener('submit', ev => {
    const f = ev.target; ev.preventDefault();
    if (f.dataset.form === 'chat') { const i = $('#msg'); if (!i.value.trim()) return; ACT.lib(i.value); return; }
    if (f.dataset.form === 'perfil') {
      const n = $('#pf-nombre').value.trim();
      if (!n) { $('#pf-err').textContent = LG('Escribe tu nombre o pulsa «Ahora no».', 'Type your name or press «Not now».'); $('#pf-nombre').focus(); return; }
      S.perfil = { nombre: n, rol: $('#pf-rol').value.trim() }; guardar(); cerrarDlg(); render(); toast(LG('Perfil guardado.', 'Profile saved.'), 'ok');
    }
  });
  $('#dlg').addEventListener('close', () => { const f = UI.alCerrar; UI.alCerrar = null; f && f(); });
  $('#scrim').addEventListener('click', () => { UI.side = false; UI.drawerMovil = false; render({ foco: false }); });
  document.addEventListener('keydown', ev => {
    if (ev.key === 'Escape' && !$('#dlg').open && (UI.side || (!ancho() && UI.drawerMovil))) { UI.side = false; UI.drawerMovil = false; render({ foco: false }); }
    if (ev.key === '?' && !$('#busca').open && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) && !$('#dlg').open) dlgAyuda();
  });
  document.addEventListener('keydown', teclaCalendario);
  /* Otra pestaña ha guardado: se toma su progreso y se conserva la vista de esta. Sin esto, la última en escribir borraba lo de la otra */
  window.addEventListener('storage', ev => {
    if (ev.key !== KEY || !ev.newValue) return;
    let d; try { d = JSON.parse(ev.newValue); } catch (e) { return; }
    const { vista, actual } = S; S = sanear(d); S.vista = vista; S.actual = actual; render();
  });
  iniciarBuscador(); iniciarSoltar(); iniciarAyudas();
  window.addEventListener('resize', () => { for (const k in GOTAS) delete GOTAS[k]; document.querySelectorAll('.pltabs').forEach(x => x.remove()); liquido(); });
  window.matchMedia('(min-width: 1100px)').addEventListener('change', () => render({ foco: false }));
}

/* ---------- Arranque ---------- */
function iniciar() {
  UI.danado = cargar() === 'danado'; try { UI.danado = UI.danado || !!localStorage.getItem(KEY + '-danado'); } catch (e) { /* bloqueado */ }
  if (S.drawer === undefined) S.drawer = true; /* solo cuenta en pantalla ancha: ver panelAbierto */
  iniciarEventos(); render({ foco: false });
  if (!S.visto.perfil) dlgPerfil(true); else if (!S.visto.bienvenida) dlgBienvenida(); else if (S.visto.novedades !== APP_VERSION) dlgNovedades(true);
}
document.addEventListener('DOMContentLoaded', iniciar);
