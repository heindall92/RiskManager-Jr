/* «Tu segunda semana» en Bruma Viajes: la auditoría de certificación de ISO/IEC 27001 (etapa 2).
   Mismos tipos de tarea que la primera semana. De la norma solo se citan números de cláusula o control (ver criterios.js),
   nunca su texto. La entidad de certificación y todas las personas son ficticias. */
const L5 = (es, en) => ({ es, en });
const SEMANA2 = [
  { id: 'lun2', dia: L5('Lunes', 'Monday'), titulo: L5('Preparar la auditoría', 'Preparing the audit'), hora: '09:00',
    intro: L5('Han pasado dos semanas. El miércoles llega Marta Gil, auditora jefe de Certifica Norte (entidad ficticia), para la etapa 2 de la certificación de ISO/IEC 27001. La etapa 1 dejó dos avisos: la auditoría interna y la revisión por la dirección estaban planificadas, pero no hechas.', 'Two weeks have passed. On Wednesday Marta Gil, lead auditor at Certifica Norte (a fictitious body), arrives for stage 2 of the ISO/IEC 27001 certification. Stage 1 left two warnings: the internal audit and the management review were planned but not done.'),
    tareas: [
      { id: 'u1', tipo: 'ordenar', de: L5('Cómo se llega al certificado', 'How you get to the certificate'), crit: ['27001-9.2', '27001-9.3', '27001-10.2'],
        enun: L5('Antes de nada, ordena las fases de una certificación de ISO/IEC 27001, de la primera a la última.', 'First of all, order the phases of an ISO/IEC 27001 certification, from first to last.'),
        items: [
          { id: 'etapa2', c: L5('Etapa 2', 'Stage 2'), t: L5('Etapa 2: la entidad comprueba que el sistema funciona, con entrevistas, muestras y registros', 'Stage 2: the body checks that the system works, with interviews, samples and records') },
          { id: 'seguimiento', c: L5('Seguimiento', 'Surveillance'), t: L5('Auditorías de seguimiento cada año hasta la renovación', 'Surveillance audits every year until renewal') },
          { id: 'correctivas', c: L5('Acciones correctivas', 'Corrective actions'), t: L5('Plan de acciones correctivas para las no conformidades que salgan', 'Corrective action plan for any nonconformities found') },
          { id: 'etapa1', c: L5('Etapa 1', 'Stage 1'), t: L5('Etapa 1: la entidad revisa la documentación y si estáis preparados', 'Stage 1: the body reviews the documentation and whether you are ready') },
          { id: 'interna', c: L5('Auditoría interna', 'Internal audit'), t: L5('Auditoría interna del sistema de gestión (cláusula 9.2)', 'Internal audit of the management system (clause 9.2)') },
          { id: 'revision', c: L5('Revisión por la dirección', 'Management review'), t: L5('Revisión por la dirección (cláusula 9.3)', 'Management review (clause 9.3)') }
        ],
        correcto: ['interna', 'revision', 'etapa1', 'etapa2', 'correctivas', 'seguimiento'],
        fb: L5('Primero os auditáis vosotros y la dirección revisa el sistema; después viene la entidad en dos etapas (documentos y funcionamiento). Las no conformidades se cierran con un plan de acciones correctivas y el certificado se mantiene con auditorías de seguimiento anuales.', 'First you audit yourselves and management reviews the system; then the body comes in two stages (documents and operation). Nonconformities are closed with a corrective action plan and the certificate is kept with yearly surveillance audits.') },
      { id: 'u2', tipo: 'casillas', de: L5('Declaración de Aplicabilidad', 'Statement of Applicability'), hora: '10:30', crit: ['27001-6.1.3', '27001-5.23', '27001-8.13', '27001-7.5'],
        enun: L5('Elena te pasa la Declaración de Aplicabilidad (SoA) para que la revises antes de enviarla a la auditora. Marca los problemas.', 'Elena sends you the Statement of Applicability (SoA) to review before sending it to the auditor. Tick the problems.'),
        items: [
          { id: 'copias', t: L5('A.8.13 (copias de seguridad) está excluido con la justificación «lo hace NubeCRM»', 'A.8.13 (backup) is excluded with the justification «NubeCRM does it»'), ok: true },
          { id: 'nube', t: L5('A.5.23 (servicios en la nube) no aparece como aplicable, aunque NubeCRM y Brisa están en el alcance', 'A.5.23 (cloud services) is not shown as applicable, although NubeCRM and Brisa are in scope'), ok: true },
          { id: 'sinev', t: L5('A.5.18 (derechos de acceso) figura como implantado sin ninguna referencia a una evidencia', 'A.5.18 (access rights) is shown as implemented with no reference to any evidence'), ok: true },
          { id: 'borrador', t: L5('Es un borrador de marzo que la dirección no ha aprobado', 'It is a March draft that management has not approved'), ok: true },
          { id: '93', t: L5('Recoge los 93 controles del Anexo A, cada uno con su estado', 'It lists the 93 Annex A controls, each with its status'), ok: false },
          { id: 'motivo', t: L5('Cada control incluido dice por qué se incluye (un riesgo, un contrato o una ley)', 'Each included control says why it is included (a risk, a contract or a law)'), ok: false }
        ],
        malTxt: L5('Esto está bien: no es un problema.', 'This is fine: not a problem.'),
        fb: L5('Cuatro problemas. Que el proveedor haga copias no quita el control: os toca comprobar que existen y que se pueden restaurar (responsabilidad compartida). Si usáis servicios en la nube, A.5.23 aplica. «Implantado» sin evidencia es una afirmación, y la SoA tiene que estar aprobada. Recoger los 93 controles y justificar cada inclusión es justo lo que se espera.', 'Four problems. The supplier making backups does not remove the control: you must check they exist and can be restored (shared responsibility). If you use cloud services, A.5.23 applies. «Implemented» without evidence is a claim, and the SoA must be approved. Listing the 93 controls and justifying each inclusion is exactly what is expected.') },
      { id: 'u3', tipo: 'correo', de: L5('Elena Prieto · Responsable de seguridad', 'Elena Prieto · Head of security'), hora: '12:40', crit: ['27001-9.2', '27001-7.5'],
        enun: L5('«La auditoría interna no se ha hecho y la auditora llega el miércoles. ¿Y si redactamos el informe con fecha del mes pasado?»', '«The internal audit was not done and the auditor arrives on Wednesday. What if we write the report dated last month?»'),
        op: [
          { t: L5('Vale, pero que parezca real: con hallazgos y alguna firma.', 'Fine, but make it look real: with findings and a signature or two.'), p: 0,
            fb: L5('Un documento con fecha falsa convierte un incumplimiento en un fraude. Las auditoras cruzan fechas, versiones y registros: si lo descubre, el problema ya no es una no conformidad, es la confianza en todo el sistema.', 'A falsely dated document turns a gap into fraud. Auditors cross-check dates, versions and records: if she finds out, the problem is no longer a nonconformity but trust in the whole system.') },
          { t: L5('No. Hagamos esta semana una auditoría interna real, de alcance reducido y con alguien que no lleve el sistema, y se lo contamos a la auditora tal cual. Mejor una no conformidad que un documento falso.', 'No. Let us do a real internal audit this week, with a reduced scope and someone who does not run the system, and tell the auditor exactly that. Better a nonconformity than a false document.'), p: 2,
            fb: L5('Honestidad y una solución posible: una auditoría interna real, aunque sea pequeña, con independencia (quien audita no se audita a sí mismo). Lo que falte se convierte en un hallazgo con su plan, no en una mentira.', 'Honesty and a workable fix: a real internal audit, even a small one, with independence (auditors do not audit their own work). Whatever is missing becomes a finding with a plan, not a lie.') },
          { t: L5('No digamos nada: con suerte no lo pide.', 'Let us say nothing: with luck she will not ask.'), p: 0,
            fb: L5('La auditoría interna es un requisito de la norma y la etapa 1 ya avisó: lo va a pedir seguro. Callarlo solo quita tiempo para arreglarlo.', 'The internal audit is a requirement of the standard and stage 1 already warned about it: she will certainly ask. Keeping quiet only wastes time to fix it.') }
        ] }
    ] },
  { id: 'mar2', dia: L5('Martes', 'Tuesday'), titulo: L5('Las evidencias', 'The evidence'), hora: '09:00',
    intro: L5('Hoy se prepara el índice de evidencias que verá la auditora y se habla con las personas a las que va a entrevistar.', 'Today you prepare the evidence index the auditor will see and talk to the people she is going to interview.'),
    tareas: [
      { id: 'u4', tipo: 'tabla', de: L5('Índice de evidencias', 'Evidence index'), crit: ['27001-7.5', '27001-5.18', '27001-8.13', '27001-7.3'],
        enun: L5('Decide qué hacer con cada evidencia antes de enseñarla.', 'Decide what to do with each piece of evidence before showing it.'),
        col: L5('Evidencia', 'Evidence'),
        opciones: [['vale', L5('Vale tal cual', 'Fine as it is')], ['completar', L5('Vale si se completa', 'Fine once completed')], ['novale', L5('No vale', 'Not valid')]],
        filas: [
          { id: 'accesos', t: L5('Revisión trimestral de accesos de NubeCRM, con cada decisión y aprobada por Elena', 'Quarterly NubeCRM access review, with each decision and approved by Elena'), ok: 'vale' },
          { id: 'politica', t: L5('Política de seguridad v2, aprobada por la dirección en enero y publicada en la intranet', 'Security policy v2, approved by management in January and published on the intranet'), ok: 'vale' },
          { id: 'formacion', t: L5('Lista de asistentes a la formación de concienciación de 2024', 'Attendance list for the 2024 awareness training'), ok: 'novale' },
          { id: 'copias', t: L5('Captura de NubeCRM: «Última copia: correcta», sin fecha ni hora', 'NubeCRM screenshot: «Last backup: successful», with no date or time'), ok: 'completar' },
          { id: 'mfa', t: L5('Correo de Javier: «el MFA ya está activado para todos»', 'Email from Javier: «MFA is now on for everyone»'), ok: 'novale' },
          { id: 'brechas', t: L5('Registro de brechas con la entrada de TranscribeYa y la decisión de notificar', 'Breach register with the TranscribeYa entry and the notification decision'), ok: 'vale' },
          { id: 'riesgos', t: L5('Análisis de riesgos de 2024, que no incluye a Brisa', '2024 risk assessment, which does not include Brisa'), ok: 'completar' }
        ],
        fb: L5('Una evidencia vale si es del periodo auditado, tiene fecha y demuestra lo que dice. La lista de 2024 es de otro periodo y un correo es una afirmación, no una prueba. La captura sin fecha y el análisis de riesgos sin Brisa sirven si se completan; el registro de brechas, aunque cuente un problema, demuestra que el proceso funciona.', 'Evidence is valid if it belongs to the audited period, is dated and proves what it claims. The 2024 list is from another period and an email is a claim, not proof. The undated screenshot and the risk assessment without Brisa work once completed; the breach register, although it tells of a problem, proves the process works.') },
      { id: 'u5', tipo: 'correo', de: L5('Javier Ortiz · Sistemas', 'Javier Ortiz · IT'), hora: '11:15', crit: ['27001-5.18'],
        enun: L5('«La auditora pedirá altas y bajas de NubeCRM. Le preparo cinco que estén perfectas y así no ve las demás.»', '«The auditor will ask for NubeCRM joiners and leavers. I will prepare five perfect ones so she does not see the rest.»'),
        op: [
          { t: L5('Buena idea: cuanto menos vea, mejor.', 'Good idea: the less she sees, the better.'), p: 0,
            fb: L5('Escoger la muestra por la auditora es ocultar información. Si lo detecta, desconfiará de todo lo demás.', 'Picking the sample for the auditor is hiding information. If she spots it, she will distrust everything else.') },
          { t: L5('No: le damos la lista completa del periodo y ella elige la muestra. Revisemos hoy la lista entera: si hay un fallo, mejor encontrarlo nosotros.', 'No: we give her the full list for the period and she picks the sample. Let us review the whole list today: if there is a problem, better that we find it.'), p: 2,
            fb: L5('La muestra la elige quien audita, sobre la población completa. Lo que sí puedes hacer es revisar antes la lista entera y corregir lo que encuentres.', 'The auditor picks the sample from the full population. What you can do is review the whole list first and fix what you find.') },
          { t: L5('Mejor no le demos ninguna lista hasta que la pida por escrito.', 'Better not give her any list until she asks in writing.'), p: 0,
            fb: L5('Poner trabas no cambia lo que hay en los registros y hace la auditoría más larga y tensa. Colaborar no es lo mismo que exponerse sin preparar.', 'Putting up obstacles does not change what is in the records and makes the audit longer and tenser. Cooperating is not the same as being unprepared.') }
        ] },
      { id: 'u6', tipo: 'casillas', de: L5('Preparar a los entrevistados', 'Briefing the interviewees'), hora: '16:00', crit: ['27001-7.3'],
        enun: L5('Sara (Marketing) y Javier (Sistemas) tienen entrevista con la auditora. Marca los consejos que les darías.', 'Sara (Marketing) and Javier (IT) have an interview with the auditor. Tick the advice you would give them.'),
        items: [
          { id: 'real', t: L5('Explica lo que haces de verdad y enseña dónde queda registrado', 'Explain what you really do and show where it is recorded'), ok: true },
          { id: 'nose', t: L5('Si no sabes algo, dilo y di a quién se le puede preguntar', 'If you do not know something, say so and say who can be asked'), ok: true },
          { id: 'pregunta', t: L5('Contesta a lo que te pregunten, sin adornar', 'Answer what you are asked, without embellishing'), ok: true },
          { id: 'inventa', t: L5('Si no sabes, inventa una respuesta razonable', 'If you do not know, make up a reasonable answer'), ok: false },
          { id: 'auto', t: L5('Di que todo está automatizado, aunque no lo esté', 'Say everything is automated, even if it is not'), ok: false },
          { id: 'pantalla', t: L5('No dejes que vea tu pantalla ni tus registros', 'Do not let her see your screen or your records'), ok: false }
        ],
        malTxt: L5('Este consejo te jugaría en contra.', 'This advice would backfire.'),
        fb: L5('La auditora no busca a quien pillar: comprueba que lo que dice el sistema se hace de verdad. Decir «no lo sé, pregúntale a…» es una respuesta válida; inventar o esconder registros convierte un detalle en un problema.', 'The auditor is not trying to catch anyone out: she checks that what the system says is really done. Saying «I do not know, ask…» is a valid answer; making things up or hiding records turns a detail into a problem.') }
    ] },
  { id: 'mie2', dia: L5('Miércoles', 'Wednesday'), titulo: L5('Llega la auditora', 'The auditor arrives'), hora: '09:30',
    intro: L5('Reunión de apertura a las 09:30: Marta Gil presenta el plan, el alcance y cómo va a trabajar. Después empiezan las preguntas, y algunas te tocan a ti.', 'Opening meeting at 09:30: Marta Gil presents the plan, the scope and how she will work. Then the questions start, and some are for you.'),
    tareas: [
      { id: 'u7', tipo: 'correo', de: L5('Marta Gil · Auditora jefe', 'Marta Gil · Lead auditor'), hora: '11:00', crit: ['27001-8.13', '27001-5.23'],
        enun: L5('«¿Cómo sabéis que podríais recuperar los datos de NubeCRM si se perdieran?»', '«How do you know you could recover the NubeCRM data if it were lost?»'),
        op: [
          { t: L5('NubeCRM tiene ISO/IEC 27001, así que lo garantizan ellos.', 'NubeCRM is ISO/IEC 27001 certified, so they guarantee it.'), p: 0,
            fb: L5('Su certificado cubre su centro de datos, no vuestra aplicación ni vuestros datos (lo viste en la evaluación del proveedor). Y en la nube la responsabilidad es compartida: comprobar que se puede restaurar os toca a vosotros.', 'Their certificate covers their data centre, not your application or data (you saw it in the supplier assessment). And in the cloud responsibility is shared: checking that restore works is your job.') },
          { t: L5('Le enseño el informe de la prueba de restauración de marzo y el procedimiento de copias, y le digo lo que falta: el procedimiento no fija cada cuánto se prueba.', 'I show her the March restore test report and the backup procedure, and tell her what is missing: the procedure does not set how often it is tested.'), p: 2,
            fb: L5('Evidencia concreta y con fecha, y además señalas tú la debilidad. Reconocer una mejora pendiente da credibilidad a todo lo demás.', 'Specific, dated evidence, and you point out the weakness yourself. Admitting a pending improvement makes everything else credible.') },
          { t: L5('Nunca hemos perdido datos.', 'We have never lost data.'), p: 0,
            fb: L5('Que no haya pasado no demuestra que se pueda recuperar. Una copia que nunca se ha restaurado es una esperanza, no un control.', 'It not having happened does not prove you can recover. A backup that was never restored is a hope, not a control.') }
        ] },
      { id: 'u8', tipo: 'correo', de: L5('Marta Gil · Auditora jefe', 'Marta Gil · Lead auditor'), hora: '13:30', crit: ['27001-5.26'],
        enun: L5('«He visto en el registro de brechas lo de TranscribeYa. ¿Qué pasó?»', '«I saw TranscribeYa in the breach register. What happened?»'),
        op: [
          { t: L5('Fue un tema menor de Marketing; ya está olvidado.', 'It was a minor Marketing issue; it is behind us.'), p: 0,
            fb: L5('Quitarle importancia a una brecha con datos de 230 clientes hace pensar que no se ha aprendido nada. Y culpar a un área no es un análisis de causa.', 'Playing down a breach with data on 230 customers suggests nothing was learned. And blaming a department is not a root cause analysis.') },
          { t: L5('Le cuento qué pasó, cómo se contuvo, la decisión sobre la notificación y qué hemos cambiado (bloquear extensiones no aprobadas, revisar el inventario de IA), y le enseño los registros.', 'I tell her what happened, how it was contained, the notification decision and what we changed (blocking unapproved extensions, reviewing the AI inventory), and show her the records.'), p: 2,
            fb: L5('Un incidente bien gestionado es una buena evidencia: demuestra que la respuesta a incidentes funciona y que el sistema aprende.', 'A well-handled incident is good evidence: it shows incident response works and the system learns.') },
          { t: L5('Le pido que no lo incluya en el informe porque pasó antes de la auditoría.', 'I ask her not to include it in the report because it happened before the audit.'), p: 0,
            fb: L5('Está dentro del periodo auditado y la auditora decide qué incluye. Pedirlo suena a ocultar.', 'It is within the audited period and the auditor decides what to include. Asking sounds like hiding.') }
        ] }
    ] },
  { id: 'jue2', dia: L5('Jueves', 'Thursday'), titulo: L5('Los hallazgos', 'The findings'), hora: '17:00',
    intro: L5('Reunión de cierre a las 17:00. Marta Gil lee sus hallazgos; antes de que diga cómo los clasifica, Elena te pregunta qué opinas.', 'Closing meeting at 17:00. Marta Gil reads out her findings; before she says how she grades them, Elena asks what you think.'),
    tareas: [
      { id: 'u9', tipo: 'tabla', de: L5('Clasificar los hallazgos', 'Grading the findings'), crit: ['27001-10.2', '27001-9.3'],
        enun: L5('Clasifica cada hallazgo de la auditora.', 'Grade each of the auditor\'s findings.'),
        col: L5('Hallazgo', 'Finding'),
        opciones: [['mayor', L5('No conformidad mayor', 'Major nonconformity')], ['menor', L5('No conformidad menor', 'Minor nonconformity')], ['obs', L5('Observación', 'Observation')]],
        filas: [
          { id: 'direccion', t: L5('La revisión por la dirección no se ha hecho nunca', 'The management review has never been held'), ok: 'mayor' },
          { id: 'bajas', t: L5('Una de las 25 bajas revisadas conservó su acceso a NubeCRM durante dos semanas', 'One of the 25 leavers sampled kept NubeCRM access for two weeks'), ok: 'menor' },
          { id: 'mfa', t: L5('Dos de los seis administradores de NubeCRM no tienen MFA', 'Two of the six NubeCRM administrators have no MFA'), ok: 'menor' },
          { id: 'formacion', t: L5('Tres de las 45 personas que entraron este año no han hecho la formación de concienciación', 'Three of the 45 people who joined this year have not done the awareness training'), ok: 'menor' },
          { id: 'indicadores', t: L5('El informe del comité de seguridad podría incluir indicadores de tendencia', 'The security committee report could include trend indicators'), ok: 'obs' },
          { id: 'restauracion', t: L5('El procedimiento de copias no dice cada cuánto probar la restauración, aunque se probó en marzo', 'The backup procedure does not say how often to test restores, although one was tested in March'), ok: 'obs' }
        ],
        fb: L5('Mayor: un requisito que no se cumple en absoluto o un fallo que pone en duda todo el sistema (nunca ha habido revisión por la dirección). Menor: el requisito existe y funciona, pero falla en casos concretos. Observación: se cumple, pero se puede mejorar o hay un riesgo de que deje de cumplirse.', 'Major: a requirement not met at all or a failure that calls the whole system into question (there has never been a management review). Minor: the requirement exists and works but fails in specific cases. Observation: it is met but could be improved, or there is a risk it stops being met.') },
      { id: 'u10', tipo: 'correo', de: L5('Director general', 'Managing director'), hora: '18:10', crit: ['27001-10.2', '27001-9.3'],
        enun: L5('«¿Una no conformidad mayor? ¿Nos hemos quedado sin certificado?»', '«A major nonconformity? Have we lost the certificate?»'),
        op: [
          { t: L5('No se preocupe: es una formalidad y no cambia nada.', 'Do not worry: it is a formality and changes nothing.'), p: 0,
            fb: L5('No es una formalidad: mientras siga abierta, la entidad no recomienda el certificado. Quitarle importancia hace que nadie le dedique tiempo.', 'It is not a formality: while it is open, the body will not recommend the certificate. Playing it down means nobody spends time on it.') },
          { t: L5('Todavía no, pero mientras siga abierta no nos recomiendan para el certificado. Hay que presentar un plan con la causa y las acciones, y demostrar que está resuelta en el plazo que fije la entidad (a menudo unos 90 días). Propongo hacer la revisión por la dirección este mes, con usted.', 'Not yet, but while it is open they will not recommend us for the certificate. We must present a plan with the cause and actions, and show it is resolved within the deadline the body sets (often around 90 days). I propose holding the management review this month, with you.'), p: 2,
            fb: L5('Qué significa, qué hay que hacer, para cuándo y qué necesitas de él. La revisión por la dirección no la puede hacer nadie más.', 'What it means, what must be done, by when and what you need from him. Nobody else can hold the management review.') },
          { t: L5('Sí: lo hemos perdido y hay que esperar un año para volver a intentarlo.', 'Yes: we have lost it and must wait a year to try again.'), p: 0,
            fb: L5('No es así: una no conformidad mayor se cierra con un plan y evidencias. Alarmar sin motivo también es comunicar mal.', 'That is not how it works: a major nonconformity is closed with a plan and evidence. Raising a false alarm is also poor communication.') }
        ] }
    ] },
  { id: 'vie2', dia: L5('Viernes', 'Friday'), titulo: L5('El plan de acción', 'The action plan'), hora: '09:00',
    intro: L5('Certifica Norte espera el plan de acciones correctivas. Toca separar la corrección de la acción correctiva y escribir el plan de la no conformidad mayor.', 'Certifica Norte is waiting for the corrective action plan. Time to tell correction apart from corrective action and write the plan for the major nonconformity.'),
    tareas: [
      { id: 'u11', tipo: 'casillas', de: L5('Acción correctiva · MFA', 'Corrective action · MFA'), hora: '10:00', crit: ['27001-10.2', '27001-8.5'],
        enun: L5('No conformidad menor: dos administradores de NubeCRM sin MFA. Marca lo que forma parte de una buena acción correctiva.', 'Minor nonconformity: two NubeCRM administrators without MFA. Tick what belongs in a good corrective action.'),
        items: [
          { id: 'corregir', t: L5('Activar hoy el MFA a los dos administradores (la corrección)', 'Turn MFA on for both administrators today (the correction)'), ok: true },
          { id: 'causa', t: L5('Buscar la causa: el alta de administradores no exige MFA', 'Find the cause: creating an administrator does not require MFA'), ok: true },
          { id: 'proc', t: L5('Cambiar el procedimiento de altas para que el MFA sea obligatorio desde el primer día', 'Change the joiner procedure so MFA is mandatory from day one'), ok: true },
          { id: 'eficacia', t: L5('Comprobar dentro de un mes que todos los administradores lo tienen y guardar la evidencia', 'Check in a month that every administrator has it and keep the evidence'), ok: true },
          { id: 'culpa', t: L5('Abrir un expediente a Javier', 'Open a disciplinary file on Javier'), ok: false },
          { id: 'cerrar', t: L5('Dar la no conformidad por cerrada en cuanto se active el MFA', 'Close the nonconformity as soon as MFA is turned on'), ok: false },
          { id: 'quitar', t: L5('Pedir a la auditora que lo quite del informe a cambio de corregirlo hoy', 'Ask the auditor to remove it from the report in exchange for fixing it today'), ok: false }
        ],
        malTxt: L5('Esto no forma parte de una acción correctiva.', 'This is not part of a corrective action.'),
        fb: L5('La corrección apaga el fuego (activar el MFA); la acción correctiva evita que vuelva (causa, cambio del procedimiento y comprobación de que funciona). Buscar culpables no es buscar la causa, y cerrar sin comprobar la eficacia no cumple la cláusula 10.2.', 'The correction puts out the fire (turning MFA on); the corrective action stops it happening again (cause, procedure change and checking it works). Finding someone to blame is not finding the cause, and closing without checking effectiveness does not meet clause 10.2.') },
      { id: 'u12', tipo: 'texto', de: L5('Plan para la no conformidad mayor', 'Plan for the major nonconformity'), hora: '12:00', crit: ['27001-10.2', '27001-9.3'],
        enun: L5('Escribe la acción correctiva de la no conformidad mayor (nunca se ha hecho la revisión por la dirección): la causa, quién es responsable, para cuándo y cómo se comprobará que funciona.', 'Write the corrective action for the major nonconformity (the management review has never been held): the cause, who is responsible, by when and how you will check it works.'),
        min: 150,
        rubrica: [
          { id: 'causa', t: L5('Explica la causa', 'Explains the cause'), rx: 'causa|cause|porque|motivo|debido a|because|due to|reason' },
          { id: 'responsable', t: L5('Nombra a una persona responsable', 'Names a responsible person'), rx: 'responsable|responsible|accountable|owner|elena|director general|managing director|\\bjavier\\b' },
          { id: 'plazo', t: L5('Pone un plazo', 'Sets a deadline'), rx: '\\b\\d{1,2}[/-]\\d{1,2}\\b|antes del?\\b|plazo|este mes|fin de mes|\\d+ ?(dias|semanas|meses)|\\b(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre)\\b|deadline|\\bby \\w|this month|end of month|\\d+ ?(days|weeks|months)|\\b(january|february|march|april|june|july|august|september|october|november|december)\\b' },
          { id: 'eficacia', t: L5('Dice cómo se comprobará que funciona', 'Says how it will be checked'), rx: 'comprob|verific|eficacia|evidencia|\\bacta|indicador|check|verif|effective|evidence|minutes' }
        ],
        modelo: L5('Causa: la revisión por la dirección no estaba en el calendario de nadie y el procedimiento no decía quién la convoca. Acción: Elena Prieto, como responsable, la convoca con el director general antes del 20 de diciembre, con todos los temas que pide la norma, y se fija una revisión cada seis meses en el calendario del comité. Comprobación: en enero revisaremos el acta firmada y que la siguiente ya está programada.',
          'Cause: the management review was in nobody\'s calendar and the procedure did not say who calls it. Action: Elena Prieto, as the responsible person, will hold it with the managing director by 20 December, covering every topic the standard asks for, and a review every six months goes into the committee calendar. Check: in January we will review the signed minutes and confirm the next one is scheduled.'),
        fb: L5('Una acción correctiva que la entidad acepta dice por qué pasó (no solo qué), quién se encarga, para cuándo y cómo sabréis que ha funcionado. Sin la causa, el problema vuelve; sin la comprobación, la no conformidad no se puede cerrar.', 'A corrective action the body accepts says why it happened (not just what), who owns it, by when and how you will know it worked. Without the cause, the problem returns; without the check, the nonconformity cannot be closed.') }
    ] }
];
if (typeof module !== 'undefined') module.exports = { SEMANA2 }; else Object.assign(globalThis, { SEMANA2 });
