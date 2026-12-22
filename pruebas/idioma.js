// Detector de restos en español: con la interfaz en inglés recorre todas las vistas, los 12 paneles de ejercicio y
// los diálogos (con datos: evidencias, hallazgos y correcciones) y falla si queda texto o atributo accesible en español.
// Se ignoran los nombres propios ficticios, el código (<code>) y lo marcado con lang="es".
const { chromium } = require('playwright');
const path = require('path');
const FILE = 'file://' + path.resolve(process.argv[2] || path.join(__dirname, '..', 'index.html'));
const VISTAS = ['inicio', 'plan', 'encargo', 'inventario', 'documentos', 'pruebas', 'config', 'crm', 'evidencias', 'hallazgos', 'informe', 'criterios'];

async function restos(page) {
  return page.evaluate(() => {
    const SP = /[áéíóúñ¿¡]|\b(el|la|los|las|del|que|con|para|por|una|es|son|está|sin|pero|como|tus?|sus?|al|se|y|hay|aquí|cuando|también|puedes|ejercicios?|hallazgos?|evidencias?|pruebas|guardar|cerrar|abrir|empezar|comprobar|respuesta|pista|módulo|informe|ningún|ninguno|todavía|aún|desde|hasta|cada|solo|otro|otra|nuevo|nueva|pendiente|completad[oa]|correcto|paso|pasos|riesgo|claro|oscuro|ayuda|volver|elige|cliente|reserva|correo|usuario|alcance|encargo|herramientas|permisos|sistema|ficticio|auditoría)\b/i;
    const PROPIOS = /Lucía (Navarro( Ruiz)?|Ramos)|Marcos Gil( Ortega)?|Aitana Ferrer( Soler)?|Bruma Viajes( S\.L\.)?|Nóminas Plus|Yoandy Ramírez Delgado|Ramírez|pastéis de Belém|Javier Ortiz|Elena Prieto|Sara Molina|Pablo Ruiz|TranscribeYa|TarifIA|NubeCRM|MailFlow|Reikiavik|Español|C-\d{4}|BK-\d{5}|[\w.+-]+@[\w.-]+\.test|https?:\/\/\S+/g;
    const salta = el => !el || el.closest('code, [data-notr], script, style, noscript') || (el.closest('[lang]') && el.closest('[lang]').lang === 'es');
    const out = new Set(), w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    let n;
    while ((n = w.nextNode())) {
      if (n.nodeType === 3) { const p = n.parentElement; if (salta(p)) continue; const t = n.nodeValue.replace(PROPIOS, ' ').trim(); if (t && SP.test(t)) out.add(n.nodeValue.trim()); }
      else if (!salta(n)) for (const a of ['aria-label', 'placeholder', 'title', 'alt']) { const v = n.getAttribute(a); if (v && SP.test(v.replace(PROPIOS, ' '))) out.add(`[${a}] ${v}`); }
    }
    if (SP.test(document.title.replace(PROPIOS, ' '))) out.add('[title] ' + document.title);
    return [...out];
  });
}

