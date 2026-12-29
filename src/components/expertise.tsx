"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { gsap } from "gsap";
import { axis, path, type Locale } from "@/i18n/config";
import { fill } from "@/i18n/format";
import { latin, type Glyphs } from "@/i18n/glyphs";
import type { ExpertiseDictionary } from "@/i18n/types";
import s from "./expertise.module.css";

/**
 * Projets rattachés à chaque domaine et à chaque parcours.
 * Seules les correspondances vivent ici ; les textes sont dans le dictionnaire,
 * dans le même ordre.
 */
const domainCases = [
  { slug: "mathwa", project: "Mathwa", image: "/cases/mathwa-cover-4k.jpg", color: "#d3e5d5" },
  { slug: "siraj-orient", project: "Siraj Orient", image: "/cases/siraj-orient-cover-4k.jpg", color: "#dce7f9" },
  { slug: "nashra", project: "Nashra", image: "/cases/nashra-cover-4k.jpg", color: "#c7e4ce" },
  { slug: "nashra", project: "Nashra", image: "/cases/nashra-cover-4k.jpg", color: "#c7e4ce" },
  { slug: "nexus", project: "NEXUS", image: "/cases/nexus/dashboard.webp", color: "#d9dcd0" },
  { slug: "geo-cinema", project: "GEO CINEMA", image: "/cases/kodachrome-cover-4k.jpg", color: "#ded6c7" },
] as const;

const flowCases = [
  { slug: "nashra", project: "Nashra" },
  { slug: "siraj-orient", project: "Siraj Orient" },
  { slug: "ukhtakaful", project: "Ukhtakaful" },
] as const;

