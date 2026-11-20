/* Lógica de «Preparar la entrevista»: respuestas propias, autoevaluación, preguntas listas y simulacro. Sin DOM. */
const entEstado = () => (S.entrevista = S.entrevista || { resp: {}, chk: {}, ver: {}, cat: 'todas', sim: null });
const preguntaEnt = id => ENTREVISTA.find(q => q.id === id);
const MIN_RESP = 80;
/* Una pregunta está lista cuando hay respuesta propia suficiente y se cumple toda la autoevaluación */
const entLista = q => { const e = entEstado(); return String(e.resp[q.id] || '').trim().length >= MIN_RESP && q.rubrica.every((r, i) => !!(e.chk[q.id] || {})[i]); };
const entListas = () => ENTREVISTA.filter(entLista).length;
const entrevistaHecha = () => ENTREVISTA.every(entLista);
/* Simulacro: n preguntas al azar, una cada vez, con 2 minutos por pregunta */
const SIM_SEG = 120;
function iniciarSim(n = 5, azar = Math.random) {
  const ids = ENTREVISTA.map(q => q.id);
  for (let i = ids.length - 1; i > 0; i--) { const j = Math.floor(azar() * (i + 1)); [ids[i], ids[j]] = [ids[j], ids[i]]; }
  entEstado().sim = { ids: ids.slice(0, n), i: 0, t0: Date.now(), fin: false }; guardar(); return entEstado().sim;
}
function sigSim() { const s = entEstado().sim; if (!s) return; if (s.i < s.ids.length - 1) { s.i++; s.t0 = Date.now(); } else s.fin = true; guardar(); }
function salirSim() { entEstado().sim = null; guardar(); }
const restanteSim = (ahora = Date.now()) => { const s = entEstado().sim; return s ? Math.max(0, SIM_SEG - Math.floor((ahora - s.t0) / 1000)) : 0; };
