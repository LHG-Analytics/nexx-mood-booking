/**
 * Multi-tenant Motel Configuration Types
 * Defines the structure for each motel's configuration
 */

import type { Language } from './i18n';

export type MotelId = 'mood' | 'yes' | 'calle8' | 'scape' | 'nexx' | 'aqua' | 'unique';

/**
 * Theme colors in HSL format (hue saturation lightness)
 * Example: "328 86% 70%" for pink
 */
export interface MotelTheme {
  light: {
    primary: string;
    accent: string;
    background: string;
    foreground: string;
    muted: string;
    mutedForeground: string;
    border: string;
    ring: string;
  };
  dark: {
    primary: string;
    accent: string;
    background: string;
    foreground: string;
    muted: string;
    mutedForeground: string;
    border: string;
    ring: string;
  };
  custom: {
    motelPink: string;
    motelPurple: string;
    adaPurple: string;
    checkIn: string;
    checkOut: string;
    services: string;
    price: string;
  };
}

/**
 * Assets paths for logos and images
 */
export interface MotelAssets {
  logo: {
    light: string;
    dark: string;
  };
  heroImages: string[];
  favicon: string;
}

/**
 * Suite amenities
 */
export interface SuiteAmenity {
  name: string;
  icon?: string;
}

/**
 * Suite pricing structure
 */
export interface SuitePricing {
  weekdays: {
    fractional: number;
    daily: number;
    overnight: number;
  };
  weekend: {
    fractional: number;
    daily: number;
    overnight: number;
  };
}

/**
 * Suite/Room configuration
 */
export interface Suite {
  id: string;
  name: string;
  image: string;
  price: number; // Lowest price for display in carousel
  rating: number;
  amenities: string[];
  description?: string;
  images?: string[];
  pricing?: SuitePricing; // Optional detailed pricing
  unitId?: string; // Which of the motel's units (MotelConfig.units) this suite belongs to
}

/**
 * One physical location of a brand that has several (Nexx: Hialeah and
 * Homestead). Each unit has its own suites, prices and hours; visitors pick one
 * with the unit selector, which defaults to the nearest.
 */
export interface MotelUnit {
  id: string;
  label: string; // Short name for the selector, e.g. "Hialeah"
  coordinates: { lat: number; lng: number }; // To find the nearest unit; never sent anywhere
  /** Weekend overnight starts at 11PM ("evening") or 2AM ("lateNight"); weekdays always start at 11PM */
  weekendOvernightStart: 'evening' | 'lateNight';
  /** Hours (24h clock, [start, end]) when a fractional stay can be booked, if limited */
  fractionalBookingWindows?: Array<[number, number]>;
  /** Minimum age to rent at this unit, if it differs from the motel's */
  minimumAge?: 18 | 21;
  /** The home page's hero photos while this unit is selected (falls back to assets.heroImages) */
  heroImages?: string[];
}

/**
 * Contact information
 */
export interface MotelAddress {
  street: string;
  city: string;
  state: string;
  zip: string;
  full: string;
}

/**
 * Another unit of the same brand. Phone and hours are optional so a unit can
 * be listed before they are confirmed; missing fields are left out, not faked.
 */
export interface MotelLocation {
  name: string;
  unitId?: string; // Set when this location is one of MotelConfig.units
  address: MotelAddress;
  mapsUrl: string;
  phone?: string;
  hours?: string;
  instagram?: string; // This location's own account, if it has one (else the brand's)
  instagramUrl?: string;
}

export interface MotelContact {
  address: MotelAddress;
  phone: string;
  email: string;
  instagram: string;
  instagramUrl: string;
  facebookUrl?: string;
  mapsUrl: string;
  hours: string;
  otherLocations?: MotelLocation[]; // Other units of the brand, listed after the main address
}

/**
 * SEO Configuration
 */
export interface MotelSEO {
  title: string;
  description: string;
  keywords: string[];
  organizationName?: string; // Group the motel belongs to, emitted as a Schema.org Organization
  googleSiteVerification?: string; // Search Console meta tag token for this motel's domain
  /** Keep this motel out of search engines (robots noindex + robots.txt Disallow) on any host other than its domain or www., e.g. test links */
  indexOnlyOnDomain?: boolean;
  googleAnalytics?: string; // Google Analytics ID (e.g., G-HT367PH646)
  googleTagManager?: string; // Google Tag Manager ID (e.g., GTM-MD7LXG3S)
}

/**
 * Extra cards a motel can add to the Important Info section.
 * Each key maps to an `importantInfo.<key>` entry in the locale files.
 */
export type ImportantInfoExtra = 'flexibleRates';

/**
 * Complete Motel Configuration
 */
export interface MotelConfig {
  id: MotelId;
  name: string;
  displayName: string;
  domain: string;
  theme: MotelTheme;
  assets: MotelAssets;
  suites: Suite[];
  contact: MotelContact;
  seo: MotelSEO;
  /** Minimum age to rent a suite; 18 when not set */
  minimumAge?: 18 | 21;
  /**
   * This motel's own name for the fractional rate, per language, on the suite
   * cards, where it comes before the price, and price tables. Languages left
   * out keep the shared locale text, after the price.
   */
  fractionalRateLabel?: Partial<Record<Language, string>>;
  importantInfoExtras?: ImportantInfoExtra[]; // Extra Important Info cards for this motel
  /**
   * Locations with their own suites (see MotelUnit). The first is the default and
   * is the one described by `contact`; the others match `contact.otherLocations`
   * by unitId. Every suite then needs a unitId.
   */
  units?: MotelUnit[];
  /** The Hours card shows the open 24/7 notice instead of the weekday and weekend periods */
  alwaysOpenNotice?: boolean;
}

/**
 * Map of all motel configurations
 */
export type MotelsConfigMap = Record<MotelId, MotelConfig>;