export function Expertise({
  locale,
  t,
  glyphs,
}: {
  locale: Locale;
  t: ExpertiseDictionary;
  glyphs: Glyphs;
}) {
  const root = useRef<HTMLDivElement>(null);
  const detailRef = useRef<HTMLDivElement>(null);
  const workflowRef = useRef<HTMLDivElement>(null);
  const sequence = useRef<gsap.core.Timeline | null>(null);
  const [domain, setDomain] = useState(0);
  const [flow, setFlow] = useState(0);
  const [step, setStep] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const current = t.domains[domain];
  const currentCase = domainCases[domain];
  const journey = t.flows[flow];
  const journeyCase = flowCases[flow];
  const direction = axis(locale);

  useEffect(() => {
    let disposed = false;
    let revert: (() => void) | undefined;
    import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
      if (disposed || !root.current) return;
      gsap.registerPlugin(ScrollTrigger);
      const media = gsap.matchMedia(root.current);
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const host = root.current!;
        const heroWords = host.querySelectorAll("[data-expertise-word]");
        gsap.from(heroWords, { yPercent: 105, opacity: 0, duration: 1.05, stagger: .13, ease: "expo.out", clearProps: "transform,opacity" });
        gsap.from(host.querySelectorAll("[data-hero-layer]"), { y: 45, opacity: 0, duration: .95, delay: .18, stagger: .11, ease: "power3.out", clearProps: "transform,opacity" });
        host.querySelectorAll<HTMLElement>("[data-expertise-reveal]").forEach(el => {
          gsap.from(el, {
            y: 38, opacity: 0, duration: .8, ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 91%", once: true },
            clearProps: "transform,opacity",
          });
        });
        host.querySelectorAll<HTMLElement>("[data-expertise-row]").forEach(el => {
          gsap.from(el, {
            // Les rangées entrent depuis le début de ligne : à gauche en LTR,
            // à droite en RTL.
            x: -24 * direction, opacity: 0, duration: .68, ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 92%", once: true },
            clearProps: "transform,opacity",
          });
        });
        const assembly = host.querySelector("[data-assembly]");
        if (assembly) {
          gsap.to(assembly, { y: -35, ease: "none", scrollTrigger: { trigger: host.querySelector("[data-expertise-hero]"), start: "top top", end: "bottom top", scrub: .6 } });
        }
      });
      revert = () => media.revert();
    }).catch(() => {});
    return () => { disposed = true; revert?.(); sequence.current?.kill(); };
  }, [direction]);

  useEffect(() => {
    if (!detailRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo("[data-domain-copy]", { y: 15, opacity: 0 }, { y: 0, opacity: 1, duration: .42, stagger: .06, ease: "power3.out", clearProps: "transform,opacity" });
      gsap.fromTo("[data-domain-image]", { clipPath: "inset(0 0 75% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: .55, ease: "power3.out", clearProps: "clipPath" });
    }, detailRef.current);
    return () => ctx.revert();
  }, [domain]);

  const chooseFlow = (index: number) => {
    sequence.current?.kill();
    setPlaying(false);
    setStep(-1);
    setFlow(index);
  };

  const playFlow = () => {
    sequence.current?.kill();
    setStep(0);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStep(4); setPlaying(false); return;
    }
    setPlaying(true);
    const timeline = gsap.timeline({ onComplete: () => { setStep(4); setPlaying(false); } });
    for (let i = 1; i <= 3; i++) timeline.call(() => setStep(i), [], i * .55);
    timeline.to({}, { duration: .55 });
    sequence.current = timeline;
  };

  return (
    <div ref={root} className={s.page}>
      <section className={s.hero} data-expertise-hero aria-labelledby="expertise-title">
        <div className={s.heroCopy}>
          <p className={s.eyebrow}>{t.hero.eyebrow}</p>
          <h1 id="expertise-title" className={s.heroTitle}>
            <span><span data-expertise-word>{t.hero.title[0]}</span></span>
            <span><span data-expertise-word>{t.hero.title[1]}<i>.</i></span></span>
          </h1>
          <p className={s.heroLead}>{t.hero.lead}</p>
          <a className={s.heroLink} href="#domaines">{t.hero.link} <span aria-hidden="true">{glyphs.down}</span></a>
        </div>
        <figure className={s.assembly} data-assembly>
          <div className={s.gridPaper} aria-hidden="true" />
          <div className={s.assemblyViewport}>
            <div className={s.layers} aria-hidden="true">
              <div className={s.layerBase} data-hero-layer><div className={s.baseGrid}/><span>{t.hero.layers.data}</span></div>
              <div className={s.layerLogic} data-hero-layer><div className={s.logicGraph}><i/><i/><i/><i/><i/></div><span>{t.hero.layers.logic}</span></div>
              <div className={s.layerSurface} data-hero-layer><Image src="/cases/nashra-cover-4k.jpg" alt="" fill sizes="(max-width: 740px) 80vw, 45vw" preload /><span>{t.hero.layers.surface}</span></div>
            </div>
            <div className={s.dimension} aria-hidden="true"><span/><span/><span/></div>
          </div>
          <figcaption>{t.hero.caption}</figcaption>
        </figure>
        <div className={s.heroBottom}><span>{t.hero.footerLeft}</span><span>{t.hero.footerRight} <span aria-hidden="true">{glyphs.down}</span></span></div>
      </section>

      <section id="domaines" className={s.domains} aria-labelledby="domain-heading">
        <header className={s.sectionHeader} data-expertise-reveal>
          <h2 id="domain-heading">{t.domainsSection.title[0]}<br/>{t.domainsSection.title[1]}<i>.</i></h2>
          <p>{t.domainsSection.lead}</p>
        </header>
        <div className={s.domainGrid}>
          <div className={s.domainNav} aria-label={t.domainsSection.label}>
            {t.domains.map((item, index) => <button key={item.label} type="button" aria-pressed={domain === index} aria-controls="domain-panel" onClick={() => setDomain(index)} className={s.domainButton}>
              <span>{item.label}</span><span aria-hidden="true">{domain === index ? glyphs.openActive : glyphs.open}</span>
            </button>)}
          </div>
          <div id="domain-panel" ref={detailRef} className={s.domainPanel} style={{ "--panel": currentCase.color } as React.CSSProperties}>
            <div className={s.domainCopy}>
              <p className={s.eyebrow} data-domain-copy>{current.label}</p>
              <h3 data-domain-copy>{current.title}</h3>
              <p className={s.domainLead} data-domain-copy>{current.lead}</p>
              <p className={s.bodyText} data-domain-copy>{current.detail}</p>
              <ul className={s.skills} data-domain-copy>{current.skills.map(skill => <li key={skill} {...latin(skill)}>{skill}</li>)}</ul>
            </div>
            <Link href={path(locale, "projects", currentCase.slug)} className={s.projectCard}>
              <div className={s.projectImage} data-domain-image><Image key={currentCase.image} src={currentCase.image} alt={`${t.domainsSection.previewAlt} ${currentCase.project}`} fill sizes="(max-width: 740px) 90vw, 46vw" /></div>
              <div className={s.projectCaption}><div><strong {...latin(currentCase.project)}>{currentCase.project}</strong><p>{current.evidence}</p></div><span className={s.circleArrow} aria-label={t.domainsSection.caseAria}>{glyphs.open}</span></div>
            </Link>
          </div>
        </div>
      </section>

      <section className={s.systemSection} aria-labelledby="system-heading">
        <header className={s.sectionHeader} data-expertise-reveal>
          <h2 id="system-heading">{t.systemSection.title[0]}<br/>{t.systemSection.title[1]}<i>.</i></h2>
          <p>{t.systemSection.lead}</p>
        </header>
        <div className={s.systemPanel} ref={workflowRef}>
          <div className={s.systemControls}>
            <div className={s.flowSelector} aria-label={t.systemSection.selectorLabel}>
              {t.flows.map((item, index) => <button key={item.label} type="button" aria-pressed={flow === index} onClick={() => chooseFlow(index)}>{item.label}</button>)}
            </div>
            <Link href={path(locale, "projects", journeyCase.slug)} className={s.caseLink} {...latin(journeyCase.project)}>{journeyCase.project} {glyphs.open}</Link>
          </div>
          <div className={s.systemIntro}>
            <div><h3>{journey.title}</h3><p>{journey.intro}</p></div>
            <button type="button" className={s.playButton} onClick={playFlow}>{playing || step === 4 ? t.systemSection.replay : t.systemSection.play} <span aria-hidden="true">{glyphs.play}</span></button>
          </div>
          <ol className={s.flowGraph} aria-label={t.systemSection.stepsLabel}>
            {journey.steps.map((item, index) => <li key={item.name} className={s.flowNode} data-state={step === index ? "active" : step > index ? "done" : "idle"}>
              <div className={s.nodeTop}><span>{item.type}</span><span className={s.nodeLight} aria-hidden="true" /></div>
              <div className={s.nodeSymbol} aria-hidden="true"><i/><i/><i/></div>
              <h4>{item.name}</h4><p>{item.body}</p>
            </li>)}
          </ol>
          <p className={s.flowStatus} role="status">{step === 4 ? t.systemSection.complete : step >= 0 ? fill(t.systemSection.stepStatus, { current: step + 1, total: journey.steps.length, name: journey.steps[step].name }) : t.systemSection.idle}</p>
        </div>
      </section>

      <section className={s.method} aria-labelledby="method-heading">
        <header className={s.sectionHeader} data-expertise-reveal>
          <h2 id="method-heading">{t.methodSection.title[0]}<br/>{t.methodSection.title[1]}<i>.</i></h2>
          <p>{t.methodSection.lead}</p>
        </header>
        <div className={s.principles}>
          {t.principles.map(item => <article key={item.title} className={s.principle} data-expertise-row>
            <h3>{item.title}</h3><p>{item.body}</p><p className={s.output}>{item.output}</p>
          </article>)}
        </div>
      </section>

      <section className={s.toolkit} aria-labelledby="toolkit-heading">
        <div className={s.toolkitIntro} data-expertise-reveal><h2 id="toolkit-heading">{t.toolkit.title[0]}<br/>{t.toolkit.title[1]}<i>.</i></h2><p>{t.toolkit.lead}</p></div>
        <dl className={s.toolList}>
          {t.toolkit.items.map(item => <div key={item.term} data-expertise-row><dt>{item.term}</dt><dd {...latin(item.value)}>{item.value}</dd></div>)}
        </dl>
      </section>

      <section className={s.final}>
        <div data-expertise-reveal><p>{t.final.lead}</p><h2>{t.final.title[0]}<br/>{t.final.title[1]}<i>.</i></h2></div>
        <div className={s.finalLinks}><Link href={path(locale, "projects")} className={s.secondaryLink}>{t.final.secondary} {glyphs.open}</Link><Link href={path(locale, "contact")} className={s.primaryLink}>{t.final.primary} <span className={s.circleArrow} aria-hidden="true">{glyphs.open}</span></Link></div>
      </section>
    </div>
  );
}
