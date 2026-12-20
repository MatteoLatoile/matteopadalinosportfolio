"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useI18n } from "@/i18n/context";
import { scrollState } from "@/lib/scroll-state";

/**
 * Unique système de scroll du site.
 *
 * - Enregistre ScrollTrigger une seule fois.
 * - Révèle les blocs `[data-reveal]` avec un seul et même primitif.
 * - Écrit la progression du hero dans `scrollState`, que la scène 3D lit.
 *
 * Aucun scroll hijacking : le scroll reste celui du navigateur.
 * Si GSAP échoue à charger, la classe `js-motion` est retirée et tout le
 * contenu redevient visible.
 */
/**
 * Découpes utilisées pour révéler un mot.
 * `inset(top right bottom left)` : clipper par la droite révèle depuis la
 * gauche. En lecture RTL, la révélation part de la droite — même timeline,
 * valeurs miroir.
 */
const clipFrom = (reversed: boolean) => (reversed ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)");
const clipTo = (reversed: boolean) => (reversed ? "inset(0 0 0 0%)" : "inset(0 0% 0 0)");

export function MotionProvider() {
  const pathname = usePathname();
  const { axis, rtl } = useI18n();
  useEffect(() => {
    const root = document.documentElement;
    const animated = root.classList.contains("js-motion");

    const onPointerMove = (event: PointerEvent) => {
      scrollState.pointerX = (event.clientX / window.innerWidth) * 2 - 1;
      scrollState.pointerY = (event.clientY / window.innerHeight) * 2 - 1;
      scrollState.pointerActive = true;
    };

    const onPointerLeave = () => {
      scrollState.pointerActive = false;
    };

    if (animated) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.addEventListener("pointerleave", onPointerLeave, { passive: true });
    }

    let dispose: (() => void) | undefined;
    let cancelled = false;

    const setup = async () => {
      if (!animated) return;

      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);

      if (cancelled) return;

      gsap.registerPlugin(ScrollTrigger);

      const context = gsap.context(() => {
        // Révélation unique, réutilisée partout.
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
          gsap.to(element, {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            clearProps: "willChange",
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              once: true,
            },
          });
        });

        // Même révélation, décalée, pour les listes.
        gsap.utils.toArray<HTMLElement>("[data-reveal-stagger]").forEach((group) => {
          gsap.to(Array.from(group.children), {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: "power3.out",
            stagger: 0.07,
            clearProps: "willChange",
            scrollTrigger: {
              trigger: group,
              start: "top 85%",
              once: true,
            },
          });
        });

        // Micro-déformation du titre : pendant la transition d'entrée seulement.
        const headline = document.querySelector<HTMLElement>("[data-headline]");
        if (headline) {
          gsap.fromTo(
            headline,
            { fontStretch: "104%", letterSpacing: "-0.012em" },
            {
              fontStretch: "125%",
              letterSpacing: "-0.045em",
              duration: 1.4,
              ease: "expo.out",
              clearProps: "fontStretch,letterSpacing",
            },
          );
        }

        // Progression du hero → dispersion de la sculpture. Scrub, pas de pin.
        const hero = document.querySelector<HTMLElement>("[data-hero]");
        if (hero) {
          ScrollTrigger.create({
            trigger: hero,
            start: "top top",
            end: "bottom top",
            scrub: true,
            onUpdate: (self) => {
              scrollState.heroExit = self.progress;
              hero.style.setProperty("--hero-exit", self.progress.toFixed(4));
            },
          });
        }
      });

      // Manifesto: one native-scroll timeline, independently cropped and
      // offset typography. The sticky stage is only enabled on roomy screens.
      const manifesto = document.querySelector<HTMLElement>("[data-manifesto]");
      const media = gsap.matchMedia();
      if (manifesto) {
        media.add("(min-width: 741px) and (min-height: 580px) and (prefers-reduced-motion: no-preference)", () => {
          const words = Array.from(manifesto.querySelectorAll<HTMLElement>("[data-manifesto-word]"));
          const fill = manifesto.querySelector<HTMLElement>("[data-manifesto-fill]");
          const copy = manifesto.querySelector<HTMLElement>("[data-manifesto-copy]");
          const halo = manifesto.querySelector<HTMLElement>("[data-manifesto-halo]");
          if (words.length !== 3 || !fill || !copy || !halo) return;
          manifesto.dataset.motion = "on";
          // Les mots 1 et 3 se dévoilent dans le sens de lecture, le mot 2 à
          // contresens : c'est la composition d'origine, simplement mise en
          // miroir quand la page est en RTL.
          const forward = rtl;
          const backward = !rtl;
          gsap.set(words[0], { xPercent: -38 * axis, yPercent: 105, clipPath: clipFrom(forward) });
          gsap.set(words[1], { xPercent: 45 * axis, yPercent: -75, clipPath: clipFrom(backward) });
          gsap.set(words[2], { xPercent: -22 * axis, yPercent: 105, clipPath: clipFrom(forward) });
          gsap.set(fill, { clipPath: clipFrom(forward) });
          gsap.set(copy, { autoAlpha: 0, y: 32 });
          const sequence = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: manifesto,
              start: "top 90%",
              end: "bottom bottom",
              scrub: 0.7,
              invalidateOnRefresh: true,
            },
          });
          sequence
            .to(words[0], { xPercent: 0, yPercent: 0, clipPath: clipTo(forward), duration: .22, ease: "power2.out" }, 0)
            .to(words[1], { xPercent: 0, yPercent: 0, clipPath: clipTo(backward), duration: .24, ease: "power2.out" }, .07)
            .to(words[2], { xPercent: 0, yPercent: 0, clipPath: clipTo(forward), duration: .26, ease: "power2.out" }, .14)
            .to(fill, { clipPath: clipTo(forward), duration: .36, ease: "sine.inOut" }, .42)
            .to(copy, { autoAlpha: 1, y: 0, duration: .22, ease: "power2.out" }, .29)
            .to(words[0], { xPercent: 18 * axis, scaleX: 1.035, duration: .36, ease: "sine.inOut" }, .42)
            .to(words[1], { xPercent: -19 * axis, scaleX: .96, duration: .36, ease: "sine.inOut" }, .47)
            .to(words[2], { xPercent: 12 * axis, scaleX: 1.035, duration: .30, ease: "sine.inOut" }, .53)
            .to(halo, { xPercent: -12 * axis, yPercent: 8, rotation: 9 * axis, duration: 1 }, 0);
          return () => { delete manifesto.dataset.motion; };
        });
        media.add("((max-width: 740px) or (max-height: 579px)) and (prefers-reduced-motion: no-preference)", () => {
          const words = Array.from(manifesto.querySelectorAll<HTMLElement>("[data-manifesto-word]"));
          words.forEach((word, index) => {
            gsap.from(word, {
              xPercent: (index === 1 ? 23 : -23) * axis,
              autoAlpha: 0,
              duration: .7,
              ease: "power3.out",
              scrollTrigger: { trigger: word.parentElement, start: "top 93%", once: true },
            });
          });
        });
      }

      const process = document.querySelector<HTMLElement>("[data-process]");
      if (process) {
        media.add("(min-width: 741px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)", () => {
          const steps = [...process.querySelectorAll<HTMLElement>("[data-process-step]")];
          process.dataset.processMotion = "on";
          const state = { progress: 0 };
          const update = () => {
            process.dataset.processProgress = state.progress.toFixed(4);
            const active = Math.min(3, Math.floor(state.progress * 4));
            steps.forEach((step, index) => { step.dataset.active = String(index === active); });
          };
          update();
          gsap.to(state, {
            progress: 1, ease: "none", onUpdate: update,
            scrollTrigger: { trigger: process, start: "top top", end: "bottom bottom", scrub: .65, invalidateOnRefresh: true },
          });
          return () => {
            delete process.dataset.processMotion;
            delete process.dataset.processProgress;
            steps.forEach(step => { delete step.dataset.active; });
          };
        });
      }
      dispose = () => { media.revert(); context.revert(); };
    };

    setup().catch(() => {
      // GSAP indisponible : on rend tout le contenu visible plutôt que de le
      // laisser masqué par l'état initial des révélations.
      root.classList.remove("js-motion");
    });

    return () => {
      cancelled = true;
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      dispose?.();
    };
  }, [pathname, axis, rtl]);

  return null;
}





