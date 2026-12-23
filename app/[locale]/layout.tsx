import type { Metadata } from "next";
import { headers } from "next/headers";
import Script from "next/script";
import { getMotelConfigFromHostname, isNoindexHost } from "@/lib/getMotelConfig";
import { generateMotelSchema, generateOtherLocationSchemas } from "@/lib/schemaOrg";
import { LOCALES, Locale } from "@/types/i18n";
import { getTranslationByLocale } from "@/locales";
import { notFound } from "next/navigation";

interface Props {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export async function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const headersList = await headers();
  const hostname = headersList.get('host') || 'localhost';
  const config = getMotelConfigFromHostname(hostname);
  const baseUrl = `https://${config.domain}`;

  return {
    title: config.seo.title,
    description: config.seo.description,
    keywords: config.seo.keywords,
    authors: [{ name: config.name }],
    icons: {
      icon: [
        { url: config.assets.favicon },
        { url: config.assets.favicon, sizes: "16x16", type: "image/x-icon" },
        { url: config.assets.favicon, sizes: "32x32", type: "image/x-icon" },
      ],
      shortcut: config.assets.favicon,
      apple: config.assets.favicon,
    },
    openGraph: {
      title: config.name,
      description: config.seo.description,
      type: "website",
      locale: locale.replace('-', '_'),
      alternateLocale: LOCALES.filter(l => l !== locale).map(l => l.replace('-', '_')),
      url: `${baseUrl}/${locale}`,
    },
    alternates: {
      canonical: `${baseUrl}/${locale}`,
      languages: {
        "en-US": `${baseUrl}/en-US`,
        "pt-BR": `${baseUrl}/pt-BR`,
        "es-ES": `${baseUrl}/es-ES`,
        "x-default": `${baseUrl}/en-US`,
      },
    },
    // Motels still on a test host stay out of search engines
    ...(isNoindexHost(config, hostname) && { robots: { index: false, follow: false } }),
    // Only motels with a token get the tag, so it never leaks to another domain
    ...(config.seo.googleSiteVerification && {
      verification: { google: config.seo.googleSiteVerification },
    }),
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  const headersList = await headers();
  const hostname = headersList.get('host') || 'localhost';
  const config = getMotelConfigFromHostname(hostname);

  // Validate locale
  if (!LOCALES.includes(locale as Locale)) {
    notFound();
  }

  return (
    <>
      {/* First Tab stop on every page: lets keyboard users jump past the
          navigation (WCAG 2.4.1). Both pages put id="main-content" on <main>. */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:font-medium focus:text-foreground focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-ring"
      >
        {getTranslationByLocale(locale as Locale).nav.skipToContent}
      </a>

      {/* Google Tag Manager - placed as high as possible in head */}
      {config.seo.googleTagManager && (
        <Script
          id="gtm-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','${config.seo.googleTagManager}');`,
          }}
        />
      )}

      {/* Google Analytics */}
      {config.seo.googleAnalytics && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${config.seo.googleAnalytics}`}
            strategy="afterInteractive"
          />
          <Script
            id="ga-config"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${config.seo.googleAnalytics}');`,
            }}
          />
        </>
      )}

      {/* hreflang comes from alternates.languages in generateMetadata above.
          Don't add <link rel="alternate"> tags here: a second, relative set
          pointed en-US at "/" (a redirect) and contradicted the first. */}

      {/* Schema.org JSON-LD — structured data for AI crawlers and search engines */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateMotelSchema(config, locale)) }}
      />
      {generateOtherLocationSchemas(config, locale).map((schema) => (
        <script
          key={schema.name}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      {children}
    </>
  );
}
