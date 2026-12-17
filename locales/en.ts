export const en = {
  // Navigation
  nav: {
    home: 'Home',
    rooms: 'Rooms',
    services: 'Services',
    contact: 'Contact',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    toggleTheme: 'Switch between light and dark theme',
    skipToContent: 'Skip to main content',
  },

  // Hero Section
  hero: {
    welcomeTo: 'Welcome to',
    description: 'Experience luxury and comfort at {motelName}. Our modern suites feature stunning LED lighting, premium amenities, and contemporary design to create the perfect atmosphere for your stay.',
    exploreRooms: 'Explore Rooms',
    luxuryBadge: {
      luxury: 'LUXURY',
      boutique: 'BOUTIQUE',
      motel: 'MOTEL',
    },
  },

  // Suites Section
  suites: {
    title: 'Our Suites',
    subtitle: 'Discover comfort and luxury in our carefully designed suites',
    // Don't name the stay length here: the price is for a fractional stay,
    // whatever its duration at each motel.
    priceLabel: 'Fractional rate',
    weekdayNote: '* Rates shown are for weekdays. Weekend rates differ.',
    viewButton: 'VIEW →',
    previousSuite: 'Previous suite',
    nextSuite: 'Next suite',
  },

  // Unit selector (motels with several locations)
  units: {
    selectorLabel: 'Choose your Nexx location',
    nearest: 'Nearest location: {unit}. Showing its suites and prices.',
    showing: 'Showing {unit} suites and prices.',
  },

  // Footer
  footer: {
    location: 'Location',
    getDirections: 'Get Directions →',
    contact: 'Contact',
    phone: 'Phone',
    hours: 'Hours',
    frontDesk: 'Front Desk',
    allRightsReserved: 'All rights reserved',
    selectLanguage: 'Select language',
  },

  // ADA Section
  ada: {
    title: 'ADA',
    subtitle1: 'Accessible Features',
    subtitle2: 'and Amenities',
    description: '{motelName} is compliant with the Department of Justice 2010 ADA Standards for Accessible Design. We welcome guests of all abilities. Our property descriptions aim to allow any visitor to make an informed decision on whether the hotel is an appropriate choice for their needs.',
  },

  // Human Trafficking Section
  trafficking: {
    title: 'HUMAN TRAFFICKING',
    subtitle: 'AWARENESS',
    description: '{motelName} is staunchly committed to the fight against human trafficking, understanding the critical role the hospitality industry plays in this battle. {motelName} has implemented training and educational campaigns, crafted to ensure that both managers and staff across all {motelName} locations are thoroughly equipped. The training focuses on identifying and understanding the signs of human trafficking, ensuring that employees are not only vigilant but also knowledgeable about the appropriate actions to take in potential situations. This commitment underscores {motelName}\'s dedication to safeguarding the welfare of individuals and communities, reinforcing its standing as a responsible and ethical leader in the hospitality sector.',
  },

  // Important Info
  info: {
    title: 'Important Information',
    checkIn: 'Check-in',
    checkOut: 'Check-out',
    services: 'Services',
    pricing: 'Pricing',
  },

  // Book Now CTA
  bookNow: {
    title: 'Ready to Book Your Stay?',
    description: 'Experience luxury and comfort. Book your room today.',
    button: 'Book Now',
  },

  // Room Amenities
  roomAmenities: {
    title: 'Room Amenities',
    housekeeping: {
      title: 'Free Housekeeping Services',
      description: 'Daily cleaning and fresh linens',
    },
    checkInOut: {
      title: 'Electronic Check-In Check-out Services',
      description: 'Contactless and convenient',
    },
    smartTv: {
      title: 'Smart TV',
      description: 'Streaming services available',
    },
    wifi: {
      title: 'High-Speed WiFi',
      description: 'Complimentary internet access',
    },
    climate: {
      title: 'Climate Control',
      description: 'Individual AC/Heating',
    },
    miniBar: {
      title: 'Mini Bar',
      description: 'Refreshments in room',
    },
  },

  // Important Info
  importantInfo: {
    title: 'Important Information',
    subtitle: 'Please review our policies before booking',
    ageRequirement: {
      title: 'Must be 18+ To Rent',
      description: 'Valid ID required at check-in',
    },
    occupancy: {
      title: 'Rates Are for 2 Guests',
      description: 'Pricing shown is per suite for 2 guests',
    },
    extraPerson: {
      title: 'Extra Person: +50%',
      description: 'Additional charge of suite value',
    },
    alcohol: {
      title: 'Alcoholic Beverages Available',
      description: 'For guests 21+ with valid photo ID',
    },
    // Opt-in per motel via `importantInfoExtras` in motels.config.ts
    flexibleRates: {
      title: 'Daily & Overnight Rates',
      description: 'Also available by daily and overnight. Weekend rates differ',
    },
  },

  // Suite Details
  suiteDetails: {
    backToSuites: 'Back to Suites',
    back: 'Back',
    startingFrom: 'Starting From',
    location: 'Location',
    hours: 'Hours',
    amenities: 'Amenities',
    weekdayPricing: 'Weekday Pricing',
    weekendPricing: 'Weekend Pricing',
    fractionalRate: 'Fractional Rate',
    dailyRate: 'Daily Rate (3PM to 11AM)',
    overnightWeekday: 'Overnight (11PM to 11AM)',
    dailyRateHours: 'Daily Rate ({hours})',
    overnightHours: 'Overnight ({hours})',
    overnightWeekend: 'Overnight (2AM to 11AM)',
    readyToBook: 'Ready to Book?',
    reserveNow: 'Reserve your suite now',
    bookNow: 'Book Now',
    bookFractionalNow: 'Book a fractional stay now',
    bookChooseDate: 'Choose a date (daily or overnight)',
    bookingEngineNote: 'You will continue on our reservation page.',
    clickToView: 'Click to view',
    photoAlt: '{suiteName}, photo {n} of {total}',
    enlargePhoto: 'Enlarge photo {n} of {total}',
    photosOf: '{suiteName} photos',
    closePhotos: 'Close photos',
    previousPhoto: 'Previous photo',
    nextPhoto: 'Next photo',
    photoCounter: 'Photo {n} of {total}',
    defaultDescription: 'Experience comfort and luxury in our {suiteName}.',
    weekdayHours: 'SUNDAY 11PM TO FRIDAY 7AM',
    weekendHours: 'FRIDAY 7AM TO SUNDAY 11PM',
    fractionalBookingWindows: 'Fractional rate can be booked {windows}',
    and: 'and',
  },
};

export type Translation = typeof en;
