// Construye index.html (un solo archivo, sin dependencias externas) a partir de src/.
// La CSP permite solo el estilo y el script en línea por su hash SHA-256 y prohíbe cualquier conexión.
// Uso: node scripts/build.mjs          → escribe index.html
//      node scripts/build.mjs --check  → falla si index.html no está al día con src/ (para la CI)
import fs from 'node:fs';
import crypto from 'node:crypto';
const raiz = new URL('..', import.meta.url);
const lee = f => fs.readFileSync(new URL('src/' + f, raiz), 'utf8');
const ORDEN = ['app/00-iconos.js', 'data/empresa.js', 'data/criterios.js', 'data/auditoria.js', 'data/ejercicios.js', 'data/semana.js', 'data/semana2.js', 'data/semana3.js', 'data/entrevista.js', 'data/novedades.js', 'engine/brisa.js', 'app/10-estado.js', 'app/11-copia.js', 'app/15-semana.js', 'app/16-entrevista.js', 'app/17-plan.js', 'app/20-vistas.js', 'app/25-semana-vista.js', 'app/26-entrevista-vista.js', 'app/27-insignias.js', 'app/28-plan-vista.js', 'app/29-pin.js', 'app/30-shell.js'];
const js = ORDEN.map(f => `/* ${f} */\n${lee(f).trim()}\n`).join('\n');
/* Se ejecuta en el <head>, antes de pintar: tema, acento e idioma guardados, sin parpadeo */
const cabeza = lee('cabeza.js').trim();
/* Imágenes del hero (el cielo en WebP y la nube en AVIF) incrustadas como data: para que todo siga siendo un solo archivo sin conexión */
const img = f => `data:image/${f.split('.').pop()};base64,` + fs.readFileSync(new URL('src/assets/' + f, raiz)).toString('base64');
const css = [lee('styles.css'), lee('pin.css')].map(x => x.trim()).join('\n').replace('__HERO_CIELO__', () => img('hero-cielo.webp')).replace('__HERO_NUBE__', () => img('hero-nube.avif'));
if (/<\/script/i.test(js + cabeza) || /<\/style/i.test(css)) throw new Error('El código contiene una etiqueta de cierre que rompería el HTML');
const h = s => `'sha256-${crypto.createHash('sha256').update(s, 'utf8').digest('base64')}'`;
const csp = ["default-src 'none'", `script-src ${h(cabeza)} ${h(js)}`, `style-src ${h(css)}`, 'img-src data: blob:', "connect-src 'none'", "font-src 'none'", "object-src 'none'", "frame-src 'none'", "base-uri 'none'", "form-action 'none'"].join('; ');
const html = lee('index.html')
  .replace('<!--CSP-->', `<meta http-equiv="Content-Security-Policy" content="${csp}">`)
  .replace('/*STYLE*/', () => css)
  .replace('/*CABEZA*/', () => cabeza)
  .replace('/*SCRIPT*/', () => js);
const destino = new URL('index.html', raiz);
if (process.argv.includes('--check')) {
  const actual = fs.existsSync(destino) ? fs.readFileSync(destino, 'utf8') : '';
  if (actual !== html) { console.error('index.html no está al día: ejecuta «node scripts/build.mjs»'); process.exit(1); }
  console.log('index.html al día');
} else {
  fs.writeFileSync(destino, html);
  console.log(`index.html: ${(html.length / 1024).toFixed(1)} KB`);
}
