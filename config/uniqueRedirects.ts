// Temporary redirects from the old Softo site's pages at uniquemotel.com.
// Every rule is limited to Unique's hosts, so no other motel is affected.
// No "@/" imports here: the tests import this file directly.

// Next anchors the value (^...$) and matches it against the Host without port
const has = [
  {
    type: 'host' as const,
    value: '(?:(?:www\\.)?uniquemotel\\.com|uniquemotel\\.local|nexx-lps-preview[a-z0-9-]*\\.vercel\\.app)',
  },
];

const suite = ':suite(soft|unique|unique-plus|jacuzzi-vip|305|pool)';

// [old path without locale, new path under the locale]. Order matters.
const pages: [source: string, destination: string][] = [
  [`/unique-hialeah/${suite}/:rest*`, '/suites/:suite'],
  ['/unique-hialeah/:rest*', ''],
  ['/reservation/:rest*', ''],
  ['/account/:rest*', ''],
  ['/login', ''],
  ['/sign-up', ''],
  ['/reset-password', ''],
  ['/terms', ''],
  ['/privacy-policy', ''],
];

// Redirects run before the middleware, so both forms of each path are needed
export const uniqueRedirects = pages.flatMap(([source, destination]) => [
  {
    source: `/:locale(en-US|pt-BR|es-ES)${source}`,
    destination: `/:locale${destination}`,
    has,
    permanent: false,
  },
  { source, destination: `/en-US${destination}`, has, permanent: false },
]);
