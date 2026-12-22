// Genera src/app/00-iconos.js con los trazados de Lucide (lucide-static, ISC) que usa la interfaz.
// Uso: node scripts/iconos.mjs <ruta a node_modules>   (copia tal cual el contenido interior de cada SVG)
import fs from 'node:fs';
import path from 'node:path';
const NM = process.argv[2] || 'node_modules';
const MAPA = {
  home: 'house', encargo: 'briefcase', inventario: 'boxes', docs: 'file-text', chat: 'message-square', config: 'settings', crm: 'database',
  evid: 'fingerprint', flag: 'flag', informe: 'file-check', grad: 'graduation-cap', sun: 'sun', moon: 'moon', help: 'circle-help', user: 'user-round',
  check: 'check', x: 'x', clock: 'clock', shield: 'shield-check', play: 'play', retry: 'refresh-ccw', download: 'download', lock: 'lock',
  alert: 'triangle-alert', eye: 'eye', send: 'send', bot: 'bot', list: 'list-checks', chevR: 'chevron-right', chevL: 'chevron-left', plus: 'plus',
  trash: 'trash-2', flask: 'flask-conical', award: 'award', scale: 'scale', search: 'search', info: 'info', menu: 'menu', upload: 'upload',
  external: 'arrow-up-right', hash: 'hash', github: 'github', linkedin: 'linkedin', mail: 'mail', globe: 'globe', target: 'target', book: 'book-open',
  keyRound: 'key-round', users: 'users', plug: 'plug', scroll: 'scroll-text', gauge: 'gauge', layers: 'layers', panel: 'panel-right',
  printer: 'printer', imageOff: 'image-off', ok: 'circle-check', ko: 'circle-x', pend: 'circle-dashed', lang: 'languages', camera: 'camera', note: 'notebook-pen', calendar: 'calendar-days', arrowUp: 'arrow-up', arrowDown: 'arrow-down', sparkles: 'sparkles', clipboard: 'clipboard-check', landmark: 'landmark',
  palette: 'palette', undo: 'undo-2', plan: 'calendar-check', mas: 'ellipsis', save: 'hard-drive-download'
};
const ver = JSON.parse(fs.readFileSync(path.join(NM, 'lucide-static/package.json'), 'utf8')).version;
const out = Object.entries(MAPA).map(([k, f]) => {
  const svg = fs.readFileSync(path.join(NM, 'lucide-static/icons', f + '.svg'), 'utf8');
  const dentro = svg.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>[\s\S]*$/, '').replace(/>\s+</g, '><').trim();
  if (!dentro) throw new Error('Icono vacío: ' + f);
  return `${JSON.stringify(k)}:${JSON.stringify(dentro)}`;
});
fs.writeFileSync(new URL('../src/app/00-iconos.js', import.meta.url), `/* Iconos de Lucide v${ver} (ISC), generados con scripts/iconos.mjs: el trazado no se modifica. */
const ICONS={${out.join(',\n')}};
const ic=(n,c='')=>\`<svg class="i \${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">\${ICONS[n]||''}</svg>\`;
`);
console.log(Object.keys(MAPA).length + ' iconos de Lucide ' + ver);
