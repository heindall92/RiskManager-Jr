/* Antes de pintar: tema, acento e idioma guardados. Los valores se comprueban; si algo falla, se queda lo de la plantilla. */
(function () {
  try {
    var s = JSON.parse(localStorage.getItem('rmjr-v1')) || {}, h = document.documentElement;
    if (s.theme === 'dark') h.dataset.theme = 'dark';
    if (/^(azul|glaciar|verde|solar|rojo|rosa|orquidea)$/.test(s.acento)) h.dataset.accent = s.acento;
    if (s.lang === 'en') h.lang = 'en';
  } catch (e) { /* sin almacenamiento o ilegible */ }
})();
