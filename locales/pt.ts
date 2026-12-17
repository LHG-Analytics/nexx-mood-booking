import { Translation } from './en';

export const pt: Translation = {
  // Navegação
  nav: {
    home: 'Início',
    rooms: 'Quartos',
    services: 'Serviços',
    contact: 'Contato',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    toggleTheme: 'Alternar entre tema claro e escuro',
    skipToContent: 'Pular para o conteúdo principal',
  },

  // Hero Section
  hero: {
    welcomeTo: 'Bem-vindo ao',
    description: 'Experimente luxo e conforto no {motelName}. Nossas suítes modernas apresentam iluminação LED deslumbrante, comodidades premium e design contemporâneo para criar a atmosfera perfeita para sua estadia.',
    exploreRooms: 'Explorar Quartos',
    luxuryBadge: {
      luxury: 'LUXO',
      boutique: 'BOUTIQUE',
      motel: 'MOTEL',
    },
  },

  // Suítes
  suites: {
    title: 'Nossas Suítes',
    subtitle: 'Descubra conforto e luxo em nossas suítes cuidadosamente projetadas',
    priceLabel: 'Tarifa fracionada',
    weekdayNote: '* Valores para dias de semana. Fins de semana têm tarifas diferentes.',
    viewButton: 'VER →',
    previousSuite: 'Suíte anterior',
    nextSuite: 'Próxima suíte',
  },

  // Seletor de unidade (motéis com mais de um endereço)
  units: {
    selectorLabel: 'Escolha sua unidade Nexx',
    nearest: 'Unidade mais próxima: {unit}. Mostrando suas suítes e preços.',
    showing: 'Mostrando suítes e preços de {unit}.',
  },

  // Rodapé
  footer: {
    location: 'Localização',
    getDirections: 'Como Chegar →',
    contact: 'Contato',
    phone: 'Telefone',
    hours: 'Horários',
    frontDesk: 'Recepção',
    allRightsReserved: 'Todos os direitos reservados',
    selectLanguage: 'Selecionar idioma',
  },

  // ADA Section
  ada: {
    title: 'ADA',
    subtitle1: 'Recursos de',
    subtitle2: 'Acessibilidade',
    description: '{motelName} está em conformidade com os Padrões ADA 2010 do Departamento de Justiça para Design Acessível. Recebemos hóspedes de todas as habilidades. Nossas descrições de propriedade visam permitir que qualquer visitante tome uma decisão informada sobre se o hotel é uma escolha apropriada para suas necessidades.',
  },

  // Human Trafficking Section
  trafficking: {
    title: 'TRÁFICO HUMANO',
    subtitle: 'CONSCIENTIZAÇÃO',
    description: '{motelName} está firmemente comprometido com a luta contra o tráfico humano, compreendendo o papel crítico que a indústria hoteleira desempenha nesta batalha. {motelName} implementou treinamento e campanhas educacionais, elaboradas para garantir que tanto gerentes quanto funcionários em todos os locais do {motelName} estejam completamente equipados. O treinamento se concentra em identificar e compreender os sinais de tráfico humano, garantindo que os funcionários não sejam apenas vigilantes, mas também conhecedores das ações apropriadas a serem tomadas em situações potenciais. Este compromisso ressalta a dedicação do {motelName} em salvaguardar o bem-estar de indivíduos e comunidades, reforçando sua posição como líder responsável e ético no setor hoteleiro.',
  },

  // Informações Importantes
  info: {
    title: 'Informações Importantes',
    checkIn: 'Check-in',
    checkOut: 'Check-out',
    services: 'Serviços',
    pricing: 'Preços',
  },

  // Reservar Agora
  bookNow: {
    title: 'Pronto para Reservar sua Estadia?',
    description: 'Experimente luxo e conforto. Reserve seu quarto hoje.',
    button: 'Reservar Agora',
  },

  // Comodidades do Quarto
  roomAmenities: {
    title: 'Comodidades do Quarto',
    housekeeping: {
      title: 'Serviço de Limpeza Gratuito',
      description: 'Limpeza diária e roupas de cama frescas',
    },
    checkInOut: {
      title: 'Check-In e Check-Out Eletrônico',
      description: 'Sem contato e conveniente',
    },
    smartTv: {
      title: 'Smart TV',
      description: 'Serviços de streaming disponíveis',
    },
    wifi: {
      title: 'WiFi de Alta Velocidade',
      description: 'Acesso à internet gratuito',
    },
    climate: {
      title: 'Climatização',
      description: 'Ar condicionado/Aquecimento individual',
    },
    miniBar: {
      title: 'Frigobar',
      description: 'Bebidas disponíveis no quarto',
    },
  },

  // Informações Importantes
  importantInfo: {
    title: 'Informações Importantes',
    subtitle: 'Por favor, revise nossas políticas antes de reservar',
    ageRequirement: {
      title: 'Maiores de 18 Anos',
      description: 'Documento de identidade válido no check-in',
    },
    occupancy: {
      title: 'Tarifas para 2 Hóspedes',
      description: 'Os valores exibidos são por suíte para 2 hóspedes',
    },
    extraPerson: {
      title: 'Pessoa Extra: +50%',
      description: 'Adicional sobre o valor da suíte',
    },
    alcohol: {
      title: 'Bebidas Alcoólicas Disponíveis',
      description: 'Para maiores de 21 anos com documento com foto',
    },
    // Ativado por motel via `importantInfoExtras` em motels.config.ts
    flexibleRates: {
      title: 'Diárias e Pernoites',
      description: 'Também alugamos por diária e pernoite. Fins de semana têm tarifas diferentes',
    },
  },

  // Detalhes da Suíte
  suiteDetails: {
    backToSuites: 'Voltar às Suítes',
    back: 'Voltar',
    startingFrom: 'A partir de',
    location: 'Localização',
    hours: 'Horários',
    amenities: 'Comodidades',
    weekdayPricing: 'Preços de Segunda a Sexta',
    weekendPricing: 'Preços de Fim de Semana',
    fractionalRate: 'Tarifa Fracionada',
    dailyRate: 'Tarifa Diária (15h às 11h)',
    overnightWeekday: 'Pernoite (23h às 11h)',
    dailyRateHours: 'Tarifa Diária ({hours})',
    overnightHours: 'Pernoite ({hours})',
    overnightWeekend: 'Pernoite (02h às 11h)',
    readyToBook: 'Pronto para Reservar?',
    reserveNow: 'Reserve sua suíte agora',
    bookNow: 'Reservar Agora',
    bookFractionalNow: 'Reservar tarifa fracionada agora',
    bookChooseDate: 'Escolher uma data (diária ou pernoite)',
    bookingEngineNote: 'Você continuará na nossa página de reservas.',
    clickToView: 'Clique para visualizar',
    photoAlt: '{suiteName}, foto {n} de {total}',
    enlargePhoto: 'Ampliar foto {n} de {total}',
    photosOf: 'Fotos da {suiteName}',
    closePhotos: 'Fechar fotos',
    previousPhoto: 'Foto anterior',
    nextPhoto: 'Próxima foto',
    photoCounter: 'Foto {n} de {total}',
    defaultDescription: 'Experimente conforto e luxo em nossa {suiteName}.',
    weekdayHours: 'DOMINGO 23H À SEXTA 7H',
    weekendHours: 'SEXTA 7H A DOMINGO 23H',
    fractionalBookingWindows: 'Tarifa fracionada disponível para reserva {windows}',
    and: 'e',
  },
};
