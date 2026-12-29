"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { useI18n } from "@/i18n/context";
import { fill, pad } from "@/i18n/format";
import { latin, type Glyphs } from "@/i18n/glyphs";
import type { StoryDictionary } from "@/i18n/types";
import type { CaseStudy } from "@/lib/case-studies";
import { projectTheme } from "./project-gallery";
import s from "./project-cinema.module.css";

export function ProjectStory({
  project,
  next,
  t,
  glyphs,
}: {
  project: CaseStudy;
  next: CaseStudy;
  t: StoryDictionary;
  glyphs: Glyphs;
}) {
  const { href } = useI18n();
  const root = useRef<HTMLElement>(null);
  const [active,setActive]=useState(0);
  const [flow,setFlow]=useState(0);
  useEffect(()=>{
    let disposed=false;
    let cleanup:(()=>void)|undefined;
    (async()=>{
      const [{gsap},{ScrollTrigger}]=await Promise.all([import("gsap"),import("gsap/ScrollTrigger")]);
      if(disposed||!root.current)return;
      gsap.registerPlugin(ScrollTrigger);
      const el=root.current;
      const mm=gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)",()=>{
        const context=gsap.context(()=>{
          gsap.fromTo("[data-case-title]",{yPercent:100,opacity:.25},{yPercent:0,opacity:1,duration:1.2,ease:"expo.out"});
          gsap.fromTo("[data-case-visual]",{clipPath:"inset(12% 12% 12% 12%)",scale:.96},{clipPath:"inset(0% 0% 0% 0%)",scale:1,duration:1.4,ease:"power3.out"});
          if(project.slug !== "nexus") gsap.to("[data-case-parallax]",{scale:1.035,ease:"none",scrollTrigger:{trigger:"[data-case-visual]",start:"top bottom",end:"bottom top",scrub:.7}});
          gsap.utils.toArray<HTMLElement>("[data-decision]").forEach((step,index)=>{
            ScrollTrigger.create({trigger:step,start:"top 54%",end:"bottom 54%",onEnter:()=>setActive(index),onEnterBack:()=>setActive(index)});
            gsap.fromTo(step,{y:36,opacity:.45},{y:0,opacity:1,duration:.85,ease:"power3.out",scrollTrigger:{trigger:step,start:"top 85%",once:true}});
          });
        },el);
        return ()=>context.revert();
      });
      cleanup=()=>mm.revert();
    })().catch(()=>{});
    return()=>{disposed=true;cleanup?.();};
  },[project.slug]);
  return <article ref={root} className={s.story} data-project={project.slug} style={projectTheme(project)}>
    <header className={s.caseHero}>
      <div className={s.caseTop}><Link href={href("projects")}>{glyphs.back} {t.back}</Link><span {...latin(project.kind)}>{project.kind}</span>{project.video&&<a href="#rendus" className={s.videoLink}>{t.watchVideo} {glyphs.down}</a>}</div>
      <div className={s.caseTitleMask}><h1 data-case-title {...latin(project.title)}>{project.title}<span>.</span></h1></div>
      <div className={s.caseTitleSub}><h2>{project.headline}</h2><p>{project.summary}</p></div>
      <figure data-case-visual className={s.heroMedia}>
        <div data-case-parallax className={s.mediaInner}><Image src={project.image} alt={project.imageAlt} fill priority unoptimized={project.slug==="nexus"} sizes="100vw" className={s.heroImage}/></div>
        <figcaption>{project.imageAlt}</figcaption>
      </figure>
    </header>
    <section className={s.challenge}>
      <p className={s.meta}>{t.challengeMeta}</p>
      <div data-reveal><h2>{t.challengeTitle[0]}<br/>{t.challengeTitle[1]}<span>.</span></h2><p className={s.largeCopy}>{project.challenge}</p><p className={s.intention}>{project.intention}</p></div>
    </section>
    <section className={s.decisionSection}>
      <header><p className={s.meta}>{t.decisionsMeta}</p><h2>{t.decisionsTitle}<span>.</span></h2></header>
      <div className={s.decisionGrid}>
        <div className={s.decisionSticky}>
          <div className={s.diagram}>
            <p className={s.diagramLabel}>{t.diagramLabel}</p>
            <div key={active} className={s.nodeGroup} aria-hidden="true">{project.decisions[active].nodes.map((node,i)=><div className={s.nodeRow} key={node}><div className={s.node} style={{"--node-index":i} as CSSProperties}>{node}</div>{i<2&&<div className={s.nodeLine}>{glyphs.down}</div>}</div>)}</div>
            <div className={s.diagramFoot}><span>{active+1} / {project.decisions.length}</span><span {...latin(project.title)}>{project.title}</span></div>
          </div>
        </div>
        <div className={s.decisionList}>{project.decisions.map((d,i)=><section className={s.decision} data-decision key={d.question}>
          <button type="button" className={s.decisionSelect} onClick={()=>setActive(i)} aria-pressed={active===i}>{fill(t.decisionSelect,{index:i+1})} <span>{active===i ? "●" : "○"}</span></button>
          <h3>{d.question}</h3><strong>{d.response}</strong><p>{d.detail}</p>
          <div className={s.mobileNodes}>{d.nodes.join(`  ${glyphs.forward}  `)}</div>
        </section>)}</div>
      </div>
    </section>
    <section className={s.flowSection}>
      <div className={s.flowIntro}><h2 data-reveal>{t.flowTitle[0]}<br/>{t.flowTitle[1]}<span>.</span></h2><p>{t.flowLead}</p></div>
      <div className={s.flowControls} role="group" aria-label={t.flowLabel}>{project.flow.map((step,i)=><button key={step.label} type="button" onClick={()=>setFlow(i)} aria-pressed={i===flow}><span>{pad(i+1)}</span>{step.label}<span aria-hidden="true">{glyphs.open}</span></button>)}</div>
      <div className={s.flowDetail} key={flow} aria-live="polite"><p>{project.flow[flow].description}</p><div className={s.flowBars} aria-hidden="true">{project.flow.map((_,i)=><i key={i} data-filled={i<=flow}/>)}</div></div>
    </section>
    {(project.video || project.secondary) && <section id="rendus" className={s.workMedia} aria-label={t.mediaLabel}>
      {project.video&&<figure><video controls playsInline preload="none" poster={project.videoPoster||project.image} src={project.video} aria-label={project.videoTitle||project.title}/><figcaption>{project.videoTitle||fill(t.renderCaption,{title:project.title})}</figcaption></figure>}
      {project.secondary&&project.secondary!==project.videoPoster&&<figure><div className={s.secondaryImage}><Image src={project.secondary} alt={project.secondaryAlt||""} fill sizes="(min-width:900px) 70vw,100vw"/></div><figcaption>{project.secondaryAlt}</figcaption></figure>}
    </section>}
    {!!project.gallery?.length && <section className={s.workMedia} aria-label={t.mediaLabel}>
      <h2 className={s.mediaHeading}>{t.mediaLabel}<span>.</span></h2>
      <div className={s.captureGrid}>
        {project.gallery.map((capture) => <figure key={capture.src}>
          <a href={capture.src} target="_blank" rel="noreferrer" className={s.captureLink}>
            <Image src={capture.src} alt={capture.alt} width={2048} height={1152} unoptimized sizes="(min-width: 1000px) 45vw, 90vw"/>
          </a>
          <figcaption>{capture.alt}</figcaption>
        </figure>)}
      </div>
    </section>}
    <section className={s.outcome}>
      <p className={s.meta}>{t.outcomeMeta}</p>
      <div><h2>{t.outcomeTitle[0]}<br/>{t.outcomeTitle[1]}<span>.</span></h2><p className={s.largeCopy}>{project.outcome}</p><ul className={s.stack} aria-label={t.stackLabel}>{project.stack.map(tool=><li key={tool} {...latin(tool)}>{tool}</li>)}</ul>{project.url&&<a href={project.url} className={s.darkButton} target="_blank" rel="noreferrer">{t.visitSite} {glyphs.open}</a>}</div>
    </section>
    <section className={s.lesson}><p className={s.meta}>{t.lessonMeta}</p><p className={s.lessonText} data-reveal>{project.lesson}</p></section>
    <Link href={href("projects",next.slug)} className={s.next} style={projectTheme(next)}><div><p className={s.meta}>{t.nextMeta}</p><h2 {...latin(next.title)}>{next.title}<span>.</span></h2><p>{next.headline}</p></div><span className={s.nextArrow}>{glyphs.open}</span></Link>
  </article>;
}
