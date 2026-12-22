// Interfaz de la 1.8: copias dañadas, importar con vista previa y deshacer, estado ilegible, buscador, plan, acentos, ayudas,
// barra del móvil, dos pestañas a la vez y almacenamiento bloqueado. Uso: node interfaz.js [index.html] [carpeta de capturas]
const { chromium } = require('playwright');
const fs = require('fs');
const os = require('os');
const path = require('path');
const FILE = 'file://' + path.resolve(process.argv[2] || path.join(__dirname, '..', 'index.html'));
const SHOTS = process.argv[3] || path.join(__dirname, 'capturas'), TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'rmjr-'));
fs.mkdirSync(SHOTS, { recursive: true });
const AXE = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
let fails = 0, passes = 0;
const ok = (c, m) => { if (c) { passes++; console.log('  ok  ' + m); } else { fails++; console.log('  FALLO ' + m); } };
const errors = [], external = [];
const BASE = { v: 1, lang: 'es', theme: 'light', perfil: { nombre: 'Ana Pérez', rol: '' }, visto: { perfil: true, bienvenida: true, novedades: '1.8.0' }, vista: 'inicio', actual: 'e1', hallazgos: [], drawer: false };
const PLAN = { obj: 'todo', dias: [0, 1, 2, 3, 4, 5, 6], min: 30, fecha: '', hoy: null };

