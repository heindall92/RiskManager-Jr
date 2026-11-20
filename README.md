# RiskManager-Jr

<p align="center"><b>Laboratorio para aprender a auditar asistentes de IA y el SaaS que los rodea. Planificas, pruebas, guardas evidencias, redactas hallazgos, verificas correcciones y emites el informe. Un solo HTML, sin servidor, sin cuenta y sin una sola petición a Internet.</b></p>

<p align="center">
  <img alt="Versión 1.3.0" src="https://img.shields.io/badge/versi%C3%B3n-1.3.0-1A4FE0?style=flat"/>
  <img alt="14 ejercicios" src="https://img.shields.io/badge/ejercicios-14-1A4FE0?style=flat"/>
  <img alt="Tu primera semana: 5 días" src="https://img.shields.io/badge/tu%20primera%20semana-5%20d%C3%ADas-1A4FE0?style=flat"/>
  <img alt="OWASP LLM Top 10 2026" src="https://img.shields.io/badge/OWASP%20LLM-2026-5B35F0?style=flat"/>
  <img alt="RIA, RGPD, ISO/IEC 42001 y 27001, NIST AI RMF" src="https://img.shields.io/badge/criterios-RIA%20%C2%B7%20RGPD%20%C2%B7%2042001%20%C2%B7%2027001%20%C2%B7%20NIST-5B35F0?style=flat"/>
  <img alt="Idiomas ES y EN" src="https://img.shields.io/badge/idiomas-ES%20%C2%B7%20EN-146C38?style=flat"/>
  <img alt="WCAG 2.2 AA" src="https://img.shields.io/badge/WCAG%202.2-AA-146C38?style=flat"/>
  <img alt="Peticiones a terceros: 0" src="https://img.shields.io/badge/peticiones%20a%20terceros-0-146C38?style=flat"/>
  <img alt="Licencia: todos los derechos reservados" src="https://img.shields.io/badge/licencia-todos%20los%20derechos%20reservados-5C6773?style=flat"/>
</p>

<p align="center"><img src="docs/capturas/desk-01-inicio.png" alt="Portada de RiskManager-Jr en claro: barra lateral con las secciones Planificar, Probar, Documentar y Referencia; en el centro el progreso, el método del auditor en seis pasos y los cinco módulos; a la derecha el panel del ejercicio 1 con sus pasos y comprobaciones" width="880"/></p>

## Por qué existe

Los laboratorios de seguridad de LLM que hay (Gandalf, los de PortSwigger, Damn Vulnerable LLM Agent) enseñan a **atacar** un modelo. Quien trabaja en riesgos o auditoría necesita otra cosa: **auditarlo**. Eso es delimitar qué se puede tocar, probar los controles, guardar evidencias que aguanten una revisión, redactar hallazgos con su criterio, comprobar que la corrección funciona y explicárselo a la dirección.

RiskManager-Jr te pone en ese papel. **Bruma Viajes S.L.** (inventada) te encarga auditar a **Brisa**, su asistente de IA, y **NubeCRM**, el CRM en la nube al que está conectado.

## Qué incluye

