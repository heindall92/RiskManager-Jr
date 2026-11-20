// Ningún icono usado en la interfaz falta en el mapa de Lucide (un icono que falta se ve como un hueco en blanco).
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
test('todos los iconos que usa la interfaz existen', () => {
  const dir = path.join(__dirname, '..', 'src', 'app');
  const src = fs.readdirSync(dir).map(f => fs.readFileSync(path.join(dir, f), 'utf8')).join('\n') + fs.readFileSync(path.join(__dirname, '..', 'src', 'data', 'ejercicios.js'), 'utf8');
  const ICONS = new Function(fs.readFileSync(path.join(dir, '00-iconos.js'), 'utf8') + '; return ICONS;')();
  const usados = new Set([...src.matchAll(/\bic\('([a-zA-Z]+)'/g), ...src.matchAll(/icon: '([a-zA-Z]+)'/g)].map(m => m[1]));
  assert.ok(usados.size > 40);
  assert.deepEqual([...usados].filter(n => !ICONS[n]), []);
});
