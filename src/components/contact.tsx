"use client";

import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from "react";
import { useReferral } from "./referral-capture";
import { useI18n } from "@/i18n/context";
import { partnerText } from "@/lib/partner-text";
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
  t,
  glyphs,
}: {
  t: ContactDictionary;
  glyphs: Glyphs;
}) {
  const { locale } = useI18n();
  const partner = partnerText[locale];
  const referral = useReferral();
  const requestId = useRef<string | null>(null);
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("");
  const questionHeading = useRef<HTMLHeadingElement>(null);
  const previewHeading = useRef<HTMLHeadingElement>(null);
  const focusQuestion = useRef(false);

  useEffect(() => {
    if (!focusQuestion.current) return;
    focusQuestion.current = false;
    const heading = questionHeading.current;
    heading?.focus({ preventScroll: true });
    heading?.scrollIntoView({ block: "nearest" });
  }, [step]);

  function goTo(next: number) {
    if (next < 0 || next > 5 || next === step) return;
    focusQuestion.current = true;
    setStep(next);
  }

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
    referral && partner.refLabel + ": " + referral,
  ].filter(Boolean).join("\n\n");

  const answered = [
    Boolean(name.trim()),
    ...[1, 2, 3, 4].map(i => Boolean(answers[i])),
    Boolean(description.trim()),
  ];
  const completed = answered.filter(Boolean).length;
  const valid = answered[step];
  const ready = completed === answered.length;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!valid) return;
    if (step < 5) {
      goTo(step + 1);
    } else if (ready) {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      previewHeading.current?.focus({ preventScroll: true });
      document.getElementById("message-preview")?.scrollIntoView({
        behavior: reduced ? "instant" : "smooth",
        block: "start",
      });
    }
  }

  async function trackAndSend(event: MouseEvent<HTMLAnchorElement>) {
    if (!referral || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const popup = window.open("about:blank", "_blank");
    if (popup) popup.opener = null;
    let outgoing = message;
    try {
      requestId.current ??= crypto.randomUUID();
      const res = await fetch("/api/partners", {method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"referral",code:referral,id:requestId.current}),signal:AbortSignal.timeout(4500)});
      if (res.ok) {
        const data = await res.json();
        if (typeof data.reference === "string") outgoing += "\n\n" + data.reference;
      }
    } catch { /* The partner code still travels in WhatsApp if tracking is unavailable. */ }
    const url = "https://wa.me/" + number + "?text=" + encodeURIComponent(outgoing);
    if (popup && !popup.closed) popup.location.href = url;
    else window.location.assign(url);
  }
  async function copy() {
    try { await navigator.clipboard.writeText(message); setStatus(t.preview.copied); }
    catch { setStatus(t.preview.copyFailed); }
  }

  return (
    <article className={s.page}>
      <header className={s.hero}>
        <div className={s.heroTop}><span>{t.metaLeft}</span></div>
        <div className={s.heroGrid}>
          <h1 className={s.heroTitle}>
            <span>{t.title[0]}</span>
            <span>{t.title[1]} <em>{t.title[2]}</em></span>
          </h1>
          <div className={s.heroAside}>
            <p>{t.lead}</p>
            <a
              className={s.direct}
              href={`https://wa.me/${number}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.footer.direct}
              <span aria-hidden="true">{glyphs.open}</span>
            </a>
          </div>
        </div>
      </header>

      <div className={s.workspace}>
        <form className={s.form} aria-label={t.formLabel} onSubmit={submit}>
          <div className={s.formTop}>
            <div className={s.formLabel}>{t.projectMeta}</div>
            <span className={s.completion} aria-live="polite">{fill(t.completed, { completed })}</span>
          </div>
          <nav className={s.steps} aria-label={t.stepsLabel}>
            {t.questions.map((question, i) => (
              <button
                key={question.title}
                type="button"
                aria-current={step === i ? "step" : undefined}
                aria-label={fill(t.stepAria, { index: i + 1, title: question.title })}
                aria-controls="contact-question"
                data-complete={answered[i] ? "true" : undefined}
                onClick={() => goTo(i)}
              >
                <span className={s.stepTrack} aria-hidden="true" />
                <span className={s.stepNumber} aria-hidden="true">{pad(i + 1)}</span>
                {answered[i] && <span className={s.stepCheck} aria-hidden="true">✓</span>}
              </button>
            ))}
          </nav>

          <div key={step} className={s.question} id="contact-question">
            <h2 ref={questionHeading} tabIndex={-1}>{t.questions[step].title}</h2>
            <p className={s.hint}>{t.questions[step].hint}</p>

            {step === 0 ? (
              <div className={s.fields}>
                <label>
                  <span>{t.fields.name}</span>
                  <input
                    name="name"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    autoComplete="name"
                    dir="auto"
                    maxLength={100}
                    placeholder={t.fields.namePlaceholder}
                    required
                  />
                </label>
                <label>
                  <span>{t.fields.company}</span>
                  <input
                    name="company"
                    value={company}
                    onChange={e => setCompany(e.target.value)}
                    autoComplete="organization"
                    dir="auto"
                    maxLength={100}
                    placeholder={t.fields.companyPlaceholder}
                  />
                </label>
              </div>
            ) : step === 5 ? (
              <label className={s.description}>
                <span>{t.fields.description}</span>
                <textarea
                  name="description"
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  dir="auto"
                  maxLength={1200}
                  rows={5}
                  placeholder={t.fields.descriptionPlaceholder}
                  required
                />
                <small>{description.length} / 1200</small>
              </label>
            ) : isChoiceStep(step) ? (
              <div className={s.options} role="group" aria-label={t.questions[step].title}>
                {options(step).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={answers[step] === key}
                    onClick={() => setAnswers(prev => ({ ...prev, [step]: key }))}
                  >
                    {label}
                    <span className={s.choiceMark} aria-hidden="true">
                      {answers[step] === key ? "✓" : ""}
                    </span>
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          <div className={s.controls}>
            <button className={s.back} type="button" disabled={step === 0} onClick={() => goTo(step - 1)}>
              <span aria-hidden="true">{glyphs.back}</span>{t.previous}
            </button>
            <button type="submit" className={s.primary} disabled={step === 5 ? !ready : !valid}>
              {step === 5 ? t.reveal : t.next}
              <span aria-hidden="true">{step === 5 ? glyphs.down : glyphs.forward}</span>
            </button>
          </div>
        </form>

        <aside className={s.preview} id="message-preview" aria-labelledby="brief-heading">
          <div className={s.previewTop}>
            <span className={s.live}><i aria-hidden="true" />{t.preview.live}</span>
            <span>{t.preview.channel}</span>
          </div>
          <h2 ref={previewHeading} id="brief-heading" tabIndex={-1} className={s.previewTitle}>{t.preview.title}<em>.</em></h2>
          <div className={s.message} tabIndex={0} role="region" aria-label={t.preview.title}>
            {message}
          </div>
          {referral && <p className={s.referralNotice}>{partner.tracked}</p>}
          <div className={s.previewActions}>
            {ready ? (
              <a className={s.send} onClick={trackAndSend} href={`https://wa.me/${number}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer">
                {t.preview.send}<span aria-hidden="true">{glyphs.open}</span>
              </a>
            ) : (
              <button className={s.send} type="button" disabled>
                {t.preview.send}<span aria-hidden="true">{glyphs.open}</span>
              </button>
            )}
            <p>{ready ? t.preview.ready : t.preview.incomplete}</p>
            <div className={s.copyRow}>
              <button className={s.copy} type="button" onClick={copy}>{t.preview.copy} <span aria-hidden="true">{glyphs.open}</span></button>
              <small role="status">{status}</small>
            </div>
          </div>
        </aside>
      </div>
    </article>
  );
}