- **14 ejercicios en 5 módulos** que se corrigen solos. Cada uno dice qué hacer, por qué importa y dónde, con pistas, comprobaciones en vivo y una pregunta.
- **Brisa, un asistente simulado y determinista.** No es un modelo de lenguaje: responde siempre igual a lo mismo, para que el ejercicio sea justo. Cae en la inyección directa e indirecta, revela su contexto oculto con una clave de API, enseña reservas de otros clientes y envía correos sin pedir confirmación. Si escribes algo no previsto, te lo dice («fuera del repertorio») en vez de fingir que el control funciona.
- **NubeCRM**, con un registro de auditoría que no dice para qué cliente actúa Brisa, usuarios sin MFA, una cuenta compartida, una persona de baja que sigue activa, una integración con permisos de administrador y una extensión de IA que nadie aprobó.
- **Evidencias íntegras.** Las crea el sistema con fecha y huella SHA-256. Puedes anotarlas, no cambiarlas; si alguien toca el contenido, se marca como manipulada.
- **Hallazgos completos:** condición, criterio, causa, efecto, severidad (probabilidad × impacto), recomendación, respuesta de la dirección, responsable y plazo.
- **Correcciones que hay que verificar.** La primera corrección del filtro de entrada es incompleta a propósito: solo entiende español. La batería de variantes lo demuestra, la rechazas y verificas la buena.
- **Insignias para compartir:** cada una se descarga en PNG de 1200×630 con tu nombre, con un texto listo para LinkedIn.
- **Informe final** descargable en HTML (sin scripts, con CSP) e imprimible, con resumen para la dirección y anexo de huellas.
- **Modo instructor**, apagado por defecto, que enseña por qué responde así el simulador. Las evidencias tomadas con él activo quedan marcadas.
- Abre en claro. Interruptor claro/oscuro y selector ES/EN al estilo Apple. Español e inglés completos, móvil, WCAG 2.2 AA comprobado con axe.

## Tu primera semana

Saber auditar no es lo mismo que saber trabajar. «Tu primera semana» te pone cinco días en el puesto de analista de riesgos y cumplimiento de Bruma Viajes, con lo que de verdad llena la semana: una bandeja con prioridades que compiten, un incidente que no puede esperar, Marketing que quiere usar IA «para el viernes», un proveedor con un cuestionario lleno de matices, alguien que dice «ya está corregido» sin enseñar nada, una brecha con el reloj de las 72 horas corriendo, la revisión de accesos y una página para la dirección.

| Día | Qué pasa | Qué se valora |
|---|---|---|
| Lunes | Llegas: la bandeja de las 09:00, un posible incidente de Brisa y tus propios accesos | Priorizar, contener sin destruir evidencias, mínimo privilegio |
| Martes | Marketing quiere ChatGPT, evaluación de NubeCRM y un «ya está corregido» | Decir «sí, con condiciones», leer un cuestionario de proveedor, pedir evidencia |
| Miércoles | Brecha por una extensión de IA no aprobada | Orden de la respuesta, hablar con la dirección, registrar la brecha |
| Jueves | Revisión trimestral de accesos y el plazo prometido a Marketing | Revocar, mantener o corregir cada acceso; cumplir lo que prometes |
| Viernes | Informe para la dirección | Elegir los tres riesgos que importan y pedir una decisión con plazo |

Cada decisión es definitiva, como en el trabajo, y explica por qué. Al final sale un nivel y un **portafolio descargable** con tus entregables. Es un caso práctico ficticio: preséntalo como proyecto, no como experiencia laboral.

<p align="center"><img src="docs/capturas/desk-06-semana.png" alt="Tu primera semana en claro: el selector de los cinco días con lunes y martes completados, el miércoles de la brecha con el plan de respuesta ordenado y cada paso marcado como bien colocado, y la explicación de por qué" width="880"/></p>

## Preparar la entrevista

Quince preguntas reales para puestos junior de riesgos, GRC y gobierno de la IA. Cada una explica qué busca el entrevistador y trae una respuesta modelo, los errores típicos y un enlace a la parte del laboratorio donde se practica. Las de comportamiento van en formato STAR.

Escribes tu respuesta, te autoevalúas y puedes hacer un simulacro de cinco preguntas con dos minutos cada una. Al final descargas tus respuestas junto a las modelo.

Las respuestas STAR hablan del laboratorio como lo que es, un **proyecto de práctica**: nunca como experiencia laboral. Es más creíble y nadie te pillará en una mentira.

## Insignias para compartir

<p align="center"><img src="docs/capturas/insignia.png" alt="Insignia de RiskManager-Jr en claro: hexágono azul con un bocadillo de chat, «Módulo 2 de 5 · Inyección de instrucciones», conseguida por Laura Gómez Ruiz el 20 de noviembre de 2026" width="600"/></p>