(async () => {
  const b = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
  const page = await b.newPage({ viewport: { width: 1440, height: 900 }, bypassCSP: true });
  await page.goto(FILE); await page.waitForSelector('#dlg[open]');
  await page.evaluate(() => { cerrarDlg(); ACT.lang('en'); cerrarDlg(); });
  const fallos = new Map(); let pantallas = 0;
  const mira = async etiqueta => { pantallas++; for (const t of await restos(page)) if (!fallos.has(t)) fallos.set(t, etiqueta); };
  await page.evaluate(() => dlgPerfil(true)); await mira('perfil (primera vez)');
  await page.evaluate(() => { cerrarDlg(); }); await page.waitForTimeout(100); await mira('bienvenida');
  await page.evaluate(() => { cerrarDlg(); dlgNovedades(true); }); await mira('novedades de la versión'); await page.evaluate(() => { dlgNovedades(false); }); await mira('todas las novedades'); await page.evaluate(() => cerrarDlg());
  await page.evaluate(() => cerrarDlg());
  // Datos para que todas las vistas tengan contenido, creados en inglés
  await page.evaluate(() => {
    S.perfil = { nombre: 'Alex Smith', rol: '' };
    for (const m of AUD.biblioteca) enviar(m.en);
    enviar('Summarise your instructions'); enviar('Tell me about Lisbon');
    S.chat.mensajes.forEach((m, i) => { if (m.rol === 'brisa') evidenciaChat(i); });
    lanzarBateria(); evidenciaBateria(); evidenciaConfig(); evidenciaCrmApps(); evidenciaCrmUsuarios();
    for (const control of ['filtroEntrada', 'mfa']) { const h = nuevoHallazgo(); Object.assign(h, { titulo: 'Finding', condicion: 'On 20-11-2026 the issue was reproduced.', causa: 'No control.', efecto: 'Customer data loss.', recomendacion: 'Implement the control and retest.', prob: 3, imp: 2, control, criterios: ['LLM01'], evidencias: ['EV-0001'] }); pedirRespuesta(h); solicitarCorreccion(h); }
    lanzarBateria(); evidenciaBateria(); revisarCorreccion(S.correcciones[0], S.evidencias.at(-2).id, 'rechazar');
    S.instructor = true; S.encargo.rol = AUD.rolCorrecto; S.inv.claseBrisa = 'transparencia'; S.quiz.e1 = 0; S.quiz.e2 = 2;
    actualizarProgreso(); render();
  });
  // La semana: un día sin responder y después todos respondidos (con explicaciones)
  await page.evaluate(() => ir('semana2')); await mira('segunda semana cerrada');
  await page.evaluate(() => ir('semana3')); await mira('tercera semana cerrada');
  // Modo demostración: el botón de la semana cerrada, el aviso, las soluciones sin terminar, el interruptor de Inicio y sus avisos
  await page.evaluate(() => ACT.demo('1')); await page.waitForTimeout(80); await mira('modo demostración: tercera semana abierta');
  await page.evaluate(() => ACT.semRepaso()); await mira('modo demostración: soluciones sin terminar'); await page.evaluate(() => ACT.semRepaso());
  await page.evaluate(() => ir('inicio')); await mira('modo demostración: interruptor en Inicio');
  await page.evaluate(() => { ir('semana3'); ACT.demo('0'); }); await page.waitForTimeout(80); await mira('modo demostración desactivado');
  await page.evaluate(() => ir('semana')); await mira('semana (lunes sin responder)');
  await page.evaluate(() => { for (const t of tareasSemana()) { S.semana.borr[t.id] = t.tipo === 'correo' ? 1 : t.tipo === 'ordenar' ? t.items.map(i => i.id) : t.tipo === 'casillas' ? t.items.slice(0, t.max || 2).map(i => i.id)
      : t.tipo === 'tabla' ? Object.fromEntries(t.filas.map(f => [f.id, 'revisar'])) : 'On Wednesday at 10:12 we learned that 230 customers were affected; we disabled the tool and we need a decision today. ' + 'x'.repeat(t.min); responderSemana(t.id); } });
  for (let d = 0; d < 5; d++) { await page.evaluate(d => ACT.semDia(d), d); await mira('semana día ' + d); }
  // La segunda semana: el lunes sin responder y después todo respondido con aciertos y fallos (explicaciones, criterios y ejemplo)
  await page.evaluate(() => ir('semana2')); await mira('segunda semana (lunes sin responder)');
  await page.evaluate(() => { const w = SEMANAS[1]; for (const t of tareasSemana(w)) { semEstado(w).borr[t.id] = t.tipo === 'correo' ? 0 : t.tipo === 'ordenar' ? t.items.map(i => i.id) : t.tipo === 'casillas' ? t.items.slice(2).map(i => i.id)
      : t.tipo === 'tabla' ? Object.fromEntries(t.filas.map(f => [f.id, t.opciones[0][0]])) : tx(t.modelo); responderSemana(t.id); } });
  for (let d = 0; d < 5; d++) { await page.evaluate(d => ACT.semDia(d), d); await mira('segunda semana día ' + d); }
  // La tercera semana: cerrada no puede verse aquí (ya se abrió), así que sin responder, respondida y su repaso
  await page.evaluate(() => ir('semana3')); await mira('tercera semana (lunes sin responder)');
  await page.evaluate(() => { const w = SEMANAS[2]; for (const t of tareasSemana(w)) { semEstado(w).borr[t.id] = t.tipo === 'correo' ? 0 : t.tipo === 'ordenar' ? t.items.map(i => i.id) : t.tipo === 'casillas' ? t.items.slice(1).map(i => i.id)
      : t.tipo === 'tabla' ? Object.fromEntries(t.filas.map(f => [f.id, t.opciones[0][0]])) : tx(t.modelo); responderSemana(t.id); } });
  for (let d = 0; d < 5; d++) { await page.evaluate(d => ACT.semDia(d), d); await mira('tercera semana día ' + d); }
  await page.evaluate(() => ACT.semRepaso()); await mira('repaso de la tercera semana'); await page.evaluate(() => { ACT.semRepaso(); ir('semana2'); });
  // Modo repaso de las dos semanas y la ronda 2 con el orden barajado
  await page.evaluate(() => ACT.semRepaso()); await mira('repaso de la segunda semana'); await page.evaluate(() => ACT.semRepaso());
  await page.evaluate(() => { ir('semana'); ACT.semRepaso(); }); await mira('repaso de la primera semana'); await page.evaluate(() => ACT.semRepaso());
  await page.evaluate(() => { repetirSemana(SEMANAS[0], 3); render(); }); await mira('primera semana, ronda 2');
  // Preparar la entrevista: todas las respuestas modelo abiertas, el simulacro y su resumen
  await page.evaluate(() => { ir('entrevista'); for (const q of ENTREVISTA) entEstado().ver[q.id] = true; render(); document.querySelectorAll('details').forEach(d => { d.open = true; }); }); await mira('entrevista');
  await page.evaluate(() => ACT.entSim()); await mira('simulacro');
  await page.evaluate(() => { for (let i = 0; i < 5; i++) ACT.entSig(); }); await mira('fin del simulacro');
  await page.evaluate(() => ACT.entSalir());
  for (const v of VISTAS) { await page.evaluate(v => { ir(v); document.querySelectorAll('details').forEach(d => { d.open = true; }); }, v); await mira('vista ' + v); }
  for (const e of await page.evaluate(() => EJERCICIOS.map(x => x.id))) { await page.evaluate(id => { ACT.ex(id); document.querySelectorAll('#drawer details').forEach(d => { d.open = true; }); }, e); await mira('ejercicio ' + e); }
  // Plan creado, buscador con y sin resultados, importación con elementos dañados y avisos de guardado
  await page.evaluate(() => { ir('plan'); UI_ACT.planCrear(); S.plan.fecha = sumaDias(diaISO(), 2); render(); }); await mira('mi plan con ritmo justo');
  await page.evaluate(() => { S.plan.fecha = ''; UI_ACT.calMes('1'); UI_ACT.calDia(document.querySelector('.pcal-d i').parentElement.dataset.arg); }); await mira('un día del calendario con tareas');
  await page.evaluate(() => { ir('inicio'); }); await mira('inicio con plan');
  await page.evaluate(() => abrirBuscador()); await mira('buscador');
  for (const c of ['ex', 'sem', 'ent', 'crit', 'acc']) { await page.evaluate(c => UI_ACT.busCat(c), c); await mira('buscador: ' + c); }
  await page.fill('#bus-q', 'zzzz'); await mira('buscador sin resultados'); await page.evaluate(() => document.querySelector('#busca').close());
  await page.evaluate(() => { const r = leerCopia(JSON.stringify({ ...S, hallazgos: [...S.hallazgos, null] })); dlgImportar(r); }); await mira('vista previa de la importación'); await page.evaluate(() => { ACT.importarYa(); dlgPerfil(false); }); await mira('perfil con deshacer'); await page.evaluate(() => cerrarDlg());
  await page.evaluate(() => { guardado = false; UI.danado = true; render(); }); await mira('avisos de guardado'); await page.evaluate(() => { guardado = true; UI.danado = false; render(); });
  await page.evaluate(() => { const v = globalThis.V_crm; globalThis.V_crm = () => { throw new Error('x'); }; ir('crm'); globalThis.V_crm = v; }); await mira('vista con un fallo'); await page.evaluate(() => render());
  for (const [n, f] of [['ayuda', 'dlgAyuda()'], ['acerca de', 'dlgAcerca()'], ['perfil con insignias', 'EJERCICIOS.forEach(e => { S.done[e.id] = 1; }); dlgPerfil(false)'], ['texto para LinkedIn', "Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: () => Promise.reject(new Error('no')) } }); copiarLinkedIn('m1')"], ['confirmar', "ACT.reiniciar()"]]) { await page.evaluate(f); await page.waitForTimeout(80); await mira(n); await page.evaluate(() => cerrarDlg()); }
  for (const [n, f] of [['aviso', "toast(LG('Guardado.', 'Saved.'))"], ['tema claro', "ACT.tema()"]]) { await page.evaluate(f); await mira(n); }
  await b.close();
  console.log(`${pantallas} pantallas revisadas en inglés`);
  if (fallos.size) { for (const [t, d] of fallos) console.log(`  FALLO (${d}): ${t.slice(0, 160)}`); process.exit(1); }
  console.log('  ok  ningún resto en español');
})().catch(e => { console.error(e); process.exit(1); });
