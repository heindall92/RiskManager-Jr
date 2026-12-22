// Genera las imágenes del README sin servicios externos: cabecera y pie animados, iconos de sección
// y las fichas de la tabla `riskmanager-jr.yaml`. Los iconos son trazados de Lucide (ISC) sin modificar.
// Uso: node scripts/readme-assets.mjs <ruta a node_modules con lucide-static>
import fs from 'node:fs';
import path from 'node:path';

const NM = process.argv[2] || 'node_modules';
const RAIZ = new URL('../docs/assets/', import.meta.url);
const ver = JSON.parse(fs.readFileSync(path.join(NM, 'lucide-static/package.json'), 'utf8')).version;
const lucide = n => {
  const svg = fs.readFileSync(path.join(NM, 'lucide-static/icons', n + '.svg'), 'utf8');
  const dentro = svg.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>[\s\S]*$/, '').replace(/>\s+</g, '><').trim();
  if (!dentro) throw new Error('Icono vacío: ' + n);
  return dentro;
};
const escribir = (rel, txt) => { const f = new URL(rel, RAIZ); fs.mkdirSync(new URL('.', f), { recursive: true }); fs.writeFileSync(f, txt); };

/* Iconos de sección: azul de la app, legible en el tema claro y en el oscuro de GitHub */
const AZUL = '#4F7BFF';
const SECCIONES = ['route', 'brain-circuit', 'list-checks', 'image', 'rocket', 'network', 'target', 'sparkles', 'flask-conical', 'shield-check',
  'telescope', 'triangle-alert', 'folder-tree', 'scale', 'user-round', 'compass', 'calendar-days', 'calendar-check', 'message-square', 'award', 'orbit', 'book-open',
  'house', 'clipboard-check', 'landmark', 'briefcase', 'boxes', 'file-text', 'settings', 'database', 'fingerprint', 'flag', 'file-check', 'globe', 'git-branch'];
for (const n of SECCIONES) escribir(`icons/${n}.svg`, `<!-- Lucide ${ver} (ISC) -->\n<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="${AZUL}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${lucide(n)}</svg>\n`);

/* Fichas de la tabla: mismo formato que las del resto de herramientas del autor (256 px, fondo #242938) */
const ficha = (id, cuerpo) => `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256" role="img" aria-label="${id}"><title>${id}</title><rect width="256" height="256" rx="60" fill="#242938"/>${cuerpo}</svg>\n`;
const conIcono = (id, icono, color) => escribir(`stack/${id}.svg`, ficha(id, `<g transform="translate(58 58) scale(5.8333)" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${lucide(icono)}</g>`));
const conTexto = (id, arriba, abajo, color, tam = 74) => escribir(`stack/${id}.svg`, ficha(id, `<rect x="28" y="28" width="200" height="200" rx="40" fill="${color}" fill-opacity=".16" stroke="${color}" stroke-width="6"/><text x="128" y="${abajo ? 132 : 150}" text-anchor="middle" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-weight="800" font-size="${tam}" fill="#fff">${arriba}</text>${abajo ? `<text x="128" y="182" text-anchor="middle" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-weight="700" font-size="34" fill="${color}">${abajo}</text>` : ''}`));

// Criterios
conTexto('owasp-llm', 'LLM', 'OWASP', '#7B8CFF', 80);
conTexto('ria', 'RIA', '2024/1689', '#5B8DEF');
conTexto('rgpd', 'RGPD', '2016/679', '#B262A8', 66);
conTexto('iso42001', '42001', 'ISO/IEC', '#2E9E7A', 66);
conTexto('iso27001', '27001', 'ISO/IEC', '#3B6FD4', 66);
conTexto('nist-ai', 'NIST', 'AI RMF', '#E0A33A', 70);
// Laboratorio
conIcono('brisa', 'bot', '#7DB7FF');
conIcono('nubecrm', 'database', '#5BC0EB');
conIcono('ejercicios', 'list-checks', '#4F7BFF');
conIcono('evidencias', 'fingerprint', '#3DBE95');
conIcono('semana', 'calendar-days', '#F0894A');
conIcono('auditoria', 'clipboard-check', '#2E9E7A');
conIcono('ria-semana', 'landmark', '#5B8DEF');
conIcono('entrevista', 'message-square', '#B48CFF');
conIcono('insignias', 'award', '#F2C94C');

