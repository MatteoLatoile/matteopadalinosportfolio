"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { isConstrainedDevice, prefersReducedMotion, supportsWebGL2 } from "@/lib/webgl";

/**
 * Trois.js et React Three Fiber ne sont jamais inclus dans le rendu serveur ni
 * dans le premier bundle : le module n'est chargé que si WebGL est disponible
 * et le mouvement autorisé.
 */
const NoyauScene = dynamic(() => import("./noyau-scene"), { ssr: false });

type Mode = "pending" | "canvas" | "static";

/**
 * Accueille la sculpture.
 *
 * `children` est le repli statique rendu côté serveur : il s'affiche
 * immédiatement, puis s'efface si le canvas prend le relais. Le canvas, une
 * fois monté, n'est jamais démonté par le scroll — seule sa boucle de rendu
 * est suspendue hors écran.
 */
export function NoyauStage({ children }: { children: ReactNode }) {
  const container = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<Mode>("pending");
  const [quality, setQuality] = useState<"full" | "reduced">("full");
  const [ready, setReady] = useState(false);
  const [onScreen, setOnScreen] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const decide = () => {
      if (prefersReducedMotion() || !supportsWebGL2()) {
        setMode("static");
        return;
      }
      setQuality(isConstrainedDevice() ? "reduced" : "full");
      setMode("canvas");
    };

    decide();
    motionQuery.addEventListener("change", decide);
    return () => motionQuery.removeEventListener("change", decide);
  }, []);

  useEffect(() => {
    const node = container.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => setOnScreen(entry.isIntersecting),
      { rootMargin: "240px 0px", threshold: 0 },
    );
    observer.observe(node);

    const onVisibility = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const canvasVisible = mode === "canvas" && ready;

  return (
    <div ref={container} className="absolute inset-0 overflow-hidden">
      <div
        aria-hidden="true"
        className={`absolute inset-0 transition-opacity duration-1000 ease-out motion-reduce:transition-none ${
          canvasVisible ? "opacity-0" : "opacity-100"
        }`}
      >
        {children}
      </div>

      {mode === "canvas" ? (
        <div
          className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
            canvasVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          <NoyauScene
            quality={quality}
            active={onScreen && tabVisible}
            onReady={() => setReady(true)}
          />
        </div>
      ) : null}
    </div>
  );
}
