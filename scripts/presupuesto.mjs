// Presupuesto de tamaño y alcance del monolito (ver docs/ALCANCE.md).
// Mide index.html y src/ y falla si algo supera su límite. La CI lo ejecuta en cada push.
// Uso: node scripts/presupuesto.mjs          → informe y código de salida 1 si se supera un límite
//      node scripts/presupuesto.mjs --json   → las medidas en JSON (para las pruebas)
import fs from 'node:fs';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const raiz = new URL('..', import.meta.url);
const KB = 1024;

/* Los límites. Si cambias uno, cambia también la tabla de docs/ALCANCE.md: una prueba comprueba que coinciden. */
export const PRESUPUESTO = {
  total: { limite: 700 * KB, aviso: 650 * KB },        // index.html tal cual se publica
  gzip: { limite: 300 * KB },                           // lo que viaja por la red en Vercel
  imagenes: { limite: 130 * KB },                       // src/assets/ (se incrustan en base64: ×1,33 en el HTML)
  semana: { limite: 36 * KB },                          // cada src/data/semana*.js
  archivo: { limite: 64 * KB },                         // cualquier otro archivo de src/
  semanas: { limite: 5 },                               // semanas dentro del monolito
  e2e: { limite: 650 }                                  // líneas de pruebas/e2e.js
};

const tam = f => fs.statSync(new URL(f, raiz)).size;
const lista = d => fs.readdirSync(new URL(d, raiz)).map(f => d + f);

export function medir() {
  const html = fs.readFileSync(new URL('index.html', raiz));
  const src = ['src/app/', 'src/data/', 'src/engine/'].flatMap(lista).concat('src/styles.css', 'src/pin.css', 'src/cabeza.js', 'src/index.html');
  const semanas = src.filter(f => /^src\/data\/semana\d*\.js$/.test(f));
  const pares = src.filter(f => f.endsWith('.js')).reduce((n, f) => { const t = fs.readFileSync(new URL(f, raiz), 'utf8'); return n + (t.match(/\bLG\(|\ben: ['`]/g) || []).length; }, 0);
  return {
    total: html.length,
    gzip: zlib.gzipSync(html, { level: 9 }).length,
    imagenes: lista('src/assets/').reduce((a, f) => a + tam(f), 0),
    semanas: semanas.map(f => ({ f, b: tam(f) })),
    archivos: src.filter(f => !semanas.includes(f)).map(f => ({ f, b: tam(f) })),
    e2e: fs.readFileSync(new URL('pruebas/e2e.js', raiz), 'utf8').split('\n').length,
    pares
  };
}

export function revisar(m = medir(), P = PRESUPUESTO) {
  const filas = [], fallos = [], avisos = [];
  const fila = (que, valor, limite, fmt = v => (v / KB).toFixed(1) + ' KB') => {
    const ok = valor <= limite; filas.push({ que, valor: fmt(valor), limite: fmt(limite), uso: Math.round(100 * valor / limite) + ' %', ok });
    if (!ok) fallos.push(`${que}: ${fmt(valor)} supera el límite de ${fmt(limite)}`);
  };
  fila('index.html', m.total, P.total.limite);
  if (m.total > P.total.aviso && m.total <= P.total.limite) avisos.push(`index.html pasa del umbral de aviso (${(P.total.aviso / KB).toFixed(0)} KB): toca decidir cómo partir el monolito antes de la siguiente semana (docs/ALCANCE.md)`);
  fila('index.html comprimido (gzip -9)', m.gzip, P.gzip.limite);
  fila('Imágenes incrustadas (src/assets)', m.imagenes, P.imagenes.limite);
  for (const s of m.semanas) fila(s.f, s.b, P.semana.limite);
  const mayor = m.archivos.reduce((a, b) => (b.b > a.b ? b : a));
  for (const a of m.archivos) if (a.b > P.archivo.limite) fila(a.f, a.b, P.archivo.limite);
  fila(`Archivo más grande del resto de src/ (${mayor.f})`, mayor.b, P.archivo.limite);
  fila('Semanas en el monolito', m.semanas.length, P.semanas.limite, v => String(v));
  fila('Líneas de pruebas/e2e.js', m.e2e, P.e2e.limite, v => String(v));
  return { filas, fallos, avisos };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const m = medir();
  if (process.argv.includes('--json')) { console.log(JSON.stringify(m)); process.exit(0); }
  const { filas, fallos, avisos } = revisar(m);
  console.log('Presupuesto del monolito (docs/ALCANCE.md)\n');
  for (const f of filas) console.log(`${f.ok ? ' ok ' : 'FALLO'}  ${f.que.padEnd(62)} ${f.valor.padStart(9)} / ${f.limite.padStart(9)}  ${f.uso.padStart(5)}`);
  console.log(`\nMargen hasta el límite: ${((PRESUPUESTO.total.limite - m.total) / KB).toFixed(1)} KB · textos bilingües (LG y en:): ${m.pares}`);
  for (const a of avisos) console.log('AVISO  ' + a);
  if (fallos.length) { console.error('\nSe supera el presupuesto:\n- ' + fallos.join('\n- ') + '\nLee docs/ALCANCE.md antes de subir el límite.'); process.exit(1); }
}
