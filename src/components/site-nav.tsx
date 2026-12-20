"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useI18n } from "@/i18n/context";
import type { RouteId } from "@/i18n/config";
import { LanguageSwitcher } from "./language-switcher";

const sections: ReadonlyArray<RouteId> = ["projects", "expertise", "about", "contact"];

export function SiteNav({ hideOnHero = true }: { hideOnHero?: boolean }) {
  const { shell, href } = useI18n();
  const [visible, setVisible] = useState(!hideOnHero);

  useEffect(() => {
    if (!hideOnHero) return;
    const hero = document.getElementById("haut");
    const update = () => {
      const heroEnd = hero ? hero.getBoundingClientRect().bottom + window.scrollY : 0;
      const threshold = Math.max(window.innerHeight, heroEnd);
      setVisible(window.scrollY >= threshold - 1);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [hideOnHero]);
  return (
    <header
      aria-hidden={!visible}
      inert={!visible}
      data-visible={visible}
      className={`fixed inset-x-0 top-0 z-50 border-b border-line bg-paper/80 backdrop-blur-[6px] transition-[transform,opacity,visibility] duration-500 ease-out motion-reduce:transition-none ${visible ? "visible translate-y-0 opacity-100" : "invisible -translate-y-full opacity-0 pointer-events-none"}`}
    >
      <nav aria-label={shell.a11y.mainNavigation} className="shell flex items-center justify-between gap-6 py-4">
        {/* Sous 640 px la place manque : les sections priment sur la signature. */}
        <Link
          href={href("home")}
          className="type-meta hidden shrink-0 transition-colors hover:!text-mint-deep sm:block"
        >
          <img src="/branding/logo.webp" alt="Mattéo Padalino" width={600} height={123} className="h-auto w-[165px] object-contain" />
        </Link>

        <ul className="flex w-full items-center justify-between gap-1 sm:w-auto sm:justify-end sm:gap-8">
          <li className="sm:hidden">
            <Link href={href("home")} className="type-meta whitespace-nowrap !tracking-[0.06em]">
              {shell.nav.home}
            </Link>
          </li>
          {sections.map((section) => (
            <li key={section}>
              <Link
                href={href(section)}
                className="type-meta whitespace-nowrap !tracking-[0.06em] transition-colors hover:!text-mint-deep focus-visible:!text-mint-deep sm:!tracking-[0.18em]"
              >
                {shell.nav[section]}
              </Link>
            </li>
          ))}
          <li className="shrink-0">
            <LanguageSwitcher />
          </li>
        </ul>
      </nav>
    </header>
  );
}
