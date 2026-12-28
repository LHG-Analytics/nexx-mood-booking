import type { MotelsConfigMap, SuitePricing } from '@/types/motel';

// Team price table of 2026-12-22. Weekdays: Sunday 11PM to Friday 7AM; weekend: the rest
const uniqueRates: Record<'soft' | 'unique' | 'unique-plus' | 'jacuzzi-vip' | '305' | 'pool', SuitePricing> = {
  soft: {
    weekdays: { fractional: 49, daily: 218, overnight: 109 },
    weekend: { fractional: 52, daily: 238, overnight: 119 },
  },
  unique: {
    weekdays: { fractional: 55, daily: 230, overnight: 115 },
    weekend: { fractional: 59, daily: 250, overnight: 125 },
  },
  'unique-plus': {
    weekdays: { fractional: 59, daily: 235, overnight: 118 },
    weekend: { fractional: 62, daily: 258, overnight: 129 },
  },
  'jacuzzi-vip': {
    weekdays: { fractional: 85, daily: 288, overnight: 144 },
    weekend: { fractional: 89, daily: 318, overnight: 159 },
  },
  '305': {
    weekdays: { fractional: 109, daily: 384, overnight: 192 },
    weekend: { fractional: 119, daily: 398, overnight: 204 },
  },
  pool: {
    weekdays: { fractional: 195, daily: 558, overnight: 279 },
    weekend: { fractional: 219, daily: 598, overnight: 299 },
  },
};

// Amenities every Unique suite has; each suite lists its own first
const uniqueCommonAmenities = ['TV', 'RADIO', 'MINI BAR', 'MIRRORED CEILING', 'MOOD LIGHTING'];

/**
 * Central configuration for all motels
 * Each motel has its own complete configuration
 */
