"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { parsePath } from "@/i18n/config";
import { useI18n } from "@/i18n/context";
import styles from "./route-loader.module.css";

const normalize = (path: string) => path.replace(/\/+$/, "") || "/";

export function RouteLoader() {
  const pathname = usePathname();
  const { shell, axis } = useI18n();
  const overlay = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLSpanElement>(null);
  const previousPath = useRef<string | null>(null);
  const control = useRef<{ commit: (path: string) => void } | null>(null);

  const titles = shell.loaderTitles;
  const fallback = shell.loader.fallback;

  const titleFor = (path: string) => {
    const { route, slug } = parsePath(path);
    const key = slug ?? route;
    return (key && titles[key]) || fallback;
  };

  /** Une URL est « couverte » dès qu'elle correspond à une route connue. */
  const supported = (path: string) => Boolean(parsePath(path).route);

  /**
   * L'orchestration ci-dessous est posée une seule fois. La langue, elle, peut
   * changer en cours de navigation : on en garde une copie à jour, lue au
   * moment où une transition démarre.
   */
  const latest = useRef({ titleFor, axis });
  useEffect(() => {
    latest.current = { titleFor, axis };
  });

  useLayoutEffect(() => {
    const root = overlay.current;
    const name = title.current;
    if (!root || !name) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const panels = root.querySelectorAll<HTMLElement>("[data-shutter]");
    const content = root.querySelector<HTMLElement>("[data-loader-content]");
    const chrome = root.querySelector<HTMLElement>("[data-chrome]");
    const line = root.querySelector<HTMLElement>("[data-loader-line]");
    const metadata = root.querySelectorAll<HTMLElement>("[data-loader-meta]");
    let sequence: gsap.core.Timeline | undefined;
    let timer: number | undefined;
    let deadline: number | undefined;
    let active = false;
    let closing = false;
    let target = "";
    let started = 0;

    const clearTimers = () => {
      window.clearTimeout(timer);
      window.clearTimeout(deadline);
    };

    const hide = () => {
      clearTimers();
      sequence?.kill();
      active = false;
      closing = false;
      root.dataset.phase = "idle";
    };

    const close = () => {
      if (!active || closing) return;
      clearTimers();
      if (motion.matches) { hide(); return; }
      closing = true;
      sequence?.kill();
      sequence = gsap.timeline({ onComplete: hide });
      sequence
        .to(line, { scaleX: 1, duration: .14, ease: "power2.out" }, 0)
        .to(name, { yPercent: -118, duration: .34, ease: "power3.in" }, .04)
        .to(chrome, { scaleX: 1.6, autoAlpha: 0, duration: .24, ease: "power2.in" }, .03)
        .to(metadata, { autoAlpha: 0, duration: .16 }, .07)
        .to(content, { autoAlpha: 0, duration: .12 }, .25)
        .to(panels[0], { yPercent: -101, duration: .49, ease: "power4.inOut" }, .17)
        .to(panels[1], { yPercent: 101, duration: .53, ease: "power4.inOut" }, .20);
    };

    const begin = (path: string) => {
      if (motion.matches) { hide(); return; }
      clearTimers();
      sequence?.kill();
      target = normalize(path);
      started = performance.now();
      active = true;
      closing = false;
      name.textContent = latest.current.titleFor(target);
      root.dataset.phase = "active";
      // Le liseré traverse l'écran dans le sens de lecture.
      const sweep = latest.current.axis;
      gsap.set(panels, { yPercent: 0 });
      gsap.set(content, { autoAlpha: 1 });
      gsap.set(metadata, { autoAlpha: 0, y: 8 });
      gsap.set(name, { yPercent: 110, skewY: 5 });
      gsap.set(chrome, { xPercent: -115 * sweep, scaleX: .6, autoAlpha: 1 });
      gsap.set(line, { scaleX: .08 });
      sequence = gsap.timeline();
      sequence
        .to(name, { yPercent: 0, skewY: 0, duration: .48, ease: "expo.out" }, .02)
        .to(chrome, { xPercent: 75 * sweep, scaleX: 1, duration: .63, ease: "power3.inOut" }, 0)
        .to(metadata, { y: 0, autoAlpha: 1, duration: .32, stagger: .05 }, .08)
        .to(line, { scaleX: .73, duration: .62, ease: "power3.out" }, .05);
      // Do not keep a blocked or cancelled navigation covered indefinitely.
      deadline = window.setTimeout(close, 6500);
    };

    const commit = (path: string) => {
      if (motion.matches) { hide(); return; }
      const normalized = normalize(path);
      if (!active || closing || target !== normalized) begin(normalized);
      window.clearTimeout(timer);
      timer = window.setTimeout(close, Math.max(0, 540 - (performance.now() - started)));
    };

    // Observe ordinary same-origin navigation without taking over Next's Link,
    // preserving prefetch, focus, history, modified clicks and hash links.
    const onClick = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey ||
          event.shiftKey || event.altKey || event.defaultPrevented) return;
      if (!(event.target instanceof Element)) return;
      const anchor = event.target.closest<HTMLAnchorElement>("a[href]");
      if (!anchor || anchor.hasAttribute("download") ||
          (anchor.target && anchor.target !== "_self")) return;
      const url = new URL(anchor.href, location.href);
      if (url.origin !== location.origin || !supported(url.pathname) ||
          normalize(url.pathname) === normalize(location.pathname)) return;
      begin(url.pathname);
    };

    const onPop = () => {
      if (normalize(location.pathname) !== normalize(previousPath.current ?? location.pathname)) {
        begin(location.pathname);
      }
    };

    const onPreference = () => { if (motion.matches) hide(); };
    const onPageShow = (event: PageTransitionEvent) => { if (event.persisted) hide(); };
    document.addEventListener("click", onClick, true);
    window.addEventListener("popstate", onPop);
    window.addEventListener("pageshow", onPageShow);
    motion.addEventListener("change", onPreference);
    control.current = { commit };
    commit(location.pathname);

    return () => {
      hide();
      control.current = null;
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("pageshow", onPageShow);
      motion.removeEventListener("change", onPreference);
    };
  }, []);

  useLayoutEffect(() => {
    if (previousPath.current !== null && previousPath.current !== pathname) {
      control.current?.commit(pathname);
    }
    previousPath.current = pathname;
  }, [pathname]);

  return (
    <div ref={overlay} className={styles.overlay} data-phase="initial" aria-hidden="true">
      <div className={styles.panelTop} data-shutter />
      <div className={styles.panelBottom} data-shutter />
      <div className={styles.content} data-loader-content>
        <div className={styles.top} data-loader-meta>
          <span>{shell.siteName}</span><span>{shell.loader.loading}</span>
        </div>
        <div className={styles.center}>
          <div className={styles.titleMask}>
            <span className={styles.title} ref={title}>{titleFor(pathname)}</span>
          </div>
          <div className={styles.chromeMask}><div className={styles.chrome} data-chrome /></div>
        </div>
        <div className={styles.bottom} data-loader-meta>
          <div className={styles.track}><span data-loader-line /></div>
        </div>
      </div>
    </div>
  );
}