/* Cabecera y pie: ola con degradado del cielo del hero y estrellas que titilan (se paran con movimiento reducido) */
const DEG = `<linearGradient id="g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1A4FE0"/><stop offset=".55" stop-color="#5B35F0"/><stop offset="1" stop-color="#8E5CF7"/></linearGradient>`;
const MOV = `<style>@media (prefers-reduced-motion: reduce){animate,animateTransform{display:none}}</style>`;
const ESTRELLAS = [[90, 40, 2.2, 2.6], [210, 120, 1.6, 3.4], [330, 30, 1.8, 2.2], [460, 150, 1.4, 3.8], [560, 26, 2, 2.9], [700, 140, 1.6, 3.1], [800, 36, 2.4, 2.4], [930, 118, 1.5, 3.6], [1040, 40, 2, 2.7], [1130, 140, 1.7, 3.2], [150, 170, 1.3, 4], [1000, 176, 1.3, 3.9]]
  .map(([x, y, r, d], i) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity=".7"><animate attributeName="opacity" values=".15;.9;.15" dur="${d}s" begin="${(i * .37).toFixed(2)}s" repeatCount="indefinite"/></circle>`).join('');
const nube = `<g opacity=".22" fill="#fff"><animateTransform attributeName="transform" type="translate" values="0 0;0 -6;0 0" dur="6s" repeatCount="indefinite"/><ellipse cx="985" cy="92" rx="70" ry="22"/><circle cx="955" cy="82" r="24"/><circle cx="995" cy="72" r="30"/><circle cx="1030" cy="86" r="20"/></g>`;
escribir('header.svg', `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="220" viewBox="0 0 1200 220" role="img" aria-label="RiskManager-Jr · Laboratorio para aprender a auditar IA y SaaS"><title>RiskManager-Jr · Laboratorio para aprender a auditar IA y SaaS</title><defs>${DEG}</defs>${MOV}
<path fill="url(#g)" d="M0 0H1200V170C1100 205 1000 215 880 196C760 177 680 150 560 162C440 174 360 212 240 208C140 205 60 186 0 170Z"/>
<path fill="#fff" fill-opacity=".08" d="M0 140C120 175 230 186 360 170C500 152 600 128 760 150C900 170 1040 196 1200 150V170C1100 205 1000 215 880 196C760 177 680 150 560 162C440 174 360 212 240 208C140 205 60 186 0 170Z"/>
${ESTRELLAS}${nube}
<text x="600" y="92" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-weight="800" font-size="60" letter-spacing="1" fill="#fff">RiskManager-Jr</text>
<text x="600" y="132" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-weight="500" font-size="20" fill="#fff" fill-opacity=".92">Aprende a auditar IA y SaaS · OWASP LLM 2026 · RIA · RGPD · ISO/IEC 42001</text>
</svg>
`);
escribir('footer.svg', `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="120" viewBox="0 0 1200 120" role="img" aria-label="Pie del README"><title>Pie del README</title><defs>${DEG}</defs>${MOV}
<path fill="url(#g)" d="M0 120V40C120 10 240 2 380 22C520 42 620 70 760 58C900 46 1040 8 1200 36V120Z"/>
${ESTRELLAS.replace(/cy="(\d+)"/g, (m, y) => `cy="${70 + (+y % 40)}"`)}
</svg>
`);
console.log(`${SECCIONES.length} iconos de sección, 15 fichas, cabecera y pie (Lucide ${ver})`);