(async () => {
  const b = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
  /* «crudo» deja el texto tal cual en localStorage; «antes» corre antes que la app */
  /* «real» escribe el estado y recarga, sin script previo: con uno que toque localStorage, Chrome a veces pierde lo guardado al recargar
     un file:// (pasa igual con una página vacía), así que las pruebas que recargan o abren otra pestaña usan este camino */
  const abre = async ({ st = {}, crudo, real, w = 1280, h = 860, antes, ctxo = {}, csp = true } = {}) => {
    const c = await b.newContext({ viewport: { width: w, height: h }, locale: 'es-ES', timezoneId: 'Europe/Madrid', reducedMotion: 'reduce', isMobile: w < 500, hasTouch: w < 500, bypassCSP: !csp, ...ctxo });
    if (!real) await c.addInitScript(s => { try { if (!localStorage.getItem('rmjr-v1')) localStorage.setItem('rmjr-v1', s); } catch (e) { /* bloqueado */ } }, crudo ?? JSON.stringify({ ...BASE, ...st }));
    if (antes) await c.addInitScript(antes);
    const p = await c.newPage(); p.setDefaultTimeout(6000); p.on('pageerror', e => errors.push(String(e))); p.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    p.on('request', r => { if (!/^(file|data|blob):/.test(r.url())) external.push(r.url()); });
    await p.goto(FILE); if (real) { await p.evaluate(s => localStorage.setItem('rmjr-v1', s), JSON.stringify({ ...BASE, ...st })); await p.reload(); } return p;
  };
  const cierra = p => p.context().close();
  const axe = async (p, l) => {
    await p.waitForTimeout(120); if (!(await p.evaluate(() => !!window.axe))) await p.addScriptTag({ content: AXE });
    const r = await p.evaluate(async () => (await axe.run({ exclude: [['.toast']] }, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] })).violations.map(v => v.id + ' (' + v.nodes.length + '): ' + v.nodes.slice(0, 3).map(n => n.target.join(' ')).join(' | ')));
    ok(!r.length, `axe ${l}: ${r.length ? r.join('; ') : '0 infracciones'}`);
  };
  const nada = p => p.evaluate(() => document.activeElement.blur());

  console.log('\n== Copias y estado dañados ==');
  const x = '<img src=x onerror=alert(1)><a href="https://malo.test">Inicia sesión</a>', H = 'a'.repeat(64);
  const casos = {
    'hallazgo nulo': { hallazgos: [null] }, 'conversación vacía': { vista: 'pruebas', chat: {} }, 'ejercicio que no existe': { actual: 'e999' }, 'encargo vacío': { vista: 'encargo', encargo: {} }, 'inventario vacío': { vista: 'inventario', inv: {} },
    'entrevista vacía': { vista: 'entrevista', entrevista: {} }, 'semana fuera de rango': { vista: 'semana', semana: { resp: {}, pts: {}, borr: {}, dia: 99, ver: 99 }, demo: true }, 'hallazgo sin campos': { vista: 'informe', hallazgos: [{ id: 'H-1' }] },
    'evidencia sin contenido': { vista: 'evidencias', evidencias: [{ id: 'EV-0001', tipo: 'chat', t: '2026-01-01', n: 1, titulo: 't', c: {}, hash: H, nota: '' }] }, 'vista que no existe': { vista: 'constructor' }, 'plan imposible': { vista: 'plan', plan: { obj: x, dias: [9], min: -1, fecha: x, hoy: { d: x, ids: [x] } } },
    'HTML en una herramienta': { vista: 'pruebas', chat: { turno: 1, pendiente: null, mensajes: [{ rol: 'brisa', mensaje: 'a', texto: 'b', turno: 0, acciones: [{ tool: x, args: {}, estado: 'ejecutada' }], traza: { fuentes: [x] } }] } },
    'HTML en un identificador': { vista: 'evidencias', evidencias: [{ id: x, tipo: 'config', t: '2026-01-01', n: 1, titulo: x, c: { herramientas: [x], permisos: [x], controles: {} }, hash: H, instructor: false, nota: x }] },
    'HTML en un hallazgo': { vista: 'hallazgos', hallazgos: [{ id: x, titulo: x, criterios: [x], evidencias: [x] }] }, 'HTML en una semana': { vista: 'semana', semana: { resp: { t1: x, t2: x }, pts: { t1: x }, borr: {}, dia: 0 } }, 'tema e idioma raros': { theme: 'x"y', lang: 'fr', acento: x }
  };
  await Promise.all(Object.entries(casos).map(async ([n, st]) => {
    const antes = errors.length, p = await abre({ st }); const r = await p.evaluate(() => ({ h1: !!document.querySelector('#main h1'), fallo: /No se puede mostrar/.test(document.querySelector('#main').textContent), t: document.querySelector('#main').innerText.length, mal: document.querySelectorAll('a[href*="malo.test"], img[src="x"]').length }));
    ok(r.h1 && !r.fallo && r.t > 150 && !r.mal && errors.length === antes, `${n}: la vista se pinta, sin errores ni HTML ajeno`); await cierra(p);
  }));
  { const p = await abre({ crudo: '{"v":1,"perfil":{"nomb' });
    await p.evaluate(() => cerrarDlg()); await p.waitForTimeout(200); await p.evaluate(() => cerrarDlg()); /* perfil y bienvenida */
    ok(await p.evaluate(() => /No se pudo leer el progreso guardado/.test(document.querySelector('.naviso').textContent) && localStorage.getItem('rmjr-v1-danado') === '{"v":1,"perfil":{"nomb'), 'progreso ilegible: se aparta y se avisa');
    const [d] = await Promise.all([p.waitForEvent('download'), p.click('[data-act="danadoBajar"]')]); ok(fs.readFileSync(await d.path(), 'utf8') === '{"v":1,"perfil":{"nomb', 'progreso ilegible: se descarga tal cual');
    await p.click('[data-act="danadoQuitar"]'); ok(await p.evaluate(() => !document.querySelector('.naviso') && !localStorage.getItem('rmjr-v1-danado')), 'progreso ilegible: se puede borrar y el aviso se va'); await cierra(p); }
  { const p = await abre({ antes: () => { Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('bloqueado', 'SecurityError'); } }); } });
    await p.evaluate(() => { cerrarDlg(); cerrarDlg(); ir('encargo'); }); ok(await p.evaluate(() => /no se está guardando/.test(document.querySelector('.naviso')?.textContent || '') && !!document.querySelector('#h1')), 'almacenamiento bloqueado: la app funciona y lo dice'); await cierra(p); }
  { const n = errors.length, p = await abre({ st: { vista: 'crm' } }); await p.evaluate(() => { globalThis.V_crm = () => { throw new Error('prueba'); }; render(); });
    ok(await p.evaluate(() => /No se puede mostrar esta sección/.test(document.querySelector('#main').textContent)), 'si una vista falla, lo explica en vez de quedarse en blanco'); await p.click('#main [data-arg="inicio"]'); ok(await p.evaluate(() => S.vista === 'inicio' && !!document.querySelector('.hx')), 'y se puede salir a otra sección'); errors.length = n; await cierra(p); }

  console.log('\n== Importar ==');
  { const p = await abre({ real: true, csp: false }); const f = path.join(TMP, 'copia.json'), mala = path.join(TMP, 'mala.json');
    fs.writeFileSync(f, JSON.stringify({ ...BASE, perfil: { nombre: 'Bea Soto', rol: '' }, done: { e1: '2026-12-01T10:00:00Z' }, hallazgos: [null] })); fs.writeFileSync(mala, 'no soy json');
    await p.click('.user'); await p.setInputFiles('#imp', mala); await p.waitForTimeout(80); ok(await p.evaluate(() => /no se puede leer/.test(document.querySelector('#toasts').textContent) && S.perfil.nombre === 'Ana Pérez'), 'un archivo que no es una copia se rechaza y no toca nada');
    await p.setInputFiles('#imp', f); await p.waitForSelector('.imp-dlg');
    ok(await p.evaluate(() => { const t = document.querySelector('#dlg').textContent; return /Ana Pérez/.test(t) && /Bea Soto/.test(t) && /Un elemento de la copia está dañado/.test(t) && S.perfil.nombre === 'Ana Pérez'; }), 'antes de sustituir se compara lo que hay con lo que trae'); await p.screenshot({ path: `${SHOTS}/v18-importar.png` }); await axe(p, 'vista previa de la importación');
    await p.click('.imp-dlg [data-act="perfil"]'); ok(await p.evaluate(() => S.perfil.nombre === 'Ana Pérez'), 'cancelar no cambia nada');
    /* soltar el archivo encima, con un DataTransfer de verdad */
    const suelta = sel => p.evaluate(([sel, txt]) => { const dt = new DataTransfer(); dt.items.add(new File([txt], 'copia.json', { type: 'application/json' })); const z = document.querySelector(sel); const o = t => new DragEvent(t, { bubbles: true, cancelable: true, dataTransfer: dt }); z.dispatchEvent(o('dragover')); const over = !!document.querySelector('.pdz.over'), e = o('drop'); z.dispatchEvent(e); return { over, evitado: e.defaultPrevented }; }, [sel, fs.readFileSync(f, 'utf8')]);
    const fuera = await suelta('#dlg-t'); ok(!fuera.over && fuera.evitado && !(await p.$('.imp-dlg')), 'soltar fuera de la zona no hace nada ni te saca de la app');
    const den = await suelta('.pdz-card'); await p.waitForSelector('.imp-dlg'); ok(den.over && den.evitado, 'la zona se marca al arrastrar y acepta el archivo');
    await p.click('[data-act="importarYa"]'); ok(await p.evaluate(() => S.perfil.nombre === 'Bea Soto' && !!S.done.e1), 'al confirmar se sustituye'); await p.reload(); ok(await p.evaluate(() => S.perfil.nombre === 'Bea Soto'), 'y sigue así al recargar');
    await p.click('.user'); await p.click('[data-act="deshacerImp"]'); ok(await p.evaluate(() => S.perfil.nombre === 'Ana Pérez' && !S.done.e1 && !hayAnterior()), '«Deshacer» devuelve el progreso anterior'); await cierra(p); }

  console.log('\n== Buscador ==');
  { const p = await abre({ csp: false }); const q = async t => { await p.fill('#bus-q', t); return p.evaluate(() => [...document.querySelectorAll('.psearch-i')].map(e => e.innerText.replace(/\n/g, ' · '))); };
    await p.keyboard.press('Control+k'); ok(await p.evaluate(() => document.querySelector('#busca').open && document.activeElement.id === 'bus-q' && document.querySelectorAll('.psearch-i').length === VISTAS.length), 'Ctrl K abre el buscador con todas las secciones');
    ok((await q('LLM01'))[0].includes('LLM01'), 'encuentra un criterio por su código'); ok((await q('INYECCION directa')).length > 0, 'sin tildes ni mayúsculas'); ok((await q('zzzz')).length === 0 && await p.isVisible('#bus-nada'), 'sin resultados lo dice');
    await q('riesgo'); await p.screenshot({ path: `${SHOTS}/v18-buscador.png` }); await axe(p, 'buscador'); await p.setViewportSize({ width: 1280, height: 480 }); await axe(p, 'buscador con desplazamiento'); await p.setViewportSize({ width: 1280, height: 860 });
    await p.keyboard.press('ArrowDown'); ok(await p.evaluate(() => document.querySelector('[aria-selected="true"]').id === 'bus-1' && document.querySelector('#bus-q').getAttribute('aria-activedescendant') === 'bus-1'), 'las flechas mueven la selección');
    ok(await p.evaluate(() => { const ids = [...document.querySelectorAll('[id]')].map(e => e.id); return new Set(ids).size === ids.length; }), 'ningún id repetido con el buscador abierto');
    await p.click('[data-act="busCat"][data-arg="crit"]'); await q('art. 50'); await p.keyboard.press('Enter'); ok(await p.evaluate(() => S.vista === 'criterios' && document.activeElement.id.startsWith('cr-')), 'Intro abre el criterio y le da el foco');
    await p.keyboard.press('/'); await p.click('[data-act="busCat"][data-arg="ent"]'); await p.keyboard.press('Enter'); ok(await p.evaluate(() => S.vista === 'entrevista' && !!document.querySelector('details[open]')), '«/» también lo abre, y una pregunta de entrevista se despliega');
    /* Cada resultado lleva a algún sitio sin fallar */
    const n = await p.evaluate(() => { const idx = indiceBus(); let m = 0; for (const it of idx) { if (it.id === 'acc:exportar') continue; ACT[it.act](it.arg); cerrarDlg(); m++; } S.lang = 'es'; S.theme = 'light'; ir('inicio'); return m; }); ok(n > 100, `los ${n} resultados posibles abren algo sin errores`);
    await p.evaluate(() => { UI.alCerrar = null; ir('encargo'); }); await p.evaluate(() => dlgAyuda()); await p.keyboard.press('Control+k'); ok(await p.evaluate(() => !document.querySelector('#busca').open), 'con un diálogo abierto no se superpone'); await cierra(p); }

  console.log('\n== Mi plan ==');
  { const p = await abre({ st: { vista: 'plan' }, csp: false });
    await p.click('[data-act="planObj"][data-arg="entrevista"]'); await p.click('[data-act="planMin"][data-arg="60"]'); await p.click('[data-act="planDia"][data-arg="5"]');
    ok(await p.evaluate(() => S.plan === null && UI.planF.obj === 'entrevista' && UI.planF.min === 60 && UI.planF.dias.includes(5)), 'hasta pulsar «Crear» no se guarda nada'); await p.click('[data-act="planObj"][data-arg="todo"]');
    await p.click('[data-act="planCrear"]'); ok(await p.evaluate(() => S.plan.min === 60 && JSON.parse(localStorage.getItem('rmjr-v1')).plan.min === 60 && document.activeElement.id === 'h1'), 'crear el plan lo guarda y lleva el foco al título');
    await p.evaluate(() => { S.plan.dias = [0, 1, 2, 3, 4, 5, 6]; S.plan.hoy = null; render(); }); await p.click('.ptask [data-act="planIr"]'); ok(await p.evaluate(() => S.actual === 'e1' && !document.querySelector('#drawer').hidden), '«Empezar» abre la tarea');
    await p.evaluate(() => { S.done.e1 = new Date().toISOString(); S.drawer = false; ir('plan'); }); ok(await p.evaluate(() => document.querySelectorAll('.ptask-r.done').length === 1), 'lo hecho se marca solo'); await p.evaluate(() => document.querySelector('#toasts').replaceChildren()); await p.screenshot({ path: `${SHOTS}/v18-plan.png`, fullPage: true });
    for (const t of ['light', 'dark']) { await p.evaluate(t => { S.theme = t; render(); }, t); await axe(p, `mi plan (${t})`); }
    const man = await p.evaluate(() => sumaDias(diaISO(), 2)); await p.fill('#plan-f', man); await p.dispatchEvent('#plan-f', 'change'); ok(await p.evaluate(m => S.plan.fecha === m && !!document.querySelector('.pjusto'), man), 'una fecha demasiado cercana avisa del ritmo que haría falta');
    await p.focus('.pcal-d[tabindex="0"]'); await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowRight'); ok(await p.evaluate(() => document.activeElement.dataset.arg === sumaDias(diaISO(), 8) && document.activeElement.getAttribute('aria-pressed') === 'true'), 'el calendario se recorre con las flechas, también al cambiar de mes');
    const [d] = await Promise.all([p.waitForEvent('download'), p.click('[data-act="planIcs"]')]); ok(d.suggestedFilename().endsWith('.ics') && /BEGIN:VEVENT/.test(fs.readFileSync(await d.path(), 'utf8')), 'descarga el archivo de calendario');
    await p.evaluate(() => { S.plan.dias = [2]; render(); }); await p.click('[data-act="planDia"][data-arg="2"]'); ok(await p.evaluate(() => S.plan.dias.length === 1), 'no deja un plan sin días');
    await p.click('[data-act="planQuitar"]'); await p.click('[data-act="confirmar"]'); ok(await p.evaluate(() => S.plan === null && !!S.done.e1), 'quitar el plan no toca el progreso'); await cierra(p); }

  console.log('\n== Acentos, tema e idioma ==');
  { const p = await abre({ csp: false }); await p.click('.user'); await p.click('.acentos label:has([value="verde"])'); ok(await p.evaluate(() => S.acento === 'verde' && document.documentElement.dataset.accent === 'verde' && document.querySelector('#dlg').open), 'el acento cambia al elegirlo');
    await p.focus('[data-acento][value="verde"]'); await p.keyboard.press('ArrowRight'); ok(await p.evaluate(() => S.acento === 'solar'), 'y con las flechas del teclado'); await p.screenshot({ path: `${SHOTS}/v18-acentos.png` }); await p.evaluate(() => cerrarDlg());
    for (const a of ['azul', 'glaciar', 'verde', 'solar', 'rojo', 'rosa', 'orquidea']) for (const t of ['light', 'dark']) { await p.evaluate(([a, t]) => { S.acento = a; S.theme = t; S.plan = { obj: 'todo', dias: [0, 1, 2, 3, 4, 5, 6], min: 30, fecha: sumaDias(diaISO(), 3), hoy: null }; UI.cal = null; ir('plan'); }, [a, t]); await axe(p, `acento ${a} (${t})`); } await cierra(p); }
  { const p = await abre({ st: { theme: 'dark', acento: 'rosa', lang: 'en' }, antes: () => { new MutationObserver((_, o) => { if (document.body) { window.__p = { ...document.documentElement.dataset, l: document.documentElement.lang }; o.disconnect(); } }).observe(document, { childList: true, subtree: true }); } });
    ok(await p.evaluate(() => __p.theme === 'dark' && __p.accent === 'rosa' && __p.l === 'en'), 'tema, acento e idioma están puestos antes de pintar el cuerpo: sin parpadeo'); await cierra(p); }

  console.log('\n== Ayudas ==');
  { const p = await abre({ st: { vista: 'hallazgos' } }); await p.click('[data-act="nuevoH"]'); const c = p.locator('.lblr .help-b').first(); await c.click(); ok(await p.evaluate(() => { const t = document.querySelector('#tip'); return !t.hidden && /Otra persona debería poder repetirlo/.test(t.textContent); }), '«?» explica qué se espera en el campo');
    ok(await p.locator('.help-b').count() >= 7, 'hay ayuda en los siete campos del hallazgo'); await p.keyboard.press('Escape'); ok(await p.evaluate(() => document.querySelector('#tip').hidden), 'Escape la cierra');
    await p.mouse.move(5, 5); await p.hover('.top [data-act="ayuda"]'); await p.waitForTimeout(600); ok(await p.evaluate(() => { const t = document.querySelector('#tip'), r = t.getBoundingClientRect(); return !t.hidden && t.textContent === 'Ayuda' && r.left >= 0 && r.right <= innerWidth && r.top >= 0; }), 'al pasar el ratón, un botón de icono dice su nombre, dentro de la pantalla'); await cierra(p); }

  console.log('\n== Dos pestañas ==');
  { const p = await abre({ real: true }), q = await p.context().newPage(); await q.goto(FILE); await q.evaluate(() => ir('encargo')); await p.evaluate(() => { S.perfil.nombre = 'Desde la primera'; guardar(); }); await q.waitForTimeout(200);
    await q.evaluate(() => ir('crm')); ok(await p.evaluate(() => JSON.parse(localStorage.getItem('rmjr-v1')).perfil.nombre === 'Desde la primera') && await q.evaluate(() => S.vista === 'crm'), 'una pestaña no borra lo que guarda la otra y cada una sigue en su vista'); await cierra(p); }

  console.log('\n== Móvil ==');
  for (const w of [390, 320]) { const p = await abre({ w, h: 780, st: { plan: PLAN, vista: 'plan' }, csp: false });
    ok(await p.evaluate(() => { const v = innerWidth; return [...document.querySelectorAll('.top > *, .dock > *')].filter(e => e.offsetParent).every(e => { const r = e.getBoundingClientRect(); return r.left >= 0 && r.right <= v + .5; }); }), `${w} px: la barra de arriba y la de abajo caben enteras`);
    ok(await p.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth && innerWidth === screen.width), `${w} px: sin desplazamiento horizontal`);
    if (w === 390) { await p.screenshot({ path: `${SHOTS}/v18-movil-plan.png` }); await axe(p, 'móvil: mi plan'); }
    await p.tap('.dock [data-arg="auditar"]'); ok(await p.evaluate(() => S.vista === 'encargo' && document.querySelectorAll('.dock [aria-current]').length === 1), `${w} px: «Auditar» abre el encargo la primera vez`);
    await p.evaluate(() => ir('hallazgos')); await p.tap('.dock [data-arg="inicio"]'); await p.tap('.dock [data-arg="auditar"]'); ok(await p.evaluate(() => S.vista === 'hallazgos'), `${w} px: y después vuelve a donde estabas`);
    await p.evaluate(() => window.scrollTo(0, 1e6)); await p.waitForTimeout(60); ok(await p.evaluate(() => { const d = document.querySelector('.dock').getBoundingClientRect().top, l = [...document.querySelectorAll('#main > *')].filter(e => e.offsetParent).at(-1); return l.getBoundingClientRect().bottom <= d; }), `${w} px: la barra no tapa el final de la página`);
    await p.tap('.top [data-act="buscar"]'); ok(await p.evaluate(() => { const r = document.querySelector('#busca').getBoundingClientRect(); return document.querySelector('#busca').open && r.left >= 0 && r.right <= innerWidth && r.bottom <= innerHeight; }), `${w} px: el buscador cabe`); if (w === 390) await p.screenshot({ path: `${SHOTS}/v18-movil-buscador.png` });
    await p.evaluate(() => document.querySelector('#busca').close()); await p.tap('.dock [data-act="menu"]'); await p.waitForTimeout(400); await p.tap('#side [data-act="ayuda"]'); ok(await p.evaluate(() => document.querySelector('#dlg').open && /Cómo funciona/.test(document.querySelector('#dlg-t').textContent)), `${w} px: la ayuda está en «Más»`); await cierra(p); }
  { const largo = 'Ñ'.repeat(80), p = await abre({ w: 390, h: 780, st: { perfil: { nombre: largo, rol: '' }, plan: PLAN } }); ok(await p.evaluate(() => innerWidth === screen.width), 'un nombre de 80 letras sin espacios no ensancha la página'); await p.evaluate(() => dlgImportar(leerCopia(JSON.stringify(S)))); ok(await p.evaluate(() => { const d = document.querySelector('.dlg-b'); return innerWidth === screen.width && d.scrollWidth <= d.clientWidth + 1; }), 'ni la comparación de copias'); await cierra(p); }

  ok(!errors.length, `sin errores en la consola${errors.length ? ': ' + errors.slice(0, 3).join(' | ') : ''}`); ok(!external.length, 'ninguna petición de red');
  await b.close(); fs.rmSync(TMP, { recursive: true, force: true });
  console.log(`\n${passes} correctas, ${fails} fallos`); process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
