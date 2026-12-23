import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { motelsConfig } from '../config/motels.config.ts';
import { uniqueRedirects } from '../config/uniqueRedirects.ts';

const read = (file: string) => readFileSync(join(import.meta.dirname, '..', file), 'utf8');

test('the old suite pages redirect to the suites in the Unique config', () => {
  const rules = uniqueRedirects.filter((r) => r.source.includes(':suite('));
  assert.equal(rules.length, 2);
  const ids = motelsConfig.unique.suites.map((s) => s.id).sort();
  for (const rule of rules) {
    assert.deepEqual(rule.source.match(/:suite\(([^)]+)\)/)?.[1].split('|').sort(), ids);
  }
});

test('every redirect is temporary and limited to a host', () => {
  assert.ok(uniqueRedirects.length > 0);
  for (const rule of uniqueRedirects) {
    assert.equal(rule.permanent, false, rule.source);
    assert.equal(rule.has[0]?.type, 'host', rule.source);
  }
});

test('the redirects only match Unique hosts', () => {
  for (const rule of uniqueRedirects) {
    // Next anchors has values the same way
    const host = new RegExp(`^${rule.has[0].value}$`);
    for (const ok of ['uniquemotel.com', 'www.uniquemotel.com', 'uniquemotel.local', 'nexx-lps-preview-abc123.vercel.app']) {
      assert.match(ok, host);
    }
    for (const other of ['motelmood.com', 'motelnexx.com', 'notuniquemotel.com']) assert.doesNotMatch(other, host);
  }
});

test('Traefik and the domain map know both production hosts', () => {
  const compose = read('docker-compose.unified.yml');
  const map = read('lib/getMotelConfig.ts');
  for (const router of ['unique-web', 'unique-web-secure']) {
    assert.ok(compose.includes(`routers.${router}.rule=Host(\`uniquemotel.com\`) || Host(\`www.uniquemotel.com\`)`), router);
  }
  for (const host of ['uniquemotel.com', 'www.uniquemotel.com']) assert.ok(map.includes(`'${host}': 'unique',`), host);
});
