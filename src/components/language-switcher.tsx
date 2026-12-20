"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LOCALE_COOKIE,
  LOCALE_COOKIE_MAX_AGE,
  localeMeta,
  locales,
  parsePath,
  path,
  type Locale,
} from "@/i18n/config";
import { useI18n } from "@/i18n/context";
import s from "./language-switcher.module.css";

/**
 * Mémorise le choix manuel. Le proxy lit ce cookie avant les préférences du
 * navigateur : la langue choisie est donc conservée aux visites suivantes.
 */
function remember(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale};path=/;max-age=${LOCALE_COOKIE_MAX_AGE};samesite=lax`;
}

export function LanguageSwitcher() {
  const { locale, shell } = useI18n();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  // La page courante est conservée : on relit la route depuis l'URL, quelle que
  // soit la langue de ses segments, puis on la réécrit dans la langue visée.
  const current = parsePath(pathname);
  const target = (next: Locale) =>
    current.route ? path(next, current.route, current.slug) : path(next, "home");

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={root} className={s.switcher} data-open={open}>
      {/* Mobile : la langue active, les autres dans un panneau replié. */}
      <button
        type="button"
        className={`${s.trigger} type-meta !tracking-[0.1em]`}
        aria-expanded={open}
        aria-controls="language-panel"
        aria-label={shell.a11y.languageSelector}
        onClick={() => setOpen((value) => !value)}
      >
        <span>{localeMeta[locale].short}</span>
      </button>

      <div id="language-panel" className={s.panel}>
        {locales.map((item) =>
          item === locale ? (
            <span key={item} className={`${s.option} type-meta !tracking-[0.1em]`} aria-current="true">
              <span className={s.code}>{localeMeta[item].short}</span>
              <span className={s.name} lang={localeMeta[item].lang}>
                {localeMeta[item].name}
              </span>
            </span>
          ) : (
            <Link
              key={item}
              href={target(item)}
              hrefLang={localeMeta[item].hreflang}
              lang={localeMeta[item].lang}
              className={`${s.option} type-meta !tracking-[0.1em]`}
              onClick={() => { remember(item); setOpen(false); }}
            >
              <span className={s.code}>{localeMeta[item].short}</span>
              <span className={s.name}>{localeMeta[item].name}</span>
            </Link>
          ),
        )}
      </div>

      {/* Desktop : les trois langues en ligne. */}
      <div className={`${s.inline} type-meta !tracking-[0.1em]`} aria-label={shell.a11y.languageSelector}>
        {locales.map((item, index) => (
          <span key={item} className="contents">
            {index > 0 ? (
              <span className={s.separator} aria-hidden="true">
                /
              </span>
            ) : null}
            {item === locale ? (
              <span aria-current="true" aria-label={`${shell.a11y.currentLanguage} : ${localeMeta[item].name}`}>
                {localeMeta[item].short}
              </span>
            ) : (
              <Link
                href={target(item)}
                hrefLang={localeMeta[item].hreflang}
                aria-label={localeMeta[item].name}
                onClick={() => remember(item)}
              >
                {localeMeta[item].short}
              </Link>
            )}
          </span>
        ))}
      </div>
    </div>
  );
}
