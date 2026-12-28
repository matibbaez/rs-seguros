// Datos del negocio. Todo lo que se edita seguido vive acá.
export const negocio = {
  nombre: 'RS Seguros',
  // Años de atención en la oficina de Berazategui.
  aniosBerazategui: 20,
  // Matrícula SSN: al completarla aparece en el pie de página.
  matricula: '',
};

export const oficinas = [
  {
    id: 'berazategui',
    nombre: 'Berazategui',
    direccion: 'Calle 7 Nº 1974',
    whatsapp: '5491132501559',
    telefono: '11-3250-1559',
    mapa: 'https://www.google.com/maps/search/?api=1&query=Calle+7+1974%2C+Berazategui%2C+Buenos+Aires%2C+Argentina',
  },
  {
    id: 'quilmes',
    nombre: 'Quilmes',
    direccion: 'Condarco 2555 esq. Triunvirato',
    whatsapp: '5491127560004',
    telefono: '11-2756-0004',
    mapa: 'https://www.google.com/maps/search/?api=1&query=Condarco+2555%2C+Quilmes%2C+Buenos+Aires%2C+Argentina',
  },
] as const;

export const horarios = [
  { dias: 'Lunes a viernes', horas: '9:00 a 19:00 h', semana: [1, 2, 3, 4, 5], abre: 9, cierra: 19 },
  { dias: 'Sábados', horas: '9:00 a 13:00 h', semana: [6], abre: 9, cierra: 13 },
];
export const horarioCorto = 'Lun a Vie 9 a 19 hs · Sáb 9 a 13 hs';

// Días sin atención, para que el cartel no diga "Abierto". 'MM-DD' vale todos
// los años y 'AAAA-MM-DD' una sola vez. Sumá los feriados en que no abran.
export const diasCerrados = ['01-01', '05-01', '12-25'];

// Siempre con la hora de Buenos Aires, esté donde esté quien visita la web.
export const estaAbierto = (ahora: Date) => {
  const partes = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Argentina/Buenos_Aires', hourCycle: 'h23',
    year: 'numeric', month: '2-digit', day: '2-digit', weekday: 'short', hour: '2-digit',
  }).formatToParts(ahora);
  const v = (t: string) => partes.find((p) => p.type === t)!.value;
  const mesDia = `${v('month')}-${v('day')}`;
  if (diasCerrados.some((d) => d === mesDia || d === `${v('year')}-${mesDia}`)) return false;
  const dia = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(v('weekday'));
  const hora = Number(v('hour'));
  return horarios.some((h) => h.semana.includes(dia) && hora >= h.abre && hora < h.cierra);
};

export const companias = [
  'Federación Patronal',
  'ATM',
  'Mercantil Andina',
  'Providencia',
  'Euroamérica',
  'San Patricio',
];

export const ramos = [
  {
    id: 'auto',
    corto: 'Auto',
    nombre: 'Automotores',
    icono: 'auto',
    texto: 'Desde la responsabilidad civil obligatoria hasta todo riesgo, según el auto y el uso que le das.',
    cubre: ['Responsabilidad civil', 'Robo y hurto', 'Incendio', 'Daños por accidente', 'Granizo'],
    boton: 'Cotizar mi auto',
    mensaje: 'Hola RS Seguros, quiero cotizar un seguro para mi auto.',
  },
  {
    id: 'moto',
    corto: 'Moto',
    nombre: 'Motovehículos',
    icono: 'moto',
    texto: 'Para circular en regla y tener respaldo si te la roban o se incendia.',
    cubre: ['Responsabilidad civil', 'Robo', 'Incendio'],
    boton: 'Cotizar mi moto',
    mensaje: 'Hola RS Seguros, quiero cotizar un seguro para mi moto.',
  },
  {
    id: 'hogar',
    corto: 'Hogar',
    nombre: 'Combinado familiar',
    icono: 'hogar',
    texto: 'La casa y lo que hay adentro, en una sola póliza. Para dueños e inquilinos.',
    cubre: ['Incendio', 'Robo', 'Cristales', 'Daños por agua'],
    boton: 'Cotizar mi hogar',
    mensaje: 'Hola RS Seguros, quiero cotizar un combinado familiar para mi hogar.',
  },
  {
    id: 'comercio',
    corto: 'Comercio',
    nombre: 'Comercios e industria',
    icono: 'comercio',
    texto: 'El local, la mercadería, las máquinas y los reclamos de terceros. Se arma según tu actividad.',
    cubre: ['Incendio', 'Robo', 'Mercadería', 'Responsabilidad civil'],
    boton: 'Cotizar mi comercio',
    mensaje: 'Hola RS Seguros, quiero cotizar un seguro para mi comercio o industria.',
  },
  {
    id: 'personas',
    corto: 'Accidentes personales',
    nombre: 'Accidentes personales',
    icono: 'personas',
    texto: 'Para trabajadores independientes, contratistas y quienes necesitan presentar una póliza para entrar a una obra.',
    cubre: ['Fallecimiento', 'Invalidez', 'Gastos médicos'],
    boton: 'Pedir cotización',
    mensaje: 'Hola RS Seguros, quiero cotizar un seguro de accidentes personales.',
  },
];

export const mensajeGeneral = 'Hola RS Seguros, quiero hacer una consulta.';

export const preguntas = [
  {
    p: '¿Cómo pido una cotización?',
    r: ['Elegí qué querés asegurar y la oficina que te queda más cerca. Se abre WhatsApp con el mensaje ya escrito, y ahí te pedimos los datos que falten. También podés venir a cualquiera de las dos oficinas.'],
  },
  {
    p: '¿Qué hago si tengo un siniestro?',
    r: [
      'Si hay heridos, llamá al 911 o al 107 antes que nada. Después sacá fotos de los daños y del lugar, y anotá los datos del otro conductor: DNI, licencia, patente, compañía y número de póliza.',
      'Escribinos enseguida. El plazo legal para denunciar el siniestro ante la compañía es de tres días desde que lo conociste. Si fue un robo, hacé también la denuncia policial.',
    ],
  },
  {
    p: '¿Puedo cambiar de compañía si ya tengo seguro?',
    r: ['Sí. Mandanos tu póliza actual y la comparamos con las opciones disponibles. Si te conviene cambiar, primero ponemos en vigencia la nueva y después se da de baja la anterior, así no quedás sin cobertura en el medio.'],
  },
  {
    p: '¿Qué documentación necesito?',
    r: [
      'Para auto o moto: DNI, cédula del vehículo y fotos. Si tiene GNC, también la oblea.',
      'Para hogar o comercio: dirección, metros cuadrados y un detalle de lo que querés asegurar. Para accidentes personales: DNI, actividad y, si te lo piden en una obra, los requisitos del contratante.',
    ],
  },
  {
    p: '¿Es obligatorio tener seguro para circular?',
    r: ['Sí. La Ley Nacional de Tránsito exige como mínimo el seguro de responsabilidad civil, que cubre los daños a terceros. No cubre los daños de tu propio vehículo ni el robo: para eso hay que sumar coberturas.'],
  },
];

export const wa = (numero: string, mensaje: string) =>
  `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;
