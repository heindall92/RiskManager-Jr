/* Insignias descargables en PNG (1200×630, el tamaño que usa LinkedIn al compartir) y texto listo para publicar.
   Se dibujan como SVG, se pasan a un canvas y se descargan: sin red, sin librerías. Siempre en claro. */
const xmlEsc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[c]));
const INSIGNIAS = () => [
  ...MODULOS.map((m, i) => ({ id: m.id, icon: m.icon, nombre: tx(m), sub: LG(`Módulo ${i + 1} de ${MODULOS.length}`, `Module ${i + 1} of ${MODULOS.length}`), ganada: modHecho(m) })),
  { id: 'semana', icon: 'calendar', nombre: LG('Tu primera semana', 'Your first week'), sub: LG('Cinco días en el puesto', 'Five days on the job'), ganada: semanaSuperada() },
  { id: 'entrevista', icon: 'target', nombre: LG('Preparar la entrevista', 'Interview prep'), sub: LG('Quince preguntas preparadas', 'Fifteen questions prepared'), ganada: entrevistaHecha() }
];
/* Parte un texto en líneas de como mucho n caracteres, por palabras */
function lineas(t, n) {
  const out = []; let l = '';
  for (const p of String(t).split(' ')) { if ((l + ' ' + p).trim().length > n && l) { out.push(l); l = p; } else l = (l + ' ' + p).trim(); }
  if (l) out.push(l); return out.slice(0, 3);
}
function svgInsignia(b) {
  const quien = (S.perfil.nombre || LG('Auditor/a en formación', 'Auditor in training')).slice(0, 60);
  const fecha0 = new Date().toLocaleDateString(S.lang === 'en' ? 'en-GB' : 'es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
  const tl = lineas(b.nombre, 22), ff = "system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif", mono = "ui-monospace, 'SF Mono', Menlo, Consolas, monospace";
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#eef2f7"/>
  <rect x="40" y="40" width="1120" height="550" rx="36" fill="#ffffff" stroke="#dde3ea"/>
  <g transform="translate(110 125) scale(5.6)"><path d="M32 3 57 17.5v29L32 61 7 46.5v-29z" fill="#1a4fe0"/><path d="M32 10 51 21v22L32 54 13 43V21z" fill="#ffffff"/>
    <g transform="translate(20 20)" fill="none" stroke="#1a4fe0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[b.icon]}</g></g>
  <text x="520" y="150" font-family="${mono}" font-size="22" font-weight="600" letter-spacing="3" fill="#1a4fe0">RISKMANAGER-JR · ${xmlEsc(LG('INSIGNIA', 'BADGE'))}</text>
  <text x="520" y="196" font-family="${ff}" font-size="24" fill="#5c6773">${xmlEsc(b.sub)}</text>
  ${tl.map((l, i) => `<text x="520" y="${262 + i * 58}" font-family="${ff}" font-size="52" font-weight="700" letter-spacing="-1" fill="#101418">${xmlEsc(l)}</text>`).join('')}
  <text x="520" y="${262 + tl.length * 58 + 26}" font-family="${ff}" font-size="22" fill="#5c6773">${xmlEsc(LG('Conseguida por', 'Earned by'))}</text>
  <text x="520" y="${262 + tl.length * 58 + 66}" font-family="${ff}" font-size="${quien.length > 44 ? 20 : quien.length > 30 ? 24 : 32}" font-weight="700" fill="#101418">${xmlEsc(quien)}</text>
  <text x="520" y="${262 + tl.length * 58 + 104}" font-family="${ff}" font-size="22" fill="#5c6773">${xmlEsc(fecha0)}</text>
  <line x1="520" y1="500" x2="1110" y2="500" stroke="#e2e6eb"/>
  <text x="520" y="540" font-family="${ff}" font-size="21" fill="#5c6773">${xmlEsc(LG('Laboratorio de auditoría de IA y SaaS · caso ficticio', 'AI and SaaS audit lab · fictitious case'))}</text>
</svg>`;
}
/* SVG → canvas → PNG. Devuelve una promesa con el Blob */
function pngInsignia(b) {
  return new Promise((ok, ko) => {
    const url = URL.createObjectURL(new Blob([svgInsignia(b)], { type: 'image/svg+xml' })), img = new Image();
    img.onload = () => { const c = document.createElement('canvas'); c.width = 1200; c.height = 630; c.getContext('2d').drawImage(img, 0, 0); URL.revokeObjectURL(url); c.toBlob(bl => bl ? ok(bl) : ko(new Error('png')), 'image/png'); };
    img.onerror = () => { URL.revokeObjectURL(url); ko(new Error('svg')); };
    img.src = url;
  });
}
const textoLinkedIn = b => LG(
  `He conseguido la insignia «${b.nombre}» en RiskManager-Jr, un laboratorio para aprender a auditar asistentes de IA y SaaS: alcance, pruebas, evidencias, hallazgos y verificación de correcciones (OWASP Top 10 para LLM 2026, RIA, RGPD, ISO/IEC 42001 e ISO/IEC 27001). Caso práctico ficticio.`,
  `I earned the «${b.nombre}» badge in RiskManager-Jr, a lab to learn to audit AI assistants and SaaS: scope, testing, evidence, findings and fix verification (OWASP Top 10 for LLM 2026, AI Act, GDPR, ISO/IEC 42001 and ISO/IEC 27001). Fictitious case study.`);
async function descargarInsignia(id) {
  const b = INSIGNIAS().find(x => x.id === id); if (!b || !b.ganada) return toast(LG('Esa insignia aún no está conseguida.', 'That badge is not earned yet.'), 'bad');
  try { descargar(`insignia-${id}.png`, await pngInsignia(b), 'image/png'); S.events.insignia = new Date().toISOString(); guardar(); toast(LG('Insignia descargada.', 'Badge downloaded.'), 'ok'); }
  catch (e) { toast(LG('Este navegador no ha podido crear la imagen.', 'This browser could not create the image.'), 'bad'); }
}
async function copiarLinkedIn(id) {
  const b = INSIGNIAS().find(x => x.id === id);
  try { await navigator.clipboard.writeText(textoLinkedIn(b)); toast(LG('Texto copiado: pégalo en LinkedIn junto a la imagen.', 'Text copied: paste it on LinkedIn with the image.'), 'ok'); }
  catch (e) {
    /* Sin portapapeles (habitual en file://): se enseña el texto ya seleccionado para copiarlo con Ctrl+C */
    dialogo(LG('Texto para LinkedIn', 'Text for LinkedIn'), `<p class="muted">${LG('Tu navegador no deja copiar automáticamente. El texto ya está seleccionado: cópialo con Ctrl+C (⌘C en Mac).', 'Your browser does not allow automatic copying. The text is already selected: copy it with Ctrl+C (⌘C on Mac).')}</p>
      <label class="lbl" for="txt-li">${LG('Texto de la publicación', 'Post text')}</label><textarea id="txt-li" class="inp" rows="6" readonly>${esc(textoLinkedIn(b))}</textarea>`,
      `<button class="btn" data-act="perfil">${ic('chevL')}${LG('Volver al perfil', 'Back to profile')}</button><button class="btn primary" data-act="cerrarDlg">${LG('Hecho', 'Done')}</button>`, 'linkedin');
    const t = $('#txt-li'); if (t) { t.focus(); t.select(); }
  }
}
