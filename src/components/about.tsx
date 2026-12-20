"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { path, type Locale } from "@/i18n/config";
import { fill, pad } from "@/i18n/format";
import { latin, type Glyphs } from "@/i18n/glyphs";
import type { AboutDictionary } from "@/i18n/types";
import s from "./about.module.css";

/** Visuels du laboratoire — les légendes viennent du dictionnaire. */
const labVisuals = ["/cases/geo-cinema-cover-4k.jpg", "/cases/kodachrome-cover-4k.jpg"] as const;

export function About({ locale, t, glyphs }: { locale: Locale; t: AboutDictionary; glyphs: Glyphs }) {
  const [active, setActive] = useState(0);
  const chapter = t.reasoning.chapters[active];
  return (
    <article id="a-propos" className={s.page}>
      <header className={s.hero}>
        <div className={s.meta}><span>{t.hero.metaLeft}</span><span>{t.hero.metaRight}</span></div>
        <div className={s.heroGrid}>
          <div data-reveal><p className={s.kicker}>{t.hero.kicker}</p><h1>{t.hero.title[0]}<br/><em>{t.hero.title[1]}</em></h1></div>
          <div className={s.heroDetails} data-reveal><p className={s.heroRole}>{t.hero.role[0]}<br/>{t.hero.role[1]}</p><p className={s.lead}>{t.hero.lead}</p><a className={s.link} href="#vision">{t.hero.link} <span aria-hidden="true">{glyphs.down}</span></a></div>
        </div>
        <div className={s.meta}><span>{t.hero.footerLeft}</span><span>{t.hero.footerRight} {glyphs.down}</span></div>
      </header>
      <section id="vision" className={s.band}><p className={s.kicker}>{t.vision.kicker}</p><h2 data-reveal>{t.vision.title[0]}<br/>{t.vision.title[1] ? <>{t.vision.title[1]} </> : null}<em>{t.vision.title[2]}</em></h2><div className={s.copy} data-reveal>{t.vision.body.map(paragraph=><p key={paragraph}>{paragraph}</p>)}</div></section>
      <section className={s.dark}><p className={s.kicker}>{t.path.kicker}</p><h2 data-reveal>{t.path.title[0]}<br/>{t.path.title[1] ? <>{t.path.title[1]} </> : null}<em>{t.path.title[2]}</em></h2><div className={s.cards} data-reveal-stagger>{t.path.cards.map((card,i)=><div key={card.title}><small>{pad(i+1)}</small><h3>{card.title}</h3><p>{card.body}</p></div>)}</div></section>
      <section className={s.band}><p className={s.kicker}>{t.reasoning.kicker}</p><h2 data-reveal>{t.reasoning.title[0]}<br/>{t.reasoning.title[1] ? <>{t.reasoning.title[1]} </> : null}<em>{t.reasoning.title[2]}</em></h2><div className={s.process} data-reveal><div className={s.steps} aria-label={t.reasoning.stepsLabel}>{t.reasoning.chapters.map((c,i)=><button key={c.title} type="button" aria-pressed={active===i} onClick={()=>setActive(i)}><small>{pad(i+1)}</small>{c.title}<span aria-hidden="true">{glyphs.open}</span></button>)}</div><div className={s.panel} aria-live="polite" key={active}><small>{fill(t.reasoning.stepIndicator,{current:pad(active+1),total:pad(t.reasoning.chapters.length)})}</small><div className={s.progress}><span style={{width:`${(active+1)/t.reasoning.chapters.length*100}%`}}/></div><h3>{chapter.question}</h3><p>{chapter.body}</p><footer>{chapter.example}</footer></div></div></section>
      <section className={s.band + " " + s.values}><p className={s.kicker}>{t.values.kicker}</p><h2 data-reveal>{t.values.title[0]}<br/><em>{t.values.title[1]}</em></h2><div data-reveal-stagger>{t.values.items.map((value,i)=><div className={s.value} key={value.title}><small>{pad(i+1)}</small><h3>{value.title}</h3><p>{value.body}</p></div>)}</div></section>
      <section className={s.dark}><p className={s.kicker}>{t.lab.kicker}</p><h2 data-reveal>{t.lab.title[0]}<br/>{t.lab.title[1] ? <>{t.lab.title[1]} </> : null}<em>{t.lab.title[2]}</em></h2><div className={s.visuals} data-reveal-stagger>{t.lab.visuals.map((visual,i)=><figure key={visual.name}><div className={s.picture}><Image src={labVisuals[i]} alt={visual.name} fill sizes="(max-width: 760px) 90vw, 45vw"/></div><figcaption><strong {...latin(visual.name)}>{visual.name}</strong><span>{visual.description}</span></figcaption></figure>)}</div><Link className={s.link} href={path(locale,"projects","geo-cinema")}>{t.lab.link} <span aria-hidden="true">{glyphs.open}</span></Link></section>
      <section className={s.band}><p className={s.kicker}>{t.curiosity.kicker}</p><h2 data-reveal>{t.curiosity.title[0]} <em>{t.curiosity.title[1]}</em></h2><div className={s.copy} data-reveal>{t.curiosity.body.map(paragraph=><p key={paragraph}>{paragraph}</p>)}</div></section>
      <section className={s.ambition}><p className={s.kicker}>{t.ambition.kicker}</p><h2 data-reveal>{t.ambition.title[0]}<br/>{t.ambition.title[1] ? <>{t.ambition.title[1]} </> : null}<em>{t.ambition.title[2]}</em></h2><p data-reveal>{t.ambition.body}</p></section>
      <section className={s.band + " " + s.end}><p className={s.kicker}>{t.end.kicker}</p><h2 data-reveal>{t.end.title[0]}<br/><em>{t.end.title[1]}</em></h2><div className={s.actions}><Link className={s.link} href={path(locale,"contact")}>{t.end.primary} <span aria-hidden="true">{glyphs.open}</span></Link><Link href={path(locale,"expertise")}>{t.end.secondary} {glyphs.forward}</Link></div></section>
    </article>
  );
}
