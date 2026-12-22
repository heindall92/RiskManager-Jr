/* Buscador (Ctrl K), zona para soltar, pestañas líquidas y ayudas emergentes.
   Adapted from Pin UI (MIT, © Rachit Thakur): Search Card, Dynamic Drop Zone y Liquid Tabs, reescritos sin React ni Motion. */

/* ---------- Buscador ---------- */
const CAT_BUS = [['vista', 'Secciones', 'Sections'], ['ex', 'Ejercicios', 'Exercises'], ['sem', 'Semanas', 'Weeks'], ['ent', 'Entrevista', 'Interview'], ['crit', 'Criterios', 'Criteria'], ['acc', 'Acciones', 'Actions']];
function indiceBus() {
  const out = [], mas = (cat, id, icon, t, s, act, arg) => out.push({ cat, id: `${cat}:${id}`, icon, t, s: s || '', act, arg, nt: norm(t), ns: norm(s) });
  for (const v of VISTAS) mas('vista', v.id, v.icon, tx(v), GRUPOS[v.g] ? tx(GRUPOS[v.g]) : '', 'nav', v.id);
  EJERCICIOS.forEach((e, i) => mas('ex', e.id, 'grad', `${i + 1} · ${tx(e.titulo)}`, tx(e.objetivo), 'ex', e.id));
  for (const w of SEMANAS) for (const d of w.dias) for (const t of d.tareas) mas('sem', t.id, w.icon, tx(t.de), `${tx(w.nombre)} · ${tx(d.dia)}`, 'entPractica', t.id);
  for (const q of ENTREVISTA) mas('ent', q.id, 'target', tx(q.q), tx(CAT_ENT.find(c => c.id === q.cat)), 'busEnt', q.id);
  for (const c of CRITERIOS) mas('crit', c.id, 'scale', tx(c), tx(MARCOS[c.marco].nombre), 'busCrit', c.id);
  for (const [id, icon, es, en, act, arg] of [['tema', 'moon', 'Cambiar entre claro y oscuro', 'Switch between light and dark', 'tema'], ['idioma', 'lang', 'Cambiar a inglés', 'Switch to Spanish', 'lang', S.lang === 'en' ? 'es' : 'en'], ['perfil', 'user', 'Tu perfil, color e insignias', 'Your profile, colour and badges', 'perfil'],
    ['exportar', 'download', 'Descargar una copia de seguridad', 'Download a backup', 'exportar'], ['ayuda', 'help', 'Cómo funciona', 'How it works', 'ayuda'], ['novedades', 'sparkles', 'Novedades', 'What\'s new', 'novedades'], ['acerca', 'info', 'Acerca de', 'About', 'acerca']]) mas('acc', id, icon, LG(es, en), '', act, arg);
  return out;
}
/* Todas las palabras tienen que aparecer; el principio del título pesa más que el resto, y el título más que el detalle */
function buscar(idx, texto, cat) {
  const ps = norm(texto).trim().split(/\s+/).filter(Boolean), base = cat ? idx.filter(x => x.cat === cat) : idx;
  if (!ps.length) return cat ? base : base.filter(x => x.cat === 'vista');
  return base.map((x, i) => { let n = 0; for (const p of ps) { const v = x.nt.startsWith(p) ? 6 : (' ' + x.nt.replace(/[^a-z0-9]+/g, ' ')).includes(' ' + p) ? 5 : x.nt.includes(p) ? 3 : x.ns.includes(p) ? 1 : 0; if (!v) return null; n += v; } return [n, i, x]; })
    .filter(Boolean).sort((a, b) => b[0] - a[0] || a[1] - b[1]).map(r => r[2]);
}
const BUS = { idx: [], res: [], sel: 0, cat: '' };
function abrirBuscador() {
  const d = $('#busca'); if (d.open || $('#dlg').open) return;
  if (UI.side || UI.drawerMovil) { UI.side = false; UI.drawerMovil = false; render({ foco: false }); }
  Object.assign(BUS, { idx: indiceBus(), cat: '', sel: 0 });
  d.setAttribute('aria-label', LG('Buscar', 'Search'));
  d.innerHTML = `<div class="psearch-f">${ic('search')}<input id="bus-q" role="combobox" aria-expanded="true" aria-controls="bus-l" aria-autocomplete="list" aria-label="${LG('Buscar en el laboratorio', 'Search the lab')}" placeholder="${LG('Un ejercicio, un artículo, una pregunta…', 'An exercise, an article, a question…')}" autocomplete="off" spellcheck="false" maxlength="80"><button class="ib" data-act="busCerrar" aria-label="${LG('Cerrar', 'Close')}">${ic('x')}</button></div>
    <div class="psearch-c" role="group" aria-label="${LG('Tipo de resultado', 'Result type')}">${CAT_BUS.map(([k, es, en]) => `<button data-act="busCat" data-arg="${k}" aria-pressed="false">${LG(es, en)}</button>`).join('')}</div>
    <p class="psearch-h" role="status" id="bus-n"></p><div class="psearch-r" tabindex="-1"><span class="psearch-m" aria-hidden="true"></span><div id="bus-l" role="listbox" aria-label="${LG('Resultados', 'Results')}"></div><p id="bus-nada" class="muted" hidden>${LG('Nada coincide. Prueba con una sola palabra o con un código: «LLM01», «art. 50», «A.5.18».', 'Nothing matches. Try a single word or a code: «LLM01», «Art. 50», «A.5.18».')}</p></div>
    <p class="psearch-k muted" aria-hidden="true"><span><kbd>↑↓</kbd> ${LG('moverte', 'move')}</span><span><kbd>${LG('Intro', 'Enter')}</kbd> ${LG('abrir', 'open')}</span><span><kbd>Esc</kbd> ${LG('cerrar', 'close')}</span></p>`;
  d.showModal(); pintarBus(); $('#bus-q').focus();
}
function pintarBus() {
  const q = $('#bus-q').value, todos = buscar(BUS.idx, q, BUS.cat); BUS.res = todos.slice(0, 40); BUS.sel = 0;
  $('#bus-n').textContent = !q.trim() && !BUS.cat ? LG('Ir a', 'Go to') : LG(`${todos.length} ${todos.length === 1 ? 'resultado' : 'resultados'}`, `${todos.length} ${todos.length === 1 ? 'result' : 'results'}`);
  $('#bus-l').innerHTML = BUS.res.map((x, i) => `<div class="psearch-i" role="option" id="bus-${i}" data-act="busIr" data-arg="${i}" aria-selected="false"><span class="psearch-ic">${ic(x.icon)}</span><span><b>${esc(x.t)}</b>${x.s ? `<small>${esc(x.s)}</small>` : ''}</span></div>`).join('');
  $('#bus-l').hidden = !BUS.res.length; $('#bus-nada').hidden = !!BUS.res.length; $('#bus-q').setAttribute('aria-expanded', String(!!BUS.res.length)); marcarBus(true);
}
function marcarBus(quieto) {
  const filas = document.querySelectorAll('.psearch-i'), f = filas[BUS.sel], m = $('.psearch-m'), q = $('#bus-q');
  filas.forEach((x, i) => x.setAttribute('aria-selected', String(i === BUS.sel)));
  m.style.opacity = f ? 1 : 0; if (!f) return q.removeAttribute('aria-activedescendant');
  q.setAttribute('aria-activedescendant', f.id);
  if (quieto) m.style.transition = 'none';
  m.style.height = f.offsetHeight + 'px'; m.style.transform = `translateY(${f.offsetTop}px)`;
  if (quieto) { void m.offsetWidth; m.style.transition = ''; $('.psearch-r').scrollTop = 0; } else f.scrollIntoView({ block: 'nearest' });
}
function iniciarBuscador() {
  const d = $('#busca');
  d.addEventListener('input', pintarBus);
  d.addEventListener('pointermove', ev => { const f = ev.target.closest('.psearch-i'); if (f && +f.dataset.arg !== BUS.sel) { BUS.sel = +f.dataset.arg; marcarBus(); } });
  d.addEventListener('click', ev => { if (ev.target === d) d.close(); }); /* el velo es el propio diálogo */
  d.addEventListener('keydown', ev => {
    const n = BUS.res.length;
    if ((ev.key === 'ArrowDown' || ev.key === 'ArrowUp') && n) { ev.preventDefault(); BUS.sel = (BUS.sel + (ev.key === 'ArrowDown' ? 1 : n - 1)) % n; marcarBus(); }
    else if (ev.key === 'Enter' && ev.target.id === 'bus-q') { ev.preventDefault(); UI_ACT.busIr(BUS.sel); }
  });
  document.addEventListener('keydown', ev => {
    const campo = /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
    if ((ev.ctrlKey || ev.metaKey) && !ev.altKey && !ev.shiftKey && ev.key.toLowerCase() === 'k') { ev.preventDefault(); d.open ? d.close() : abrirBuscador(); }
    else if (ev.key === '/' && !campo && !d.open && !$('#dlg').open) { ev.preventDefault(); abrirBuscador(); }
  });
}
Object.assign(UI_ACT, {
  buscar: () => abrirBuscador(), busCerrar: () => $('#busca').close(),
  busCat: k => { BUS.cat = BUS.cat === k ? '' : k; document.querySelectorAll('.psearch-c button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.arg === BUS.cat))); pintarBus(); $('#bus-q').focus(); },
  busIr: i => { const x = BUS.res[+i]; if (!x) return; $('#busca').close(); ACT[x.act](x.arg); },
  busEnt: id => { ir('entrevista'); ACT.entAbrir(id); document.querySelector(`[data-entd="${id}"]`)?.scrollIntoView({ block: 'start' }); },
  busCrit: id => { ir('criterios'); const li = document.getElementById('cr-' + id); if (li) { li.focus({ preventScroll: true }); li.scrollIntoView({ block: 'center' }); } }
});

/* ---------- Pestañas líquidas: dos gotas fundidas por un desenfoque viajan a distinta velocidad hasta la activa ---------- */
const GOTAS = {};
const quieto = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function liquido() {
  document.querySelectorAll('[data-liquid]').forEach(g => {
    const a = g.querySelector('[aria-pressed="true"]'); if (!a) return;
    const c = document.createElement('span'); c.className = 'pltabs'; c.setAttribute('aria-hidden', 'true'); c.innerHTML = '<i></i><i></i>'; g.prepend(c);
    const p = { x: a.offsetLeft, y: a.offsetTop, w: a.offsetWidth, h: a.offsetHeight }, k = g.dataset.liquid, old = GOTAS[k];
    [...c.children].forEach((e, i) => {
      Object.assign(e.style, { width: p.w + 'px', height: p.h + 'px', transform: `translate(${p.x}px, ${p.y}px)` });
      if (old && (old.x !== p.x || old.y !== p.y) && !quieto()) e.animate({ transform: [`translate(${old.x}px, ${old.y}px)`, `translate(${p.x}px, ${p.y}px)`] }, { duration: i ? 380 : 220, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' });
    });
    GOTAS[k] = p;
  });
}

/* ---------- Zona para soltar: es la etiqueta de un <input type="file">, así que sirve igual con ratón, teclado y dedo ---------- */
const zonaSoltar = () => `<div class="pdz"><input id="imp" type="file" accept="application/json,.json" data-imp="1" aria-describedby="imp-d"><label class="pdz-card" for="imp"><span class="pdz-rings" aria-hidden="true"><i></i><i></i><i></i></span><span class="pdz-ic">${ic('upload')}</span><span class="pdz-t"><b>${LG('Importar una copia', 'Import a backup')}</b><small id="imp-d">${LG('Suelta aquí el archivo .json o pulsa para elegirlo. Verás qué trae antes de sustituir nada.', 'Drop the .json file here or press to choose it. You will see what it contains before anything is replaced.')}</small></span></label></div>`;
function iniciarSoltar() {
  const deArchivo = e => e.dataTransfer && [...e.dataTransfer.types].includes('Files'), marca = z => document.querySelectorAll('.pdz').forEach(x => x.classList.toggle('over', x === z));
  document.addEventListener('dragover', e => { if (!deArchivo(e)) return; e.preventDefault(); /* también fuera de la zona: soltar un archivo no debe sacarte de la app */ const z = e.target.closest?.('.pdz'); e.dataTransfer.dropEffect = z ? 'copy' : 'none'; marca(z || null); });
  document.addEventListener('dragleave', e => { if (!e.relatedTarget) marca(null); });
  document.addEventListener('drop', e => { if (!deArchivo(e)) return; e.preventDefault(); marca(null); if (e.target.closest?.('.pdz') && e.dataTransfer.files[0]) archivoCopia(e.dataTransfer.files[0]); });
}

/* ---------- Ayudas: el nombre de cada botón de solo icono, y la explicación de cada «?» ---------- */
const ayudaB = t => `<button type="button" class="help-b" data-act="ayudaB" data-tip="${esc(t)}" aria-label="${LG('Ayuda', 'Help')}: ${esc(t)}">${ic('help')}</button>`;
const TIP = { t: 0, de: null, tibio: 0 };
function verTip(el) {
  const b = $('#tip'); TIP.de = el; b.textContent = el.dataset.tip || el.getAttribute('aria-label'); b.hidden = false;
  if (b.showPopover) { if (!b.matches(':popover-open')) b.showPopover(); } /* capa superior: también encima de un diálogo */
  const r = el.getBoundingClientRect(), w = b.offsetWidth, h = b.offsetHeight, abajo = r.top < h + 14;
  b.style.left = Math.min(innerWidth - w - 8, Math.max(8, r.left + r.width / 2 - w / 2)) + 'px'; b.style.top = (abajo ? r.bottom + 8 : r.top - h - 8) + 'px';
}
function quitarTip() { clearTimeout(TIP.t); if (!TIP.de) return; const b = $('#tip'); TIP.de = null; TIP.tibio = Date.now() + 400; if (b.hidePopover && b.matches(':popover-open')) b.hidePopover(); b.hidden = true; }
function iniciarAyudas() {
  $('#tip').popover = 'manual';
  const de = t => t.closest?.('[data-tip], .ib[aria-label], .tsw') || null;
  const arma = t => { const el = de(t); if (el === TIP.de && el) return; quitarTip(); if (!el) return; TIP.t = setTimeout(() => el.isConnected && verTip(el), Date.now() < TIP.tibio ? 0 : 450); };
  document.addEventListener('pointerover', e => { if (e.pointerType === 'mouse') arma(e.target); });
  document.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) arma(e.target); else quitarTip(); });
  document.addEventListener('focusout', quitarTip);
  document.addEventListener('pointerdown', e => { if (!e.target.closest('.help-b')) quitarTip(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') quitarTip(); });
  window.addEventListener('scroll', () => TIP.de && quitarTip(), { passive: true, capture: true });
}
Object.assign(UI_ACT, { ayudaB: (_, b) => { clearTimeout(TIP.t); if (TIP.de === b && UI.tipFijo === b) { UI.tipFijo = null; return quitarTip(); } UI.tipFijo = b; verTip(b); } });
