import { MotelId, MotelConfig } from '@/types/motel';
import { motelsConfig } from '@/config/motels.config';

/**
 * Map of domains to motel IDs
 * Supports both production domains and local development
 */
const DOMAIN_TO_MOTEL: Record<string, MotelId> = {
  // Production domains
  'motelmood.com': 'mood',
  'www.motelmood.com': 'mood',

  'yesmotel.com': 'yes',
  'www.yesmotel.com': 'yes',
  'yesmotels.com': 'yes',
  'www.yesmotels.com': 'yes',

  'motelcalle8.com': 'calle8',
  'www.motelcalle8.com': 'calle8',

  'motelscape.com': 'scape',
  'www.motelscape.com': 'scape',

  'motelnexx.com': 'nexx',
  'www.motelnexx.com': 'nexx',

  'aquamotel.com': 'aqua',
  'www.aquamotel.com': 'aqua',

  'uniquemotel.com': 'unique',
  'www.uniquemotel.com': 'unique',

  // Local development
  'localhost': 'nexx',
  '127.0.0.1': 'mood',

  // Local testing with hosts file
  'moodmotel.local': 'mood',
  'yesmotel.local': 'yes',
  'calle8motel.local': 'calle8',
  'scapemotel.local': 'scape',
  'nexxmotel.local': 'nexx',
  'aquamotel.local': 'aqua',
  'uniquemotel.local': 'unique',
};

/**
 * Extract motel ID from hostname
 * @param hostname - The hostname (e.g., "moodmotel.com" or "localhost:4000")
 * @returns The motel ID
 */
export function getMotelIdFromHostname(hostname: string): MotelId {
  // Remove port if present (e.g., "localhost:4000" -> "localhost")
  const cleanHostname = hostname.split(':')[0];

  // Look up in domain map
  const motelId = DOMAIN_TO_MOTEL[cleanHostname];
  if (motelId) return motelId;

  // Hosts we don't know (e.g. a Vercel preview, *.vercel.app) can be pointed
  // at one motel with PREVIEW_MOTEL. Production domains are all mapped above,
  // so this never changes what a real domain serves.
  const preview = process.env.PREVIEW_MOTEL;
  if (preview && preview in motelsConfig) return preview as MotelId;

  // Default to mood if not found
  return 'mood';
}

/**
 * Get motel configuration from hostname
 * @param hostname - The hostname (e.g., "moodmotel.com")
 * @returns The complete motel configuration
 */
export function getMotelConfigFromHostname(hostname: string): MotelConfig {
  const motelId = getMotelIdFromHostname(hostname);
  return motelsConfig[motelId];
}

/**
 * Whether search engines must be kept out on this host: a motel flagged with
 * indexOnlyOnDomain is only indexable on its production domain
 */
export function isNoindexHost(config: MotelConfig, hostname: string): boolean {
  const host = hostname.split(':')[0].toLowerCase();
  return !!config.seo.indexOnlyOnDomain && host !== config.domain && host !== `www.${config.domain}`;
}

/**
 * Get motel configuration by ID
 * @param motelId - The motel ID
 * @returns The complete motel configuration
 */
export function getMotelConfig(motelId: MotelId): MotelConfig {
  return motelsConfig[motelId];
}

/**
 * Get all available motel IDs
 */
export function getAllMotelIds(): MotelId[] {
  return Object.keys(motelsConfig) as MotelId[];
}
