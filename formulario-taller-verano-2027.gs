/**
 * Crea el Google Form de inscripción al Taller de Verano 2027
 * y una hoja de cálculo nueva para guardar las respuestas.
 *
 * Cómo usarlo:
 * 1. Entra a https://script.google.com y haz clic en "Nuevo proyecto".
 * 2. Borra todo lo que aparece y pega este código.
 * 3. Haz clic en "Ejecutar" (▶) y acepta los permisos.
 * 4. Abre "Registro de ejecución": ahí salen los links del formulario.
 */
function crearFormularioTaller() {
  var form = FormApp.create('Inscripción – Taller de Verano 2027');

  form.setDescription(
    '¡Bienvenidos al Taller de Verano 2027!\n' +
    'Inicio: lunes 4 de enero de 2027.\n\n' +
    'Llena este formulario para inscribir al alumno. ' +
    'Si vas a inscribir a más de un hijo(a), llena un formulario por cada uno.\n\n' +
    '⚠️ IMPORTANTE: Los horarios se asignan por ORDEN DE REGISTRO. ' +
    'No podemos prometer el horario exacto que elijas. ' +
    'Por eso te pedimos marcar varias opciones de horario (mínimo 2) y ser lo más flexible posible, ' +
    'así podremos acomodarte de la mejor manera.\n\n' +
    'Te contactaremos al celular que nos des para confirmar el horario final.'
  );
  form.setConfirmationMessage(
    '¡Gracias! Recibimos tu registro.\n' +
    'Recuerda que los horarios se asignan por orden de registro. ' +
    'Te contactaremos al celular que nos diste para confirmar el horario final.'
  );
  form.setProgressBar(true);
  form.setCollectEmail(false);
  form.setAllowResponseEdits(false);

  // ---------- Página 1: datos ----------
  form.addTextItem()
    .setTitle('Nombre completo del alumno')
    .setRequired(true);

  form.addTextItem()
    .setTitle('Nombre completo del adulto responsable')
    .setRequired(true);

  form.addTextItem()
    .setTitle('Número de celular')
    .setHelpText('Te contactaremos a este número para confirmar el horario.')
    .setValidation(
      FormApp.createTextValidation()
        .requireTextMatchesPattern('^[0-9+ ()\\-]{7,20}$')
        .setHelpText('Escribe un número de celular válido (solo números).')
        .build()
    )
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('¿En qué libro está el alumno?')
    .setHelpText('Si es su primera vez, elige "Alumno nuevo / no sé".')
    .setChoiceValues(['Libro 1', 'Libro 2', 'Libro 3', 'Libro 4', 'Libro 5', 'Alumno nuevo / no sé'])
    .setRequired(false);

  var instrumento = form.addMultipleChoiceItem()
    .setTitle('¿Qué instrumento va a tomar?')
    .setRequired(true);

  // Horas de clase (cada clase dura 30 minutos)
  var manana = ['9:00 a.m.', '9:30 a.m.', '10:00 a.m.', '10:30 a.m.', '11:00 a.m.', '11:30 a.m.'];

  var ayudaGrid =
    'Marca TODOS los días y horas en los que el alumno SÍ puede asistir (mínimo 2). ' +
    'Mientras más opciones marques, más fácil será acomodarte. ' +
    'Fíjate en los días y horas de cada maestro(a).';

  // ---------- Sección: Violín ----------
  var pagViolin = form.addPageBreakItem()
    .setTitle('Violín')
    .setHelpText('Estos son los maestros de violín y sus horarios disponibles.');

  form.addCheckboxItem()
    .setTitle('Maestro(a) y turno que prefieres')
    .setHelpText('Puedes marcar más de una opción.')
    .setChoiceValues([
      'Michelle Balderrama – Matutino (Lun, Mar, Mié, Vie y Sáb) de 9:00 a 12:00',
      'Michelle Balderrama – Vespertino (Lun, Mar, Mié, Vie y Sáb) de 2:30 a 7:00 p.m.',
      'Alejandra Macías – Vespertino (Mar, Mié y Jue) de 2:00 a 6:00 p.m.',
      'Darío Macías – Vespertino (Lunes) de 3:00 a 6:00 p.m.',
      'Luz Misme (Sala 2) – Vespertino (Lun, Mié y Vie) de 2:00 a 6:00 p.m.',
      'Cualquier maestro(a) de violín, soy flexible'
    ])
    .setRequired(true);

  form.addCheckboxGridItem()
    .setTitle('Horarios en los que puede asistir (violín)')
    .setHelpText(ayudaGrid)
    .setRows(manana.concat([
      '2:00 p.m.', '2:30 p.m.', '3:00 p.m.', '3:30 p.m.', '4:00 p.m.',
      '4:30 p.m.', '5:00 p.m.', '5:30 p.m.', '6:00 p.m.', '6:30 p.m.'
    ]))
    .setColumns(['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb']);

  // ---------- Sección: Piano ----------
  var pagPiano = form.addPageBreakItem()
    .setTitle('Piano')
    .setHelpText(
      'Maestro: Cristian Luna\n' +
      'Turno vespertino: martes y jueves, de 1:30 a 4:30 p.m.'
    );

  form.addCheckboxGridItem()
    .setTitle('Horarios en los que puede asistir (piano)')
    .setHelpText(ayudaGrid)
    .setRows(['1:30 p.m.', '2:00 p.m.', '2:30 p.m.', '3:00 p.m.', '3:30 p.m.', '4:00 p.m.'])
    .setColumns(['Mar', 'Jue']);

  // ---------- Sección: Guitarra ----------
  var pagGuitarra = form.addPageBreakItem()
    .setTitle('Guitarra')
    .setHelpText('Maestro: Guido Coronel');

  form.addCheckboxItem()
    .setTitle('Turno que prefieres')
    .setHelpText('Puedes marcar los dos.')
    .setChoiceValues([
      'Guido Coronel – Matutino (Lun, Mié y Vie) de 9:00 a 12:00',
      'Guido Coronel – Vespertino (Lun, Mié y Vie) de 2:00 a 6:00 p.m.'
    ])
    .setRequired(true);

  form.addCheckboxGridItem()
    .setTitle('Horarios en los que puede asistir (guitarra)')
    .setHelpText(ayudaGrid)
    .setRows(manana.concat([
      '2:00 p.m.', '2:30 p.m.', '3:00 p.m.', '3:30 p.m.',
      '4:00 p.m.', '4:30 p.m.', '5:00 p.m.', '5:30 p.m.'
    ]))
    .setColumns(['Lun', 'Mié', 'Vie']);

  // ---------- Sección final ----------
  var pagFinal = form.addPageBreakItem()
    .setTitle('Último paso');

  form.addMultipleChoiceItem()
    .setTitle('¿Qué tan flexible es su horario?')
    .setChoiceValues([
      'Muy flexible: puedo cualquier día y hora del turno que elegí',
      'Algo flexible: puedo en varias de las opciones que marqué',
      'Poco flexible: solo puedo en las opciones que marqué'
    ])
    .setRequired(true);

  form.addParagraphTextItem()
    .setTitle('Comentarios sobre su horario (opcional)')
    .setHelpText('Ej: "Solo puedo después de las 4:00 p.m." o "Los viernes no puedo".')
    .setRequired(false);

  form.addCheckboxItem()
    .setTitle('Confirmación')
    .setChoiceValues([
      'Entiendo que los horarios se asignan por orden de registro y que no se garantiza el horario exacto que elegí.'
    ])
    .setRequired(true);

  // ---------- Saltos entre secciones ----------
  instrumento.setChoices([
    instrumento.createChoice('Violín', pagViolin),
    instrumento.createChoice('Piano', pagPiano),
    instrumento.createChoice('Guitarra', pagGuitarra)
  ]);
  pagPiano.setGoToPage(pagFinal);    // al terminar Violín → Último paso
  pagGuitarra.setGoToPage(pagFinal); // al terminar Piano → Último paso
                                     // al terminar Guitarra → Último paso (sigue en orden)

  // ---------- Hoja para las respuestas ----------
  var hoja = SpreadsheetApp.create('Respuestas – Inscripción Taller de Verano 2027');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, hoja.getId());

  // Publicar el formulario (en cuentas nuevas de Forms)
  try { form.setPublished(true); } catch (e) {}

  var link = form.getPublishedUrl();
  try { link = form.shortenFormUrl(link); } catch (e) {}

  Logger.log('LINK PARA LOS PADRES: ' + link);
  Logger.log('LINK PARA EDITAR: ' + form.getEditUrl());
  Logger.log('HOJA DE RESPUESTAS: ' + hoja.getUrl());
}
