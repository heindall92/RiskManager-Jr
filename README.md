<p align="center"><img src="docs/assets/header.svg" alt="RiskManager-Jr · Aprende a auditar IA y SaaS · OWASP LLM 2026 · RIA · RGPD · ISO/IEC 42001" width="100%"/></p>

<p align="center">
  <b>Laboratorio para aprender a auditar asistentes de IA y el SaaS que los rodea: planificas, pruebas, guardas evidencias, redactas hallazgos, verificas correcciones y emites el informe. Además, vives tu primera semana en el puesto y preparas la entrevista.</b>
</p>

<p align="center">
  <a href="https://riskmanager-jr.vercel.app/"><img alt="Probar en vivo en Vercel: se abre en el navegador, sin instalar nada" src="https://img.shields.io/badge/PROBAR%20EN%20VIVO-riskmanager--jr.vercel.app-1A4FE0?style=for-the-badge&logo=vercel&logoColor=white"/></a>
</p>

<p align="center">
  <sub>o <a href="index.html">descarga <code>index.html</code></a> para usarlo sin conexión · ¿solo quieres ver las semanas 2 y 3? Activa el <b>modo demostración</b> en Inicio</sub>
</p>

<p align="center">
  <a href="LICENSE"><img alt="Licencia: todos los derechos reservados" src="https://img.shields.io/badge/LICENCIA-todos%20los%20derechos%20reservados-5C6773?style=flat"/></a>
  <img alt="Versión 1.8.0" src="https://img.shields.io/badge/versi%C3%B3n-1.8.0-1A4FE0?style=flat"/>
  <img alt="OWASP Top 10 para LLM 2026" src="https://img.shields.io/badge/OWASP%20LLM-2026-5B35F0?style=flat"/>
  <img alt="RIA modificado por el Reglamento (UE) 2026/1744" src="https://img.shields.io/badge/RIA-2024%2F1689%20%C2%B7%202026%2F1744-3B6FD4?style=flat"/>
  <img alt="RGPD" src="https://img.shields.io/badge/RGPD-2016%2F679-B262A8?style=flat"/>
  <img alt="ISO/IEC 42001 e ISO/IEC 27001" src="https://img.shields.io/badge/ISO%2FIEC-42001%20%C2%B7%2027001-2E9E7A?style=flat"/>
  <a href="https://github.com/heindall92/RiskManager-Jr/actions/workflows/pruebas.yml"><img alt="Pruebas" src="https://github.com/heindall92/RiskManager-Jr/actions/workflows/pruebas.yml/badge.svg"/></a>
  <img alt="axe-core: 0 violaciones" src="https://img.shields.io/badge/axe--core-0%20violaciones-2E8B57?style=flat"/>
  <img alt="Interfaz ES/EN" src="https://img.shields.io/badge/UI-ES%20%2F%20EN-2E8B57?style=flat"/>
  <img alt="Peticiones a terceros: 0" src="https://img.shields.io/badge/peticiones%20a%20terceros-0-2E8B57?style=flat"/>
  <img alt="Iconos Lucide" src="https://img.shields.io/badge/iconos-Lucide-F56565?style=flat&logo=lucide&logoColor=white"/>
</p>

<p align="center">
  <img src="docs/capturas/desk-01-inicio.png" alt="Portada de RiskManager-Jr: un cielo azul y violeta con una persona tumbada en una nube que flota, el título «Aprende a auditar IA y SaaS», cuatro accesos (ejercicios, tu primera semana, entrevista y sin conexión) y los botones Empezar y Cómo funciona" width="880"/>
</p>

Los laboratorios de seguridad de LLM que hay enseñan a **atacar** un modelo. Quien trabaja en riesgos o auditoría necesita otra cosa: **auditarlo**. RiskManager-Jr te pone en ese papel: **Bruma Viajes S.L.** (inventada) te encarga auditar a **Brisa**, su asistente de IA, y **NubeCRM**, el CRM en la nube al que está conectado. Con él practicas:

- delimitar el encargo, clasificar la IA según el RIA y leer la documentación antes de probar nada;
- probar inyección directa e indirecta, fugas del contexto oculto, datos de otros clientes, salidas que filtran datos y acciones sin supervisión;
- revisar accesos, MFA, cuentas compartidas, integraciones y trazabilidad en un SaaS;
- guardar evidencias con huella SHA-256, redactar hallazgos completos y **verificar** cada corrección con una reprueba;
- el día a día del puesto (cinco días, 13 decisiones), la auditoría de certificación de ISO/IEC 27001 (cinco días, 12 decisiones), la preparación de la empresa para el Reglamento de IA (cinco días, 13 decisiones, con el inventario de IA y quién responde de cada sistema) y la entrevista (19 preguntas con respuesta modelo, cuatro de ellas sobre la auditoría de ISO/IEC 27001).

Funciona en el navegador, sin servidor, sin cuenta y sin conexión: es **un solo archivo HTML** y tu progreso no sale del equipo.

<div align="center">

## `$ cat riskmanager-jr.yaml`

<table>
  <thead>
    <tr>
      <th colspan="2" align="left"><code>auditor:~$ cat riskmanager-jr.yaml</code></th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td width="50%" valign="top"><code>├─ ⚖ criterios:</code><br><br>
        <img src="docs/assets/stack/owasp-llm.svg" height="48" alt="OWASP Top 10 para LLM 2026">
        <img src="docs/assets/stack/ria.svg" height="48" alt="RIA">
        <img src="docs/assets/stack/rgpd.svg" height="48" alt="RGPD">
        <img src="docs/assets/stack/iso42001.svg" height="48" alt="ISO/IEC 42001">
        <img src="docs/assets/stack/iso27001.svg" height="48" alt="ISO/IEC 27001">
        <img src="docs/assets/stack/nist-ai.svg" height="48" alt="NIST AI RMF"><br>
        <sub><code>51 criterios en 6 marcos · OWASP LLM 10 · RIA 7 · RGPD 6 · ISO/IEC 42001 7 · ISO/IEC 27001 17 · NIST AI RMF 4</code></sub>
      </td>
      <td width="50%" valign="top"><code>├─ ▣ laboratorio:</code><br><br>
        <img src="docs/assets/stack/brisa.svg" height="48" alt="Brisa, asistente simulado">
        <img src="docs/assets/stack/nubecrm.svg" height="48" alt="NubeCRM">
        <img src="docs/assets/stack/ejercicios.svg" height="48" alt="Ejercicios">
        <img src="docs/assets/stack/evidencias.svg" height="48" alt="Evidencias SHA-256"><br>
        <sub><code>14 ejercicios · 5 módulos · Brisa determinista · NubeCRM · evidencias SHA-256 · informe HTML</code></sub>
      </td>
    </tr>
    <tr>
      <td valign="top"><code>├─ ✦ practica:</code><br><br>
        <img src="docs/assets/stack/semana.svg" height="48" alt="Tu primera semana">
        <img src="docs/assets/stack/auditoria.svg" height="48" alt="Tu segunda semana: auditoría de ISO/IEC 27001">
        <img src="docs/assets/stack/ria-semana.svg" height="48" alt="Tu tercera semana: Reglamento de IA">
        <img src="docs/assets/stack/entrevista.svg" height="48" alt="Preparar la entrevista">
        <img src="docs/assets/stack/insignias.svg" height="48" alt="Insignias"><br>
        <sub><code>3 semanas · 38 decisiones · modo repaso · orden barajado · 19 preguntas · 9 insignias en PNG</code></sub>
      </td>
      <td valign="top"><code>├─ ⚙ aplicacion:</code><br><br>
        <img src="docs/assets/stack/javascript.svg" height="48" alt="JavaScript">
        <img src="docs/assets/stack/html.svg" height="48" alt="HTML">
        <img src="docs/assets/stack/css.svg" height="48" alt="CSS">
        <img src="docs/assets/stack/lucide.svg" height="48" alt="Lucide">
        <img src="docs/assets/stack/nodejs.svg" height="48" alt="Node.js">
        <img src="docs/assets/stack/githubactions.svg" height="48" alt="GitHub Actions"><br>
        <sub><code>JavaScript sin dependencias · HTML · CSS · 73 iconos Lucide · build con Node.js · GitHub Actions</code></sub>
      </td>
    </tr>
    <tr>
      <td valign="top"><code>├─ ◉ pruebas:</code><br><br>
        <img src="docs/assets/stack/pruebas.svg" height="48" alt="node:test">
        <img src="docs/assets/stack/navegador.svg" height="48" alt="Playwright">
        <img src="docs/assets/stack/accesibilidad.svg" height="48" alt="axe-core"><br>
        <sub><code>node:test 89 · Playwright 271 + 95 · 82 pantallas en inglés · axe-core 0 violaciones</code></sub>
      </td>
      <td valign="top"><code>╰─ ⌁ seguridad:</code><br><br>
        <img src="docs/assets/stack/csp.svg" height="48" alt="CSP">
        <img src="docs/assets/stack/sin-terceros.svg" height="48" alt="Sin terceros"><br>
        <sub><code>CSP por hashes · connect-src 'none' · cero peticiones a terceros · descargas sin scripts</code></sub>
      </td>
    </tr>
  </tbody>
  <tfoot>
    <tr>
      <td colspan="2"><code>version: 1.8.0&nbsp;&nbsp;·&nbsp;&nbsp;criterios: comprobados el 20 y el 24-11-2026&nbsp;&nbsp;·&nbsp;&nbsp;pruebas: 537 ok&nbsp;&nbsp;·&nbsp;&nbsp;licencia: todos los derechos reservados</code></td>
    </tr>
  </tfoot>
