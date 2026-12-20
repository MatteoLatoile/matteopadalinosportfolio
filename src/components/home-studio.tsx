"use client";

import Link from "next/link";
import {useState} from "react";
import {CreativeCanvas,type ArtMode} from "./creative-canvas";
import {LabShader} from "./lab-shader";
import {path, type Locale} from "@/i18n/config";
import type {Glyphs} from "@/i18n/glyphs";
import type {StudioDictionary} from "@/i18n/types";
import styles from "./home-studio.module.css";

/** Ordre d'apparition des disciplines — les textes viennent du dictionnaire. */
const modes: ReadonlyArray<Extract<ArtMode, keyof StudioDictionary["domains"]>> = [
  "web",
  "ai",
  "automation",
  "motion",
  "three",
  "saas",
];

export function HomeStudio({locale,t,glyphs}:{locale:Locale;t:StudioDictionary;glyphs:Glyphs}){
  const [active,setActive]=useState(0);
  const [experiment,setExperiment]=useState(0);
  const current=t.domains[modes[active]];
  return <>
    <section className={styles.playground} aria-labelledby="terrain-title">
      <header className={styles.sectionIntro} data-reveal>
        <h2 id="terrain-title" className={styles.display}>{t.playground.title}<span>.</span></h2>
        <p>{t.playground.lead}</p>
      </header>
      <div className={styles.playGrid}>
        <div className={styles.domainList} data-reveal-stagger aria-label={t.playground.domainsLabel}>
          {modes.map((mode,i)=><button type="button" key={mode} className={styles.domain} aria-pressed={active===i}
            onPointerEnter={()=>setActive(i)} onFocus={()=>setActive(i)} onClick={()=>setActive(i)}>
            <span>{t.domains[mode].label}</span><span className={styles.domainArrow} aria-hidden="true">{glyphs.open}</span>
          </button>)}
        </div>
        <figure className={styles.artwork} data-reveal>
          <div className={styles.artScreen}>
            <CreativeCanvas mode={modes[active]} className={styles.canvas}/>
            <span className={styles.artLabel}>{current.label}</span>
          </div>
          <figcaption className={styles.artCaption} aria-live="polite">{current.description}</figcaption>
        </figure>
      </div>
    </section>

    <section className={styles.process} data-process aria-labelledby="process-title">
      <div className={styles.processStage}>
        <header className={styles.processHeader} data-reveal><h2 id="process-title" className={styles.display}>{t.process.title[0]}<br/>{t.process.title[1]}<span>.</span></h2></header>
        <div className={styles.processGrid}>
          <div className={styles.processArt}><CreativeCanvas mode="process" process className={styles.canvas}/></div>
          <ol className={styles.steps}>
            {t.process.steps.map(({title,body})=><li key={title} data-process-step className={styles.step}><h3>{title}</h3><p>{body}</p></li>)}
          </ol>
        </div>
      </div>
    </section>

    <section className={styles.lab} aria-labelledby="lab-title">
      <header className={styles.sectionIntro} data-reveal>
        <h2 id="lab-title" className={styles.display}>{t.lab.title}<span>.</span></h2>
        <p>{t.lab.lead}</p>
      </header>
      <div className={styles.labFrame} data-reveal>
        <div className={styles.labScreen} data-experiment={experiment}>
          <LabShader mode={experiment} className={styles.shader}/>
        </div>
        <div className={styles.labControls}>
          <div className={styles.experiments} aria-label={t.lab.label}>
            {t.lab.experiments.map(({title},i)=><button key={title} type="button" aria-pressed={experiment===i} onClick={()=>setExperiment(i)}>{title}</button>)}
          </div>
          <p aria-live="polite">{t.lab.experiments[experiment].detail}</p>
        </div>
      </div>
    </section>
    <section className={styles.invitation} aria-label={t.invitation.label}>
      <div className={styles.finalGlow} aria-hidden="true" />
      <h2 className={styles.finalTitle} data-reveal>{t.invitation.title[0]}<br/>{t.invitation.title[1]}<br/>{t.invitation.title[2]}<br/><span>{t.invitation.title[3]}</span></h2>
      <Link className={styles.finalLink} href={path(locale,"contact")} data-reveal><span>{t.invitation.cta}</span><span aria-hidden="true">{glyphs.open}</span></Link>
    </section>
  </>;
}
