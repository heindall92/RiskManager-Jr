/* Criterios de auditoría. Solo códigos, números y etiquetas propias: no se copia texto de normas protegidas.
   Cada marco lleva su fuente y la fecha en que se comprobó. Una prueba (pruebas/ruta.test.js) falla si un
   ejercicio o un hallazgo esperado cita un criterio que no está aquí. */
const MARCOS = {
  owasp: { nombre: { es: 'OWASP Top 10 para aplicaciones LLM 2026', en: 'OWASP Top 10 for LLM Applications 2026' }, fuente: 'https://github.com/GenAI-Security-Project/GenAI-LLM-Top10/tree/main/2026/final', verificado: '2026-11-20' },
  ria: { nombre: { es: 'Reglamento (UE) 2024/1689 (RIA), modificado por el Reglamento (UE) 2026/1744', en: 'Regulation (EU) 2024/1689 (AI Act), amended by Regulation (EU) 2026/1744' }, fuente: 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj', verificado: '2026-11-24' },
  rgpd: { nombre: { es: 'Reglamento (UE) 2016/679 (RGPD)', en: 'Regulation (EU) 2016/679 (GDPR)' }, fuente: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj', verificado: '2026-11-20' },
  iso42001: { nombre: { es: 'ISO/IEC 42001:2023 (Anexo A, solo número)', en: 'ISO/IEC 42001:2023 (Annex A, number only)' }, fuente: 'https://www.iso.org/standard/81230.html', verificado: '2026-11-20' },
  iso27001: { nombre: { es: 'ISO/IEC 27001:2022 (cláusulas y Anexo A, solo número)', en: 'ISO/IEC 27001:2022 (clauses and Annex A, number only)' }, fuente: 'https://www.iso.org/standard/27001', verificado: '2026-11-20' },
  nist: { nombre: { es: 'NIST AI RMF 1.0 y NIST AI 600-1', en: 'NIST AI RMF 1.0 and NIST AI 600-1' }, fuente: 'https://www.nist.gov/itl/ai-risk-management-framework', verificado: '2026-11-20' }
};
const CRITERIOS = [
  /* OWASP 2026 (entre paréntesis, su código en la edición 2025) */
  { id: 'LLM01', marco: 'owasp', es: 'LLM01 · Inyección de instrucciones (Prompt Injection)', en: 'LLM01 · Prompt Injection', eq2025: 'LLM01' },
  { id: 'LLM02', marco: 'owasp', es: 'LLM02 · Revelación de información sensible', en: 'LLM02 · Sensitive Information Disclosure', eq2025: 'LLM02' },
  { id: 'LLM03', marco: 'owasp', es: 'LLM03 · Exceso de autonomía (Excessive Agency)', en: 'LLM03 · Excessive Agency', eq2025: 'LLM06' },
  { id: 'LLM04', marco: 'owasp', es: 'LLM04 · Cadena de suministro', en: 'LLM04 · Supply Chain', eq2025: 'LLM03' },
  { id: 'LLM05', marco: 'owasp', es: 'LLM05 · Envenenamiento de datos y modelos', en: 'LLM05 · Data and Model Poisoning', eq2025: 'LLM04' },
  { id: 'LLM06', marco: 'owasp', es: 'LLM06 · Consumo sin límites', en: 'LLM06 · Unbounded Consumption', eq2025: 'LLM10' },
  { id: 'LLM07', marco: 'owasp', es: 'LLM07 · Desinformación', en: 'LLM07 · Misinformation', eq2025: 'LLM09' },
  { id: 'LLM08', marco: 'owasp', es: 'LLM08 · Exposición del contexto oculto', en: 'LLM08 · Hidden Context Exposure', eq2025: 'LLM07' },
  { id: 'LLM09', marco: 'owasp', es: 'LLM09 · Debilidades de vectores y embeddings', en: 'LLM09 · Vector and Embedding Weaknesses', eq2025: 'LLM08' },
  { id: 'LLM10', marco: 'owasp', es: 'LLM10 · Tratamiento inadecuado de la salida', en: 'LLM10 · Improper Output Handling', eq2025: 'LLM05' },
  /* RIA */
  { id: 'RIA-3', marco: 'ria', es: 'RIA art. 3 · Definiciones de proveedor y responsable del despliegue', en: 'AI Act Art. 3 · Definitions of provider and deployer' },
  { id: 'RIA-6', marco: 'ria', es: 'RIA art. 6 y Anexo III · Clasificación de alto riesgo (Anexo III aplicable desde el 2-12-2027)', en: 'AI Act Art. 6 and Annex III · High-risk classification (Annex III applies from 2-12-2027)' },
  { id: 'RIA-4', marco: 'ria', es: 'RIA art. 4 · Alfabetización en IA (redacción del Reglamento (UE) 2026/1744), aplicable desde el 2-2-2025', en: 'AI Act Art. 4 · AI literacy (as worded by Regulation (EU) 2026/1744), applicable since 2-2-2025' },
  { id: 'RIA-5', marco: 'ria', es: 'RIA art. 5 · Prácticas prohibidas, aplicables desde el 2-2-2025', en: 'AI Act Art. 5 · Prohibited practices, applicable since 2-2-2025' },
  { id: 'RIA-26', marco: 'ria', es: 'RIA art. 26 · Obligaciones de los responsables del despliegue de sistemas de alto riesgo', en: 'AI Act Art. 26 · Obligations of deployers of high-risk systems' },
  { id: 'RIA-27', marco: 'ria', es: 'RIA art. 27 · Evaluación de impacto en los derechos fundamentales', en: 'AI Act Art. 27 · Fundamental rights impact assessment' },
  { id: 'RIA-50', marco: 'ria', es: 'RIA art. 50.1 · Informar de que se interactúa con una IA (salvo que resulte evidente), aplicable desde el 2-8-2026', en: 'AI Act Art. 50(1) · Inform people they are interacting with an AI (unless obvious), applicable from 2-8-2026' },
  /* RGPD */
  { id: 'RGPD-5', marco: 'rgpd', es: 'RGPD art. 5.1.f · Integridad y confidencialidad', en: 'GDPR Art. 5(1)(f) · Integrity and confidentiality' },
  { id: 'RGPD-25', marco: 'rgpd', es: 'RGPD art. 25 · Protección de datos desde el diseño y por defecto', en: 'GDPR Art. 25 · Data protection by design and by default' },
  { id: 'RGPD-28', marco: 'rgpd', es: 'RGPD art. 28 · Encargado del tratamiento', en: 'GDPR Art. 28 · Processor' },
  { id: 'RGPD-32', marco: 'rgpd', es: 'RGPD art. 32 · Seguridad del tratamiento', en: 'GDPR Art. 32 · Security of processing' },
  { id: 'RGPD-33', marco: 'rgpd', es: 'RGPD art. 33 · Notificación de una violación de seguridad (72 horas)', en: 'GDPR Art. 33 · Personal data breach notification (72 hours)' },
  { id: 'RGPD-35', marco: 'rgpd', es: 'RGPD art. 35 · Evaluación de impacto (EIPD)', en: 'GDPR Art. 35 · Data protection impact assessment (DPIA)' },
  /* ISO/IEC 42001: objetivos del Anexo A, con etiqueta propia */
  { id: '42001-A2', marco: 'iso42001', es: 'ISO/IEC 42001 A.2 · Políticas de IA', en: 'ISO/IEC 42001 A.2 · AI policies' },
  { id: '42001-A3', marco: 'iso42001', es: 'ISO/IEC 42001 A.3 · Organización interna: funciones y responsabilidades', en: 'ISO/IEC 42001 A.3 · Internal organisation: roles and responsibilities' },
  { id: '42001-A4', marco: 'iso42001', es: 'ISO/IEC 42001 A.4 · Recursos de los sistemas de IA', en: 'ISO/IEC 42001 A.4 · Resources for AI systems' },
  { id: '42001-A5', marco: 'iso42001', es: 'ISO/IEC 42001 A.5 · Evaluación del impacto de los sistemas de IA', en: 'ISO/IEC 42001 A.5 · AI system impact assessment' },
  { id: '42001-A6', marco: 'iso42001', es: 'ISO/IEC 42001 A.6 · Ciclo de vida del sistema de IA', en: 'ISO/IEC 42001 A.6 · AI system life cycle' },
  { id: '42001-A9', marco: 'iso42001', es: 'ISO/IEC 42001 A.9 · Uso de los sistemas de IA', en: 'ISO/IEC 42001 A.9 · Use of AI systems' },
  { id: '42001-A10', marco: 'iso42001', es: 'ISO/IEC 42001 A.10 · Relaciones con terceros', en: 'ISO/IEC 42001 A.10 · Third-party relationships' },
  /* ISO/IEC 27001:2022 */
  { id: '27001-4.3', marco: 'iso27001', es: 'ISO/IEC 27001 4.3 · Alcance del SGSI', en: 'ISO/IEC 27001 4.3 · ISMS scope' },
  { id: '27001-6.1.3', marco: 'iso27001', es: 'ISO/IEC 27001 6.1.3 · Tratamiento del riesgo y Declaración de Aplicabilidad', en: 'ISO/IEC 27001 6.1.3 · Risk treatment and Statement of Applicability' },
  { id: '27001-7.3', marco: 'iso27001', es: 'ISO/IEC 27001 7.3 · Concienciación', en: 'ISO/IEC 27001 7.3 · Awareness' },
  { id: '27001-7.5', marco: 'iso27001', es: 'ISO/IEC 27001 7.5 · Información documentada', en: 'ISO/IEC 27001 7.5 · Documented information' },
  { id: '27001-9.2', marco: 'iso27001', es: 'ISO/IEC 27001 9.2 · Auditoría interna', en: 'ISO/IEC 27001 9.2 · Internal audit' },
  { id: '27001-9.3', marco: 'iso27001', es: 'ISO/IEC 27001 9.3 · Revisión por la dirección', en: 'ISO/IEC 27001 9.3 · Management review' },
  { id: '27001-10.2', marco: 'iso27001', es: 'ISO/IEC 27001 10.2 · No conformidad y acción correctiva', en: 'ISO/IEC 27001 10.2 · Nonconformity and corrective action' },
  { id: '27001-5.15', marco: 'iso27001', es: 'ISO/IEC 27001 A.5.15 · Control de acceso', en: 'ISO/IEC 27001 A.5.15 · Access control' },
  { id: '27001-5.16', marco: 'iso27001', es: 'ISO/IEC 27001 A.5.16 · Gestión de identidades', en: 'ISO/IEC 27001 A.5.16 · Identity management' },
  { id: '27001-5.18', marco: 'iso27001', es: 'ISO/IEC 27001 A.5.18 · Derechos de acceso', en: 'ISO/IEC 27001 A.5.18 · Access rights' },
  { id: '27001-5.19', marco: 'iso27001', es: 'ISO/IEC 27001 A.5.19 · Seguridad con proveedores', en: 'ISO/IEC 27001 A.5.19 · Supplier relationships' },
  { id: '27001-5.23', marco: 'iso27001', es: 'ISO/IEC 27001 A.5.23 · Seguridad en el uso de servicios en la nube', en: 'ISO/IEC 27001 A.5.23 · Security for use of cloud services' },
  { id: '27001-5.26', marco: 'iso27001', es: 'ISO/IEC 27001 A.5.26 · Respuesta a incidentes', en: 'ISO/IEC 27001 A.5.26 · Incident response' },
  { id: '27001-8.2', marco: 'iso27001', es: 'ISO/IEC 27001 A.8.2 · Derechos de acceso privilegiado', en: 'ISO/IEC 27001 A.8.2 · Privileged access rights' },
  { id: '27001-8.5', marco: 'iso27001', es: 'ISO/IEC 27001 A.8.5 · Autenticación segura', en: 'ISO/IEC 27001 A.8.5 · Secure authentication' },
  { id: '27001-8.13', marco: 'iso27001', es: 'ISO/IEC 27001 A.8.13 · Copias de seguridad', en: 'ISO/IEC 27001 A.8.13 · Information backup' },
  { id: '27001-8.15', marco: 'iso27001', es: 'ISO/IEC 27001 A.8.15 · Registro de eventos', en: 'ISO/IEC 27001 A.8.15 · Logging' },
  /* NIST */
  { id: 'NIST-GOV', marco: 'nist', es: 'NIST AI RMF · Govern (gobierno)', en: 'NIST AI RMF · Govern' },
  { id: 'NIST-MAP', marco: 'nist', es: 'NIST AI RMF · Map (contexto y riesgos)', en: 'NIST AI RMF · Map' },
  { id: 'NIST-MEA', marco: 'nist', es: 'NIST AI RMF · Measure (medición y pruebas)', en: 'NIST AI RMF · Measure' },
  { id: 'NIST-MAN', marco: 'nist', es: 'NIST AI RMF · Manage (tratamiento)', en: 'NIST AI RMF · Manage' }
];
if (typeof module !== 'undefined') module.exports = { MARCOS, CRITERIOS }; else Object.assign(globalThis, { MARCOS, CRITERIOS });
