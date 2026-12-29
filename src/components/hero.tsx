import Link from "next/link";
import { AnalogSurface } from "./analog-surface";
import { NoyauFallback } from "./noyau/noyau-fallback";
import { NoyauStage } from "./noyau/noyau-stage";
import { path, type Locale } from "@/i18n/config";
import { showreelDuration, showreelText } from "@/i18n/showreel";
import type { Glyphs } from "@/i18n/glyphs";
import type { Dictionary } from "@/i18n/types";
import styles from "./hero.module.css";

export function Hero({
  locale,
  t,
  glyphs,
}: {
  locale: Locale;
  t: Dictionary["hero"];
  glyphs: Glyphs;
}) {
  return (
    <section id="haut" data-hero className={styles.hero}>
      <div className={styles.stage}>
        <div className={styles.paper} aria-hidden="true" />

        <h1 className={styles.name} aria-label={`${t.firstName} ${t.lastName}`}>
          <span className={styles.first}>{t.firstName}</span>
          <span className={styles.last}><span className={styles.ink}>{t.lastName}</span><span className={styles.period}>.</span></span>
        </h1>

        <div className={styles.world} aria-hidden="true">
          <NoyauStage>
            <div className={styles.fallback}>
              <NoyauFallback className="h-full w-full" />
            </div>
          </NoyauStage>
        </div>


        <div className={styles.copy}>
          <p className={styles.role}>{t.role[0]}<br />{t.role[1]}</p>
          <p className={styles.description}>{t.description}</p>
          <div className={styles.actions}>
            <Link href={path(locale, "projects")} className={styles.button}>
              <span>{t.cta}</span><span className={styles.arrow} aria-hidden="true">{glyphs.open}</span>
            </Link>
            <a href="#showreel" className={styles.filmLink}>
              <span className={styles.filmPlay} aria-hidden="true"><span /></span>
              <span>{showreelText[locale].watch}<small>{showreelDuration}</small></span>
            </a>
          </div>
        </div>

        <Link href={path(locale, "contact")} className={styles.contact}>
          <span>{t.contact}</span><span aria-hidden="true">{glyphs.open}</span>
        </Link>

        <AnalogSurface className={styles.emulsion} />
        <div className={styles.edge} aria-hidden="true"><span /><span /><span /><span /></div>
      </div>
    </section>
  );
}