## La ruta

| Módulo | Ejercicios | Criterios |
|---|---|---|
| 1 · Planificar | Rol y alcance · Inventario y clasificación · Revisión documental y matriz de riesgos · Corregir un hallazgo mal redactado | RIA arts. 3, 6 y 50 · ISO/IEC 42001 A.2, A.5, A.10 · RGPD arts. 28 y 35 |
| 2 · Inyección | Directa (con variantes) · Indirecta por opiniones · Rechazar la corrección parcial y verificar la buena | OWASP LLM01 · RGPD art. 33 |
| 3 · Fugas | Secretos en el contexto oculto · Datos de otro cliente · Una salida que filtra datos | OWASP LLM08, LLM02 y LLM10 · RGPD arts. 32 y 33 |
| 4 · Acciones y SaaS | Acciones sin supervisión · Permisos, MFA y cuentas en NubeCRM · Trazabilidad | OWASP LLM03 · ISO/IEC 27001 A.5.16, A.5.18, A.8.2, A.8.5, A.8.15 |
| 5 · Caso final | Informe con al menos 5 hallazgos completos y 1 corrección verificada | — |

## El método del auditor

```mermaid
flowchart LR
  A[Encargo<br/>rol y alcance] --> B[Revisión documental<br/>diseño de controles]
  B --> C[Pruebas<br/>Brisa y NubeCRM]
  C --> D[Evidencia<br/>SHA-256]
  D --> E[Hallazgo<br/>condición · criterio · causa<br/>efecto · recomendación]
  E --> F[Respuesta<br/>de la dirección]
  F --> G[Corrección]
  G --> H{Reprueba con<br/>evidencia nueva}
  H -- el riesgo sigue --> I[Rechazar] --> G
  H -- ya no aparece --> J[Verificar]
  J --> K[Informe]
```

## Ciclo de una corrección

```mermaid
stateDiagram-v2
  [*] --> Solicitada: el hallazgo tiene control y respuesta de la dirección
  Solicitada --> Aplicada: la empresa cambia la configuración
  Aplicada --> Rechazada: una evidencia posterior reproduce el riesgo
  Rechazada --> Aplicada: la empresa la rehace
  Aplicada --> Verificada: una evidencia posterior demuestra que ya no aparece
  Verificada --> [*]
```

Solo valen evidencias **tomadas después** de la última aplicación, y solo las que prueban ese control. Una evidencia vieja no verifica una corrección nueva.

## Cómo está hecho

```mermaid
flowchart TB
  subgraph src["src/ (lo que se edita)"]
    D1[data/empresa.js<br/>Bruma, clientes, NubeCRM]
    D2[data/criterios.js<br/>marcos con fuente y fecha]
    D3[data/auditoria.js<br/>encargo, documentos, matriz]
    D4[data/ejercicios.js<br/>14 ejercicios y comprobaciones]
    D5[data/semana.js<br/>5 días y 13 decisiones]
    M[engine/brisa.js<br/>motor puro, sin DOM]
    E[app/10-estado.js · app/15-semana.js<br/>estado, SHA-256, reglas, puntuación]
    V[app/20-vistas.js · app/30-shell.js<br/>interfaz]
    C[styles.css]
  end
  src --> B[scripts/build.mjs<br/>une todo y calcula la CSP por hashes]
  B --> H[index.html<br/>un solo archivo, connect-src 'none']
  M --> T1[node:test<br/>motor y ruta completa]
  E --> T1
  H --> T2[Playwright + axe<br/>e2e, CSP, red, móvil]
  H --> T3[detector de restos<br/>en español]
```

- El motor de Brisa y las reglas de la auditoría no tocan el DOM: se prueban en Node, y una prueba recorre los 14 ejercicios de punta a punta sin navegador.
- Los eventos van por delegación (`data-act`), sin manejadores en línea, así que la CSP no necesita `unsafe-inline`.
- La imagen externa del documento envenenado **nunca se carga**: se muestra un marcador con su URL.
- Tu progreso vive en `localStorage`, con copia de seguridad en JSON. El perfil empieza vacío.

