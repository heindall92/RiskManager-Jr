# Avisos de terceros

RiskManager-Jr es obra de Yoandy Ramírez Delgado y no tiene licencia abierta: ver [`LICENSE`](LICENSE). Estos componentes de terceros conservan su propia licencia.

## Incluidos en la aplicación (`index.html`) y en el README

### Lucide (iconos)

- Versión 0.460.0, https://lucide.dev. Sus trazos SVG van copiados en línea en `index.html` (generados con `scripts/iconos.mjs` sin modificarlos).
- Licencia ISC. Su aviso de copyright y de permiso tiene que acompañar a cualquier copia:

```
ISC License

Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
```

### Pin UI (componentes de interfaz)

- https://github.com/shadcn-labs/Pin-UI. Search Card, Dynamic Drop Zone, Task Card, Calendar Card y Liquid Tabs, reescritos en JavaScript y CSS sin React ni Motion (`src/pin.css`, `src/app/28-plan-vista.js` y `src/app/29-pin.js`). El nombre, el logotipo y el material de demostración de Pin UI no se usan.
- Licencia MIT:

```
Copyright (c) Rachit Thakur

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
```

## Solo en el README (`docs/assets/`)

- **Iconos de sección y fichas**: trazados de Lucide 0.460.0 (ISC, aviso arriba) generados con `scripts/readme-assets.mjs`.
- **Logotipos de JavaScript, HTML5, CSS, Node.js, GitHub Actions y Lucide** en la tabla `riskmanager-jr.yaml`: trazados de [Simple Icons](https://simpleicons.org) (CC0 1.0). Las marcas pertenecen a sus titulares y su uso aquí es solo descriptivo.

## Imágenes del hero

- `src/assets/hero-cielo.webp` y `src/assets/hero-nube.avif`: aportadas por el autor para RiskManager-Jr, convertidas a WebP y a AVIF sin otros cambios que el recorte de la figura.

## Solo para las pruebas (no van dentro de la aplicación)

- **Playwright** 1.63.0 (Apache-2.0), https://playwright.dev
- **axe-core** 4.10.2 (MPL-2.0), https://github.com/dequelabs/axe-core

## Marcos citados

Solo se citan códigos, números y nombres; no se copia su texto.

- OWASP Top 10 for LLM Applications 2026, de OWASP GenAI Security Project. La versión final no declara licencia: por eso solo se usan los códigos LLM01–LLM10 y sus nombres.
- ISO/IEC 42001:2023 e ISO/IEC 27001:2022: solo números de control y una etiqueta propia.
- NIST AI RMF 1.0 y NIST AI 600-1: nombres de las funciones (obra del Gobierno de EE. UU.).
- Reglamento (UE) 2024/1689, Reglamento (UE) 2026/1744 y Reglamento (UE) 2016/679: textos oficiales de EUR-Lex.
