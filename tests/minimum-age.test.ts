import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { motelsConfig } from '../config/motels.config.ts';
import { getMinimumAge } from '../lib/units.ts';

const read = (file: string) => readFileSync(join(import.meta.dirname, '..', file), 'utf8');

test('Unique rents to guests 21 and over', () => {
  assert.equal(getMinimumAge(motelsConfig.unique, undefined), 21);
});

test('no text states an age of 18 by itself: the card takes it from the config', () => {
  const age18 = /\b18\s?\+|\b18\s+(anos|años|years|or older|and over)/i;
  const sources = ['locales/en.ts', 'locales/pt.ts', 'locales/es.ts', 'app/llms.txt/route.ts', 'app/layout.tsx', 'components/Footer.tsx', 'components/ImportantInfo.tsx'];
  for (const file of sources) assert.doesNotMatch(read(file), age18, file);
  assert.doesNotMatch(JSON.stringify(motelsConfig.unique), age18);
  for (const locale of ['en', 'pt', 'es']) assert.match(read(`locales/${locale}.ts`), /ageRequirement: \{\s*title: '[^']*\{age\}/);
});
