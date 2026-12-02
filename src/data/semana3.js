/* «Tu tercera semana» en Bruma Viajes: preparar la empresa para el Reglamento de IA (RIA).
   Fechas comprobadas en EUR-Lex y en el BOE el 24-11-2026: prácticas prohibidas y alfabetización desde el 2-2-2025
   (art. 4 en la redacción del Reglamento (UE) 2026/1744), transparencia del art. 50 desde el 2-8-2026 y alto riesgo
   del Anexo III desde el 2-12-2027. Del RIA, que es legislación de la UE, se citan artículos; todo lo demás es ficticio. */
const L6 = (es, en) => ({ es, en });
const SEMANA3 = [
  { id: 'lun3', dia: L6('Lunes', 'Monday'), titulo: L6('El mapa', 'The map'), hora: '09:00',
    intro: L6('Un mes después de la auditoría, la dirección te encarga preparar a Bruma para el Reglamento de IA. Lo primero es saber qué IA hay, en qué grupo cae cada sistema y qué se aplica ya.', 'A month after the audit, management asks you to get Bruma ready for the AI Act. First you need to know what AI there is, which group each system falls into and what already applies.'),
    tareas: [
      { id: 'v1', tipo: 'tabla', de: L6('Clasificar los sistemas de IA', 'Classifying the AI systems'), crit: ['RIA-5', 'RIA-6', 'RIA-50', '42001-A2'],
        enun: L6('Este es el inventario de IA de Bruma, con dos propuestas nuevas. Clasifica cada sistema según el RIA.', 'This is Bruma\'s AI inventory, with two new proposals. Classify each system under the AI Act.'),
        col: L6('Sistema', 'System'),
        opciones: [['prohibido', L6('Práctica prohibida (art. 5)', 'Prohibited practice (Art. 5)')], ['alto', L6('Alto riesgo (Anexo III)', 'High risk (Annex III)')], ['transparencia', L6('Transparencia (art. 50)', 'Transparency (Art. 50)')], ['minimo', L6('Riesgo mínimo', 'Minimal risk')]],
        filas: [
          { id: 'brisa', t: L6('Brisa: chat con clientes en la web', 'Brisa: customer chat on the website'), ok: 'transparencia' },
          { id: 'cribacv', t: L6('CribaCV (propuesta de RR. HH.): ordena y descarta currículos para la campaña de verano', 'CribaCV (HR proposal): ranks and filters CVs for the summer hiring campaign'), ok: 'alto' },
          { id: 'qualicall', t: L6('QualiCall (propuesta del centro de llamadas): detecta las emociones de los agentes durante las llamadas', 'QualiCall (call centre proposal): detects agents\' emotions during calls'), ok: 'prohibido' },
          { id: 'imagenes', t: L6('Generador de imágenes de Marketing: fotos realistas de hoteles reales con «clientes» que no existen', 'Marketing image generator: realistic photos of real hotels with «customers» who do not exist'), ok: 'transparencia' },
          { id: 'tarifia', t: L6('TarifIA: precios dinámicos de los paquetes según la demanda', 'TarifIA: dynamic package prices based on demand'), ok: 'minimo' },
          { id: 'corrector', t: L6('Corrector de estilo con IA en el correo de la empresa', 'AI style checker in company email'), ok: 'minimo' }
        ],
        fb: L6('La selección de personal está en el Anexo III (empleo): alto riesgo. Reconocer emociones en el trabajo está prohibido salvo por motivos médicos o de seguridad. Un chat con clientes y las imágenes realistas generadas con IA tienen obligaciones de transparencia. Fijar precios de viajes o corregir el estilo no está en el Anexo III: riesgo mínimo, aunque sigan aplicando el RGPD y el derecho de consumo.', 'Recruitment is in Annex III (employment): high risk. Recognising emotions at work is prohibited except for medical or safety reasons. A customer chat and realistic AI-generated images have transparency obligations. Pricing trips or checking style is not in Annex III: minimal risk, although the GDPR and consumer law still apply.') },
      { id: 'v2', tipo: 'correo', de: L6('Director general', 'Managing director'), hora: '11:00', crit: ['RIA-5', 'RIA-4', 'RIA-50', 'RIA-6'],
        enun: L6('«He leído que el RIA se ha retrasado. ¿Nos afecta ya o lo dejamos para 2027?»', '«I read that the AI Act has been delayed. Does it affect us already or can we leave it for 2027?»'),
        op: [
          { t: L6('Lo dejamos para 2027: hasta entonces no se aplica nada.', 'We leave it for 2027: nothing applies until then.'), p: 0,
            fb: L6('Solo se ha retrasado el alto riesgo. Las prácticas prohibidas y la alfabetización se aplican desde febrero de 2025, y la transparencia del art. 50, desde agosto de 2026.', 'Only high risk has been delayed. Prohibited practices and literacy apply since February 2025, and Art. 50 transparency since August 2026.') },
          { t: L6('Una parte ya se aplica: las prácticas prohibidas y la alfabetización desde el 2-2-2025, y la transparencia (Brisa y las imágenes) desde el 2-8-2026. Lo que se ha retrasado es el alto riesgo del Anexo III, hasta el 2-12-2027: ahí entraría CribaCV. Propongo empezar ya por lo que se aplica.', 'Part of it already applies: prohibited practices and literacy since 2-2-2025, and transparency (Brisa and the images) since 2-8-2026. What was delayed is Annex III high risk, until 2-12-2027: that is where CribaCV would fall. I propose starting now with what applies.'), p: 2,
            fb: L6('Fechas concretas, qué afecta a cada sistema y una propuesta. El Reglamento (UE) 2026/1744 movió el alto riesgo, no el resto.', 'Specific dates, what affects each system and a proposal. Regulation (EU) 2026/1744 moved high risk, not the rest.') },
          { t: L6('Ya se aplica todo y nos pueden multar mañana por CribaCV.', 'Everything already applies and we could be fined tomorrow over CribaCV.'), p: 0,
            fb: L6('Alarmar con algo que no es cierto quita credibilidad. CribaCV ni siquiera está en uso y su régimen de alto riesgo empieza el 2-12-2027.', 'Raising alarm with something untrue costs credibility. CribaCV is not even in use and its high-risk regime starts on 2-12-2027.') }
        ] },
      { id: 'v3', tipo: 'correo', de: L6('Lucía Ramos · Centro de llamadas', 'Lucía Ramos · Call centre'), hora: '15:30', crit: ['RIA-5'],
        enun: L6('«QualiCall nos dice qué agentes se estresan o se enfadan en las llamadas. Es para mejorar la calidad. ¿Lo contratamos?»', '«QualiCall tells us which agents get stressed or angry on calls. It is to improve quality. Shall we buy it?»'),
        op: [
          { t: L6('Sí, si los agentes firman un consentimiento.', 'Yes, if the agents sign a consent form.'), p: 0,
            fb: L6('La prohibición no depende del consentimiento: en una relación laboral, además, el consentimiento difícilmente es libre.', 'The prohibition does not depend on consent; in an employment relationship, consent is hardly free anyway.') },
          { t: L6('No: reconocer emociones de las personas en el trabajo es una práctica prohibida desde febrero de 2025, salvo por motivos médicos o de seguridad. Para la calidad podemos revisar una muestra de llamadas con criterios claros y formación, sin inferir emociones.', 'No: recognising people\'s emotions at work is a prohibited practice since February 2025, except for medical or safety reasons. For quality we can review a sample of calls with clear criteria and training, without inferring emotions.'), p: 2,
            fb: L6('Dices que no con el motivo y la fecha, y das una alternativa que cubre la necesidad real: mejorar la calidad.', 'You say no with the reason and the date, and offer an alternative that covers the real need: improving quality.') },
          { t: L6('Sí, pero sin decírselo a los agentes para no condicionar el resultado.', 'Yes, but without telling the agents so as not to bias the result.'), p: 0,
            fb: L6('Ocultarlo no lo hace legal: seguiría siendo una práctica prohibida y, además, una vigilancia encubierta de la plantilla.', 'Hiding it does not make it legal: it would still be a prohibited practice and also covert monitoring of staff.') }
        ] }
    ] },
  { id: 'mar3', dia: L6('Martes', 'Tuesday'), titulo: L6('Transparencia', 'Transparency'), hora: '09:00',
    intro: L6('La transparencia del art. 50 se aplica desde agosto. Hoy revisas lo que ven los clientes: Brisa, que pronto atenderá también por teléfono, y la nueva campaña de Marketing.', 'Art. 50 transparency applies since August. Today you review what customers see: Brisa, which will soon also answer the phone, and Marketing\'s new campaign.'),
    tareas: [
      { id: 'v4', tipo: 'casillas', de: L6('Qué tiene que hacer Brisa', 'What Brisa must do'), hora: '09:30', crit: ['RIA-50'],
        enun: L6('Marca lo que Brisa tiene que cumplir para informar a los clientes de que hablan con una IA.', 'Tick what Brisa must do to inform customers they are talking to an AI.'),
        items: [
          { id: 'primero', t: L6('Decirlo de forma clara a más tardar en la primera interacción', 'Say so clearly at the latest at the first interaction'), ok: true },
          { id: 'voz', t: L6('Decirlo también cuando atienda por teléfono, con voz', 'Say so also when it answers the phone, by voice'), ok: true },
          { id: 'accesible', t: L6('Que el aviso sea accesible, también con un lector de pantalla', 'Make the notice accessible, including with a screen reader'), ok: true },
          { id: 'privacidad', t: L6('Basta con mencionarlo en la política de privacidad', 'Mentioning it in the privacy policy is enough'), ok: false },
          { id: 'pregunta', t: L6('Solo hace falta decirlo si el cliente lo pregunta', 'It only needs saying if the customer asks'), ok: false }
        ],
        malTxt: L6('Esto no basta para cumplir el art. 50.', 'This is not enough to meet Art. 50.'),
        fb: L6('El aviso tiene que llegar a la persona cuando interactúa, de forma clara y accesible, por el canal que use (chat o voz). Esconderlo en la política de privacidad o esperar a que pregunten no lo cumple.', 'The notice must reach the person when they interact, clearly and accessibly, through the channel they use (chat or voice). Hiding it in the privacy policy or waiting for them to ask does not meet it.') },
      { id: 'v5', tipo: 'correo', de: L6('Sara Molina · Marketing', 'Sara Molina · Marketing'), hora: '12:00', crit: ['RIA-50'],
        enun: L6('«Para la campaña de Lisboa hemos generado con IA fotos de “clientes” en un hotel real. Quedan perfectas. ¿Las publicamos?»', '«For the Lisbon campaign we generated AI photos of “customers” at a real hotel. They look perfect. Shall we publish them?»'),
        op: [
          { t: L6('Sí, tal cual: son solo fotos de publicidad.', 'Yes, as they are: they are just advertising photos.'), p: 0,
            fb: L6('Son imágenes realistas de un lugar real con personas que no existen: quien las ve puede creer que son auténticas. Eso es lo que el art. 50 obliga a señalar.', 'They are realistic images of a real place with people who do not exist: viewers may believe they are authentic. That is what Art. 50 requires you to flag.') },
          { t: L6('Sí, indicando de forma visible que son imágenes generadas con IA, y dejándolo registrado en el inventario de IA.', 'Yes, stating visibly that they are AI-generated images, and recording it in the AI inventory.'), p: 2,
            fb: L6('Se habilita la campaña y se cumple: el contenido realista generado con IA se señala como tal, y el uso queda inventariado.', 'The campaign goes ahead and complies: realistic AI-generated content is flagged as such, and the use is recorded.') },
          { t: L6('No: en Bruma no se usan imágenes generadas con IA.', 'No: Bruma does not use AI-generated images.'), p: 0,
            fb: L6('No hay ninguna norma que lo prohíba, y un «no» sin motivo empuja a hacerlo a escondidas. Lo que hace falta es señalarlo.', 'No rule prohibits it, and a «no» without a reason pushes people to do it in secret. What is needed is to flag it.') }
        ] },
      { id: 'v6', tipo: 'texto', de: L6('El aviso de Brisa', 'Brisa\'s notice'), hora: '16:00', crit: ['RIA-50', '42001-A9'],
        enun: L6('Escribe el primer mensaje de Brisa: que diga que es una IA, que puede equivocarse y cómo hablar con una persona.', 'Write Brisa\'s first message: it should say it is an AI, that it can make mistakes and how to talk to a person.'),
        min: 80,
        rubrica: [
          { id: 'ia', t: L6('Dice que es una IA', 'Says it is an AI'), rx: 'inteligencia artificial|asistente virtual|\\bia\\b|artificial intelligence|virtual assistant|\\bai\\b' },
          { id: 'error', t: L6('Avisa de que puede equivocarse', 'Warns it can make mistakes'), rx: 'equivoc|error|revis|comprueb|mistake|wrong|check|review' },
          { id: 'persona', t: L6('Ofrece hablar con una persona', 'Offers a human'), rx: 'persona|humano|agente|equipo|person|human|agent|team' }
        ],
        modelo: L6('Hola, soy Brisa, el asistente virtual con inteligencia artificial de Bruma Viajes. Te ayudo con reservas y dudas, pero puedo equivocarme: revisa los datos antes de confirmar. Si prefieres hablar con una persona, escribe «agente» y te atiende nuestro equipo.',
          'Hi, I am Brisa, Bruma Viajes\' virtual assistant powered by artificial intelligence. I can help with bookings and questions, but I can make mistakes: check the details before confirming. If you would rather talk to a person, type «agent» and our team will help you.'),
        fb: L6('Un buen aviso dice qué es, qué límites tiene y cuál es la salida. Corto, en el primer mensaje y sin letra pequeña.', 'A good notice says what it is, what its limits are and what the way out is. Short, in the first message and with no small print.') }
    ] },
  { id: 'mie3', dia: L6('Miércoles', 'Wednesday'), titulo: L6('Alfabetización', 'Literacy'), hora: '09:00',
    intro: L6('RR. HH. pregunta qué formación exige el RIA. Desde el Reglamento (UE) 2026/1744, el art. 4 pide adoptar medidas para apoyar la alfabetización en IA del personal que usa estos sistemas, según su papel; no exige un nivel concreto.', 'HR asks what training the AI Act requires. Since Regulation (EU) 2026/1744, Art. 4 requires taking measures to support the AI literacy of staff who use these systems, according to their role; it does not require a specific level.'),
    tareas: [
      { id: 'v7', tipo: 'correo', de: L6('Recursos Humanos', 'Human Resources'), hora: '10:00', crit: ['RIA-4'],
        enun: L6('«¿Tenemos que pagar a toda la plantilla un certificado oficial de IA antes de fin de año?»', '«Do we have to pay for an official AI certificate for all staff before year end?»'),
        op: [
          { t: L6('Sí: sin certificado nadie puede usar herramientas de IA.', 'Yes: without a certificate nobody may use AI tools.'), p: 0,
            fb: L6('El RIA no exige ningún certificado ni un nivel concreto. Pedirlo encarece y retrasa sin aportar cumplimiento.', 'The AI Act requires no certificate or specific level. Demanding one adds cost and delay without adding compliance.') },
          { t: L6('No. Hay que adoptar medidas para que quien usa o maneja la IA sepa hacerlo según su papel: formación por perfiles, guías de uso y un registro de quién la ha recibido. No hace falta un certificado ni un nivel concreto.', 'No. We must take measures so that whoever uses or operates AI knows how to, according to their role: role-based training, usage guides and a record of who received it. No certificate or specific level is needed.'), p: 2,
            fb: L6('Así se lee el art. 4 tras el Reglamento (UE) 2026/1744: medidas proporcionadas al papel y al contexto, y evidencia de que se han tomado.', 'That is how Art. 4 reads after Regulation (EU) 2026/1744: measures proportionate to role and context, and evidence that they were taken.') },
          { t: L6('No hay que hacer nada: el Ómnibus quitó la obligación de alfabetización.', 'Nothing is needed: the Omnibus removed the literacy obligation.'), p: 0,
            fb: L6('La reformuló, no la quitó: los proveedores y responsables del despliegue siguen teniendo que adoptar medidas.', 'It reworded it, it did not remove it: providers and deployers must still take measures.') }
        ] },
      { id: 'v8', tipo: 'casillas', de: L6('Medidas de alfabetización', 'Literacy measures'), hora: '12:30', crit: ['RIA-4', '42001-A9'],
        enun: L6('Marca lo que incluirías en el plan de alfabetización en IA de Bruma.', 'Tick what you would include in Bruma\'s AI literacy plan.'),
        items: [
          { id: 'perfiles', t: L6('Contenido distinto para atención al cliente, Marketing, Sistemas y la dirección', 'Different content for customer service, Marketing, IT and management'), ok: true },
          { id: 'datos', t: L6('Qué datos no se meten nunca en herramientas de IA no aprobadas', 'Which data must never go into unapproved AI tools'), ok: true },
          { id: 'errores', t: L6('Cómo detectar un error de la IA y a quién avisar', 'How to spot an AI error and whom to tell'), ok: true },
          { id: 'registro', t: L6('Un registro de quién ha recibido cada formación y cuándo', 'A record of who received each training and when'), ok: true },
          { id: 'examen', t: L6('Un examen único con nota mínima para toda la plantilla', 'A single exam with a pass mark for all staff'), ok: false },
          { id: 'sistemas', t: L6('Solo para el equipo de Sistemas, que es quien entiende de IA', 'Only for the IT team, who understand AI'), ok: false }
        ],
        malTxt: L6('No es proporcionado ni cubre a quien usa la IA.', 'It is not proportionate and does not cover those who use AI.'),
        fb: L6('Medidas según el papel de cada persona, con lo práctico (qué datos, qué errores, a quién avisar) y con evidencia de que se han dado. Un examen igual para todos no se adapta al contexto, y formar solo a Sistemas deja fuera a quien más usa la IA.', 'Measures according to each person\'s role, with the practical parts (which data, which errors, whom to tell) and evidence they were delivered. The same exam for everyone ignores context, and training only IT leaves out those who use AI most.') }
    ] },
  { id: 'jue3', dia: L6('Jueves', 'Thursday'), titulo: L6('Alto riesgo en 2027', 'High risk in 2027'), hora: '09:00',
    intro: L6('RR. HH. quiere usar CribaCV en la campaña de verano de 2028. Es alto riesgo y su régimen se aplica desde el 2-12-2027. El proveedor es otra empresa; Bruma sería responsable del despliegue.', 'HR wants to use CribaCV in the summer 2028 hiring campaign. It is high risk and its regime applies from 2-12-2027. The provider is another company; Bruma would be the deployer.'),
    tareas: [
      { id: 'v9', tipo: 'casillas', de: L6('Lo que le toca a Bruma', 'What falls to Bruma'), hora: '10:00', crit: ['RIA-26', 'RIA-27', 'RGPD-35'],
        enun: L6('Marca las obligaciones de Bruma como responsable del despliegue de CribaCV.', 'Tick Bruma\'s obligations as deployer of CribaCV.'),
        items: [
          { id: 'instrucciones', t: L6('Usarlo según las instrucciones de uso del proveedor', 'Use it according to the provider\'s instructions for use'), ok: true },
          { id: 'supervision', t: L6('Supervisión humana por personas con formación y autoridad para corregirlo', 'Human oversight by people with training and authority to override it'), ok: true },
          { id: 'registros', t: L6('Conservar los registros que genera el sistema, al menos seis meses', 'Keep the logs the system generates, for at least six months'), ok: true },
          { id: 'candidatos', t: L6('Informar a los candidatos de que se usa un sistema de IA de alto riesgo en la selección', 'Inform candidates that a high-risk AI system is used in selection'), ok: true },
          { id: 'eipd', t: L6('Hacer la evaluación de impacto de protección de datos (RGPD), porque perfila a candidatos', 'Carry out the data protection impact assessment (GDPR), because it profiles candidates'), ok: true },
          { id: 'fria', t: L6('Hacer la evaluación de impacto en los derechos fundamentales del art. 27', 'Carry out the Art. 27 fundamental rights impact assessment'), ok: false },
          { id: 'ce', t: L6('Obtener el marcado CE del sistema', 'Obtain the CE marking for the system'), ok: false }
        ],
        malTxt: L6('Esto no le corresponde a Bruma en este caso.', 'This does not fall to Bruma in this case.'),
        fb: L6('Como responsable del despliegue, Bruma usa el sistema según las instrucciones, lo supervisa con personas preparadas, guarda los registros e informa a los candidatos; y por el RGPD necesita una EIPD. El marcado CE es cosa del proveedor. La evaluación del art. 27 se exige a organismos públicos, a quien presta servicios públicos y a ciertos usos (solvencia y seguros), no a una empresa privada que selecciona personal.', 'As deployer, Bruma uses the system according to the instructions, oversees it with trained people, keeps the logs and informs candidates; and under the GDPR it needs a DPIA. CE marking is the provider\'s job. The Art. 27 assessment is required of public bodies, those providing public services and certain uses (creditworthiness and insurance), not of a private company hiring staff.') },
      { id: 'v10', tipo: 'correo', de: L6('Comercial de CribaCV', 'CribaCV sales rep'), hora: '15:00', crit: ['RIA-26', '42001-A10'],
        enun: L6('«Nuestro sistema ya cumple el RIA. Vosotros no tenéis que hacer nada: solo encenderlo.»', '«Our system already complies with the AI Act. You do not have to do anything: just switch it on.»'),
        op: [
          { t: L6('Perfecto: si el proveedor cumple, nosotros también.', 'Great: if the provider complies, so do we.'), p: 0,
            fb: L6('El proveedor responde de lo suyo; el responsable del despliegue tiene sus propias obligaciones (supervisión, registros, información a los candidatos).', 'The provider answers for its part; the deployer has its own obligations (oversight, logs, informing candidates).') },
          { t: L6('Gracias. Os pedimos las instrucciones de uso, la información que el proveedor tiene que dar a quien despliega el sistema y, cuando se aplique, la declaración UE de conformidad. Lo recogeremos en el contrato, porque nosotros también tenemos obligaciones como responsables del despliegue.', 'Thank you. We ask for the instructions for use, the information the provider must give to whoever deploys the system and, once applicable, the EU declaration of conformity. We will put it in the contract, because we also have obligations as deployer.'), p: 2,
            fb: L6('Pides evidencia concreta, la llevas al contrato y no delegas lo que te corresponde. Es la misma lógica que con NubeCRM: el certificado del proveedor no cubre lo tuyo.', 'You ask for specific evidence, put it in the contract and do not delegate what is yours. Same logic as with NubeCRM: the provider\'s certificate does not cover your part.') },
          { t: L6('No nos fiamos de ningún proveedor de IA: lo descartamos.', 'We do not trust any AI provider: we drop it.'), p: 0,
            fb: L6('Descartar sin evaluar no es gestionar el riesgo. Primero se pide la documentación y se valora.', 'Dropping it without assessing is not managing risk. First ask for the documentation and assess it.') }
        ] }
    ] },
  { id: 'vie3', dia: L6('Viernes', 'Friday'), titulo: L6('Gobierno de la IA', 'AI governance'), hora: '09:00',
    intro: L6('Toca dejarlo ordenado: el plan de cumplimiento del RIA, quién responde de cada sistema del inventario y la decisión sobre CribaCV en el registro de gobierno de la IA, al estilo de ISO/IEC 42001.', 'Time to put it in order: the AI Act compliance plan, who answers for each system in the inventory and the CribaCV decision in the AI governance register, in the style of ISO/IEC 42001.'),
    tareas: [
      { id: 'v11', tipo: 'ordenar', de: L6('El plan del RIA', 'The AI Act plan'), crit: ['RIA-5', 'RIA-50', 'RIA-4', 'RIA-26', '42001-A2'],
        enun: L6('Ordena el plan de cumplimiento, de lo primero a lo último.', 'Order the compliance plan, from first to last.'),
        items: [
          { id: 'alto', c: L6('Preparar el alto riesgo', 'Prepare for high risk'), t: L6('Preparar CribaCV para el alto riesgo antes del 2-12-2027 (contrato, supervisión, registros, EIPD)', 'Prepare CribaCV for high risk before 2-12-2027 (contract, oversight, logs, DPIA)') },
          { id: 'revision', c: L6('Revisión periódica', 'Periodic review'), t: L6('Revisión periódica del inventario y de las decisiones por la dirección', 'Periodic review of the inventory and decisions by management') },
          { id: 'transparencia', c: L6('Transparencia', 'Transparency'), t: L6('Avisos de transparencia en Brisa y en el contenido generado (ya se aplica)', 'Transparency notices on Brisa and generated content (already applies)') },
          { id: 'inventario', c: L6('Inventario', 'Inventory'), t: L6('Inventario y clasificación de todos los sistemas de IA', 'Inventory and classification of every AI system') },
          { id: 'alfabetizacion', c: L6('Alfabetización', 'Literacy'), t: L6('Medidas de alfabetización por perfiles (ya se aplica)', 'Role-based literacy measures (already applies)') },
          { id: 'prohibido', c: L6('Parar lo prohibido', 'Stop what is prohibited'), t: L6('Parar o no contratar lo prohibido, como QualiCall (ya se aplica)', 'Stop or do not buy what is prohibited, such as QualiCall (already applies)') }
        ],
        correcto: ['inventario', 'prohibido', 'transparencia', 'alfabetizacion', 'alto', 'revision'],
        fb: L6('Sin inventario no sabes qué cumplir. Después va lo que ya es exigible, empezando por lo prohibido (lo más grave), luego transparencia y alfabetización, y por último lo que tiene fecha futura. La revisión periódica mantiene el plan vivo.', 'Without an inventory you do not know what to comply with. Then what is already enforceable, starting with what is prohibited (the most serious), then transparency and literacy, and finally what has a future date. Periodic review keeps the plan alive.') },
      /* Escenario propuesto por un auditor jefe de ISO/IEC 27001 que prepara auditorías de ISO/IEC 42001: el inventario de IA y quién
         responde de cada sistema. Como en el ejercicio 7 de la ruta, la primera corrección llega incompleta a propósito y hay que rechazarla. */
      { id: 'v13', tipo: 'tabla', de: L6('Javier Ortiz · Sistemas', 'Javier Ortiz · IT'), hora: '10:30', crit: ['42001-A3', '42001-A4', 'RIA-26'],
        enun: L6('«Corregido: el inventario de IA ya tiene un responsable para cada sistema. ¿Me cierras la acción?» Revisa la corrección fila a fila: acepta lo que vale y rechaza lo que no, con el motivo.', '«Fixed: the AI inventory now has an owner for every system. Can you close the action?» Review the fix row by row: accept what is valid and reject what is not, with the reason.'),
        col: L6('Sistema y responsable', 'System and owner'),
        opciones: [['vale', L6('Aceptar', 'Accept')], ['persona', L6('Rechazar: sin persona', 'Reject: no person')], ['baja', L6('Rechazar: ya no está', 'Reject: has left')], ['falta', L6('Rechazar: falta', 'Reject: missing')]],
        filas: [
          { id: 'brisa', t: L6('Brisa · Elena Prieto (Seguridad), designada por la dirección, con autoridad para pararla', 'Brisa · Elena Prieto (Security), appointed by management, with authority to stop it'), ok: 'vale' },
          { id: 'tarifia', t: L6('TarifIA · «Departamento Comercial»', 'TarifIA · «Sales Department»'), ok: 'persona' },
          { id: 'imagenes', t: L6('Generador de imágenes · Sara Molina (Marketing), que aprueba cada campaña antes de publicarla', 'Image generator · Sara Molina (Marketing), who approves every campaign before it is published'), ok: 'vale' },
          { id: 'corrector', t: L6('Corrector de estilo · «el proveedor del correo, que es quien lo actualiza»', 'Style checker · «the email provider, who updates it»'), ok: 'persona' },
          { id: 'cribacv', t: L6('CribaCV (en evaluación) · Pablo Ruiz, que pidió la demo antes de dejar Bruma en septiembre', 'CribaCV (under evaluation) · Pablo Ruiz, who requested the demo before leaving Bruma in September'), ok: 'baja' },
          { id: 'transcribeya', t: L6('TranscribeYa · no aparece: «la desinstalamos tras la brecha»', 'TranscribeYa · not listed: «we uninstalled it after the breach»'), ok: 'falta' }
        ],
        fb: L6('La primera corrección está a medias: la columna está llena, pero solo dos filas valen. Responsable es una persona con nombre, que sigue en la empresa y tiene autoridad sobre el sistema: un departamento no responde, y un proveedor responde de su producto, no del uso que hace Bruma. Lo retirado no se borra: TranscribeYa queda como retirada, con quién lo decidió y la prueba de que se desinstaló. No cierras la acción: la devuelves con lo que falta y la vuelves a revisar.', 'The first fix is only half done: the column is filled in, but only two rows are valid. An owner is a named person who is still at the company and has authority over the system: a department cannot answer for it, and a provider answers for its product, not for how Bruma uses it. What is retired is not deleted: TranscribeYa stays as retired, with who decided it and proof that it was uninstalled. You do not close the action: you send it back with what is missing and review it again.') },
      { id: 'v12', tipo: 'texto', de: L6('Registro de decisión: CribaCV', 'Decision record: CribaCV'), hora: '12:00', crit: ['RIA-6', 'RIA-26', '42001-A5', '42001-A6'],
        enun: L6('Escribe la entrada del registro de gobierno de la IA sobre CribaCV: su clasificación, la decisión, las condiciones y quién la revisa y cuándo.', 'Write the AI governance register entry for CribaCV: its classification, the decision, the conditions and who reviews it and when.'),
        min: 150,
        rubrica: [
          { id: 'clase', t: L6('Dice su clasificación', 'States its classification'), rx: 'alto riesgo|high[- ]risk|anexo iii|annex iii' },
          { id: 'decision', t: L6('Recoge la decisión', 'Records the decision'), rx: 'aprob|autoriz|rechaz|deniega|pospon|approv|authori[sz]|reject|postpon|decided|decision' },
          { id: 'condiciones', t: L6('Pone condiciones de uso', 'Sets conditions of use'), rx: 'supervision humana|revision humana|condicion|human oversight|human review|condition' },
          { id: 'revision', t: L6('Dice quién lo revisa y cuándo', 'Says who reviews it and when'), rx: '\\bresponsable|owner|\\belena\\b|\\b(cada|every) \\d+|anual|annual|yearly|trimestral|quarterly|semestral|antes del 2|before 2' }
        ],
        modelo: L6('Sistema: CribaCV, cribado de currículos para la campaña de verano. Clasificación: alto riesgo (RIA, Anexo III, empleo); Bruma es responsable del despliegue. Decisión: se aprueba un piloto con condiciones: ningún candidato se descarta sin revisión humana, se informa a los candidatos, se conservan los registros al menos seis meses y antes se completa la EIPD. Responsable: Elena Prieto; se revisa cada 6 meses y antes del 2-12-2027.',
          'System: CribaCV, CV screening for the summer campaign. Classification: high risk (AI Act, Annex III, employment); Bruma is the deployer. Decision: a pilot is approved with conditions: no candidate is rejected without human review, candidates are informed, logs are kept for at least six months and the DPIA is completed first. Owner: Elena Prieto; reviewed every 6 months and before 2-12-2027.'),
        fb: L6('Una decisión de gobierno de la IA que se pueda auditar dice qué sistema es y cómo se clasificó, qué se decidió y con qué condiciones, y quién responde y cuándo se revisa. Es lo que una auditora de ISO/IEC 42001 o una autoridad pedirá ver.', 'An auditable AI governance decision says which system it is and how it was classified, what was decided and under what conditions, and who is accountable and when it is reviewed. It is what an ISO/IEC 42001 auditor or an authority will ask to see.') }
    ] }
];
if (typeof module !== 'undefined') module.exports = { SEMANA3 }; else Object.assign(globalThis, { SEMANA3 });