export const motelsConfig: MotelsConfigMap = {
  mood: {
    id: 'mood',
    name: 'Mood Motel',
    displayName: 'MOOD MOTEL',
    domain: 'motelmood.com',

    theme: {
      light: {
        primary: '281 89% 56%',
        accent: '328 86% 70%',
        background: '0 0% 100%',
        foreground: '0 0% 10%',
        muted: '30 5% 96%',
        mutedForeground: '0 0% 45%',
        border: '0 0% 90%',
        ring: '281 89% 56%',
      },
      dark: {
        primary: '328 86% 70%',
        accent: '281 89% 56%',
        background: '0 0% 6%',
        foreground: '0 0% 98%',
        muted: '0 0% 15%',
        mutedForeground: '0 0% 65%',
        border: '0 0% 15%',
        ring: '328 86% 70%',
      },
      custom: {
        motelPink: '328 86% 70%',
        motelPurple: '281 89% 56%',
        adaPurple: '271 81% 56%',
        checkIn: '48 96% 53%',
        checkOut: '271 81% 56%',
        services: '25 95% 53%',
        price: '271 81% 56%',
      },
    },

    assets: {
      logo: {
        light: '/assets/mood/logo-light.webp',
        dark: '/assets/mood/logo-dark.webp',
      },
      heroImages: [
        '/assets/mood/suite-mood/principal.jpg',
        '/assets/mood/suite-mood-plus/principal.webp',
        '/assets/mood/suite-jacuzzi/principal.jpg',
        '/assets/mood/suite-vip/principal.webp',
      ],
      favicon: '/assets/mood/favicon/favicon.ico',
    },

    suites: [
      {
        id: 'mood',
        name: 'Suite Mood',
        image: '/assets/mood/suite-mood/principal.jpg',
        images: [
          '/assets/mood/suite-mood/room-1.jpg',
          '/assets/mood/suite-mood/room-2.jpg',
          '/assets/mood/suite-mood/room-3.jpg',
        ],
        price: 57, // Lowest price (fractional weekday)
        rating: 5,
        amenities: ['TV', 'RADIO', 'SINGLE CRYSTAL SHOWER', 'MINI BAR'],
        pricing: {
          weekdays: {
            fractional: 57,
            daily: 230,
            overnight: 115,
          },
          weekend: {
            fractional: 65,
            daily: 248,
            overnight: 125,
          },
        },
      },
      {
        id: 'mood-plus',
        name: 'Suite Mood Plus',
        image: '/assets/mood/suite-mood-plus/principal.webp',
        images: [
          '/assets/mood/suite-mood-plus/room-1.webp',
          '/assets/mood/suite-mood-plus/room-2.webp',
          '/assets/mood/suite-mood-plus/room-3.webp',
          '/assets/mood/suite-mood-plus/room-4.webp',
          '/assets/mood/suite-mood-plus/room-5.webp',
          '/assets/mood/suite-mood-plus/room-6.webp',
          '/assets/mood/suite-mood-plus/room-7.webp',
          '/assets/mood/suite-mood-plus/room-8.webp',
        ],
        price: 65, // Lowest price (fractional weekday)
        rating: 5,
        amenities: ['TV', 'RADIO', 'DOUBLE CRYSTAL SHOWER', 'MINI BAR', 'POLE DANCE'],
        pricing: {
          weekdays: {
            fractional: 65,
            daily: 250,
            overnight: 125,
          },
          weekend: {
            fractional: 72,
            daily: 268,
            overnight: 135,
          },
        },
      },
      {
        id: 'jacuzzi',
        name: 'Suite Jacuzzi',
        image: '/assets/mood/suite-jacuzzi/principal.jpg',
        images: [
          '/assets/mood/suite-jacuzzi/room-1.jpg',
          '/assets/mood/suite-jacuzzi/room-2.webp',
          '/assets/mood/suite-jacuzzi/room-3.webp',
        ],
        price: 82, // Lowest price (fractional weekday)
        rating: 5,
        amenities: ['TV', 'RADIO', 'JACUZZI', 'DOUBLE CRYSTAL SHOWER', 'MINI BAR', 'POLE DANCE'],
        pricing: {
          weekdays: {
            fractional: 82,
            daily: 298,
            overnight: 149,
          },
          weekend: {
            fractional: 92,
            daily: 318,
            overnight: 159,
          },
        },
      },
      {
        id: 'vip',
        name: 'Suite VIP',
        image: '/assets/mood/suite-vip/principal.webp',
        images: [
          '/assets/mood/suite-vip/room-1.webp',
          '/assets/mood/suite-vip/room-2.webp',
          '/assets/mood/suite-vip/room-3.webp',
          '/assets/mood/suite-vip/room-4.webp',
        ],
        price: 109, // Lowest price (fractional weekday)
        rating: 5,
        amenities: ['TV', 'RADIO', 'SPA BATHTUB', 'DOUBLE CRYSTAL SHOWER', 'MINI BAR', 'POLE DANCE'],
        pricing: {
          weekdays: {
            fractional: 109,
            daily: 398,
            overnight: 199,
          },
          weekend: {
            fractional: 125,
            daily: 418,
            overnight: 209,
          },
        },
      },
    ],

    contact: {
      address: {
        street: '11102 Biscayne Blvd',
        city: 'Miami',
        state: 'FL',
        zip: '33181',
        full: '11102 Biscayne Blvd, Miami, FL 33181',
      },
      phone: '(305) 893-4540',
      email: 'marketing@nexxmotels.com',
      instagram: '@mood.motel',
      instagramUrl: 'https://www.instagram.com/mood.motel',
      facebookUrl: 'https://www.facebook.com/profile.php?id=61556328244539',
      mapsUrl: 'https://google.com/maps/dir//11102+Biscayne+Blvd,+Miami,+FL+33181/@25.8784223,-80.1683391,15z',
      hours: '24/7',
    },

    seo: {
      title: 'Mood Motel - Luxury Suites in Miami',
      description: 'Experience luxury at MOOD MOTEL - Premium suites with LED lighting, smart TV, high-speed WiFi, and more. Located in Miami, FL.',
      keywords: ['motel', 'hotel', 'luxury suites', 'Miami', 'accommodation', 'LED lighting'],
      googleAnalytics: 'G-HT367PH646',
      googleTagManager: 'GTM-MD7LXG3S',
    },
  },

  // Placeholder configurations for other motels
  yes: {
    id: 'yes',
    name: 'Yes Motel',
    displayName: 'YES MOTEL',
    domain: 'yesmotels.com',
    fractionalRateLabel: { en: 'Day use starting at' },

    theme: {
      light: {
        primary: '281 89% 56%',
        accent: '328 86% 70%',
        background: '0 0% 100%',
        foreground: '0 0% 10%',
        muted: '30 5% 96%',
        mutedForeground: '0 0% 45%',
        border: '0 0% 90%',
        ring: '281 89% 56%',
      },
      dark: {
        primary: '328 86% 70%',
        accent: '281 89% 56%',
        background: '0 0% 6%',
        foreground: '0 0% 98%',
        muted: '0 0% 15%',
        mutedForeground: '0 0% 65%',
        border: '0 0% 15%',
        ring: '328 86% 70%',
      },
      custom: {
        motelPink: '328 86% 70%',
        motelPurple: '281 89% 56%',
        adaPurple: '271 81% 56%',
        checkIn: '48 96% 53%',
        checkOut: '271 81% 56%',
        services: '25 95% 53%',
        price: '271 81% 56%',
      },
    },

    assets: {
      logo: {
        light: '/assets/yes/logo-light.webp',
        dark: '/assets/yes/logo-dark.webp',
      },
      heroImages: [
        '/assets/yes/suite-yes/principal.jpg',
        '/assets/yes/suite-yes-plus/principal.webp',
        '/assets/yes/suite-jacuzzi/principal.jpg',
        '/assets/yes/suite-jacuzzi/room-7.jpg',
      ],
      favicon: '/assets/yes/favicon/favicon.ico',
    },

    suites: [
      {
        id: 'yes',
        name: 'Suite Yes',
        image: '/assets/yes/suite-yes/principal.jpg',
        images: [
          '/assets/yes/suite-yes/room-1.jpg',
          '/assets/yes/suite-yes/room-2.jpg',
          '/assets/yes/suite-yes/room-3.jpg',
          '/assets/yes/suite-yes/room-4.jpg',
          '/assets/yes/suite-yes/room-5.jpg',
          '/assets/yes/suite-yes/room-6.jpg',
        ],
        price: 45,
        rating: 5,
        amenities: ['TV', 'RADIO', 'LOVE SEAT', 'MINI BAR', 'SHOWER'],
        pricing: {
          weekdays: {
            fractional: 45,
            daily: 204,
            overnight: 102,
          },
          weekend: {
            fractional: 52,
            daily: 218,
            overnight: 109,
          },
        },
      },
      {
        id: 'yes-plus',
        name: 'Suite Yes Plus',
        image: '/assets/yes/suite-yes-plus/principal.webp',
        images: [
          '/assets/yes/suite-yes-plus/room-1.webp',
          '/assets/yes/suite-yes-plus/room-2.jpg',
          '/assets/yes/suite-yes-plus/room-3.jpg',
          '/assets/yes/suite-yes-plus/room-4.jpg',
          '/assets/yes/suite-yes-plus/room-5.jpg',
        ],
        price: 52,
        rating: 5,
        amenities: ['TV', 'RADIO', 'LOVE SEAT', 'DOUBLE SHOWER', 'POLE DANCE'],
        pricing: {
          weekdays: {
            fractional: 52,
            daily: 218,
            overnight: 109,
          },
          weekend: {
            fractional: 57,
            daily: 230,
            overnight: 115,
          },
        },
      },
      {
        id: 'yes-jacuzzi',
        name: 'Suite Jacuzzi',
        image: '/assets/yes/suite-jacuzzi/principal.jpg',
        images: [
          '/assets/yes/suite-jacuzzi/room-1.jpg',
          '/assets/yes/suite-jacuzzi/room-2.jpg',
          '/assets/yes/suite-jacuzzi/room-3.jpg',
          '/assets/yes/suite-jacuzzi/room-4.jpg',
          '/assets/yes/suite-jacuzzi/room-5.jpg',
          '/assets/yes/suite-jacuzzi/room-6.jpg',
          '/assets/yes/suite-jacuzzi/room-7.jpg',
          '/assets/yes/suite-jacuzzi/room-8.jpg',
          '/assets/yes/suite-jacuzzi/room-9.jpg',
        ],
        price: 69,
        rating: 5,
        amenities: ['TV', 'RADIO', 'DOUBLE SHOWER', 'MINI BAR', 'LOVE SEAT', 'JACUZZI'],
        pricing: {
          weekdays: {
            fractional: 69,
            daily: 238,
            overnight: 119,
          },
          weekend: {
            fractional: 75,
            daily: 254,
            overnight: 127,
          },
        },
      },
    ],

    contact: {
      address: {
        street: '28475 S Dixie Hwy',
        city: 'Homestead',
        state: 'FL',
        zip: '33033',
        full: '28475 S Dixie Hwy, Homestead, FL 33033',
      },
      phone: '(305) 248-5622',
      email: 'marketing@nexxmotels.com',
      instagram: '@yesmotel.fl',
      instagramUrl: 'https://www.instagram.com/yesmotel.fl',
      facebookUrl: 'https://www.facebook.com/profile.php?id=61588456573277',
      mapsUrl: 'https://maps.google.com/?q=28475+S+Dixie+Hwy,+Homestead,+FL+33033',
      hours: '24/7',
    },

    seo: {
      title: 'Yes Motel - Miami',
      description: 'Yes Motel - Premium accommodation in Miami',
      keywords: ['yes motel', 'miami motel'],
      googleAnalytics: 'G-84BGW2KQE1',
      googleTagManager: 'GTM-THVGGJQP',
    },
  },

  calle8: {
    id: 'calle8',
    name: 'Calle 8 Motel',
    displayName: 'CALLE 8 MOTEL',
    domain: 'motelcalle8.com',

    theme: {
      light: {
        primary: '281 89% 56%',
        accent: '328 86% 70%',
        background: '0 0% 100%',
        foreground: '0 0% 10%',
        muted: '30 5% 96%',
        mutedForeground: '0 0% 45%',
        border: '0 0% 90%',
        ring: '281 89% 56%',
      },
      dark: {
        primary: '328 86% 70%',
        accent: '281 89% 56%',
        background: '0 0% 6%',
        foreground: '0 0% 98%',
        muted: '0 0% 15%',
        mutedForeground: '0 0% 65%',
        border: '0 0% 15%',
        ring: '328 86% 70%',
      },
      custom: {
        motelPink: '328 86% 70%',
        motelPurple: '281 89% 56%',
        adaPurple: '271 81% 56%',
        checkIn: '48 96% 53%',
        checkOut: '271 81% 56%',
        services: '25 95% 53%',
        price: '271 81% 56%',
      },
    },

    assets: {
      logo: {
        light: '/assets/calle8/logo-light.png',
        dark: '/assets/calle8/logo-dark.webp',
      },
      heroImages: [
        '/assets/calle8/suite-calle8/principal.jpg',
        '/assets/calle8/suite-calle8-plus/principal.webp',
        '/assets/calle8/suite-calle8-plus/room-1.webp',
        '/assets/calle8/suite-calle8-plus/room-2.jpg',
      ],
      favicon: '/assets/calle8/favicon/favicon.png',
    },

    suites: [
      {
        id: 'calle8',
        name: 'Suite Calle 8',
        image: '/assets/calle8/suite-calle8/principal.jpg',
        images: [
          '/assets/calle8/suite-calle8/room-1.webp',
          '/assets/calle8/suite-calle8/room-2.webp',
          '/assets/calle8/suite-calle8/room-3.jpg',
          '/assets/calle8/suite-calle8/room-4.webp',
        ],
        price: 49,
        rating: 5,
        amenities: ['TV', 'RADIO', 'LOVE SEAT', 'MINI BAR', 'SHOWER'],
        pricing: {
          weekdays: {
            fractional: 49,
            daily: 210,
            overnight: 107,
          },
          weekend: {
            fractional: 55,
            daily: 218,
            overnight: 112,
          },
        },
      },
      {
        id: 'calle8-plus',
        name: 'Suite Calle 8 Plus',
        image: '/assets/calle8/suite-calle8-plus/principal.webp',
        images: [
          '/assets/calle8/suite-calle8-plus/room-1.webp',
          '/assets/calle8/suite-calle8-plus/room-2.jpg',
          '/assets/calle8/suite-calle8-plus/room-3.jpg',
          '/assets/calle8/suite-calle8-plus/room-4.webp',
          '/assets/calle8/suite-calle8-plus/room-5.webp',
          '/assets/calle8/suite-calle8-plus/room-6.webp',
          '/assets/calle8/suite-calle8-plus/room-7.webp',
          '/assets/calle8/suite-calle8-plus/room-8.webp',
          '/assets/calle8/suite-calle8-plus/room-9.webp',
        ],
        price: 55,
        rating: 5,
        amenities: ['TV', 'RADIO', 'LOVE SEAT', 'DOUBLE SHOWER', 'POLE DANCE'],
        pricing: {
          weekdays: {
            fractional: 55,
            daily: 218,
            overnight: 112,
          },
          weekend: {
            fractional: 59,
            daily: 230,
            overnight: 119,
          },
        },
      },
      {
        id: 'calle8-jacuzzi',
        name: 'Suite Jacuzzi',
        image: '/assets/calle8/suite-jacuzzi/principal.webp',
        images: [
          '/assets/calle8/suite-jacuzzi/room-1.webp',
          '/assets/calle8/suite-jacuzzi/room-2.webp',
        ],
        price: 72,
        rating: 5,
        // Eight amenities, so the carousel card shows the first six; the suite
        // detail page lists them all.
        amenities: [
          'TV',
          'RADIO',
          'MINI BAR',
          'MIRRORED CEILING',
          'ONE SHOWER',
          'POLE DANCE',
          'JACUZZI',
          'BONDAGE CROSS',
        ],
        pricing: {
          weekdays: {
            fractional: 72,
            daily: 238,
            overnight: 122,
          },
          weekend: {
            fractional: 79,
            daily: 250,
            overnight: 129,
          },
        },
      },
    ],

    contact: {
      address: {
        street: '7290 SW 8th St',
        city: 'Miami',
        state: 'FL',
        zip: '33144',
        full: '7290 SW 8th St, Miami, FL 33144',
      },
      phone: '(786) 632-6399',
      email: 'marketing@nexxmotels.com',
      instagram: '@motelcalle8',
      instagramUrl: 'https://www.instagram.com/motelcalle8/',
      facebookUrl: 'https://www.facebook.com/profile.php?id=61587830723206',
      mapsUrl: 'https://maps.app.goo.gl/ezGoSAt2aRhPHxLg7',
      hours: '24/7',
    },

    seo: {
      title: 'Motel Calle 8 - Miami',
      description: 'Motel Calle 8 - Premium accommodation in Miami',
      keywords: ['motel calle 8', 'miami motel'],
      googleAnalytics: 'G-KS0D5ZD6T8',
      googleTagManager: 'GTM-MKR7CVVW',
    },
  },

  scape: {
    id: 'scape',
    name: 'Scape Motel',
    displayName: 'SCAPE MOTEL',
    domain: 'motelscape.com',
    fractionalRateLabel: { en: 'Day use starting at' },

    theme: {
      light: {
        primary: '281 89% 56%',
        accent: '328 86% 70%',
        background: '0 0% 100%',
        foreground: '0 0% 10%',
        muted: '30 5% 96%',
        mutedForeground: '0 0% 45%',
        border: '0 0% 90%',
        ring: '281 89% 56%',
      },
      dark: {
        primary: '328 86% 70%',
        accent: '281 89% 56%',
        background: '0 0% 6%',
        foreground: '0 0% 98%',
        muted: '0 0% 15%',
        mutedForeground: '0 0% 65%',
        border: '0 0% 15%',
        ring: '328 86% 70%',
      },
      custom: {
        motelPink: '328 86% 70%',
        motelPurple: '281 89% 56%',
        adaPurple: '271 81% 56%',
        checkIn: '48 96% 53%',
        checkOut: '271 81% 56%',
        services: '25 95% 53%',
        price: '271 81% 56%',
      },
    },

    assets: {
      logo: {
        light: '/assets/scape/logo-light.webp',
        dark: '/assets/scape/logo-dark.webp',
      },
      heroImages: [
        '/assets/scape/suite-scape/principal.jpg',
        '/assets/scape/suite-scape-plus/principal.jpg',
        '/assets/scape/suite-vip/principal.jpg',
        '/assets/scape/suite-jacuzzi/principal.jpg',
      ],
      favicon: '/assets/scape/favicon/favicon.ico',
    },

    suites: [
      {
        id: 'scape',
        name: 'Suite Scape',
        image: '/assets/scape/suite-scape/principal.jpg',
        images: [
          '/assets/scape/suite-scape/room-1.jpg',
          '/assets/scape/suite-scape/room-2.jpg',
          '/assets/scape/suite-scape/room-3.jpg',
          '/assets/scape/suite-scape/room-4.jpg',
          '/assets/scape/suite-scape/room-5.jpg',
          '/assets/scape/suite-scape/room-6.jpg',
          '/assets/scape/suite-scape/room-7.webp',
        ],
        price: 49,
        rating: 5,
        amenities: ['TV', 'RADIO', 'LOVE SEAT', 'MINI BAR', 'CRYSTAL SHOWER'],
        pricing: {
          weekdays: {
            fractional: 49,
            daily: 219,
            overnight: 109,
          },
          weekend: {
            fractional: 55,
            daily: 229,
            overnight: 119,
          },
        },
      },
      {
        id: 'scape-plus',
        name: 'Suite Scape Plus',
        image: '/assets/scape/suite-scape-plus/principal.jpg',
        images: [
          '/assets/scape/suite-scape-plus/room-1.jpg',
          '/assets/scape/suite-scape-plus/room-2.jpg',
          '/assets/scape/suite-scape-plus/room-3.jpg',
          '/assets/scape/suite-scape-plus/room-4.jpg',
          '/assets/scape/suite-scape-plus/room-5.jpg',
          '/assets/scape/suite-scape-plus/room-6.webp',
        ],
        price: 55,
        rating: 5,
        amenities: ['TV', 'RADIO', 'LOVE SEAT', 'DOUBLE SHOWER', 'POLE DANCE'],
        pricing: {
          weekdays: {
            fractional: 55,
            daily: 232,
            overnight: 115,
          },
          weekend: {
            fractional: 59,
            daily: 247,
            overnight: 125,
          },
        },
      },
      {
        id: 'scape-jacuzzi',
        name: 'Suite Jacuzzi',
        image: '/assets/scape/suite-jacuzzi/principal.jpg',
        images: [
          '/assets/scape/suite-jacuzzi/room-1.jpg',
          '/assets/scape/suite-jacuzzi/room-2.jpg',
          '/assets/scape/suite-jacuzzi/room-3.jpg',
          '/assets/scape/suite-jacuzzi/room-4.jpg',
          '/assets/scape/suite-jacuzzi/room-5.jpg',
          '/assets/scape/suite-jacuzzi/room-6.webp',
        ],
        price: 75,
        rating: 5,
        amenities: ['TV', 'RADIO', 'DOUBLE SHOWER', 'MINI BAR', 'LOVE SEAT', 'JACUZZI'],
        pricing: {
          weekdays: {
            fractional: 75,
            daily: 247,
            overnight: 129,
          },
          weekend: {
            fractional: 79,
            daily: 265,
            overnight: 135,
          },
        },
      },
      {
        id: 'scape-vip',
        name: 'Suite Vip',
        image: '/assets/scape/suite-vip/principal.jpg',
        images: [
          '/assets/scape/suite-vip/room-1.jpg',
          '/assets/scape/suite-vip/room-2.jpg',
          '/assets/scape/suite-vip/room-3.jpg',
        ],
        price: 89,
        rating: 5,
        amenities: ['TV', 'RADIO', 'DOUBLE SHOWER', 'MINI BAR', 'LOVE SEAT', 'JACUZZI'],
        pricing: {
          weekdays: {
            fractional: 89,
            daily: 272,
            overnight: 149,
          },
          weekend: {
            fractional: 99,
            daily: 292,
            overnight: 159,
          },
        },
      },
    ],

    contact: {
      address: {
        street: '22345 S Dixie Hwy',
        city: 'Miami',
        state: 'FL',
        zip: '33170',
        full: '22345 S Dixie Hwy, Miami, FL 33170',
      },
      phone: '(305) 258-2114',
      email: 'marketing@nexxmotels.com',
      instagram: '@scape.motel',
      instagramUrl: 'https://www.instagram.com/scape.motel',
      facebookUrl: 'https://www.facebook.com/profile.php?id=61588598168724',
      mapsUrl: 'https://maps.app.goo.gl/LquWA2vqNqqyJfZy8',
      hours: '24/7',
    },

    seo: {
      title: 'Scape Motel - Miami',
      description: 'Scape Motel - Premium accommodation in Miami',
      keywords: ['scape motel', 'miami motel'],
      googleAnalytics: 'G-6HK8HDW31Q',
      googleTagManager: 'GTM-N9HZKSB6',
    },
  },

  nexx: {
    id: 'nexx',
    name: 'Nexx Motel',
    displayName: 'NEXX MOTEL',
    domain: 'motelnexx.com',

    theme: {
      light: {
        primary: '281 89% 56%',
        accent: '328 86% 70%',
        background: '0 0% 100%',
        foreground: '0 0% 10%',
        muted: '30 5% 96%',
        mutedForeground: '0 0% 45%',
        border: '0 0% 90%',
        ring: '281 89% 56%',
      },
      dark: {
        primary: '328 86% 70%',
        accent: '281 89% 56%',
        background: '0 0% 6%',
        foreground: '0 0% 98%',
        muted: '0 0% 15%',
        mutedForeground: '0 0% 65%',
        border: '0 0% 15%',
        ring: '328 86% 70%',
      },
      custom: {
        motelPink: '328 86% 70%',
        motelPurple: '281 89% 56%',
        adaPurple: '271 81% 56%',
        checkIn: '48 96% 53%',
        checkOut: '271 81% 56%',
        services: '25 95% 53%',
        price: '271 81% 56%',
      },
    },

    assets: {
      logo: {
        light: '/assets/nexx/logo-light.webp',
        dark: '/assets/nexx/logo-dark.webp',
      },
      heroImages: [
        '/assets/nexx/hialeah/nexx-suite/principal.webp',
        '/assets/nexx/hialeah/nexx-plus/principal.webp',
        '/assets/nexx/hialeah/jacuzzi-suite/principal.webp',
        '/assets/nexx/hialeah/jacuzzi-suite/room-4.webp',
      ],
      favicon: '/assets/nexx/favicon/favicon.ico',
    },

    // Suites of both units; each carries its unitId (see units below).
    // Amenities list the distinctive ones first: suite cards show only six.
    // Hialeah keeps the original ids so already-indexed URLs still work.
    suites: [
      {
        id: 'nexx',
        unitId: 'hialeah',
        name: 'Nexx Suite',
        image: '/assets/nexx/hialeah/nexx-suite/principal.webp',
        images: [
          '/assets/nexx/hialeah/nexx-suite/principal.webp',
          '/assets/nexx/hialeah/nexx-suite/room-1.webp',
          '/assets/nexx/hialeah/nexx-suite/room-2.webp',
          '/assets/nexx/hialeah/nexx-suite/room-3.webp',
          '/assets/nexx/hialeah/nexx-suite/room-4.webp',
        ],
        price: 49, // Lowest price (fractional weekday)
        rating: 5,
        amenities: ['ONE SHOWER', 'MIRRORED CEILING', 'MOOD LIGHTING', 'MINI BAR', 'TV', 'RADIO'],
        pricing: {
          weekdays: {
            fractional: 49,
            daily: 218,
            overnight: 109,
          },
          weekend: {
            fractional: 55,
            daily: 238,
            overnight: 119,
          },
        },
      },
      {
        id: 'nexx-plus',
        unitId: 'hialeah',
        name: 'Nexx Plus',
        image: '/assets/nexx/hialeah/nexx-plus/principal.webp',
        images: [
          '/assets/nexx/hialeah/nexx-plus/principal.webp',
          '/assets/nexx/hialeah/nexx-plus/room-1.webp',
          '/assets/nexx/hialeah/nexx-plus/room-2.webp',
          '/assets/nexx/hialeah/nexx-plus/room-3.webp',
          '/assets/nexx/hialeah/nexx-plus/room-4.webp',
          '/assets/nexx/hialeah/nexx-plus/room-5.webp',
        ],
        price: 55, // Lowest price (fractional weekday)
        rating: 5,
        amenities: ['POLE DANCE', 'LOVE SEAT', 'DOUBLE SHOWER', 'MIRRORED CEILING', 'MOOD LIGHTING', 'MINI BAR', 'TV', 'RADIO'],
        pricing: {
          weekdays: {
            fractional: 55,
            daily: 230,
            overnight: 115,
          },
          weekend: {
            fractional: 59,
            daily: 250,
            overnight: 125,
          },
        },
      },
      {
        id: 'nexx-jacuzzi',
        unitId: 'hialeah',
        name: 'Jacuzzi Suite',
        image: '/assets/nexx/hialeah/jacuzzi-suite/principal.webp',
        images: [
          '/assets/nexx/hialeah/jacuzzi-suite/principal.webp',
          '/assets/nexx/hialeah/jacuzzi-suite/room-1.webp',
          '/assets/nexx/hialeah/jacuzzi-suite/room-2.webp',
          '/assets/nexx/hialeah/jacuzzi-suite/room-3.webp',
          '/assets/nexx/hialeah/jacuzzi-suite/room-4.webp',
          '/assets/nexx/hialeah/jacuzzi-suite/room-5.webp',
          '/assets/nexx/hialeah/jacuzzi-suite/room-6.webp',
        ],
        price: 75, // Lowest price (fractional weekday)
        rating: 5,
        amenities: ['JACUZZI', 'POLE DANCE', 'LOVE SEAT', 'DOUBLE SHOWER', 'MIRRORED CEILING', 'MOOD LIGHTING', 'MINI BAR', 'TV', 'RADIO'],
        pricing: {
          weekdays: {
            fractional: 75,
            daily: 258,
            overnight: 129,
          },
          weekend: {
            fractional: 79,
            daily: 270,
            overnight: 135,
          },
        },
      },
      {
        id: 'homestead-nexx',
        unitId: 'homestead',
        name: 'Nexx Suite',
        image: '/assets/nexx/homestead/nexx-suite/principal.webp',
        images: [
          '/assets/nexx/homestead/nexx-suite/principal.webp',
          '/assets/nexx/homestead/nexx-suite/room-1.webp',
          '/assets/nexx/homestead/nexx-suite/room-2.webp',
          '/assets/nexx/homestead/nexx-suite/room-3.webp',
          '/assets/nexx/homestead/nexx-suite/room-4.webp',
          '/assets/nexx/homestead/nexx-suite/room-5.webp',
        ],
        price: 39, // Lowest price (fractional weekday)
        rating: 5,
        amenities: ['ONE SHOWER', 'MIRRORED CEILING', 'MOOD LIGHTING', 'MINI BAR', 'TV', 'RADIO'],
        pricing: {
          weekdays: {
            fractional: 39,
            daily: 197,
            overnight: 99,
          },
          weekend: {
            fractional: 47,
            daily: 207,
            overnight: 105,
          },
        },
      },
      {
        id: 'homestead-nexx-plus',
        unitId: 'homestead',
        name: 'Nexx Plus',
        image: '/assets/nexx/homestead/nexx-plus/principal.webp',
        images: [
          '/assets/nexx/homestead/nexx-plus/principal.webp',
          '/assets/nexx/homestead/nexx-plus/room-1.webp',
          '/assets/nexx/homestead/nexx-plus/room-2.webp',
          '/assets/nexx/homestead/nexx-plus/room-3.webp',
          '/assets/nexx/homestead/nexx-plus/room-4.webp',
          '/assets/nexx/homestead/nexx-plus/room-5.webp',
        ],
        price: 47, // Lowest price (fractional weekday)
        rating: 5,
        amenities: ['POLE DANCE', 'LOVE SEAT', 'DOUBLE SHOWER', 'MIRRORED CEILING', 'MOOD LIGHTING', 'MINI BAR', 'TV', 'RADIO'],
        pricing: {
          weekdays: {
            fractional: 47,
            daily: 207,
            overnight: 105,
          },
          weekend: {
            fractional: 52,
            daily: 217,
            overnight: 109,
          },
        },
      },
      {
        id: 'homestead-jacuzzi',
        unitId: 'homestead',
        name: 'Jacuzzi Suite',
        image: '/assets/nexx/homestead/jacuzzi-suite/principal.webp',
        images: [
          '/assets/nexx/homestead/jacuzzi-suite/principal.webp',
          '/assets/nexx/homestead/jacuzzi-suite/room-1.webp',
          '/assets/nexx/homestead/jacuzzi-suite/room-2.webp',
          '/assets/nexx/homestead/jacuzzi-suite/room-3.webp',
          '/assets/nexx/homestead/jacuzzi-suite/room-4.webp',
          '/assets/nexx/homestead/jacuzzi-suite/room-5.webp',
        ],
        price: 62, // Lowest price (fractional weekday)
        rating: 5,
        amenities: ['JACUZZI', 'POLE DANCE', 'LOVE SEAT', 'DOUBLE SHOWER', 'MIRRORED CEILING', 'MOOD LIGHTING', 'MINI BAR', 'TV', 'RADIO'],
        pricing: {
          weekdays: {
            fractional: 62,
            daily: 227,
            overnight: 115,
          },
          weekend: {
            fractional: 69,
            daily: 232,
            overnight: 117,
          },
        },
      },
      {
        id: 'homestead-vip',
        unitId: 'homestead',
        name: 'VIP Suite',
        image: '/assets/nexx/homestead/vip-suite/principal.webp',
        images: [
          '/assets/nexx/homestead/vip-suite/principal.webp',
          '/assets/nexx/homestead/vip-suite/room-1.webp',
          '/assets/nexx/homestead/vip-suite/room-2.webp',
          '/assets/nexx/homestead/vip-suite/room-3.webp',
          '/assets/nexx/homestead/vip-suite/room-4.webp',
          '/assets/nexx/homestead/vip-suite/room-5.webp',
        ],
        price: 75, // Lowest price (fractional weekday)
        rating: 5,
        amenities: ['JACUZZI', 'BONDAGE CROSS', 'POLE DANCE', 'LOVE SEAT', 'ONE SHOWER', 'MIRRORED CEILING', 'MOOD LIGHTING', 'MINI BAR', 'TV', 'RADIO'],
        pricing: {
          weekdays: {
            fractional: 75,
            daily: 272,
            overnight: 135,
          },
          weekend: {
            fractional: 85,
            daily: 285,
            overnight: 152,
          },
        },
      },
    ],

    contact: {
      address: {
        street: '699 E Okeechobee Rd',
        city: 'Hialeah',
        state: 'FL',
        zip: '33010',
        full: '699 E Okeechobee Rd, Hialeah, FL 33010',
      },
      phone: '(305) 885-2999',
      email: 'marketing@nexxmotels.com',
      instagram: '@nexxmotels',
      instagramUrl: 'https://www.instagram.com/nexxmotels',
      facebookUrl: 'https://www.facebook.com/profile.php?id=100063562179119',
      mapsUrl: 'https://maps.google.com/?q=699+E+Okeechobee+Rd,+Hialeah,+FL+33010',
      hours: '24/7',
      otherLocations: [
        {
          name: 'Nexx Motel Homestead',
          unitId: 'homestead',
          address: {
            street: '841 N Krome Ave',
            city: 'Homestead',
            state: 'FL',
            zip: '33030',
            full: '841 N Krome Ave, Homestead, FL 33030',
          },
          mapsUrl: 'https://maps.google.com/?q=841+N+Krome+Ave,+Homestead,+FL+33030',
          phone: '(305) 247-2442',
          hours: '24/7',
          instagram: '@nexxmotel_homestead',
          instagramUrl: 'https://www.instagram.com/nexxmotel_homestead/',
        },
      ],
    },

    // Nexx also rents by daily/overnight and charges different weekend rates
    importantInfoExtras: ['flexibleRates'],

    // Two locations with their own suites and prices; the unit selector
    // defaults to the visitor's saved choice, else the nearest by IP
    units: [
      {
        id: 'hialeah',
        label: 'Hialeah',
        coordinates: { lat: 25.826, lng: -80.272 },
        weekendOvernightStart: 'evening', // 11PM to 11AM every day
        minimumAge: 21,
        heroImages: [
          '/assets/nexx/hialeah/nexx-suite/principal.webp',
          '/assets/nexx/hialeah/nexx-plus/principal.webp',
          '/assets/nexx/hialeah/jacuzzi-suite/principal.webp',
          '/assets/nexx/hialeah/jacuzzi-suite/room-4.webp',
        ],
      },
      {
        id: 'homestead',
        label: 'Homestead',
        coordinates: { lat: 25.4791, lng: -80.4778 },
        weekendOvernightStart: 'lateNight', // 2AM to 11AM on weekends
        fractionalBookingWindows: [[8, 11], [16, 19], [23, 2]],
        heroImages: [
          '/assets/nexx/homestead/nexx-suite/principal.webp',
          '/assets/nexx/homestead/nexx-plus/principal.webp',
          '/assets/nexx/homestead/jacuzzi-suite/principal.webp',
          '/assets/nexx/homestead/vip-suite/principal.webp',
        ],
      },
    ],

    seo: {
      title: 'Nexx Motel – Hialeah & Homestead',
      description: 'Nexx Motel boasts rooms that are elegantly designed, infused with boutique touches that ensure a comfortable stay. Located in Hialeah and Homestead, FL.',
      keywords: [
        'nexx motel',
        'motel nexx',
        'nexx motels',
        'hialeah motel',
        'motel hialeah',
        'homestead motel',
        'motel homestead',
      ],
      organizationName: 'Nexx Motels',
      googleSiteVerification: 'Q8xw-RAqtoEPteuHsnGyTu5me-ZTamr99FRFuR2pq1s',
      googleAnalytics: 'G-FJXEDTW5WE',
      googleTagManager: 'GTM-W64BLFQG',
    },
  },

  // Unique Motel (Hialeah), moving from the Softo site at uniquemotel.com to
  // the NEXX LP system. Identity and photos were taken from that site on
  // 2026-12-17 (sources in docs/brands/unique/SOURCES.md). Indexable only on
  // uniquemotel.com (test links stay noindex); no analytics IDs yet.
  unique: {
    id: 'unique',
    name: 'Unique Motel',
    displayName: 'UNIQUE MOTEL',
    domain: 'uniquemotel.com',

    // Colours from the uniquemotel.com CSS variables (hex in comments)
    theme: {
      light: {
        primary: '263 41% 45%', // #6844A3 primary button
        accent: '302 54% 42%', // #A331A0 button hover
        background: '0 0% 100%',
        foreground: '269 34% 25%', // #3F2A56 body text
        muted: '270 20% 96%',
        mutedForeground: '300 9% 40%', // #705E70 secondary text
        border: '270 15% 88%',
        ring: '263 41% 45%',
      },
      dark: {
        primary: '263 34% 73%', // #B4A2D1 lilac accent
        accent: '301 60% 71%', // #E189DF pink accent
        background: '300 4% 11%', // #1D1B1D header/hero
        foreground: '0 0% 98%',
        muted: '300 5% 16%',
        mutedForeground: '270 10% 70%',
        border: '300 5% 20%',
        ring: '263 34% 73%',
      },
      custom: {
        motelPink: '301 60% 71%', // #E189DF
        motelPurple: '263 41% 45%', // #6844A3
        adaPurple: '263 41% 45%',
        checkIn: '48 96% 53%',
        checkOut: '263 41% 45%',
        services: '25 95% 53%',
        price: '263 41% 45%',
      },
    },

    assets: {
      logo: {
        light: '/assets/unique/logo-light.webp',
        dark: '/assets/unique/logo-dark.webp',
      },
      heroImages: [
        '/assets/unique/suite-jacuzzi-vip/principal.webp',
        '/assets/unique/suite-pool/principal.webp',
        '/assets/unique/suite-unique-plus/principal.webp',
        '/assets/unique/suite-soft/principal.webp',
      ],
      favicon: '/assets/unique/favicon/favicon-32x32.png',
    },

    suites: [
      {
        id: 'soft',
        name: 'Unique Soft',
        image: '/assets/unique/suite-soft/principal.webp',
        images: [
          '/assets/unique/suite-soft/principal.webp',
          '/assets/unique/suite-soft/room-1.webp',
          '/assets/unique/suite-soft/room-2.webp',
          '/assets/unique/suite-soft/room-3.webp',
          '/assets/unique/suite-soft/room-4.webp',
          '/assets/unique/suite-soft/room-5.webp',
          '/assets/unique/suite-soft/room-6.webp',
          '/assets/unique/suite-soft/room-7.webp',
        ],
        price: uniqueRates.soft.weekdays.fractional,
        rating: 5,
        amenities: ['ONE SHOWER', ...uniqueCommonAmenities],
        pricing: uniqueRates.soft,
      },
      {
        id: 'unique',
        name: 'Unique Suite',
        image: '/assets/unique/suite-unique/principal.webp',
        images: [
          '/assets/unique/suite-unique/principal.webp',
          '/assets/unique/suite-unique/room-1.webp',
          '/assets/unique/suite-unique/room-2.webp',
          '/assets/unique/suite-unique/room-3.webp',
          '/assets/unique/suite-unique/room-4.webp',
          '/assets/unique/suite-unique/room-5.webp',
          '/assets/unique/suite-unique/room-6.webp',
          '/assets/unique/suite-unique/room-7.webp',
        ],
        price: uniqueRates.unique.weekdays.fractional,
        rating: 5,
        amenities: ['ONE SHOWER', 'LOVE SEAT', 'POLE DANCE', ...uniqueCommonAmenities],
        pricing: uniqueRates.unique,
      },
      {
        id: 'unique-plus',
        name: 'Unique Plus',
        image: '/assets/unique/suite-unique-plus/principal.webp',
        images: [
          '/assets/unique/suite-unique-plus/principal.webp',
          '/assets/unique/suite-unique-plus/room-1.webp',
          '/assets/unique/suite-unique-plus/room-2.webp',
          '/assets/unique/suite-unique-plus/room-3.webp',
          '/assets/unique/suite-unique-plus/room-4.webp',
          '/assets/unique/suite-unique-plus/room-5.webp',
          '/assets/unique/suite-unique-plus/room-6.webp',
          '/assets/unique/suite-unique-plus/room-7.webp',
          '/assets/unique/suite-unique-plus/room-8.webp',
        ],
        price: uniqueRates['unique-plus'].weekdays.fractional,
        rating: 5,
        amenities: ['DOUBLE SHOWER', 'LOVE SEAT', 'POLE DANCE', ...uniqueCommonAmenities],
        pricing: uniqueRates['unique-plus'],
      },
      {
        id: 'jacuzzi-vip',
        name: 'Jacuzzi VIP',
        image: '/assets/unique/suite-jacuzzi-vip/principal.webp',
        images: [
          '/assets/unique/suite-jacuzzi-vip/principal.webp',
          '/assets/unique/suite-jacuzzi-vip/room-1.webp',
          '/assets/unique/suite-jacuzzi-vip/room-2.webp',
          '/assets/unique/suite-jacuzzi-vip/room-3.webp',
          '/assets/unique/suite-jacuzzi-vip/room-4.webp',
          '/assets/unique/suite-jacuzzi-vip/room-5.webp',
          '/assets/unique/suite-jacuzzi-vip/room-6.webp',
          '/assets/unique/suite-jacuzzi-vip/room-7.webp',
          '/assets/unique/suite-jacuzzi-vip/room-8.webp',
          '/assets/unique/suite-jacuzzi-vip/room-9.webp',
        ],
        price: uniqueRates['jacuzzi-vip'].weekdays.fractional,
        rating: 5,
        amenities: ['DOUBLE SHOWER', 'LOVE SEAT', 'POLE DANCE', 'JACUZZI', 'PRIVATE GARAGE', ...uniqueCommonAmenities],
        pricing: uniqueRates['jacuzzi-vip'],
      },
      {
        id: '305',
        name: 'Suite 305',
        image: '/assets/unique/suite-305/principal.webp',
        images: [
          '/assets/unique/suite-305/principal.webp',
          '/assets/unique/suite-305/room-1.webp',
          '/assets/unique/suite-305/room-2.webp',
          '/assets/unique/suite-305/room-3.webp',
          '/assets/unique/suite-305/room-4.webp',
          '/assets/unique/suite-305/room-5.webp',
          '/assets/unique/suite-305/room-6.webp',
          '/assets/unique/suite-305/room-7.webp',
          '/assets/unique/suite-305/room-8.webp',
        ],
        price: uniqueRates['305'].weekdays.fractional,
        rating: 5,
        amenities: ['DOUBLE SHOWER', 'LOVE SEAT', 'POLE DANCE', 'JACUZZI', 'MODERN DECORATION', ...uniqueCommonAmenities],
        pricing: uniqueRates['305'],
      },
      {
        id: 'pool',
        name: 'Pool Suite',
        image: '/assets/unique/suite-pool/principal.webp',
        images: [
          '/assets/unique/suite-pool/principal.webp',
          '/assets/unique/suite-pool/room-1.webp',
          '/assets/unique/suite-pool/room-2.webp',
          '/assets/unique/suite-pool/room-3.webp',
          '/assets/unique/suite-pool/room-4.webp',
          '/assets/unique/suite-pool/room-5.webp',
          '/assets/unique/suite-pool/room-6.webp',
          '/assets/unique/suite-pool/room-7.webp',
          '/assets/unique/suite-pool/room-8.webp',
          '/assets/unique/suite-pool/room-9.webp',
        ],
        price: uniqueRates.pool.weekdays.fractional,
        rating: 5,
        amenities: ['DOUBLE SHOWER', 'LOVE SEAT', 'POLE DANCE', 'SWIMMING POOL', 'PRIVATE GARAGE', ...uniqueCommonAmenities],
        pricing: uniqueRates.pool,
      },
    ],

    contact: {
      address: {
        street: '555 E Okeechobee Rd',
        city: 'Hialeah',
        state: 'FL',
        zip: '33010',
        full: '555 E Okeechobee Rd, Hialeah, FL 33010',
      },
      phone: '(305) 887-8756',
      // Same inbox as the rest of the network; the Softo site only lists
      // info@unique.com (another company's domain) in its privacy policy
      email: 'marketing@nexxmotels.com',
      instagram: '@uniquemotel',
      instagramUrl: 'https://www.instagram.com/uniquemotel',
      mapsUrl: 'https://maps.google.com/?q=555+E+Okeechobee+Rd,+Hialeah,+FL+33010',
      hours: '24/7',
    },

    minimumAge: 21,
    importantInfoExtras: ['flexibleRates'],

    alwaysOpenNotice: true,

    seo: {
      title: 'UNIQUE Motel - The Best of Miami',
      description: 'Unique Motel in Hialeah, FL: themed suites with jacuzzi, pool, pole dance and mood lighting, for short stays, overnight or by the day.',
      keywords: ['unique motel', 'motel unique', 'unique motel hialeah', 'hialeah motel', 'motel with pool miami', 'motel jacuzzi hialeah'],
      organizationName: 'Nexx Motels',
      // Test links stay out of search engines
      indexOnlyOnDomain: true,
    },
  },

  // TODO Aqua is a placeholder: the address and phone are still "TBD" and none
  // of the asset paths below exist on disk (logo-light, logo-dark and room-1..4).
  // Do not map a domain to it in getMotelConfig.ts before adding those files,
  // or every image on the site will 404.
  aqua: {
    id: 'aqua',
    name: 'Aqua Motel',
    displayName: 'AQUA MOTEL',
    domain: 'aquamotel.com',

    theme: {
      light: {
        primary: '281 89% 56%',
        accent: '328 86% 70%',
        background: '0 0% 100%',
        foreground: '0 0% 10%',
        muted: '30 5% 96%',
        mutedForeground: '0 0% 45%',
        border: '0 0% 90%',
        ring: '281 89% 56%',
      },
      dark: {
        primary: '328 86% 70%',
        accent: '281 89% 56%',
        background: '0 0% 6%',
        foreground: '0 0% 98%',
        muted: '0 0% 15%',
        mutedForeground: '0 0% 65%',
        border: '0 0% 15%',
        ring: '328 86% 70%',
      },
      custom: {
        motelPink: '328 86% 70%',
        motelPurple: '281 89% 56%',
        adaPurple: '271 81% 56%',
        checkIn: '48 96% 53%',
        checkOut: '271 81% 56%',
        services: '25 95% 53%',
        price: '271 81% 56%',
      },
    },

    assets: {
      logo: {
        light: '/assets/aqua/logo-light.webp',
        dark: '/assets/aqua/logo-dark.webp',
      },
      heroImages: [
        '/assets/aqua/room-1.jpg',
        '/assets/aqua/room-2.jpg',
        '/assets/aqua/room-3.jpg',
        '/assets/aqua/room-4.jpg',
      ],
      favicon: '/favicon.ico',
    },

    suites: [
      {
        id: 'standard',
        name: 'Standard Suite',
        image: '/assets/aqua/room-1.jpg',
        price: 55,
        rating: 5,
        amenities: ['TV', 'RADIO', 'SHOWER', 'MINI BAR'],
      },
    ],

    contact: {
      address: {
        street: 'TBD',
        city: 'Miami',
        state: 'FL',
        zip: '00000',
        full: 'TBD, Miami, FL',
      },
      phone: '(305) 000-0000',
      email: 'marketing@nexxmotels.com',
      instagram: '@aqua.motel',
      instagramUrl: 'https://www.instagram.com/aqua.motel',
      mapsUrl: '#',
      hours: '24/7',
    },

    seo: {
      title: 'Aqua Motel - Miami',
      description: 'Aqua Motel - Premium accommodation in Miami',
      keywords: ['aqua motel', 'miami motel'],
    },
  },
};

/**
 * Get configuration for a specific motel
 */
export function getMotelConfigById(id: string) {
  return motelsConfig[id as keyof typeof motelsConfig] || motelsConfig.mood;
}
