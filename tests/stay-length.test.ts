import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { motelsConfig } from '../config/motels.config.ts';

// US policy (2026-12-22): Unique's site must never state a stay length in hours.
// Clock times such as "3PM to 11AM" or "15h às 11h" are fine.
const root = join(import.meta.dirname, '..');
const read = (file: string) => readFileSync(join(root, file), 'utf8').replace(/\r\n/g, '\n');

const numbers =
  '\\d+(?:[.,]\\d+)?|\\{\\w+\\}|one|two|three|four|five|six|twelve|half|uma|duas|três|quatro|cinco|seis|doze|meia|una|dos|tres|cuatro|doce|media';
const forbidden = [
  new RegExp(`(?<![\\p{L}\\d])(?:${numbers})[\\s-]*(?:hours?|hrs?|horas?)(?!\\p{L})`, 'iu'), // 3 hours, 3-hour, três horas
  /(?<![\p{L}\d])\d{1,2}\s?h(?!\p{L})/iu, // 3h, once clock times are removed
  /hourly|\b(?:per|by the|an|each)[\s-]hour|\bhour[\s-](?:rate|stay)/i,
  /(?<!\p{L})(?:por|cada|à|la)\s+horas?(?!\p{L})/iu,
];
const clockTimes = [
  /\d{1,2}h\s*(?:a|às|à|–|-)\s*\d{1,2}h/giu, // 15h às 11h
  /(?:domingo|sexta|viernes)\s+\d{1,2}h/giu, // DOMINGO 23H
];

function findPeriod(text: string): string | undefined {
  const rest = clockTimes.reduce((s, re) => s.replace(re, ' '), text);
  for (const re of forbidden) {
    const hit = rest.match(re);
    if (hit) return hit[0];
  }
}

function files(dir: string): string[] {
  return readdirSync(join(root, dir), { recursive: true, withFileTypes: true })
    .filter((f) => f.isFile())
    .map((f) => join(f.parentPath, f.name).slice(root.length + 1).replaceAll('\\', '/'));
}

test('the check itself tells periods from clock times', () => {
  for (const bad of ['3 hours', '3-hour stay', '3 horas', 'três horas', 'tres horas', '3h', '3 h', '{hours} hours', 'hourly', 'per hour', 'by the hour', 'por hora', 'a 3h stay']) {
    assert.ok(findPeriod(bad), `should be caught: ${bad}`);
  }
  for (const ok of ['Daily Rate (3PM to 11AM)', 'Tarifa Diária (15h às 11h)', 'Nocturno (02h a 11h)', 'DOMINGO 23H À SEXTA 7H', 'VIERNES 7H A DOMINGO 23H', 'OPEN 24/7', 'Hours', 'Horários', 'Fractional Rate']) {
    assert.equal(findPeriod(ok), undefined, ok);
  }
});

for (const lang of ['en', 'pt', 'es']) {
  test(`no period in hours in the ${lang} texts`, () => {
    read(`locales/${lang}.ts`).split('\n').forEach((line, i) => {
      assert.equal(findPeriod(line), undefined, `locales/${lang}.ts:${i + 1}: ${line.trim()}`);
    });
  });
}

test('no period in hours in the Unique config (names, SEO, amenities, contact)', () => {
  assert.equal(findPeriod(JSON.stringify(motelsConfig.unique, null, 1)), undefined);
});

test('no period in hours in Unique photo names and alt texts', () => {
  for (const file of files('public/assets/unique')) assert.equal(findPeriod(file.replaceAll(/[_/]/g, ' ')), undefined, file);
  const alts = read('config/imageAlts.ts').match(/ {2}'\/assets\/unique\/[^']+': \{\n[\s\S]*?\n {2}\},/g) ?? [];
  assert.ok(alts.length > 0);
  for (const alt of alts) assert.equal(findPeriod(alt), undefined, alt);
});

test('no period in hours in the pages, components, structured data and llms.txt', () => {
  for (const file of [...files('app'), ...files('components'), ...files('lib')].filter((f) => /\.tsx?$/.test(f))) {
    let source = read(file);
    if (file === 'app/llms.txt/route.ts') {
      // Only Unique's entry of the per-motel texts
      const start = source.indexOf('const MOTEL_CONTEXT');
      const end = source.indexOf('\n};\n', start);
      const own = source.slice(start, end).match(/\n {2}unique: \{\n[\s\S]*?\n {2}\},/)?.[0];
      assert.ok(own);
      source = source.slice(0, start) + own + source.slice(end);
    }
    // Tailwind classes such as "top-20 h-64" are not text
    source = source.replace(/[a-z]+-\d[\w./]*/g, ' ');
    source.split('\n').forEach((line) => assert.equal(findPeriod(line), undefined, `${file}: ${line.trim()}`));
  }
});
