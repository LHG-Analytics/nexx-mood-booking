import test from 'node:test';
import assert from 'node:assert/strict';
import { motelsConfig } from '../config/motels.config.ts';

// Requested for Yes and Scape only (2026-12-28), in English; every other motel
// keeps the shared "Fractional rate" text.
test('only Yes and Scape rename the fractional rate', () => {
  for (const [id, config] of Object.entries(motelsConfig)) {
    const want = id === 'yes' || id === 'scape' ? { en: 'Day use starting at' } : undefined;
    assert.deepEqual(config.fractionalRateLabel, want, id);
  }
});
