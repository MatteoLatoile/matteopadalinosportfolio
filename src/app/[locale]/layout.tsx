import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { display } from "../fonts";
import { RouteLoader } from "@/components/route-loader";
import { ReferralCapture } from "@/components/referral-capture";
import { I18nProvider } from "@/i18n/context";
import { directionOf, localeMeta, locales, type Locale } from "@/i18n/config";
import { getDictionary, resolveLocale, shellOf } from "@/i18n/dictionary";
import { alternatesFor, siteUrl } from "@/lib/seo";
import "../globals.css";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = await getDictionary(locale);
  const meta = localeMeta[locale];

  return {
    metadataBase: new URL(siteUrl),
    title: { default: t.meta.title, template: t.meta.titleTemplate },
    description: t.meta.description,
    applicationName: t.meta.siteName,
    authors: [{ name: t.meta.siteName }],
    creator: t.meta.siteName,
    robots: { index: true, follow: true },
    alternates: alternatesFor(locale, "home"),
    openGraph: {
      type: "website",
      locale: meta.openGraph,
      alternateLocale: locales.filter((item) => item !== locale).map((item) => localeMeta[item].openGraph),
      siteName: t.meta.siteName,
      title: t.meta.title,
      description: t.meta.description,
      url: `${siteUrl}/${locale}`,
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#fafbfb",
  colorScheme: "light",
};

/**
 * Pose `js-motion` sur <html> avant la peinture.
 * Sans JavaScript ou en mouvement réduit, la classe n'est jamais posée :
 * les sections restent visibles au lieu d'attendre une animation.
 */
const motionFlag = `(function(){try{if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.classList.add("js-motion")}}catch(e){}})()`;

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const locale: Locale = await resolveLocale(params);
  const t = await getDictionary(locale);
  const dir = directionOf(locale);

  return (
    // `lang` et `dir` sont rendus côté serveur : la langue est portée par l'URL,
    // il n'y a donc ni bascule après hydratation ni clignotement au chargement.
    <html lang={localeMeta[locale].lang} dir={dir} className={`${display.variable} h-full`} suppressHydrationWarning>
      {/* Le préchargement des polices arabes est posé par `proxy.ts` sous forme
          d'en-tête HTTP `Link`, uniquement sur les documents `/ar`. Dans le
          balisage, React hisserait ces liens dans la page dès qu'une route
          arabe est préchargée depuis le sélecteur de langue, et les visiteurs
          français ou anglais téléchargeraient les fichiers pour rien. */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionFlag }} />
      </head>
      <body className="relative min-h-full bg-paper text-ink antialiased">
        <I18nProvider locale={locale} shell={shellOf(t)}>
          {/* Papier millimétré, derrière tout le contenu. */}
          <div aria-hidden="true" className="paper-grid" />
          <a
            href="#contenu"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:start-4 focus:z-[90] focus:bg-ink focus:px-4 focus:py-2 focus:text-paper type-meta"
          >
            {t.a11y.skipToContent}
          </a>
          <Suspense fallback={null}>
            <RouteLoader />
            <ReferralCapture />
          </Suspense>
          {children}
          <div aria-hidden="true" className="grain-field" />
        </I18nProvider>
      </body>
    </html>
  );
}
