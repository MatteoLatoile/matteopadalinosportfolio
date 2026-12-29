"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { useI18n } from "@/i18n/context";
import type { RouteId } from "@/i18n/config";
import { LanguageSwitcher } from "./language-switcher";

const sections: ReadonlyArray<RouteId> = [
  "projects",
  "expertise",
  "about",
  "partners",
  "contact",
];

const mobileSections: ReadonlyArray<RouteId> = [
  "home",
  ...sections,
];

export function SiteNav({
  hideOnHero = true,
}: {
  hideOnHero?: boolean;
}) {
  const { shell, href } = useI18n();
  const pathname = usePathname();

  const [visible, setVisible] = useState(!hideOnHero);
  const [open, setOpen] = useState(false);

  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  const language = pathname.split("/")[1];
  const isArabic = language === "ar";

  const labels =
    language === "fr"
      ? { open: "Ouvrir le menu", close: "Fermer le menu", menu: "Navigation", languages: "Langue" }
      : language === "ar"
      ? { open: "\u0641\u062a\u062d \u0627\u0644\u0642\u0627\u0626\u0645\u0629", close: "\u0625\u063a\u0644\u0627\u0642 \u0627\u0644\u0642\u0627\u0626\u0645\u0629", menu: "\u0627\u0644\u062a\u0646\u0642\u0644", languages: "\u0627\u0644\u0644\u063a\u0629" }
      : { open: "Open menu", close: "Close menu", menu: "Navigation", languages: "Language" };

  useEffect(() => {
    const update = () => {
      if (!hideOnHero || window.innerWidth < 1024) {
        setVisible(true);
        return;
      }

      const hero = document.getElementById("haut");
      const heroEnd = hero
        ? hero.getBoundingClientRect().bottom + window.scrollY
        : 0;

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

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const resize = () => {
      if (window.innerWidth >= 1024) {
        setOpen(false);
      }
    };

    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }

      if (event.key === "Tab") {
        const elements = [
          buttonRef.current,
          ...Array.from(
            menuRef.current?.querySelectorAll<HTMLElement>(
              'a[href], button:not([disabled]), [tabindex="0"]'
            ) ?? []
          ).filter((element) => element.getClientRects().length > 0),
        ].filter(Boolean) as HTMLElement[];

        const first = elements[0];
        const last = elements[elements.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKey);
    firstLinkRef.current?.focus({ preventScroll: true });

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  useEffect(() => {
    if (!open || !menuRef.current) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) return;

    const context = gsap.context(() => {
      const timeline = gsap.timeline();

      timeline
        .fromTo(
          menuRef.current,
          { opacity: 0, y: -12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            ease: "power3.out",
          }
        )
        .fromTo(
          "[data-mobile-menu-label]",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.35 },
          "-=0.2"
        )
        .fromTo(
          "[data-mobile-menu-item]",
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.075,
            ease: "power4.out",
          },
          "-=0.25"
        )
        .fromTo(
          "[data-mobile-menu-footer]",
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            ease: "power3.out",
          },
          "-=0.3"
        );
    }, menuRef);

    return () => context.revert();
  }, [open]);

  const isActive = (section: RouteId) =>
    pathname.replace(/\/$/, "") === href(section).replace(/\/$/, "");

  return (
    <header
      aria-hidden={!visible}
      inert={!visible}
      data-visible={visible}
      className={`fixed inset-x-0 top-0 z-50 border-b border-line bg-paper/80 backdrop-blur-[6px] transition-[transform,opacity,visibility] duration-500 ease-out motion-reduce:transition-none ${
        visible
          ? "visible translate-y-0 opacity-100"
          : "invisible -translate-y-full opacity-0 pointer-events-none"
      }`}
    >
      <nav
        aria-label={shell.a11y.mainNavigation}
        className="shell relative z-20 flex items-center justify-between gap-6 py-4"
      >
        <Link
          href={href("home")}
          onClick={() => setOpen(false)}
          className="relative shrink-0 transition-opacity hover:opacity-70"
        >
          <Image
            src="/branding/logo.webp"
            alt={"Matt\u00e9o Padalino"}
            width={600}
            height={123}
            priority
            className="h-auto w-[145px] object-contain lg:w-[165px]"
          />
        </Link>

        {/* Desktop navigation */}
        <ul className="hidden items-center justify-end gap-5 lg:flex xl:gap-8">
          {sections.map((section) => (
            <li key={section}>
              <Link
                href={href(section)}
                aria-current={isActive(section) ? "page" : undefined}
                className="type-meta whitespace-nowrap !tracking-[0.18em] transition-colors hover:!text-mint-deep focus-visible:!text-mint-deep"
              >
                {shell.nav[section]}
              </Link>
            </li>
          ))}

          <li className="shrink-0">
            <LanguageSwitcher />
          </li>
        </ul>

        {/* Mobile burger */}
        <button
          ref={buttonRef}
          type="button"
          aria-label={open ? labels.close : labels.open}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((value) => !value)}
          className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line transition-colors hover:border-current lg:hidden"
        >
          <span
            className={`absolute h-px w-5 bg-current transition-transform duration-300 motion-reduce:transition-none ${
              open ? "rotate-45" : "-translate-y-[4px]"
            }`}
          />

          <span
            className={`absolute h-px w-5 bg-current transition-transform duration-300 motion-reduce:transition-none ${
              open ? "-rotate-45" : "translate-y-[4px]"
            }`}
          />
        </button>
      </nav>

      {/* Mobile fullscreen menu */}
      {open && (
        <div
          id="mobile-navigation"
          ref={menuRef}
          dir={isArabic ? "rtl" : "ltr"}
          className="absolute inset-x-0 top-full z-10 flex h-[calc(100dvh-77px)] flex-col overflow-y-auto overscroll-contain border-t border-line bg-paper/95 backdrop-blur-xl lg:hidden"
        >
          <div className="shell flex min-h-full flex-col justify-between py-10 sm:py-14">

            <div>
              <div
                data-mobile-menu-label
                className="type-meta mb-8 flex items-center gap-3 opacity-60"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-mint-deep" />
                {labels.menu}
              </div>

              <ul className="flex flex-col">
                {mobileSections.map((section, index) => (
                  <li
                    key={section}
                    className="overflow-hidden border-b border-line"
                  >
                    <Link
                      ref={index === 0 ? firstLinkRef : undefined}
                      data-mobile-menu-item
                      href={href(section)}
                      aria-current={isActive(section) ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className={`group flex items-center gap-4 py-5 transition-colors sm:py-7 ${
                        isActive(section)
                          ? "text-mint-deep"
                          : "hover:text-mint-deep"
                      }`}
                    >
                      <span className="type-meta shrink-0 text-[10px] opacity-50">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="min-w-0 flex-1 text-[clamp(1.65rem,7vw,4.5rem)] font-medium leading-tight tracking-tight">
                        {shell.nav[section]}
                      </span>

                      <span
                        aria-hidden="true"
                        className={`shrink-0 text-xl transition-transform duration-300 ${
                          isArabic
                            ? "group-hover:-translate-x-1"
                            : "group-hover:translate-x-1"
                        }`}
                      >
                        {isArabic ? "\u2196" : "\u2197"}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div
              data-mobile-menu-footer
              className="mt-12 flex flex-wrap items-center justify-between gap-6"
            >
              <div className="flex flex-col gap-3">
                <span className="type-meta opacity-50">
                  {labels.languages}
                </span>

                <LanguageSwitcher />
              </div>

              <span className="type-meta opacity-40">
                {"Matt\u00e9o Padalino"}
              </span>
            </div>

          </div>
        </div>
      )}
    </header>
  );
}