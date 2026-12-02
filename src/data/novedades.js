/* Novedades por versión, de la más reciente a la más antigua: lo que enseña el aviso «Novedades».
   Es el resumen del CHANGELOG.md (1–5 puntos por versión, en los dos idiomas; un parche puede tener uno). Una prueba comprueba que cada versión
   de aquí está en el CHANGELOG con la misma fecha y que la primera es APP_VERSION: al publicar, se actualizan los dos. */
const L7 = (es, en) => ({ es, en });
const NOVEDADES = [
  { v: '1.7.3', fecha: '02-12-2026', puntos: [
    { tipo: 'corregido', t: L7('En el móvil, los botones de esta ventana se salían por el borde. Ahora se reparten en filas.', 'On a phone, the buttons of this window went past the edge. They now wrap into rows.') }
  ] },
  { v: '1.7.2', fecha: '02-12-2026', puntos: [
    { tipo: 'corregido', t: L7('El ejercicio 1 ya se puede responder en el móvil. Cada vista con ejercicios termina con una tarjeta que dice cómo vas y te lleva a la pregunta.', 'Exercise 1 can now be answered on a phone. Every view with exercises ends with a card that shows your progress and takes you to the question.') },
    { tipo: 'nuevo', t: L7('Tercera semana: el inventario de IA y quién responde de cada sistema (ISO/IEC 42001). La primera corrección llega incompleta y hay que rechazarla.', 'Third week: the AI inventory and who answers for each system (ISO/IEC 42001). The first fix arrives incomplete and you have to reject it.') },
    { tipo: 'nuevo', t: L7('Estas novedades: salen una vez en cada versión y siempre las tienes junto al número de versión.', 'These release notes: they show once per version and are always next to the version number.') }
  ] },
  { v: '1.7.1', fecha: '02-12-2026', puntos: [
    { tipo: 'nuevo', t: L7('Demo en vivo en riskmanager-jr.vercel.app, sin descargar nada.', 'Live demo at riskmanager-jr.vercel.app, with nothing to download.') },
    { tipo: 'nuevo', t: L7('Modo demostración: abre las tres semanas y sus soluciones sin hacerlas, sin tocar tu progreso.', 'Demo mode: opens the three weeks and their solutions without doing them, without touching your progress.') },
    { tipo: 'corregido', t: L7('Textos neutros («A punto para el puesto», «Te damos la bienvenida») y días de la semana que ya no se cortan.', 'Neutral wording and weekday names that are no longer cut off.') }
  ] }
];
if (typeof module !== 'undefined') module.exports = { NOVEDADES }; else Object.assign(globalThis, { NOVEDADES });
