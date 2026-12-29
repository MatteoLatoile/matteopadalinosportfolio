"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import Link from "next/link";
import Image from "next/image";
import { useI18n } from "@/i18n/context";
import { fill } from "@/i18n/format";
import { latin, type Glyphs } from "@/i18n/glyphs";
import type { GalleryDictionary } from "@/i18n/types";
import type { CaseStudy } from "@/lib/case-studies";
import s from "./project-cinema.module.css";

export function projectTheme(project: CaseStudy): CSSProperties {
  return { "--case-bg": project.background, "--case-ink": project.ink, "--case-accent": project.accent } as CSSProperties;
}

export function ProjectGallery({
  t,
  studies,
  glyphs,
}: {
  t: GalleryDictionary;
  studies: ReadonlyArray<CaseStudy>;
  glyphs: Glyphs;
}) {
  const { href, axis, rtl } = useI18n();
  const gallery = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let cleanup: (() => void) | undefined;
    let stopped = false;
    (async () => {
      const [{gsap},{ScrollTrigger}] = await Promise.all([import("gsap"),import("gsap/ScrollTrigger")]);
      if(stopped || !gallery.current || !track.current) return;
      gsap.registerPlugin(ScrollTrigger);
      const root = gallery.current, row = track.current;
      const match = gsap.matchMedia();
      match.add("(min-width: 900px) and (min-height: 650px) and (prefers-reduced-motion: no-preference)", () => {
        root.dataset.horizontal = "true";
        const distance = () => Math.max(0,row.scrollWidth-root.clientWidth);
        // En RTL le débordement de la piste se trouve à gauche : le défilement
        // se fait donc vers les x positifs. Une seule timeline, signe inversé.
        const motion = gsap.to(row,{x:()=>-distance()*axis,ease:"none",scrollTrigger:{
          trigger:root,start:"top 56px",end:()=>"+="+distance(),pin:true,scrub:.65,invalidateOnRefresh:true,
          onUpdate:self=>{if(progress.current)progress.current.style.transform = "scaleX("+self.progress+")";}
        }});
        const focus = (event: FocusEvent) => {
          const card = (event.target as HTMLElement).closest<HTMLElement>("[data-gallery-card]");
          if(!card || !motion.scrollTrigger || !distance())return;
          const rect=card.getBoundingClientRect();
          if(rect.left<20 || rect.right>root.clientWidth-20){
            // Distance depuis le début de la piste, quel que soit le sens.
            const fromStart = rtl ? row.offsetWidth-card.offsetLeft-card.offsetWidth : card.offsetLeft;
            const target = Math.min(1,Math.max(0,(fromStart-30)/distance()));
            motion.scrollTrigger.scroll(motion.scrollTrigger.start+(motion.scrollTrigger.end-motion.scrollTrigger.start)*target);
          }
        };
        row.addEventListener("focusin",focus);
        return ()=>{delete root.dataset.horizontal;row.removeEventListener("focusin",focus);};
      });
      cleanup=()=>match.revert();
    })().catch(()=>{});
    return ()=>{stopped=true;cleanup?.();};
  },[axis,rtl]);
  return <div className={s.galleryPage}>
    <section className={s.galleryIntro}>
      <div className={s.galleryTitleLine}><h1>{t.title}<span>.</span></h1><p>{t.lead}</p></div>
      <div className={s.galleryIntroBottom}><span>{t.metaLeft}</span><span>{fill(t.metaRight,{count:studies.length})} {glyphs.down}</span></div>
    </section>
    <section ref={gallery} className={s.gallery} aria-label={t.ariaLabel}>
      <div className={s.track} ref={track}>
        {studies.map(project=><Link key={project.slug} href={href("projects",project.slug)} data-gallery-card data-project={project.slug} className={s.card} style={projectTheme(project)}>
          <div className={s.cardImage}><Image src={project.image} alt={project.imageAlt} fill unoptimized={project.slug==="nexus"} loading="eager" sizes="(min-width: 900px) 72vw, 100vw" className={s.image}/></div>
          <div className={s.cardText}><div><p className={s.meta} {...latin(project.kind)}>{project.kind}</p><h2 {...latin(project.title)}>{project.title}<span>.</span></h2><p className={s.cardDescription}>{project.summary}</p></div><span className={s.cardOpen} aria-label={t.cardOpen}>{glyphs.open}</span></div>
        </Link>)}
      </div>
      <div className={s.galleryRail} aria-hidden="true"><div ref={progress}/></div>
    </section>
    <section className={s.galleryEnd}><h2>{t.endTitle[0]}<br/>{t.endTitle[1]}<span>{t.endMark}</span></h2><Link className={s.darkButton} href={href("contact")}>{t.endCta} {glyphs.open}</Link></section>
  </div>;
}
