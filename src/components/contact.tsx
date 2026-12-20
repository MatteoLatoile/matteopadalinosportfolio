"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Barcode } from "./marks";
import { fill, pad } from "@/i18n/format";
import type { Glyphs } from "@/i18n/glyphs";
import type { ContactDictionary } from "@/i18n/types";
import s from "./contact.module.css";

/** Numéro WhatsApp — inchangé quelle que soit la langue. */
const number = "33667727557";

/** Étapes à choix multiple et groupe de libellés correspondant. */
const groups = { 1: "project", 2: "stage", 3: "budget", 4: "timing" } as const;
type ChoiceStep = keyof typeof groups;

const isChoiceStep = (step: number): step is ChoiceStep => step >= 1 && step <= 4;

/** Lecture tolérante d'un libellé : une réponse absente ne rend rien. */
const pick = (record: Readonly<Record<string, string>>, key: string | undefined): string =>
  (key && record[key]) || "";

export function Contact({
  siteName,
  t,
  glyphs,
}: {
  siteName: string;
  t: ContactDictionary;
  glyphs: Glyphs;
}) {
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("");
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!panel.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tween = gsap.fromTo(panel.current, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .4, ease: "power3.out" });
    return () => { tween.kill(); };
  }, [step]);

  /** Options d'une étape, dans l'ordre de déclaration du dictionnaire. */
  const options = (current: ChoiceStep): ReadonlyArray<readonly [string, string]> =>
    Object.entries(t.choices[groups[current]] as Readonly<Record<string, string>>);

  const companyName = company.trim();
  const projectPhrase = pick(t.message.project, answers[1]) || t.message.projectFallback;
  const introduction = fill(t.message.intro, {
    project: projectPhrase,
    company: companyName ? fill(t.message.company, { name: companyName }) : "",
  });

  const message = [
    t.message.greeting,
    introduction,
    pick(t.message.stage, answers[2]),
    [pick(t.message.timing, answers[4]), pick(t.message.budget, answers[3])].filter(Boolean).join(" "),
    description.trim() && fill(t.message.details, { description: description.trim() }),
    t.message.availability,
    `${t.message.closing}${name.trim() ? `\n${name.trim()}` : ""}`,
  ].filter(Boolean).join("\n\n");

  const completed = Number(Boolean(name.trim())) + [1, 2, 3, 4].filter(i => answers[i]).length + Number(Boolean(description.trim()));
  const valid = step === 0 ? Boolean(name.trim()) : step === 5 ? Boolean(description.trim()) : Boolean(answers[step]);
  const ready = completed === 6;

  async function copy() {
    try { await navigator.clipboard.writeText(message); setStatus(t.preview.copied); }
    catch { setStatus(t.preview.copyFailed); }
  }

  return <article className={s.page}>
    <header className={s.hero}><div className={s.meta}><span>{t.metaLeft}</span><span>{t.metaRight}</span></div><h1 data-headline>{t.title[0]}<br/>{t.title[1]} <em>{t.title[2]}</em></h1><p data-reveal>{t.lead}</p></header>
    <div className={s.workspace}>
      <section className={s.form} aria-label={t.formLabel}>
        <div className={s.meta}><span>{t.projectMeta}</span><span>{fill(t.completed,{completed})}</span></div>
        <div className={s.progress} role="progressbar" aria-label={t.progressLabel} aria-valuenow={completed} aria-valuemin={0} aria-valuemax={6}><span style={{width:`${completed / 6 * 100}%`}}/></div>
        <nav className={s.steps} aria-label={t.stepsLabel}>{t.questions.map((q,i)=><button key={q.title} type="button" aria-current={step===i ? "step" : undefined} aria-label={fill(t.stepAria,{index:i+1,title:q.title})} onClick={()=>setStep(i)}>{pad(i+1)}</button>)}</nav>
        <div ref={panel} className={s.question}><small>{fill(t.questionLabel,{index:pad(step+1)})}</small><h2>{t.questions[step].title}</h2><p>{t.questions[step].hint}</p>
        {step===0 ? <div className={s.fields}><label>{t.fields.name}<input value={name} onChange={e=>setName(e.target.value)} autoComplete="name" maxLength={100} placeholder={t.fields.namePlaceholder} required/></label><label>{t.fields.company}<input value={company} onChange={e=>setCompany(e.target.value)} autoComplete="organization" maxLength={100} placeholder={t.fields.companyPlaceholder}/></label></div>
         : step===5 ? <label className={s.description}>{t.fields.description}<textarea value={description} onChange={e=>setDescription(e.target.value)} maxLength={1200} rows={7} placeholder={t.fields.descriptionPlaceholder} required/><small>{description.length} / 1200</small></label>
         : isChoiceStep(step) ? <div className={s.options}>{options(step).map(([key,label])=><button key={key} type="button" aria-pressed={answers[step]===key} onClick={()=>setAnswers(prev=>({...prev,[step]:key}))}>{label}<span aria-hidden="true">{answers[step]===key ? "✓" : glyphs.open}</span></button>)}</div>
         : null}
        </div>
        <div className={s.controls}><button type="button" disabled={step===0} onClick={()=>setStep(v=>v-1)}>{glyphs.back} {t.previous}</button>{step<5 ? <button type="button" className={s.primary} disabled={!valid} onClick={()=>setStep(v=>v+1)}>{t.next} {glyphs.forward}</button> : <button type="button" className={s.primary} disabled={!ready} onClick={()=>document.getElementById("message-preview")?.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth",block:"start"})}>{t.reveal} {glyphs.down}</button>}</div>
      </section>
      <aside className={s.preview} id="message-preview"><div className={s.meta}><span><i/> {t.preview.live}</span><span>{t.preview.channel} {glyphs.open}</span></div><div className={s.previewTitle}>{t.preview.title}<span>.</span></div><div className={s.message}>{message}</div><div className={s.previewActions}><button type="button" onClick={copy}>{t.preview.copy} {glyphs.open}</button>{ready ? <a className={s.send} href={`https://wa.me/${number}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer">{t.preview.send} {glyphs.open}</a> : <button className={s.send} disabled>{t.preview.send} {glyphs.open}</button>}<p>{ready ? t.preview.ready : t.preview.incomplete}</p><small role="status">{status}</small></div></aside>
    </div>
    <footer className={s.footer}><Barcode className="h-4 w-40"/><span>{siteName} — {t.footer.label}</span><a href={`https://wa.me/${number}`} target="_blank" rel="noopener noreferrer">{t.footer.direct} {glyphs.open}</a></footer>
  </article>;
}
