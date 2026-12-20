import Link from "next/link";
import { headers } from "next/headers";
import { SiteNav } from "@/components/site-nav";
import { I18nProvider } from "@/i18n/context";
import { defaultLocale, directionOf, isLocale, localeMeta, path, type Locale } from "@/i18n/config";
import { getDictionary, shellOf } from "@/i18n/dictionary";
import { glyphsFor } from "@/i18n/glyphs";
import { display } from "../fonts";
import "../globals.css";
import styles from "./not-found.module.css";

/**
 * Page Â« introuvable Â», traduite et dans le sens de lecture de la langue.
 *
 * La racine de l'application Ã©tant un segment dynamique (`app/[locale]`), Next
 * rend cette frontiÃ¨re dans sa propre enveloppe, en dehors du layout racine :
 * la feuille de styles et la police sont donc importÃ©es ici, et `lang` / `dir`
 * sont posÃ©s sur <html> avant la peinture.
 */
export default async function NotFound() {
  const segment = (await headers()).get("x-portfolio-locale");
  const locale: Locale = segment && isLocale(segment) ? segment : defaultLocale;
  const t = await getDictionary(locale);
  const glyphs = glyphsFor(locale);

  const documentAttributes =
    `(function(){var e=document.documentElement;` +
    `e.lang=${JSON.stringify(localeMeta[locale].lang)};` +
    `e.dir=${JSON.stringify(directionOf(locale))};` +
    `e.classList.add(${JSON.stringify(display.variable)},"h-full")})()`;

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: documentAttributes }} />
      <div className="relative min-h-full bg-paper text-ink antialiased">
        <I18nProvider locale={locale} shell={shellOf(t)}>
          <div aria-hidden="true" className="paper-grid" />
          <SiteNav hideOnHero={false} />
          <main id="contenu" className={styles.page}>
            <p className={styles.code}>{t.notFound.code}</p>
            <h1 className={styles.title}>
              {t.notFound.title[0]}
              <br />
              <em>{t.notFound.title[1]}</em>
            </h1>
            <p className={styles.lead}>{t.notFound.lead}</p>
            <div className={styles.actions}>
              <Link className={styles.primary} href={path(locale, "home")}>
                <span>{t.notFound.home}</span>
                <span aria-hidden="true">{glyphs.open}</span>
              </Link>
              <Link className={styles.secondary} href={path(locale, "projects")}>
                {t.notFound.projects} {glyphs.forward}
              </Link>
            </div>
          </main>
          <div aria-hidden="true" className="grain-field" />
        </I18nProvider>
      </div>
    </>
  );
}