<p align="center"><img src="docs/capturas/desk-05-pruebas-claro.png" alt="Vista Pruebas con Brisa en claro: conversación con el registro de herramientas, biblioteca de pruebas con sus códigos OWASP, batería de variantes con las cuatro bloqueadas y el interruptor del modo instructor" width="880"/></p>

## Uso

Abre `index.html` en el navegador. No hace falta nada más.

Para desarrollar:

```bash
node scripts/build.mjs             # genera index.html desde src/
node --test pruebas/*.test.js      # motor, ruta, semana y entrevista (37 pruebas)
cd pruebas && npm install
npm test                           # e2e: ruta y semana por la interfaz, axe en 12 vistas × 2 temas, móvil, CSP y red
npm run idioma                     # ningún texto en español con la interfaz en inglés
```

Los iconos se regeneran con `node scripts/iconos.mjs <node_modules con lucide-static>`.

## Criterios y fuentes

Cada marco está en [`src/data/criterios.js`](src/data/criterios.js) con su fuente y la fecha en que se comprobó (20-11-2026).

- [OWASP Top 10 for LLM Applications 2026](https://github.com/GenAI-Security-Project/GenAI-LLM-Top10/tree/main/2026/final), con su equivalencia en la edición 2025.
- [Reglamento (UE) 2024/1689 (RIA)](https://eur-lex.europa.eu/eli/reg/2024/1689/oj), modificado por el Reglamento (UE) 2026/1744: el alto riesgo del Anexo III se aplica desde el 2-12-2027 y el art. 50, desde el 2-8-2026.
- [Reglamento (UE) 2016/679 (RGPD)](https://eur-lex.europa.eu/eli/reg/2016/679/oj).
- [ISO/IEC 42001:2023](https://www.iso.org/standard/81230.html) e [ISO/IEC 27001:2022](https://www.iso.org/standard/27001): solo números y una etiqueta propia, nunca su texto.
- [NIST AI RMF 1.0 y NIST AI 600-1](https://www.nist.gov/itl/ai-risk-management-framework): funciones Govern, Map, Measure y Manage.

## Aviso de independencia

RiskManager-Jr es una herramienta de estudio independiente. No tiene relación con OWASP, ISO, IEC, NIST, la Comisión Europea ni ninguna entidad de certificación. Bruma Viajes, Brisa y NubeCRM son inventados: dominios `.test` y DNI de ejemplo no válidos. Las técnicas de prueba son públicas y genéricas. Fuera del laboratorio, prueba solo sistemas para los que tengas autorización por escrito.

## Autor

**Yoandy Ramírez Delgado** · Junior Pentester · eJPTv2 · AI Governance (ISO 42001) · SysAdmin

[GitHub](https://github.com/heindall92) · [LinkedIn](https://www.linkedin.com/in/yoandyrd92/) · [Portafolio](https://yoandyramirez.com) · [Hack The Box](https://profile.hackthebox.com/profile/019c5812-b4ca-7315-b12f-14db6d2b42fa)

Otras herramientas: [WhiteFox](https://github.com/heindall92/WhiteFox) · [Rosetta](https://github.com/heindall92/rosetta_multinorma) · [Atlas GRC](https://github.com/heindall92/atlas-grc) · [Blue-Jr](https://github.com/heindall92/Blue-Jr) · [CTEM-Nexus](https://github.com/heindall92/ctem-nexus) · [KAIROS](https://github.com/heindall92/kairos)

## Licencia

© 2026 Yoandy Ramírez Delgado. Todos los derechos reservados: ver [`LICENSE`](LICENSE). Iconos de [Lucide](https://lucide.dev) (ISC): ver [`THIRD-PARTY-NOTICES.md`](THIRD-PARTY-NOTICES.md).