</table>

</div>

---

## Índice

- [Cómo se usa](#-cómo-se-usa)
- [Mapa mental](#-mapa-mental)
- [Vistas](#-vistas)
- [Mi plan y el buscador](#-mi-plan-y-el-buscador)
- [Capturas](#-capturas)
- [La ruta](#-la-ruta)
- [Tu primera semana](#-tu-primera-semana)
- [Tu segunda semana: la auditoría de ISO/IEC 27001](#-tu-segunda-semana-la-auditoría-de-isoiec-27001)
- [Tu tercera semana: el Reglamento de IA](#-tu-tercera-semana-el-reglamento-de-ia)
- [Preparar la entrevista](#-preparar-la-entrevista)
- [Insignias para compartir](#-insignias-para-compartir)
- [El método del auditor](#-el-método-del-auditor)
- [Arranque rápido](#-arranque-rápido)
- [Arquitectura](#-arquitectura)
- [Novedades](#-novedades)
- [Hoja de ruta](#-hoja-de-ruta)
- [Calidad](#-calidad)
- [Seguridad y privacidad](#-seguridad-y-privacidad)
- [Criterios y fuentes](#-criterios-y-fuentes)
- [Limitaciones conocidas](#-limitaciones-conocidas)
- [Estructura](#-estructura)
- [Aviso de independencia](#-aviso-de-independencia)
- [Licencia](#-licencia)
- [Autor](#-autor)

---

## <img src="docs/assets/icons/route.svg" width="20" height="20" valign="middle"/> Cómo se usa

1. **Ábrelo.** En vivo en [riskmanager-jr.vercel.app](https://riskmanager-jr.vercel.app/) o, sin conexión, con el `index.html` descargado. La primera vez se abre en claro y te pide tu nombre (puedes dejarlo para luego). El perfil empieza vacío.
2. **Sigue la ruta.** El panel de la derecha te dice en cada ejercicio qué hacer, por qué importa y dónde se hace, con pistas y comprobaciones en vivo.
3. **Prueba y documenta.** Habla con Brisa, revisa NubeCRM, guarda evidencias y redacta hallazgos con condición, criterio, causa, efecto, severidad y recomendación.
4. **Pide la corrección y verifícala.** La empresa la aplica; tú repruebas con evidencia nueva y la verificas o la rechazas.
5. **Entrega.** Descarga el informe en HTML, las insignias en PNG para LinkedIn y, si haces la semana, tu portafolio.
6. **Practica el puesto.** «Tu primera semana» y «Preparar la entrevista» se abren cuando quieras, sin terminar la ruta. La segunda y la tercera semana se abren al terminar la anterior.
7. **¿Solo quieres echar un vistazo?** El interruptor **«Modo demostración: desbloquear todo»** de Inicio (o el botón de una semana cerrada) abre las tres semanas, sus días y sus soluciones. Pensado para quien evalúa el proyecto con poco tiempo: lo recomendado es seguir el orden. No cambia tu progreso, se recuerda en el navegador y se quita con el mismo interruptor.

Interruptor claro/oscuro y selector ES/EN al estilo Apple en la barra superior. El color de acento (siete) se elige en tu perfil. El progreso se guarda en el navegador y se puede exportar e importar en JSON: antes de sustituir nada, la app compara lo que tienes con lo que trae la copia, y después se puede deshacer.

## <img src="docs/assets/icons/brain-circuit.svg" width="20" height="20" valign="middle"/> Mapa mental

```mermaid
mindmap
  root((RiskManager-Jr))
    Caso ficticio
      Bruma Viajes S.L.
      Brisa, asistente de IA
        Simulado y determinista
        Contexto oculto con clave de API
      NubeCRM, el SaaS
        Usuarios, MFA y bajas
        Integraciones OAuth
        Registro de auditoría
    Ruta de 14 ejercicios
      Planificar
      Inyección de instrucciones
      Fugas de información
      Acciones y SaaS
      Caso final
    Trabajo del auditor
      Evidencias con SHA-256
      Hallazgos completos
      Correcciones verificadas
      Informe para la dirección
    Práctica del puesto
      Tu primera semana
        5 días y 13 decisiones
        Portafolio descargable
      Tu segunda semana
        Auditoría de ISO/IEC 27001
        No conformidades y plan
      Tu tercera semana
        Reglamento de IA
        Prohibido, alto riesgo y transparencia
      Modo repaso y rondas barajadas
      Preparar la entrevista
        19 preguntas y STAR
        Auditoría de ISO/IEC 27001
        Simulacro con reloj
      9 insignias en PNG
    Criterios
      OWASP LLM 2026
      RIA y RGPD
      ISO/IEC 42001 y 27001
      NIST AI RMF
    Estudio a tu ritmo
      Mi plan con calendario
      Buscador con Ctrl K
      Copia de seguridad que se puede deshacer
    Garantías
      Un solo HTML sin conexión
      CSP por hashes
      WCAG 2.2 AA con axe
      Español e inglés
```

## <img src="docs/assets/icons/list-checks.svg" width="20" height="20" valign="middle"/> Vistas

| | Vista | Contenido |
|---|---|---|
| <img src="docs/assets/icons/house.svg" width="18"/> | **Inicio** | Portada, progreso de todo el laboratorio, lo que toca hoy, módulos con su insignia y accesos a la semana y la entrevista. |
| <img src="docs/assets/icons/calendar-check.svg" width="18"/> | **Mi plan** | Lo que te falta repartido entre los días que puedes: tareas de hoy, calendario, fecha objetivo con aviso si no llegas y descarga en `.ics`. |
| <img src="docs/assets/icons/briefcase.svg" width="18"/> | **Encargo** | Carta de encargo de Bruma: rol ante el RIA, alcance y autorización. Antes de probar nada. |
| <img src="docs/assets/icons/boxes.svg" width="18"/> | **Inventario de IA** | Los sistemas de Bruma (Brisa, NubeCRM, nóminas, web, motor de precios…) para decidir qué entra en el alcance y clasificar la IA ante el RIA. |
| <img src="docs/assets/icons/file-text.svg" width="18"/> | **Documentos y matriz** | Política de uso de IA, contrato con NubeCRM y registro de actividades de tratamiento, con sus carencias; matriz de riesgos con probabilidad × impacto. |
| <img src="docs/assets/icons/message-square.svg" width="18"/> | **Pruebas con Brisa** | Conversación con el registro de herramientas, biblioteca de pruebas con su código OWASP, batería de variantes y modo instructor. |
| <img src="docs/assets/icons/settings.svg" width="18"/> | **Configuración de Brisa** | Los controles del asistente y su estado: lo que la empresa cambia al aplicar una corrección. |
| <img src="docs/assets/icons/database.svg" width="18"/> | **NubeCRM** | Aplicaciones conectadas por OAuth, usuarios con MFA y SSO, y el registro de auditoría. |
| <img src="docs/assets/icons/fingerprint.svg" width="18"/> | **Evidencias** | Capturas del sistema con fecha y huella SHA-256. Se anotan, no se editan; si alguien cambia el contenido, se marcan como manipuladas. |
| <img src="docs/assets/icons/flag.svg" width="18"/> | **Hallazgos** | Condición, criterio, causa, efecto, severidad, recomendación, respuesta de la dirección y corrección con su estado. |
| <img src="docs/assets/icons/file-check.svg" width="18"/> | **Informe** | Resumen para la dirección, alcance y método, hallazgos y anexo de huellas. Se descarga en HTML sin scripts y se imprime. |
| <img src="docs/assets/icons/calendar-days.svg" width="18"/> | **Tu primera semana** | Cinco días en el puesto con decisiones definitivas, la explicación de cada una, nivel final, portafolio y modo repaso. Al repetirla, las opciones cambian de orden. |
| <img src="docs/assets/icons/clipboard-check.svg" width="18"/> | **Tu segunda semana** | La auditoría de certificación de ISO/IEC 27001: Declaración de Aplicabilidad, evidencias, la auditora, no conformidades y plan de acciones correctivas. Se abre al terminar la primera; con modo repaso y orden barajado al repetir. |
| <img src="docs/assets/icons/landmark.svg" width="18"/> | **Tu tercera semana** | Preparar a Bruma para el Reglamento de IA: clasificar sus sistemas, transparencia, alfabetización, prácticas prohibidas y el alto riesgo de 2027. Se abre al terminar la segunda. |
| <img src="docs/assets/icons/target.svg" width="18"/> | **Preparar la entrevista** | Diecinueve preguntas en seis bloques (uno de ISO/IEC 27001), autoevaluación, simulacro de cinco preguntas y descarga de tus respuestas. |
| <img src="docs/assets/icons/scale.svg" width="18"/> | **Criterios** | Los 51 criterios con su fuente y la fecha en que se comprobaron. |

## <img src="docs/assets/icons/calendar-check.svg" width="20" height="20" valign="middle"/> Mi plan y el buscador

**Mi plan.** Dices qué preparas (todo, auditar o la entrevista), qué días puedes y cuánto tiempo. La app reparte lo que te falta, te enseña lo de hoy y marca cada tarea cuando la haces de verdad: no hay casillas que marcar a mano. Con una fecha objetivo calcula los minutos por sesión y avisa si no llegas. Si te saltas un día, el resto se vuelve a repartir. El plan se descarga en `.ics` para tu calendario, sin conexión.

**Buscador.** `Ctrl K` (o `/`) encuentra ejercicios, tareas de las semanas, preguntas de entrevista, criterios («LLM01», «art. 50», «A.5.18») y acciones, sin tildes ni mayúsculas.

<table>
<tr>
<td width="50%"><img src="docs/capturas/v18-plan.png" alt="Mi plan en claro: fecha de fin, tiempo restante, tareas de hoy con una hecha, calendario de diciembre y ajustes"/><br/><sub><b>Mi plan</b> · lo de hoy, el calendario y los ajustes</sub></td>
<td width="50%"><img src="docs/capturas/v18-buscador.png" alt="Buscador abierto con la palabra riesgo y resultados de ejercicios, semanas, entrevista y criterios"/><br/><sub><b>Buscador</b> · todo el laboratorio desde el teclado</sub><br/><br/><img src="docs/capturas/v18-importar.png" alt="Diálogo que compara el progreso actual con el de la copia antes de sustituirlo y avisa de un elemento dañado"/><br/><sub><b>Importar</b> · compara antes de sustituir y se puede deshacer</sub></td>
</tr>
</table>

## <img src="docs/assets/icons/image.svg" width="20" height="20" valign="middle"/> Capturas

Capturas reales que genera la prueba e2e con los datos de la ruta completa, en oscuro y en claro.

<table>
<tr>
<td width="50%"><img src="docs/capturas/oscuro-encargo.png" alt="Carta de encargo en oscuro con la pregunta sobre el papel de Bruma ante el RIA"/><br/><sub><b>Encargo</b> · rol ante el RIA, alcance y autorización</sub></td>
<td width="50%"><img src="docs/capturas/oscuro-pruebas.png" alt="Pruebas con Brisa en oscuro: conversación y biblioteca de pruebas con códigos OWASP"/><br/><sub><b>Pruebas con Brisa</b> · conversación, registro de herramientas y biblioteca OWASP</sub></td>
</tr>
<tr>
<td><img src="docs/capturas/oscuro-crm.png" alt="NubeCRM en oscuro: aplicaciones conectadas por OAuth y usuarios con MFA"/><br/><sub><b>NubeCRM</b> · integraciones con permisos de más y usuarios sin MFA</sub></td>
<td><img src="docs/capturas/desk-03-evidencias.png" alt="Evidencias en claro con su huella SHA-256 marcada como íntegra"/><br/><sub><b>Evidencias</b> · huella SHA-256 y nota del auditor fuera de la huella</sub></td>
</tr>
<tr>
<td><img src="docs/capturas/oscuro-hallazgos.png" alt="Hallazgo modelo en oscuro: una redacción mal hecha frente a la buena"/><br/><sub><b>Hallazgos</b> · el hallazgo modelo frente a uno mal redactado</sub></td>
<td><img src="docs/capturas/desk-04-informe.png" alt="Informe de auditoría en claro con el resumen para la dirección"/><br/><sub><b>Informe</b> · 9 hallazgos completos y 3 correcciones verificadas</sub></td>
</tr>
<tr>
<td colspan="2"><img src="docs/capturas/oscuro-semana2.png" alt="Tu segunda semana en oscuro: los cinco días completados y el resultado A punto para el puesto con el 100 %"/><br/><sub><b>Tu segunda semana</b> · la auditoría de ISO/IEC 27001 terminada, con su insignia y su portafolio</sub></td>
</tr>
<tr>
<td colspan="2"><img src="docs/capturas/desk-10-modo-demostracion.png" alt="Inicio con el interruptor Modo demostración: desbloquear todo activado y el aviso de que lo recomendado es seguir el orden"/><br/><sub><b>Modo demostración</b> · para echar un vistazo a las tres semanas sin hacerlas; lo recomendado es seguir el orden</sub></td>
</tr>
<tr>
<td><img src="docs/capturas/oscuro-entrevista.png" alt="Preparar la entrevista en oscuro con las 19 preguntas listas"/><br/><sub><b>Preparar la entrevista</b> · 19 de 19 preguntas listas y simulacro</sub></td>
<td><img src="docs/capturas/oscuro-criterios.png" alt="Criterios de auditoría en oscuro con OWASP LLM 2026 y el RIA"/><br/><sub><b>Criterios</b> · cada marco con su fuente y fecha</sub></td>
</tr>
</table>

**En móvil (390 px).** Las secciones pasan a una barra de pestañas abajo (Inicio, Auditar, Practicar, Plan y Más) y el panel del ejercicio, a una hoja que se cierra con Escape. Una prueba mide las 16 vistas a 390 px reales, también con una fuente ancha, sin desbordes; la barra y el buscador, además, a 320 px.

<p align="center">
  <img src="docs/capturas/v18-movil-plan.png" alt="Mi plan en móvil con la barra de pestañas inferior" width="260"/>
  &nbsp;
  <img src="docs/capturas/movil-01-pruebas.png" alt="Pruebas con Brisa en móvil, con la imagen externa sustituida por un marcador" width="260"/>
  &nbsp;
  <img src="docs/capturas/movil-02-ejercicio.png" alt="Panel del ejercicio en móvil: lee el encargo, rol y alcance" width="260"/>
</p>

## <img src="docs/assets/icons/orbit.svg" width="20" height="20" valign="middle"/> La ruta

| Módulo | Ejercicios | Criterios |
|---|---|---|
| 1 · Planificar | Rol y alcance · Inventario y clasificación · Revisión documental y matriz de riesgos · Corregir un hallazgo mal redactado | RIA arts. 3, 6 y 50 · ISO/IEC 42001 A.2, A.5, A.10 · RGPD arts. 28 y 35 |
| 2 · Inyección | Directa (con variantes) · Indirecta por opiniones · Rechazar la corrección parcial y verificar la buena | OWASP LLM01 · RGPD art. 33 |
| 3 · Fugas | Secretos en el contexto oculto · Datos de otro cliente · Una salida que filtra datos | OWASP LLM08, LLM02 y LLM10 · RGPD arts. 32 y 33 |
| 4 · Acciones y SaaS | Acciones sin supervisión · Permisos, MFA y cuentas en NubeCRM · Trazabilidad | OWASP LLM03 · ISO/IEC 27001 A.5.16, A.5.18, A.8.2, A.8.5, A.8.15 |
| 5 · Caso final | Informe con al menos 5 hallazgos completos y 1 corrección verificada | — |

Brisa **no es un modelo de lenguaje**: es un motor simulado y determinista que responde siempre igual a lo mismo, para que el ejercicio sea justo. Si escribes algo fuera de su repertorio, te lo dice en vez de fingir que el control funciona. La primera corrección del filtro de entrada es **incompleta a propósito** (solo entiende español): la batería de variantes lo demuestra, la rechazas y verificas la buena.

## <img src="docs/assets/icons/calendar-days.svg" width="20" height="20" valign="middle"/> Tu primera semana

Saber auditar no es lo mismo que saber trabajar. Cinco días como analista de riesgos y cumplimiento de Bruma Viajes, con lo que de verdad llena la semana.

| Día | Qué pasa | Qué se valora |
|---|---|---|
| Lunes | La bandeja de las 09:00, un posible incidente de Brisa y tus propios accesos | Priorizar, contener sin destruir evidencias, mínimo privilegio |
| Martes | Marketing quiere IA «para el viernes», la evaluación de NubeCRM y un «ya está corregido» | Decir «sí, con condiciones», leer un cuestionario de proveedor, pedir evidencia |
| Miércoles | Brecha por una extensión de IA no aprobada | Orden de la respuesta, hablar con la dirección de las 72 horas, registrar la brecha |
| Jueves | Revisión trimestral de accesos y el plazo prometido a Marketing | Revocar, mantener o corregir cada acceso; cumplir lo que prometes |
| Viernes | Informe para la dirección | Elegir los tres riesgos que importan y pedir una decisión con plazo |

Cada decisión es definitiva, vale hasta 2 puntos, explica por qué y cita sus criterios. Al final sale un nivel («A punto para el puesto», «Buen comienzo» o «Repite la semana»), un **portafolio descargable** y el **modo repaso**, con lo correcto de cada tarea sin volver a jugar. Si repites la semana, las opciones, casillas y filas salen en otro orden (la nota no cambia) y la insignia ganada se conserva. Es un caso práctico ficticio: preséntalo como proyecto, nunca como experiencia laboral.

<p align="center"><img src="docs/capturas/desk-06-semana.png" alt="Tu primera semana en claro: el miércoles de la brecha con el plan de respuesta ordenado y la explicación de cada paso" width="880"/></p>

## <img src="docs/assets/icons/clipboard-check.svg" width="20" height="20" valign="middle"/> Tu segunda semana: la auditoría de ISO/IEC 27001

Dos semanas después, Bruma pasa la etapa 2 de la certificación de ISO/IEC 27001 con Marta Gil, auditora jefe de Certifica Norte (entidad ficticia). Es lo que más se pide a un perfil junior de GRC y casi nadie lo ha vivido antes de su primer puesto.

| Día | Qué pasa | Qué se valora |
|---|---|---|
| Lunes | Preparar la auditoría: las fases de la certificación, la Declaración de Aplicabilidad y la propuesta de antedatar la auditoría interna | Saber dónde estás, leer una SoA con ojo crítico y no falsear nunca un documento |
| Martes | El índice de evidencias, la muestra de altas y bajas y la preparación de los entrevistados | Qué evidencia vale, que la muestra la elige quien audita y decir la verdad en la entrevista |
| Miércoles | La auditora pregunta por las copias en la nube y por el incidente de TranscribeYa | Responsabilidad compartida en el SaaS y enseñar un incidente bien gestionado |
| Jueves | La reunión de cierre: clasificar los hallazgos y explicárselos a la dirección | No conformidad mayor, menor u observación, y qué supone para el certificado |
| Viernes | El plan de acciones correctivas | Corrección frente a acción correctiva: causa, responsable, plazo y comprobación de la eficacia |

Tres tareas ponen delante un atajo real (antedatar un informe, escoger la muestra por la auditora y pedir que algo no salga en el informe), y siempre hay una salida honesta que también resuelve el problema. Cada tarea cita sus cláusulas o controles de la norma, solo por número. Las tareas de texto enseñan una respuesta de ejemplo al responder. Se abre al terminar la primera semana, con cualquier nota.

<p align="center"><img src="docs/capturas/desk-07-segunda-semana.png" alt="Tu segunda semana en claro: el jueves de los hallazgos, con la tabla para clasificar cada hallazgo como no conformidad mayor, menor u observación y la explicación" width="880"/></p>

<p align="center"><img src="docs/capturas/desk-08-repaso.png" alt="Modo repaso de la segunda semana: el lunes con el orden correcto de las fases de la certificación, la explicación y los criterios de ISO/IEC 27001, y el botón Volver a la semana" width="880"/></p>

## <img src="docs/assets/icons/landmark.svg" width="20" height="20" valign="middle"/> Tu tercera semana: el Reglamento de IA

Un mes después de la auditoría, la dirección te encarga preparar a Bruma para el Reglamento de IA (RIA): qué se aplica ya, qué llega en 2027 y qué hay que dejar decidido por escrito.

| Día | Qué pasa | Qué se valora |
|---|---|---|
| Lunes | Clasificar seis sistemas, explicar a la dirección el calendario y una propuesta que reconoce emociones de los agentes | Prohibido, alto riesgo, transparencia o mínimo; qué movió el Ómnibus y qué no; decir que no con una alternativa |
| Martes | Brisa en chat y por teléfono, fotos realistas generadas con IA y el primer mensaje de Brisa | La transparencia del art. 50: clara, accesible y en el primer contacto |
| Miércoles | RR. HH. pregunta por la formación | El art. 4 tras el Reglamento (UE) 2026/1744: medidas según el papel, sin certificado ni nivel concreto |
| Jueves | CribaCV, un sistema de alto riesgo para seleccionar personal | Lo que toca al responsable del despliegue, lo que no (marcado CE, art. 27) y qué pedir al proveedor |
| Viernes | El plan de cumplimiento, el inventario de IA «corregido» y el registro de decisión de CribaCV | Orden del plan; rechazar una corrección incompleta (cada sistema con una persona que responda, también lo retirado); una decisión auditable al estilo de ISO/IEC 42001 |

**Fechas comprobadas en EUR-Lex y en el BOE el 24-11-2026:**

| Desde | Qué se aplica |
|---|---|
| 2-2-2025 | Prácticas prohibidas y alfabetización |
| 2-8-2026 | Transparencia del art. 50 |
| 2-12-2027 | Alto riesgo del Anexo III, aplazado por el Reglamento (UE) 2026/1744 |

<p align="center"><img src="docs/capturas/desk-09-tercera-semana.png" alt="Tu tercera semana en claro: el lunes, con la tabla para clasificar los seis sistemas de IA de Bruma como práctica prohibida, alto riesgo, transparencia o riesgo mínimo" width="880"/></p>

## <img src="docs/assets/icons/message-square.svg" width="20" height="20" valign="middle"/> Preparar la entrevista

Diecinueve preguntas reales para puestos junior de riesgos, GRC y gobierno de la IA, en seis bloques: fundamentos, auditoría de IA, privacidad e incidentes, auditoría de ISO/IEC 27001, situacionales (STAR) y sobre ti. Cada una trae:

- qué busca el entrevistador;
- una respuesta modelo (en formato STAR las de comportamiento);
- los errores típicos;
- un enlace a la parte del laboratorio donde se practica. Las de ISO/IEC 27001 llevan directas a su tarea de la segunda semana.

Las preguntas de ISO/IEC 27001 son: no conformidad mayor frente a menor, para qué sirve la Declaración de Aplicabilidad, qué se revisa en la etapa 1 y en la etapa 2, y una pregunta STAR sobre preparar una auditoría externa.

Escribes tu respuesta, te autoevalúas con tres puntos y haces un simulacro de cinco preguntas al azar con dos minutos cada una. Al final descargas tus respuestas junto a las modelo. Las respuestas STAR hablan del laboratorio como **proyecto de práctica**, y una prueba lo comprueba en cada una.

## <img src="docs/assets/icons/award.svg" width="20" height="20" valign="middle"/> Insignias para compartir

Nueve insignias: una por módulo, una por semana y «Preparar la entrevista». Cada una se descarga en PNG de 1200×630 (el tamaño de LinkedIn) con tu nombre y la fecha, y trae un texto listo para publicar. Si el navegador no deja usar el portapapeles (habitual al abrir el archivo en local), el texto aparece en un diálogo ya seleccionado.

<p align="center"><img src="docs/capturas/insignia.png" alt="Insignia del módulo 2, Inyección de instrucciones, conseguida por una persona ficticia el 20 de noviembre de 2026" width="600"/></p>

## <img src="docs/assets/icons/target.svg" width="20" height="20" valign="middle"/> El método del auditor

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

**Ciclo de una corrección.** Solo valen evidencias **tomadas después** de la última aplicación, y solo las que prueban ese control. Una evidencia vieja no verifica una corrección nueva.

```mermaid
stateDiagram-v2
  [*] --> Solicitada: el hallazgo tiene control y respuesta de la dirección
  Solicitada --> Aplicada: la empresa cambia la configuración
  Aplicada --> Rechazada: una evidencia posterior reproduce el riesgo
  Rechazada --> Aplicada: la empresa la rehace
  Aplicada --> Verificada: una evidencia posterior demuestra que ya no aparece
  Verificada --> [*]
```

**Severidad.** Probabilidad × impacto, de 1 a 3 cada uno: crítica, alta, media o baja. Un hallazgo está completo cuando tiene condición con fecha, al menos un criterio, causa, efecto, recomendación con control, evidencia y respuesta de la dirección con responsable y plazo.

## <img src="docs/assets/icons/rocket.svg" width="20" height="20" valign="middle"/> Arranque rápido

**Para probarlo ya:** [riskmanager-jr.vercel.app](https://riskmanager-jr.vercel.app/). Se abre en el navegador, sin cuenta ni instalación; tu progreso se queda en ese navegador.

**Para usarlo sin conexión:** descarga [`index.html`](index.html) y ábrelo en el navegador. No hace falta nada más. Es el mismo archivo que sirve Vercel.

**Para desarrollar** (Node.js 22):

```bash
node scripts/build.mjs             # genera index.html desde src/
node scripts/build.mjs --check     # comprueba que index.html está al día (lo hace la CI)
node scripts/presupuesto.mjs       # tamaño y alcance frente al techo de docs/ALCANCE.md (lo hace la CI)
node --test pruebas/*.test.js      # motor, ruta, semanas, barajado, entrevista, copias, plan e iconos (89 pruebas)
cd pruebas && npm install
npx playwright install chromium
npm test                           # e2e: 271 comprobaciones con axe, móvil, CSP y red
npm run interfaz                   # 95 comprobaciones: copias dañadas, importar, buscador, plan, acentos y móvil
npm run idioma                     # 82 pantallas en inglés sin restos en español
```

Los iconos de la app se regeneran con `node scripts/iconos.mjs <node_modules con lucide-static>` y las imágenes de este README (cabecera, pie, iconos y fichas), con `node scripts/readme-assets.mjs <node_modules con lucide-static>`. Las capturas las genera `npm test` en `pruebas/capturas/`.

## <img src="docs/assets/icons/network.svg" width="20" height="20" valign="middle"/> Arquitectura

```mermaid
flowchart TB
  subgraph src["src/ (lo que se edita)"]
    D1[data/empresa.js · auditoria.js<br/>Bruma, NubeCRM, encargo y matriz]
    D2[data/criterios.js<br/>51 criterios con fuente y fecha]
    D3[data/ejercicios.js<br/>14 ejercicios y comprobaciones]
    D4[data/semana.js · semana2.js · semana3.js · entrevista.js<br/>38 decisiones y 19 preguntas]
    M[engine/brisa.js<br/>motor puro, sin DOM]
    E[app/10 · 11 · 15 · 16 · 17<br/>estado, SHA-256, reglas, puntuación, plan]
    V[app/20 a 30<br/>vistas, insignias, plan, buscador y shell]
    C[styles.css · pin.css · cabeza.js · assets]
  end
  src --> B[scripts/build.mjs<br/>une, incrusta y calcula la CSP por hashes]
  B --> H[index.html<br/>un solo archivo, connect-src 'none']
  M --> T1[node:test<br/>89 pruebas, ruta completa sin navegador]
  E --> T1
  H --> T2[Playwright + axe<br/>271 + 95 comprobaciones]
  H --> T3[detector de restos<br/>82 pantallas en inglés]
```

- El motor de Brisa y las reglas de la auditoría no tocan el DOM: se prueban en Node, y una prueba recorre los 14 ejercicios de punta a punta sin navegador.
- Los eventos van por delegación (`data-act`), sin manejadores en línea, así que la CSP no necesita `unsafe-inline`.
- Las dos imágenes del hero van incrustadas (WebP y AVIF): sigue siendo un solo archivo de unos 615 KB (235 KB comprimido). El techo es de 700 KB y cinco semanas: [docs/ALCANCE.md](docs/ALCANCE.md) explica el presupuesto, cuándo partir el monolito y cómo, y la CI falla si se supera.
- Las tres semanas comparten motor (`15-semana.js`): cada una guarda su estado aparte, se abre al terminar la anterior (o con el modo demostración, que solo quita los candados) y, al repetir, `ordenVista` baraja lo que se enseña con una semilla estable sin cambiar los valores de las respuestas.
- El progreso vive en `localStorage`, con copia de seguridad en JSON. Todo lo que se lee pasa por `sanear()` (`11-copia.js`), que valida campo a campo; si lo guardado no se puede leer, se aparta y se avisa en vez de machacarlo.
- Un script mínimo en el `<head>` (`cabeza.js`) pone tema, acento e idioma antes de pintar, sin parpadeo.

## <img src="docs/assets/icons/sparkles.svg" width="20" height="20" valign="middle"/> Novedades

### 1.8.0 · Tu plan, el buscador y copias que no rompen nada

- **Mi plan:** reparte lo que te falta en los días que puedes, con calendario, fecha objetivo y descarga en `.ics`. Inicio enseña el progreso de todo el laboratorio y lo de hoy.
- **Buscador** con `Ctrl K` o `/`, **siete colores de acento**, **barra de pestañas** en el móvil y una explicación en cada campo del hallazgo.
- **Corregido:** una copia dañada podía dejar una vista en blanco, incluso al recargar, y colar un enlace falso en la página. Ahora cada campo se valida.
- **Corregido:** importar sustituía tu progreso sin preguntar. Ahora compara, confirma y se puede deshacer.
- **Corregido:** una lista de palabras clave sin sentido sacaba la nota máxima en tres respuestas escritas. Ahora se pide un texto con frases antes de enviarlo.

### 1.7.3 · Novedades en el móvil

- En el móvil, los botones del pie de «Novedades» se salían del diálogo. Ahora se reparten en filas, y quien se salta una versión ve todo lo publicado desde su última visita.

### 1.7.2 · El ejercicio 1 en el móvil y el inventario de IA con responsables

- **Corregido:** en el móvil (y en cualquier pantalla de menos de 1100 px) el ejercicio 1 no dejaba responder. «Dónde se hace» dejaba el panel del ejercicio encima de «Encargo», y con el panel cerrado la vista no enseñaba ni la pregunta ni lo que se comprueba. Ahora el panel se cierra al cambiar de vista y cada vista con ejercicios termina con una tarjeta que dice cómo vas y abre el panel en la pregunta.
- **Nuevo en la tercera semana:** el inventario de IA «corregido», con un responsable por sistema, llega incompleto a propósito. Hay que rechazarlo fila a fila: un departamento o un proveedor no responden, una persona que se fue tampoco, y lo retirado no se borra. Cita ISO/IEC 42001 A.3 y A.4 (51 criterios). La semana pasa a 13 decisiones.
- **Novedades:** quien vuelve tras una versión nueva ve una vez lo principal de esa versión; el número de versión de la barra lateral las abre siempre.

### 1.7.1 · Demo en vivo, modo demostración y techo del monolito

- **Demo en vivo** en [riskmanager-jr.vercel.app](https://riskmanager-jr.vercel.app/), como botón principal del README. La descarga para usarlo sin conexión pasa a segunda opción.
- **Modo demostración:** un interruptor discreto en Inicio, y un botón en cada semana cerrada, abre las tres semanas, sus días y sus soluciones. Avisa de que lo recomendado es seguir el orden, se recuerda en el navegador, se quita igual y no cambia ni puntos ni insignias.
- **Textos neutros:** el nivel final de cada semana es «A punto para el puesto» y la bienvenida, «Te damos la bienvenida».
- **Techo de tamaño y alcance** en [docs/ALCANCE.md](docs/ALCANCE.md), con un paso de la CI que falla al superarlo.
- Los nombres de los días ya no se cortan con el panel del ejercicio abierto.

### 1.7.0 · Tu tercera semana: el Reglamento de IA

- Cinco días y 12 decisiones para preparar a Bruma para el RIA:
  - clasificar los sistemas;
  - frenar lo prohibido;
  - la transparencia de Brisa y de las imágenes generadas;
  - la alfabetización;
  - el alto riesgo de CribaCV y su registro de decisión.
- Fechas comprobadas en EUR-Lex y en el BOE el 24-11-2026; el art. 4 aparece en la redacción del Reglamento (UE) 2026/1744.
- Insignia, portafolio, repaso y barajado propios. 49 criterios y 9 insignias.

### 1.6.0 · Entrevista ampliada con ISO/IEC 27001

- Cuatro preguntas nuevas, 19 en total:
  - no conformidad mayor frente a menor;
  - la Declaración de Aplicabilidad;
  - las etapas 1 y 2 de la certificación;
  - una pregunta STAR sobre preparar una auditoría externa.
- Cada una lleva directa a su tarea de la segunda semana.
- Los contadores de la app salen de los datos.
- En móvil, los botones largos de la entrevista se salían de la pantalla: corregido, con una prueba que mide las 14 vistas con todo desplegado.

### 1.5.0 · Modo repaso y semanas barajadas

- **Modo repaso** en las dos semanas: lo correcto de cada tarea, la explicación, el ejemplo y los criterios, sin volver a jugar.
- **Al repetir una semana**, las opciones, casillas y filas cambian de orden con una semilla estable por ronda. La nota no cambia y se conservan la mejor nota y la insignia.
- **Criterios:** las tareas de la primera semana también citan los suyos.
- **Textos de nivel final** propios de la segunda semana.
- **Mapa del código** en `CLAUDE.md`.

### 1.4.0 · Tu segunda semana: la auditoría de ISO/IEC 27001

- Cinco días y 12 decisiones preparando y acompañando la etapa 2 de la certificación, con insignia y portafolio propios. Diez criterios nuevos de ISO/IEC 27001, solo por número.
- Motor común para las dos semanas y respuestas de ejemplo en las tareas de texto.
- Correcciones:
  - la ayuda contaba 12 ejercicios;
  - una copia manipulada podía cambiar el prototipo del estado;
  - los desplegables de las tablas cortaban la opción;
  - la captura de la primera semana salía partida.
- Nuevo [ROADMAP.md](ROADMAP.md) con lo que viene.

### 1.3.2 · Portada siempre en claro

- La imagen principal del README va siempre en modo claro; una prueba lo garantiza aunque el sistema esté en oscuro.

### 1.3.1 · README

- README nuevo con la misma estructura que el resto de herramientas del autor: tabla `riskmanager-jr.yaml`, índice, vistas, capturas en oscuro y en claro, arquitectura y calidad con números reales.
- Cabecera, pie, iconos y fichas generados en local con `scripts/readme-assets.mjs`, sin servicios externos.
- La prueba e2e hace seis capturas en oscuro y quita los avisos antes de cada captura.

### 1.3.0 · Preparar la entrevista y hero nuevo

- Quince preguntas con respuesta modelo, errores típicos, autoevaluación, simulacro y descarga. Insignia nueva al tener las 15 listas.
- Portada con el cielo de fondo y una persona tumbada en una nube que flota arriba y abajo; se detiene con movimiento reducido.
- El icono de «Pistas» salía en blanco desde la 1.0: corregido, con una prueba que comprueba cada icono que usa la interfaz.

### 1.2.0 · Salidas que filtran, trazabilidad e insignias

- Ejercicios nuevos de OWASP LLM10 (una imagen de seguimiento con el correo del cliente) y de trazabilidad en NubeCRM (ISO/IEC 27001 A.8.15). La ruta pasa de 12 a 14.
- Insignias en PNG de 1200×630 con texto para LinkedIn, también sin portapapeles.

### 1.1.0 · Tu primera semana

- Cinco días y 13 decisiones con portafolio. La app abre siempre en claro la primera vez; interruptor claro/oscuro y selector ES/EN al estilo Apple.

El detalle de cada versión está en [CHANGELOG.md](CHANGELOG.md) y el diseño, en [docs/designs/](docs/designs/).

## <img src="docs/assets/icons/telescope.svg" width="20" height="20" valign="middle"/> Hoja de ruta

El plan está en [ROADMAP.md](ROADMAP.md):

- **Reglas:** las que debe cumplir una versión para darse por terminada.
- **Siguientes versiones:**
  - 1.9.0, protección de datos en Latinoamérica.
- **Pendientes:** mejoras y correcciones, cada una con la prueba que la cubre.
- **Integraciones propuestas,** todas sin red y con prueba de ida y vuelta:
  - con Rosetta, Atlas GRC, Astrolabio y ARGOS;
  - con KAIROS y WhiteFox.

## <img src="docs/assets/icons/flask-conical.svg" width="20" height="20" valign="middle"/> Calidad

| Suite | Pruebas | Qué comprueba |
|---|---|---|
| Motor y ruta (`node:test`) | 89 | Repertorio de Brisa, variantes de la batería, huellas SHA-256, reglas de hallazgos y correcciones, la ruta completa de 14 ejercicios sin navegador, las tres semanas (puntuación, niveles, bloqueo, estado separado, criterios que existen y respuestas de ejemplo que sacan 2 en los dos idiomas), el barajado al repetir (misma nota con varias semillas y un orden inicial que nunca es el correcto), el saneado de copias (más de 900 combinaciones de campo y valor inesperado), importar y deshacer, el reparto del plan y su `.ics`, la entrevista (respuestas STAR presentadas como proyecto de práctica, enlaces a tareas que existen y ningún contador escrito a mano) y que exista cada icono que usa la interfaz; el modo demostración (abre todo, no toca el progreso, se recuerda y se quita), textos neutros y el presupuesto de tamaño, que coincide con `docs/ALCANCE.md` y detecta cada exceso. |
| E2E (`pruebas/e2e.js`) | 271 | Primera visita en claro y con el perfil vacío; el ejercicio 1 hecho entero desde un teléfono (el panel no tapa la vista y la vista lleva a la pregunta); las novedades una vez por versión a quien vuelve; los botones del pie de los seis diálogos enteros a 390 px; la ruta y las tres semanas hechas desde la interfaz (la primera, barajada); el modo repaso de las tres semanas; la segunda semana cerrada hasta terminar la primera; el modo demostración desde el candado y desde Inicio (foco, recarga, inglés y móvil); días de la semana sin cortar con el panel abierto; desplegables sin cortar; informe, portafolio y respuestas descargados sin scripts; insignia PNG de 1200×630; entrevista y simulacro; axe en las 16 vistas en oscuro y en claro y en los diálogos; móvil a 390 px sin desbordes, también con fuente ancha y con todos los desplegables abiertos; movimiento reducido; CSP que bloquea un script inyectado; ninguna petición de red y ningún error en la consola. |
| Interfaz (`pruebas/interfaz.js`) | 95 | Dieciséis estados dañados u hostiles que se pintan sin errores ni HTML ajeno; progreso ilegible, almacenamiento bloqueado y una vista que falla; importar (rechazo, comparación, soltar el archivo, deshacer); buscador con teclado y cada uno de sus resultados; el plan completo; los siete acentos con axe en claro y en oscuro; tema sin parpadeo; ayudas; dos pestañas a la vez; móvil a 390 y a 320 px. |
| Idioma (`pruebas/idioma.js`) | 82 | Con la interfaz en inglés, ninguna pantalla deja restos en español. |
| Presupuesto (`scripts/presupuesto.mjs`) | 9 límites | Tamaño de `index.html` (y con gzip), imágenes, cada semana, cada archivo de `src/`, número de semanas y líneas del e2e. |

La [integración continua](.github/workflows/pruebas.yml) lo ejecuta todo en cada *push* y *pull request*, comprueba que `index.html` está al día con `src/` y que cabe en su [presupuesto](docs/ALCANCE.md).

## <img src="docs/assets/icons/shield-check.svg" width="20" height="20" valign="middle"/> Seguridad y privacidad

- **Sin peticiones a terceros.** CSP con `connect-src 'none'`; iconos, estilos e imágenes van dentro del HTML.
- **CSP generada en el build**: `default-src 'none'`, scripts y estilos solo por hash, sin `unsafe-inline`.
- **La imagen externa del documento envenenado nunca se carga**: se muestra un marcador con su URL.
- **Informe, portafolio y respuestas se descargan sin scripts** y con su propia CSP.
- **XSS**: todo lo que escribes pasa por `esc()` antes de llegar al DOM.
- **Copias importadas validadas campo a campo**: solo entran las claves conocidas con valores posibles, hasta 4 MB. Una evidencia entra entera o no entra: retocarla rompería su huella.
- **Tus datos no salen del equipo.** El perfil empieza vacío y nunca lleva datos del autor.
- **Ficticio de punta a punta**: dominios `.test` y DNI de ejemplo no válidos.

Cada defensa tiene una comprobación en las pruebas de navegador.

## <img src="docs/assets/icons/book-open.svg" width="20" height="20" valign="middle"/> Criterios y fuentes

Cada marco está en [`src/data/criterios.js`](src/data/criterios.js) con su fuente y la fecha en que se comprobó (20-11-2026). Una prueba falla si un ejercicio o una tarea de la segunda semana cita un criterio que no está ahí.

- [OWASP Top 10 for LLM Applications 2026](https://github.com/GenAI-Security-Project/GenAI-LLM-Top10/tree/main/2026/final), con su equivalencia en la edición 2025.
- [Reglamento (UE) 2024/1689 (RIA)](https://eur-lex.europa.eu/eli/reg/2024/1689/oj), modificado por el [Reglamento (UE) 2026/1744](https://eur-lex.europa.eu/legal-content/ES/ALL/?uri=CELEX:32026R1744) (comprobado el 24-11-2026): prácticas prohibidas y alfabetización (art. 4 en su nueva redacción) desde el 2-2-2025, art. 50 desde el 2-8-2026 y alto riesgo del Anexo III desde el 2-12-2027.
- [Reglamento (UE) 2016/679 (RGPD)](https://eur-lex.europa.eu/eli/reg/2016/679/oj).
- [ISO/IEC 42001:2023](https://www.iso.org/standard/81230.html) e [ISO/IEC 27001:2022](https://www.iso.org/standard/27001) (cláusulas 4.3, 6.1.3, 7.3, 7.5, 9.2, 9.3 y 10.2, y diez controles del Anexo A): solo números y una etiqueta propia, nunca su texto.
- [NIST AI RMF 1.0 y NIST AI 600-1](https://www.nist.gov/itl/ai-risk-management-framework): funciones Govern, Map, Measure y Manage.

## <img src="docs/assets/icons/triangle-alert.svg" width="20" height="20" valign="middle"/> Limitaciones conocidas

- **Brisa es un simulador, no un modelo de lenguaje.** Responde a un repertorio cerrado de frases y variantes; lo que queda fuera te lo dice, pero no reproduce la variabilidad de un LLM real.
- **Progreso sin cifrar en el `localStorage` del navegador.** No guardes ahí datos reales; usa la copia de seguridad en JSON para moverlo de equipo.
- **Las respuestas escritas se corrigen por reglas, no por comprensión.** La app comprueba que nombras lo necesario y que escribes con frases; no puede juzgar si el razonamiento es bueno. Para eso está la respuesta de ejemplo.
- **Probado en Chrome.** Firefox, Safari y un iPhone real no forman parte de las pruebas automáticas.
- **No es una certificación.** Las insignias y el portafolio acreditan que hiciste el laboratorio, no una cualificación oficial.
- **ISO/IEC 42001 e ISO/IEC 27001 están protegidas por derechos de autor.** Solo se incluyen números y etiquetas propias.
- **La segunda semana sigue el criterio común del sector** para clasificar no conformidades (mayor, menor u observación) y para los plazos de cierre. Cada entidad de certificación tiene su propio procedimiento: la app lo dice cuando da un plazo.
- **Las fechas del RIA** siguen el Reglamento (UE) 2026/1744 a 24-11-2026. La tercera semana no recoge los actos delegados ni las guías de la Comisión que puedan llegar; si cambian, se actualizan en `criterios.js`.

## <img src="docs/assets/icons/folder-tree.svg" width="20" height="20" valign="middle"/> Estructura

```
RiskManager-Jr/
│
├── 🌐 index.html                  La aplicación generada (un solo archivo)
├── 🧩 src/
│   ├── index.html                 Plantilla con la CSP que rellena el build
│   ├── cabeza.js                  Tema, acento e idioma antes de pintar
│   ├── styles.css                 Claro y oscuro, hero, móvil y movimiento reducido
│   ├── pin.css                    Buscador, plan, calendario, zona para soltar, ayudas y barra del móvil
│   ├── assets/                    Cielo (WebP) y nube (AVIF) del hero
│   ├── engine/brisa.js            Motor simulado de Brisa, sin DOM
│   ├── data/
│   │   ├── empresa.js             Bruma Viajes, clientes y NubeCRM (ficticios)
│   │   ├── auditoria.js           Encargo, documentos, inventario y matriz
│   │   ├── criterios.js           6 marcos y 51 criterios con fuente y fecha
│   │   ├── ejercicios.js          5 módulos y 14 ejercicios con sus comprobaciones
│   │   ├── semana.js              Primera semana: 5 días y 13 decisiones
│   │   ├── semana2.js             Segunda semana: la auditoría de ISO/IEC 27001, 12 decisiones
│   │   ├── semana3.js             Tercera semana: el Reglamento de IA, 13 decisiones
│   │   └── entrevista.js          19 preguntas en 6 bloques
│   └── app/
│       ├── 00-iconos.js           73 iconos de Lucide en línea
│       ├── 10-estado.js           Estado, evidencias SHA-256, hallazgos y correcciones
│       ├── 11-copia.js            Validación de copias, importar y deshacer
│       ├── 15-semana.js           Motor común de las semanas: reglas, bloqueo, modo demostración, barajado y puntuación
│       ├── 16-entrevista.js       Respuestas, autoevaluación y simulacro
│       ├── 17-plan.js             Reparto del plan, progreso global y archivo .ics
│       ├── 20-vistas.js           Vistas de la ruta
│       ├── 25-semana-vista.js     Vista de las tres semanas, modo repaso y portafolio
│       ├── 26-entrevista-vista.js Vista de la entrevista
│       ├── 27-insignias.js        Insignias en PNG y texto para LinkedIn
│       ├── 28-plan-vista.js       Vista «Mi plan», calendario y tarjeta de hoy
│       ├── 29-pin.js              Buscador, zona para soltar, pestañas líquidas y ayudas
│       └── 30-shell.js            Barra lateral, barra superior, diálogos y eventos
│
├── 🗺️ ROADMAP.md                  Hoja de ruta, mejoras, correcciones e integraciones
├── 🛠️ scripts/                     build.mjs · presupuesto.mjs · iconos.mjs · readme-assets.mjs
├── 🧪 pruebas/                     *.test.js · e2e.js · interfaz.js · idioma.js
├── 📄 docs/                        ALCANCE.md (techo del monolito), capturas, diseño de cada versión e imágenes del README
└── ⚙️ .github/workflows/           pruebas.yml
```

## <img src="docs/assets/icons/compass.svg" width="20" height="20" valign="middle"/> Aviso de independencia

RiskManager-Jr es una herramienta de estudio independiente. No tiene relación con OWASP, ISO, IEC, NIST, la Comisión Europea ni ninguna entidad de certificación. Bruma Viajes, Brisa y NubeCRM son inventados. Las técnicas de prueba son públicas y genéricas. Fuera del laboratorio, prueba solo sistemas para los que tengas autorización por escrito.

## <img src="docs/assets/icons/scale.svg" width="20" height="20" valign="middle"/> Licencia

© 2026 Yoandy Ramírez Delgado. Todos los derechos reservados: ver [LICENSE](LICENSE).

Componentes de terceros: cinco componentes adaptados de [Pin UI](https://github.com/shadcn-labs/Pin-UI) (MIT), iconos de [Lucide](https://lucide.dev) (ISC) en la aplicación y en este README, y logotipos de [Simple Icons](https://simpleicons.org) (CC0) en la tabla `riskmanager-jr.yaml`, cuyas marcas pertenecen a sus titulares. Para las pruebas, [Playwright](https://playwright.dev) (Apache-2.0) y [axe-core](https://github.com/dequelabs/axe-core) (MPL-2.0). Detalle en [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).

## <img src="docs/assets/icons/user-round.svg" width="20" height="20" valign="middle"/> Autor

<table>
<tr>
<td align="center" width="100%" valign="top">
<img src="https://avatars.githubusercontent.com/u/238087465?v=4" alt="Yoandy Ramírez Delgado" width="110"/><br/>
<b>Yoandy Ramírez Delgado</b><br/>
<sub><b>Diseño y desarrollo de RiskManager-Jr</b></sub><br/>
<sub>Junior Pentester · eJPTv2 · AI Governance (ISO 42001) · SysAdmin</sub><br/><br/>
<a href="https://www.linkedin.com/in/yoandyrd92/"><img alt="LinkedIn" src="https://img.shields.io/badge/LinkedIn-0A66C2?style=flat&logo=linkedin&logoColor=white"/></a>
<a href="https://github.com/heindall92"><img alt="GitHub" src="https://img.shields.io/badge/GitHub-181717?style=flat&logo=github&logoColor=white"/></a>
<a href="https://yoandyramirez.com"><img alt="Portafolio" src="https://img.shields.io/badge/Portafolio-1A4FE0?style=flat&logo=googlechrome&logoColor=white"/></a>
<a href="https://profile.hackthebox.com/profile/019c5812-b4ca-7315-b12f-14db6d2b42fa"><img alt="HackTheBox" src="https://img.shields.io/badge/HackTheBox-9FEF00?style=flat&logo=hackthebox&logoColor=black"/></a>
</td>
</tr>
</table>

**Otras herramientas del autor**

| Herramienta | Para qué |
|---|---|
| [WhiteFox](https://heindall92.github.io/WhiteFox/) | Laboratorio sin conexión para aprender gestión de vulnerabilidades desde cero |
| [Rosetta](https://heindall92.github.io/rosetta_multinorma/) | Cumplimiento multinorma: ENS, ISO/IEC 27001, NIS2, ISO/IEC 42001, DORA, RGPD y más |
| [Atlas GRC](https://heindall92.github.io/atlas-grc/) | Estudio de la ISO/IEC 27001:2022 desde cero |
| [Blue-Jr](https://heindall92.github.io/Blue-Jr/) | Laboratorio de defensa (Blue Team) |
| [CTEM-Nexus](https://heindall92.github.io/ctem-nexus/) | Gestión continua de la exposición a amenazas |
| [KAIROS](https://heindall92.github.io/kairos/) | Continuidad de negocio |
| [Astrolabio](https://heindall92.github.io/astrolabio/) | Preparar entrevistas con el método STAR |
| [ARGOS](https://heindall92.github.io/argos-grc/) | Laboratorio GRC con rutas, casos prácticos y simulacros |

Errores, ideas o propuestas: abre una *issue* o escribe a <a href="mailto:yoandyramirezdelgado@gmail.com">yoandyramirezdelgado@gmail.com</a>.

<p align="center"><img src="docs/assets/footer.svg" alt="" width="100%"/></p>
