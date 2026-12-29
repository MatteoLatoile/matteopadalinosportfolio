"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { useI18n } from "@/i18n/context";
import { partnerText } from "@/lib/partner-text";
import { workspaceText } from "@/lib/partner-workspace-text";
import s from "./partners.module.css";

const currencies=["EUR","SAR","USD"] as const;
function fmtMoney(value:number,currency:string,locale:string){return new Intl.NumberFormat(locale,{style:"currency",currency}).format(value/100);}

export function Partners(){
 const {locale,href}=useI18n();const t=partnerText[locale];const w=workspaceText[locale];const portal=href("partners","portal");
 const root=useRef<HTMLDivElement>(null);
 const [amount,setAmount]=useState(2000);const [currency,setCurrency]=useState("EUR");
 useEffect(()=>{
  let stopped=false;let cleanup:(()=>void)|undefined;
  import("gsap/ScrollTrigger").then(({ScrollTrigger})=>{
   if(stopped||!root.current)return;
   gsap.registerPlugin(ScrollTrigger);
   const match=gsap.matchMedia(root.current);
   match.add("(prefers-reduced-motion: no-preference)",()=>{
    const host=root.current!;
    gsap.from(host.querySelectorAll("[data-partner-title]"),{yPercent:95,opacity:0,stagger:.12,duration:.95,ease:"expo.out",clearProps:"transform,opacity"});
    host.querySelectorAll<HTMLElement>("[data-partner-reveal]").forEach(el=>gsap.from(el,{y:28,opacity:0,duration:.75,ease:"power3.out",clearProps:"transform,opacity",scrollTrigger:{trigger:el,start:"top 91%",once:true}}));
   });cleanup=()=>match.revert();
  }).catch(()=>{});
  return()=>{stopped=true;cleanup?.();};
 },[]);
 return <div className={s.page} ref={root}>
  <section className={s.hero}>
   <div className={s.heroCopy}><p className={s.meta}>{t.label}</p><h1>{t.title.map(line=><span key={line}><span data-partner-title>{line}</span></span>)}</h1><p className={s.lead}>{t.lead}</p><div className={s.actions}><Link href={portal+"?mode=signup"} className={s.primary}>{t.cta} <span>↗</span></Link><Link href={portal} className={s.textLink}>{t.signIn} ↗</Link></div></div>
   <div className={s.heroArt} aria-label={t.rate}><div className={s.orbit}/><div className={s.orbit2}/><div className={s.rate}><span dir="ltr">15<span>%</span></span><strong>{t.rate}</strong><p>{t.rateDetail}</p></div><div className={s.chrome}/></div>
  </section>
  <section className={s.section}><div className={s.intro} data-partner-reveal><h2>{t.rolesTitle}<i>.</i></h2></div><div className={s.roles}>{t.roles.map((item,i)=><article key={item} data-partner-reveal><b>{i+1}</b><p>{item}</p></article>)}</div><div className={s.services} data-partner-reveal><div><h3>{t.servicesTitle}</h3><Link className={s.textLink} href={href("projects")}>{t.projects} ↗</Link></div><ul>{t.services.map(service=><li key={service}>{service}<span>↗</span></li>)}</ul></div></section>
  <section className={s.calculator}><h2 data-partner-reveal>{t.calcTitle}</h2><div className={s.calcPanel}><div><label>{t.calcLabel}<div className={s.amountInput}><input type="number" step="100" min="0" max="1000000" value={amount} onChange={e=>setAmount(Math.min(1000000,Math.max(0,Number(e.target.value)||0)))}/><select value={currency} onChange={e=>setCurrency(e.target.value)}>{currencies.map(c=><option key={c}>{c}</option>)}</select></div></label><input aria-label={t.calcLabel} type="range" min="0" max="20000" step="100" value={Math.min(amount,20000)} onChange={e=>setAmount(Number(e.target.value))}/><p>{t.calcNote}</p></div><div className={s.result}><span>{t.commission}</span><strong>{fmtMoney(Math.round(amount*100*.15),currency,locale)}</strong><em>15%</em></div></div></section>
  <section id="conditions" className={s.section}><h2 className={s.smallTitle} data-partner-reveal>{t.rulesTitle}</h2><ol className={s.rules}>{t.rules.map(rule=><li key={rule}>{rule}</li>)}</ol></section>
  <section id="partner-portal" className={s.portal}><div className={s.join}><div><p className={s.meta}>{t.label}</p><h2>{w.ready}</h2><p className={s.lead}>{w.joinInfo}</p></div><div className={s.actions}><Link className={s.primary} href={portal+"?mode=signup"}>{t.cta} ↗</Link><Link className={s.textLink} href={portal}>{t.loginPrompt} {t.signIn}</Link></div></div></section>
 </div>;
}
