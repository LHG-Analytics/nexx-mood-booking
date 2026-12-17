import type { MotelConfig } from '@/types/motel';

export interface BookingLinks {
  /** Book a fractional stay starting now, with the suite and period already chosen */
  now?: string;
  /** Pick a date and period (daily, overnight, dayuse) on the engine, suite already chosen */
  schedule: string;
}

/**
 * Links into a motel's own online booking engine (Unique uses Softo's), or
 * undefined for motels that only book by phone. Suite ids in our config match
 * the engine's suite slugs.
 */
export function bookingLinks(config: MotelConfig, locale: string, suiteId: string): BookingLinks | undefined {
  const b = config.booking;
  if (!b) return undefined;
  const suite = `${b.baseUrl}/${locale}/${b.unitSlug}/${encodeURIComponent(suiteId)}`;
  return {
    now: b.fractionalPeriodId ? `${suite}/go?period=${encodeURIComponent(b.fractionalPeriodId)}` : undefined,
    // Without a date the engine opens today's calendar
    schedule: `${suite}/schedule`,
  };
}
