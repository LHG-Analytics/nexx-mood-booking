import { Translation } from './en';

export const es: Translation = {
  // Navegación
  nav: {
    home: 'Inicio',
    rooms: 'Habitaciones',
    services: 'Servicios',
    contact: 'Contacto',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    toggleTheme: 'Cambiar entre tema claro y oscuro',
    skipToContent: 'Saltar al contenido principal',
  },

  // Hero Section
  hero: {
    welcomeTo: 'Bienvenido a',
    description: 'Experimenta lujo y comodidad en {motelName}. Nuestras modernas suites cuentan con impresionante iluminación LED, comodidades premium y diseño contemporáneo para crear la atmósfera perfecta para tu estancia.',
    exploreRooms: 'Explorar Habitaciones',
    luxuryBadge: {
      luxury: 'LUJO',
      boutique: 'BOUTIQUE',
      motel: 'MOTEL',
    },
  },

  // Suites
  suites: {
    title: 'Nuestras Suites',
    subtitle: 'Descubre comodidad y lujo en nuestras suites cuidadosamente diseñadas',
    priceLabel: 'Tarifa fraccionada',
    weekdayNote: '* Tarifas para días de semana. Los fines de semana tienen tarifas distintas.',
    viewButton: 'VER →',
    previousSuite: 'Suite anterior',
    nextSuite: 'Suite siguiente',
  },

  // Selector de unidad (moteles con varias ubicaciones)
  units: {
    selectorLabel: 'Elige tu unidad Nexx',
    nearest: 'Unidad más cercana: {unit}. Mostrando sus suites y precios.',
    showing: 'Mostrando suites y precios de {unit}.',
  },

  // Pie de página
  footer: {
    location: 'Ubicación',
    getDirections: 'Cómo Llegar →',
    contact: 'Contacto',
    phone: 'Teléfono',
    hours: 'Horarios',
    frontDesk: 'Recepción',
    allRightsReserved: 'Todos los derechos reservados',
    selectLanguage: 'Seleccionar idioma',
  },

  // ADA Section
  ada: {
    title: 'ADA',
    subtitle1: 'Características',
    subtitle2: 'de Accesibilidad',
    description: '{motelName} cumple con los Estándares ADA 2010 del Departamento de Justicia para Diseño Accesible. Damos la bienvenida a huéspedes de todas las capacidades. Nuestras descripciones de propiedad tienen como objetivo permitir que cualquier visitante tome una decisión informada sobre si el hotel es una opción apropiada para sus necesidades.',
  },

  // Human Trafficking Section
  trafficking: {
    title: 'TRÁFICO HUMANO',
    subtitle: 'CONCIENCIACIÓN',
    description: '{motelName} está firmemente comprometido con la lucha contra el tráfico humano, comprendiendo el papel crítico que la industria hotelera desempeña en esta batalla. {motelName} ha implementado capacitación y campañas educativas, diseñadas para garantizar que tanto gerentes como personal en todas las ubicaciones de {motelName} estén completamente equipados. La capacitación se centra en identificar y comprender las señales del tráfico humano, asegurando que los empleados no solo estén vigilantes sino también conocedores de las acciones apropiadas a tomar en situaciones potenciales. Este compromiso subraya la dedicación de {motelName} para salvaguardar el bienestar de individuos y comunidades, reforzando su posición como líder responsable y ético en el sector hotelero.',
  },

  // Información Importante
  info: {
    title: 'Información Importante',
    checkIn: 'Check-in',
    checkOut: 'Check-out',
    services: 'Servicios',
    pricing: 'Precios',
  },

  // Reservar Ahora
  bookNow: {
    title: '¿Listo para Reservar tu Estancia?',
    description: 'Experimenta lujo y comodidad. Reserva tu habitación hoy.',
    button: 'Reservar Ahora',
  },

  // Comodidades de la Habitación
  roomAmenities: {
    title: 'Comodidades de la Habitación',
    housekeeping: {
      title: 'Servicio de Limpieza Gratuito',
      description: 'Limpieza diaria y ropa de cama fresca',
    },
    checkInOut: {
      title: 'Check-In y Check-Out Electrónico',
      description: 'Sin contacto y conveniente',
    },
    smartTv: {
      title: 'Smart TV',
      description: 'Servicios de streaming disponibles',
    },
    wifi: {
      title: 'WiFi de Alta Velocidad',
      description: 'Acceso a internet gratuito',
    },
    climate: {
      title: 'Climatización',
      description: 'Aire acondicionado/Calefacción individual',
    },
    miniBar: {
      title: 'Mini Bar',
      description: 'Bebidas disponibles en la habitación',
    },
  },

  // Información Importante
  importantInfo: {
    title: 'Información Importante',
    subtitle: 'Por favor, revise nuestras políticas antes de reservar',
    ageRequirement: {
      title: 'Mayores de 18 Años',
      description: 'Identificación válida requerida al check-in',
    },
    occupancy: {
      title: 'Tarifas para 2 Huéspedes',
      description: 'Los precios mostrados son por suite para 2 huéspedes',
    },
    extraPerson: {
      title: 'Persona Extra: +50%',
      description: 'Cargo adicional sobre el valor de la suite',
    },
    alcohol: {
      title: 'Bebidas Alcohólicas Disponibles',
      description: 'Para mayores de 21 años con identificación con foto',
    },
    // Activado por motel mediante `importantInfoExtras` en motels.config.ts
    flexibleRates: {
      title: 'Estancias por Día y Noche',
      description: 'También alquilamos por día y noche. Los fines de semana tienen tarifas distintas',
    },
  },

  // Detalles de la Suite
  suiteDetails: {
    backToSuites: 'Volver a las Suites',
    back: 'Volver',
    startingFrom: 'Desde',
    location: 'Ubicación',
    hours: 'Horarios',
    amenities: 'Comodidades',
    weekdayPricing: 'Precios Entre Semana',
    weekendPricing: 'Precios de Fin de Semana',
    fractionalRate: 'Tarifa Fraccionada',
    dailyRate: 'Tarifa Diaria (15h a 11h)',
    overnightWeekday: 'Nocturno (23h a 11h)',
    dailyRateHours: 'Tarifa Diaria ({hours})',
    overnightHours: 'Nocturno ({hours})',
    overnightWeekend: 'Nocturno (02h a 11h)',
    readyToBook: '¿Listo para Reservar?',
    reserveNow: 'Reserva tu suite ahora',
    bookNow: 'Reservar Ahora',
    bookFractionalNow: 'Reservar tarifa fraccionada ahora',
    bookChooseDate: 'Elegir una fecha (día completo o noche)',
    bookingEngineNote: 'Continuarás en nuestra página de reservas.',
    clickToView: 'Haz clic para ver',
    photoAlt: '{suiteName}, foto {n} de {total}',
    enlargePhoto: 'Ampliar foto {n} de {total}',
    photosOf: 'Fotos de {suiteName}',
    closePhotos: 'Cerrar fotos',
    previousPhoto: 'Foto anterior',
    nextPhoto: 'Foto siguiente',
    photoCounter: 'Foto {n} de {total}',
    defaultDescription: 'Experimenta comodidad y lujo en nuestra {suiteName}.',
    weekdayHours: 'DOMINGO 23H A VIERNES 7H',
    weekendHours: 'VIERNES 7H A DOMINGO 23H',
    fractionalBookingWindows: 'Tarifa fraccionada disponible para reservar {windows}',
    and: 'y',
  },
};
