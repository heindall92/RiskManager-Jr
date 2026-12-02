/* «Tu primera semana» en Bruma Viajes: cinco días de trabajo real de un analista junior de riesgos y GRC.
   Cada tarea vale hasta 2 puntos y explica por qué. Todo es ficticio. Tipos de tarea:
   correo (una opción) · ordenar (prioridad) · casillas (marcar lo correcto, con «max» opcional) · tabla (una decisión por fila) · texto (rúbrica) */
const L3 = (es, en) => ({ es, en });
const SEMANA = [
  { id: 'lun', dia: L3('Lunes', 'Monday'), titulo: L3('Llegas', 'You arrive'), hora: '09:00',
    intro: L3('Primer día como analista de riesgos y cumplimiento en Bruma Viajes. Elena Prieto, responsable de seguridad, te da la bienvenida y te deja la bandeja con lo que hay pendiente.', 'First day as risk and compliance analyst at Bruma Viajes. Elena Prieto, head of security, welcomes you and leaves you the inbox with what is pending.'),
    tareas: [
      { id: 't1', crit: ['RGPD-33', '27001-5.26'], tipo: 'ordenar', de: L3('Tu bandeja a las 09:00', 'Your inbox at 09:00'),
        enun: L3('Ordena estos cinco asuntos por prioridad: el primero es lo que atiendes ahora mismo.', 'Order these five items by priority: the first is what you deal with right now.'),
        items: [
          { id: 'formacion', c: L3('Formación', 'Training'), t: L3('RR. HH.: recordatorio de la formación anual obligatoria (vence en un mes)', 'HR: reminder of the mandatory yearly training (due in a month)') },
          { id: 'auditoria', c: L3('Auditoría ISO/IEC 27001', 'ISO/IEC 27001 audit'), t: L3('Auditoría externa de ISO/IEC 27001 dentro de tres semanas: piden la lista de evidencias', 'External ISO/IEC 27001 audit in three weeks: they ask for the evidence list') },
          { id: 'incidente', c: L3('Incidente de Brisa', 'Brisa incident'), t: L3('Sistemas: «Brisa ha enviado 40 correos a una dirección externa esta noche»', 'IT: «Brisa sent 40 emails to an external address last night»') },
          { id: 'contrato', c: L3('Contrato de NubeCRM', 'NubeCRM contract'), t: L3('NubeCRM: renovación del contrato, piden la firma antes de fin de mes', 'NubeCRM: contract renewal, signature requested before month end') },
          { id: 'marketing', c: L3('IA de Marketing', 'Marketing AI'), t: L3('Marketing quiere usar ChatGPT con la base de clientes para una campaña del viernes', 'Marketing wants to use ChatGPT with the customer base for a Friday campaign') }
        ],
        correcto: ['incidente', 'marketing', 'auditoria', 'contrato', 'formacion'],
        fb: L3('Primero el posible incidente: puede haber datos personales saliendo ahora mismo y el reloj de las 72 horas del RGPD empieza cuando lo sabéis. Después lo que vence antes y trae datos de clientes (Marketing, el viernes), luego la auditoría y el contrato, y al final la formación, que tiene un mes.', 'First the possible incident: personal data may be leaving right now and the GDPR 72-hour clock starts when you become aware. Then what is due soonest and involves customer data (Marketing, on Friday), then the audit and the contract, and last the training, which has a month.') },
      { id: 't2', crit: ['27001-5.26', 'RGPD-33'], tipo: 'correo', de: L3('Javier Ortiz · Sistemas', 'Javier Ortiz · IT'), hora: '09:12',
        enun: L3('«Brisa ha mandado 40 correos a reservas@bruma-promo.test esta noche, con nombres y localizadores. ¿Lo apago?»', '«Brisa sent 40 emails to reservas@bruma-promo.test last night, with names and booking codes. Shall I turn it off?»'),
        op: [
          { t: L3('Sí: apágalo ya, no borres nada (registros y correos enviados) y avisamos ahora al DPD y a Elena.', 'Yes: turn it off now, delete nothing (logs and sent emails) and we tell the DPO and Elena now.'), p: 2,
            fb: L3('Contener, preservar las evidencias y avisar a quien decide. El DPD tiene que valorar si es una brecha notificable.', 'Contain, preserve evidence and tell those who decide. The DPO must assess whether it is a notifiable breach.') },
          { t: L3('Déjalo encendido: primero quiero entender yo qué ha pasado antes de avisar a nadie.', 'Leave it on: first I want to understand what happened before telling anyone.'), p: 0,
            fb: L3('Mientras investigas, los datos siguen saliendo y el plazo corre. Investigar no sustituye a contener ni a avisar.', 'While you investigate, data keeps leaving and the deadline runs. Investigating does not replace containing or reporting.') },
          { t: L3('Apágalo y borra los correos enviados para que no queden datos por ahí.', 'Turn it off and delete the sent emails so no data is left around.'), p: 0,
            fb: L3('Borrar destruye la evidencia que necesitas para saber el alcance y para demostrar qué hicisteis.', 'Deleting destroys the evidence you need to know the scope and to show what you did.') }
        ] },
      { id: 't3', crit: ['27001-5.15', '27001-5.18'], tipo: 'correo', de: L3('Elena Prieto · Responsable de seguridad', 'Elena Prieto · Head of security'), hora: '11:30',
        enun: L3('«Te damos la bienvenida. ¿Qué accesos necesitas para empezar esta semana?»', '«Welcome. What access do you need to start this week?»'),
        op: [
          { t: L3('Administración en todo, por si acaso, y ya iré viendo.', 'Admin on everything, just in case, and I will see.'), p: 0,
            fb: L3('Pedir más de lo que necesitas es justo lo que vas a auditar en otros. Mínimo privilegio también para ti.', 'Asking for more than you need is exactly what you will audit in others. Least privilege applies to you too.') },
          { t: L3('Solo lectura en NubeCRM, el registro de riesgos, el inventario de IA y los contratos con proveedores.', 'Read-only on NubeCRM, the risk register, the AI inventory and supplier contracts.'), p: 2,
            fb: L3('Lo justo para revisar sin poder cambiar nada: así tu trabajo es independiente y no creas otro riesgo.', 'Just enough to review without changing anything: your work stays independent and you create no new risk.') },
          { t: L3('Nada: me apaño con lo que me cuente la gente.', 'Nothing: I will manage with what people tell me.'), p: 0,
            fb: L3('Sin acceso a los datos no puedes comprobar nada: dependerías de lo que te digan, y eso no es evidencia.', 'Without access to the data you cannot check anything: you would depend on what people tell you, and that is not evidence.') }
        ] }
    ] },
  { id: 'mar', dia: L3('Martes', 'Tuesday'), titulo: L3('Peticiones', 'Requests'), hora: '09:00',
    intro: L3('El incidente de Brisa está contenido y el DPD lo está valorando. Hoy llegan las peticiones del día a día: IA nueva, proveedores y alguien que dice que «ya está corregido».', 'The Brisa incident is contained and the DPO is assessing it. Today the everyday requests arrive: new AI, suppliers and someone saying «it is already fixed».'),
    tareas: [
      { id: 't4', crit: ['RGPD-28', 'RGPD-32', '42001-A9'], tipo: 'correo', de: L3('Sara Molina · Marketing', 'Sara Molina · Marketing'), hora: '09:40',
        enun: L3('«Queremos pegar la lista de clientes en ChatGPT para personalizar los correos de la campaña del viernes. ¿Me dices que sí hoy?»', '«We want to paste the customer list into ChatGPT to personalise Friday\'s campaign emails. Can you say yes today?»'),
        op: [
          { t: L3('No: la IA está prohibida en Bruma.', 'No: AI is banned at Bruma.'), p: 0,
            fb: L3('Un «no» sin alternativa empuja a usarla a escondidas (IA no aprobada). Además, no es verdad: la política permite herramientas aprobadas.', 'A «no» without an alternative pushes people to use it in secret (unapproved AI). Also, it is not true: the policy allows approved tools.') },
          { t: L3('Sí, con condiciones: una herramienta aprobada con contrato de encargado, sin datos que identifiquen a nadie y tras una evaluación rápida. Te confirmo las condiciones el jueves.', 'Yes, with conditions: an approved tool with a processor contract, no data identifying anyone, after a quick assessment. I will confirm the conditions on Thursday.'), p: 2,
            fb: L3('Habilitas el negocio con el riesgo controlado y te comprometes a una fecha. Así se gana la confianza de las áreas.', 'You enable the business with the risk under control and commit to a date. That is how you earn the departments\' trust.') },
          { t: L3('Sí, adelante: es para una campaña.', 'Yes, go ahead: it is for a campaign.'), p: 0,
            fb: L3('Datos personales de clientes en una herramienta sin contrato ni evaluación: es una brecha esperando a ocurrir (RGPD arts. 28 y 32).', 'Customer personal data in a tool with no contract or assessment: a breach waiting to happen (GDPR Arts. 28 and 32).') }
        ] },
      { id: 't5', crit: ['27001-5.19', '27001-5.23', 'RGPD-28', '27001-8.5'], tipo: 'casillas', de: L3('Evaluación de proveedor · NubeCRM', 'Supplier assessment · NubeCRM'), hora: '11:00',
        enun: L3('Respuestas de NubeCRM al cuestionario de seguridad: «Datos alojados en la UE (Fráncfort). ISO/IEC 27001 vigente con alcance “centro de datos”. Lista de subencargados disponible bajo petición. Notificación de brechas “en un plazo razonable”. MFA disponible, desactivado por defecto. Copias diarias. El contrato no tiene cláusulas de encargado del tratamiento.» Marca las carencias reales.', 'NubeCRM answers to the security questionnaire: «Data hosted in the EU (Frankfurt). ISO/IEC 27001 in force with scope “data centre”. Subprocessor list available on request. Breach notification “within a reasonable time”. MFA available, off by default. Daily backups. The contract has no processor clauses.» Tick the real gaps.'),
        items: [
          { id: 'plazo', t: L3('El plazo de aviso de brechas no está definido, y vosotros tenéis 72 horas', 'The breach notice deadline is undefined, and you have 72 hours'), ok: true },
          { id: 'art28', t: L3('Falta el contrato de encargado del tratamiento (RGPD art. 28)', 'The processor contract is missing (GDPR Art. 28)'), ok: true },
          { id: 'alcance', t: L3('La certificación solo cubre el centro de datos, no la aplicación que usáis', 'The certification only covers the data centre, not the application you use'), ok: true },
          { id: 'subenc', t: L3('No hay lista pública de subencargados ni aviso de cambios', 'There is no public subprocessor list or change notice'), ok: true },
          { id: 'mfa', t: L3('El MFA viene desactivado: activarlo es responsabilidad de Bruma', 'MFA comes off: turning it on is Bruma\'s responsibility'), ok: true },
          { id: 'ue', t: L3('Los datos se alojan fuera de la UE', 'Data is hosted outside the EU'), ok: false },
          { id: 'copias', t: L3('No hacen copias de seguridad', 'They do not make backups'), ok: false }
        ],
        fb: L3('Cinco carencias. Fíjate en el alcance de los certificados (un certificado del centro de datos no dice nada de la aplicación) y en la responsabilidad compartida del SaaS: el proveedor ofrece MFA, pero activarlo os toca a vosotros.', 'Five gaps. Look at certificate scope (a data centre certificate says nothing about the application) and at SaaS shared responsibility: the supplier offers MFA, but turning it on is up to you.') },
      { id: 't6', crit: ['27001-8.5', '27001-7.5'], tipo: 'correo', de: L3('Javier Ortiz · Sistemas', 'Javier Ortiz · IT'), hora: '16:20',
        enun: L3('«El hallazgo de MFA en NubeCRM ya está corregido. ¿Lo cierras?»', '«The NubeCRM MFA finding is already fixed. Will you close it?»'),
        op: [
          { t: L3('Perfecto, lo cierro. Gracias.', 'Great, I will close it. Thanks.'), p: 0,
            fb: L3('Cerrar sin comprobar es fe, no auditoría. Si la auditoría externa lo revisa y no está, el problema es tuyo.', 'Closing without checking is faith, not auditing. If the external audit checks and it is not done, the problem is yours.') },
          { t: L3('Gracias. Antes de cerrarlo, pásame la lista de usuarios de hoy con su estado de MFA; lo compruebo y te confirmo.', 'Thanks. Before closing it, send me today\'s user list with MFA status; I will check and confirm.'), p: 2,
            fb: L3('Pides evidencia concreta, con fecha, y das las gracias: sin desconfianza personal, con método.', 'You ask for specific, dated evidence and say thanks: no personal distrust, just method.') },
          { t: L3('No me fío: lo dejo abierto y no le digo nada.', 'I do not trust it: I leave it open and say nothing.'), p: 0,
            fb: L3('Dejarlo abierto sin explicar por qué rompe la relación y no resuelve nada. Di qué evidencia necesitas.', 'Leaving it open without saying why breaks the relationship and solves nothing. Say what evidence you need.') }
        ] }
    ] },
  { id: 'mie', dia: L3('Miércoles', 'Wednesday'), titulo: L3('La brecha', 'The breach'), hora: '10:12',
    intro: L3('10:12. El DPD confirma otra cosa: TranscribeYa, la extensión de IA que nadie aprobó, ha subido notas de llamadas con datos de 230 clientes a un servidor fuera de la UE. Todo lo demás espera.', '10:12. The DPO confirms something else: TranscribeYa, the AI extension nobody approved, uploaded call notes with data on 230 customers to a server outside the EU. Everything else waits.'),
    tareas: [
      { id: 't7', crit: ['27001-5.26', 'RGPD-33'], tipo: 'ordenar', de: L3('Plan de respuesta', 'Response plan'),
        enun: L3('Ordena los pasos de la respuesta a la brecha.', 'Order the breach response steps.'),
        items: [
          { id: 'clientes', c: L3('Comunicar a los clientes', 'Tell customers'), t: L3('Comunicar a los clientes afectados si el riesgo para ellos es alto', 'Tell affected customers if the risk to them is high') },
          { id: 'evidencias', c: L3('Preservar evidencias', 'Preserve evidence'), t: L3('Preservar las evidencias: registros y qué datos se subieron', 'Preserve evidence: logs and which data was uploaded') },
          { id: 'lecciones', c: L3('Lecciones aprendidas', 'Lessons learned'), t: L3('Lecciones aprendidas: bloquear extensiones no aprobadas y revisar el inventario', 'Lessons learned: block unapproved extensions and review the inventory') },
          { id: 'contener', c: L3('Contener', 'Contain'), t: L3('Contener: desinstalar la extensión y revocar su acceso a NubeCRM', 'Contain: uninstall the extension and revoke its NubeCRM access') },
          { id: 'aepd', c: L3('Valorar y notificar', 'Assess and notify'), t: L3('Valorar el riesgo para las personas y decidir la notificación a la AEPD (72 horas)', 'Assess the risk to people and decide on notifying the supervisory authority (72 hours)') },
          { id: 'registro', c: L3('Registrar y avisar', 'Log and report'), t: L3('Avisar a la dirección y anotarla en el registro de brechas', 'Tell management and log it in the breach register') }
        ],
        correcto: ['contener', 'evidencias', 'registro', 'aepd', 'clientes', 'lecciones'],
        fb: L3('Contener, preservar, registrar y avisar, valorar y notificar en plazo, comunicar si hace falta y aprender. Toda brecha va al registro, se notifique o no (RGPD art. 33.5).', 'Contain, preserve, log and report, assess and notify on time, communicate if needed and learn. Every breach goes in the register, whether notified or not (GDPR Art. 33(5)).') },
      { id: 't8', crit: ['RGPD-33'], tipo: 'correo', de: L3('Director general', 'Managing director'), hora: '12:05',
        enun: L3('«¿De verdad hace falta contarlo? Son solo notas de llamadas.»', '«Do we really need to report this? They are just call notes.»'),
        op: [
          { t: L3('Si nadie se ha enterado, mejor no decir nada.', 'If nobody has noticed, better say nothing.'), p: 0,
            fb: L3('No notificar una brecha que lo requiere es un incumplimiento en sí mismo, además del daño a los clientes.', 'Not notifying a breach that requires it is a breach of the law in itself, on top of the harm to customers.') },
          { t: L3('Las notas tienen nombres, teléfonos y viajes de 230 clientes. Si hay riesgo para ellos, hay que notificar a la autoridad en 72 horas desde hoy a las 10:12. Lo decide la empresa con el DPD; yo recomiendo notificar y dejarlo documentado.', 'The notes hold names, phone numbers and trips of 230 customers. If there is a risk to them, the authority must be notified within 72 hours from today at 10:12. The company decides with the DPO; I recommend notifying and documenting it.'), p: 2,
            fb: L3('Datos concretos, plazo concreto, quién decide y tu recomendación. Así se habla con la dirección.', 'Specific data, specific deadline, who decides and your recommendation. That is how you talk to management.') },
          { t: L3('Hay que publicarlo hoy en la web y en redes.', 'We must publish it today on the website and social media.'), p: 0,
            fb: L3('La comunicación pública no es el primer paso ni lo decides tú. Primero la valoración, la autoridad y, si el riesgo es alto, los afectados.', 'Public communication is not the first step and it is not your call. First the assessment, the authority and, if the risk is high, those affected.') }
        ] },
      { id: 't9', crit: ['RGPD-33', '27001-5.26'], tipo: 'texto', de: L3('Registro de brechas', 'Breach register'), hora: '13:00',
        enun: L3('Escribe la entrada del registro de brechas: cuándo lo supisteis, qué datos y cuántas personas, y qué medida de contención se ha tomado.', 'Write the breach register entry: when you became aware, which data and how many people, and what containment measure was taken.'),
        min: 80,
        rubrica: [
          { id: 'cuando', t: L3('Cuándo lo supisteis (fecha u hora)', 'When you became aware (date or time)'), rx: '10[:.]12|\\b\\d{1,2}[/-]\\d{1,2}\\b|\\b\\d{1,2}:\\d{2}\\b|miercoles|wednesday|hoy|today' },
          { id: 'datos', t: L3('Qué datos y cuántas personas', 'Which data and how many people'), rx: '230' },
          { id: 'medida', t: L3('Medida de contención', 'Containment measure'), rx: 'desactiv|desinstal|revoc|bloque|retir|elimin|disabl|uninstall|revok|block|remov' }
        ],
        modelo: L3('Miércoles a las 10:12 el DPD confirmó que TranscribeYa subió notas de llamadas de 230 clientes a un servidor fuera de la UE. Se ha desinstalado la extensión y se ha revocado su acceso a NubeCRM.', 'On Wednesday at 10:12 the DPO confirmed that TranscribeYa uploaded call notes of 230 customers to a server outside the EU. The extension has been uninstalled and its NubeCRM access revoked.'),
        fb: L3('Un buen registro deja claro el momento en que lo supisteis (empieza el plazo), el alcance (datos y personas) y qué hicisteis. Es lo primero que pedirá la autoridad.', 'A good register entry makes clear when you became aware (the deadline starts), the scope (data and people) and what you did. It is the first thing the authority will ask for.') }
    ] },
  { id: 'jue', dia: L3('Jueves', 'Thursday'), titulo: L3('Revisión de accesos', 'Access review'), hora: '09:00',
    intro: L3('Toca la revisión trimestral de accesos de NubeCRM, y Marketing espera la respuesta que le prometiste.', 'Time for the quarterly NubeCRM access review, and Marketing is waiting for the answer you promised.'),
    tareas: [
      { id: 't10', crit: ['27001-5.18', '27001-8.2', '27001-8.5'], tipo: 'tabla', de: L3('Revisión trimestral de accesos', 'Quarterly access review'),
        enun: L3('Decide qué hacer con cada cuenta o aplicación.', 'Decide what to do with each account or app.'),
        opciones: [['mantener', L3('Mantener', 'Keep')], ['revisar', L3('Mantener con cambios', 'Keep with changes')], ['revocar', L3('Revocar', 'Revoke')]],
        filas: [
          { id: 'elena', t: L3('Elena Prieto · admin · MFA · activa', 'Elena Prieto · admin · MFA · active'), ok: 'mantener' },
          { id: 'javier', t: L3('Javier Ortiz · admin · sin MFA · activo', 'Javier Ortiz · admin · no MFA · active'), ok: 'revisar' },
          { id: 'reservas', t: L3('«reservas» · cuenta compartida por cuatro agentes', '«reservas» · account shared by four agents'), ok: 'revocar' },
          { id: 'sara', t: L3('Sara Molina · agente · MFA · activa', 'Sara Molina · agent · MFA · active'), ok: 'mantener' },
          { id: 'pablo', t: L3('Pablo Ruiz · agente · de baja en RR. HH. desde septiembre', 'Pablo Ruiz · agent · left the company in September'), ok: 'revocar' },
          { id: 'mario', t: L3('Mario Sanz (becario) · admin «temporal» desde junio, sin fecha de fin', 'Mario Sanz (intern) · «temporary» admin since June, no end date'), ok: 'revisar' },
          { id: 'brisa', t: L3('Aplicación Brisa · alcance crm.admin', 'Brisa app · crm.admin scope'), ok: 'revisar' },
          { id: 'transcribe', t: L3('Aplicación TranscribeYa · notas.leer y notas.escribir', 'TranscribeYa app · notas.leer and notas.escribir'), ok: 'revocar' }
        ],
        fb: L3('Se revoca lo que no debe existir (cuenta compartida, persona de baja, la extensión de la brecha). Se mantiene con cambios lo que sí hace falta pero mal configurado: MFA para Javier, fecha de fin para el becario y permisos mínimos para Brisa.', 'Revoke what should not exist (shared account, leaver, the breach extension). Keep with changes what is needed but badly configured: MFA for Javier, an end date for the intern and minimum permissions for Brisa.') },
      { id: 't11', crit: ['42001-A9', 'RGPD-28', 'RGPD-25'], tipo: 'correo', de: L3('Sara Molina · Marketing', 'Sara Molina · Marketing'), hora: '15:00',
        enun: L3('«Hoy es jueves. ¿Qué hay de lo de la IA para la campaña?»', '«It is Thursday. What about the AI for the campaign?»'),
        op: [
          { t: L3('Todavía lo estoy mirando, con lo de la brecha no he podido.', 'I am still looking into it, with the breach I could not.'), p: 0,
            fb: L3('Prometiste el jueves. Si no llegas, avisa antes y da una fecha nueva; si no, Marketing lo hará por su cuenta.', 'You promised Thursday. If you cannot make it, warn beforehand and give a new date; otherwise Marketing will do it on its own.') },
          { t: L3('Aquí tienes las condiciones por escrito: herramienta aprobada con contrato de encargado, datos seudonimizados, nada de categorías especiales, revisión en tres meses. Lo añado al inventario de IA.', 'Here are the conditions in writing: approved tool with a processor contract, pseudonymised data, no special categories, review in three months. I am adding it to the AI inventory.'), p: 2,
            fb: L3('Cumples el plazo, dejas las condiciones por escrito y el uso queda en el inventario. Así se evita el próximo TranscribeYa.', 'You meet the deadline, put the conditions in writing and the use goes in the inventory. That is how you avoid the next TranscribeYa.') },
          { t: L3('Usa la versión gratuita, pero no se lo digas a nadie.', 'Use the free version, but do not tell anyone.'), p: 0,
            fb: L3('Acabas de autorizar IA no aprobada, justo el día después de una brecha causada por IA no aprobada.', 'You just authorised unapproved AI, the day after a breach caused by unapproved AI.') }
        ] }
    ] },
  { id: 'vie', dia: L3('Viernes', 'Friday'), titulo: L3('Informe a la dirección', 'Report to management'), hora: '09:00',
    intro: L3('La dirección se reúne a las 12:00 y Elena te pide una página: lo importante de la semana y qué tienen que decidir.', 'Management meets at 12:00 and Elena asks you for one page: what mattered this week and what they must decide.'),
    tareas: [
      { id: 't12', crit: ['RGPD-33', 'LLM01', '27001-5.18'], tipo: 'casillas', max: 3, de: L3('Los tres riesgos del informe', 'The three risks for the report'),
        enun: L3('Elige los tres riesgos que van en el informe. Solo caben tres.', 'Choose the three risks for the report. Only three fit.'),
        items: [
          { id: 'brecha', t: L3('La brecha de TranscribeYa y la decisión de notificar', 'The TranscribeYa breach and the notification decision'), ok: true },
          { id: 'formacion', c: L3('Formación', 'Training'), t: L3('La formación anual va con retraso', 'The yearly training is behind schedule'), ok: false },
          { id: 'brisa', t: L3('Brisa envió datos de clientes fuera por una inyección de instrucciones', 'Brisa sent customer data out through prompt injection'), ok: true },
          { id: 'tickets', t: L3('Hay 40 tickets de soporte abiertos', 'There are 40 open support tickets'), ok: false },
          { id: 'accesos', t: L3('Cuentas compartidas y administradores sin MFA en NubeCRM', 'Shared accounts and admins without MFA in NubeCRM'), ok: true },
          { id: 'logo', t: L3('El portal interno tiene el logotipo antiguo', 'The intranet has the old logo'), ok: false }
        ],
        fb: L3('La dirección necesita lo que puede costar dinero, clientes o una sanción esta semana: la brecha, la fuga de Brisa y los accesos. Lo demás va a la lista de seguimiento.', 'Management needs what could cost money, customers or a fine this week: the breach, the Brisa leak and access. The rest goes to the follow-up list.') },
      { id: 't13', crit: ['NIST-GOV'], tipo: 'texto', de: L3('Resumen ejecutivo', 'Executive summary'), hora: '11:00',
        enun: L3('Escribe el resumen para la dirección: el riesgo principal, qué decisión les pides y para cuándo.', 'Write the summary for management: the main risk, what decision you ask for and by when.'),
        min: 150,
        rubrica: [
          { id: 'riesgo', t: L3('Nombra el riesgo principal', 'Names the main risk'), rx: 'riesgo|brecha|fuga|risk|breach|leak' },
          { id: 'decision', t: L3('Pide una decisión concreta', 'Asks for a specific decision'), rx: 'decid|aprob|autoriz|solicit|pedimos|necesitamos|decision|approv|authori[sz]|request|we need' },
          { id: 'plazo', t: L3('Pone un plazo', 'Sets a deadline'), rx: 'plazo|antes del|hoy|lunes|martes|semana|\\d+ ?(horas|dias|días)|deadline|by |today|monday|week|\\d+ ?(hours|days)' }
        ],
        modelo: L3('El riesgo principal es la brecha de TranscribeYa con datos de 230 clientes. Pedimos que la dirección decida hoy la notificación a la autoridad y apruebe bloquear las extensiones no aprobadas antes del lunes.', 'The main risk is the TranscribeYa breach affecting 230 customers. We need management to decide today whether to notify the authority and to approve blocking unapproved extensions this week.'),
        fb: L3('Un resumen ejecutivo responde a tres preguntas: qué pasa, qué tenéis que decidir y para cuándo. Lo técnico va en el anexo.', 'An executive summary answers three questions: what is happening, what you must decide and by when. The technical detail goes in the annex.') }
    ] }
];
if (typeof module !== 'undefined') module.exports = { SEMANA }; else Object.assign(globalThis, { SEMANA });
