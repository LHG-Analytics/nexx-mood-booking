import test from 'node:test';
import assert from 'node:assert/strict';
import { motelsConfig } from '../config/motels.config.ts';

// Written out from the team's request of 2026-12-22, on purpose not imported from the config.
// Rates are [3 hours, daily, overnight].
const common = ['TV', 'RADIO', 'MINI BAR', 'MIRRORED CEILING', 'MOOD LIGHTING'];
const expected = [
  {
    id: 'soft',
    name: 'Unique Soft',
    weekdays: [49, 218, 109],
    weekend: [52, 238, 119],
    amenities: ['ONE SHOWER'],
  },
  {
    id: 'unique',
    name: 'Unique Suite',
    weekdays: [55, 230, 115],
    weekend: [59, 250, 125],
    amenities: ['ONE SHOWER', 'LOVE SEAT', 'POLE DANCE'],
  },
  {
    id: 'unique-plus',
    name: 'Unique Plus',
    weekdays: [59, 235, 118],
    weekend: [62, 258, 129],
    amenities: ['DOUBLE SHOWER', 'LOVE SEAT', 'POLE DANCE'],
  },
  {
    id: 'jacuzzi-vip',
    name: 'Jacuzzi VIP',
    weekdays: [85, 288, 144],
    weekend: [89, 318, 159],
    amenities: ['DOUBLE SHOWER', 'LOVE SEAT', 'POLE DANCE', 'JACUZZI', 'PRIVATE GARAGE'],
  },
  {
    id: '305',
    name: 'Suite 305',
    weekdays: [109, 384, 192],
    weekend: [119, 398, 204],
    amenities: ['DOUBLE SHOWER', 'LOVE SEAT', 'POLE DANCE', 'JACUZZI', 'MODERN DECORATION'],
  },
  {
    id: 'pool',
    name: 'Pool Suite',
    weekdays: [195, 558, 279],
    weekend: [219, 598, 299],
    amenities: ['DOUBLE SHOWER', 'LOVE SEAT', 'POLE DANCE', 'SWIMMING POOL', 'PRIVATE GARAGE'],
  },
];

const unique = motelsConfig.unique;

test('Unique has exactly the six suites', () => {
  assert.deepEqual(unique.suites.map((s) => s.id).sort(), expected.map((s) => s.id).sort());
});

for (const want of expected) {
  test(`Unique suite ${want.id}: name, rates and amenities`, () => {
    const suite = unique.suites.find((s) => s.id === want.id);
    assert.ok(suite?.pricing);
    const { pricing } = suite;
    assert.equal(suite.name, want.name);
    for (const period of ['weekdays', 'weekend'] as const) {
      const { fractional, daily, overnight } = pricing[period];
      assert.deepEqual([fractional, daily, overnight], want[period], period);
    }
    assert.equal(suite.price, want.weekdays[0]);
    assert.deepEqual([...suite.amenities].sort(), [...want.amenities, ...common].sort());
  });
}

test('Unique sells 3-hour stays and shows the 24/7 notice', () => {
  assert.equal(unique.fractionalHours, 3);
  assert.equal(unique.alwaysOpenNotice, true);
});
