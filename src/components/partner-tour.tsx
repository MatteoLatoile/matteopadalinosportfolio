"use client";
import { useEffect, useId, useRef, useState } from "react";
import { partnerTourText, type TourView } from "@/lib/partner-tour-text";
import type { Locale } from "@/i18n/config";
import s from "./partner-tour.module.css";

export function PartnerTour({accountId,admin,active,locale,navigate}:{accountId:string;admin:boolean;active:boolean;locale:Locale;navigate:(view:TourView)=>void}){
 const t=partnerTourText[locale],steps=admin?t.admin:t.partner;
 const storageKey="mp-partners-tour-v1:"+accountId;
 const dialog=useRef<HTMLDialogElement>(null),heading=useRef<HTMLHeadingElement>(null),trigger=useRef<HTMLButtonElement>(null);
 const [index,setIndex]=useState(0);
 const titleId=useId(),descriptionId=useId();
 const step=steps[index],last=index===steps.length-1;
 useEffect(()=>{
  const element=dialog.current;
  if(!element)return;
  let viewed=false;
  try{viewed=localStorage.getItem(storageKey)==="done";}catch{/* allow private browsing */}
  if(!viewed&&!element.open){element.showModal();heading.current?.focus();}
  return()=>{if(element.open)element.close();};
 },[storageKey]);
 useEffect(()=>{if(dialog.current?.open)heading.current?.focus();},[index]);
 function open(){setIndex(0);if(dialog.current&&!dialog.current.open){dialog.current.showModal();heading.current?.focus();}}
 function close(){
  try{localStorage.setItem(storageKey,"done");}catch{/* no storage available */}
  dialog.current?.close();
  trigger.current?.focus();
 }
 function move(next:number){setIndex(next);heading.current?.focus();}
 function finish(){close();navigate(admin?"partners":active?"kit":"overview");}
 return <>
  <button ref={trigger} type="button" className={s.guideButton} onClick={open}><span aria-hidden>?</span>{t.guide}</button>
  <dialog ref={dialog} className={s.dialog} aria-labelledby={titleId} aria-describedby={descriptionId} onCancel={event=>{event.preventDefault();close();}}>
   <div className={s.frame}>
    <aside className={s.art} aria-hidden="true">
     <div className={s.wordmark}>MP<span>.</span></div>
     <div className={s.orbit}/>
     <div className={s.icon}>{step.icon}</div>
     <div className={s.artLabel}>{t.guide}</div>
    </aside>
    <div className={s.content}>
     <div className={s.top}><span>{t.intro}</span><button type="button" className={s.skip} onClick={close}>{t.skip} <span aria-hidden>×</span></button></div>
     <div className={s.progressRow}><span>{t.progress} {index+1}/{steps.length}</span><div className={s.progress} role="progressbar" aria-label={t.progress} aria-valuemin={1} aria-valuemax={steps.length} aria-valuenow={index+1}>{steps.map((item,i)=><span key={item.title} data-done={i<=index}/>)}</div></div>
     <div className={s.copy} key={index}>
      <h2 id={titleId} ref={heading} tabIndex={-1}>{step.title}</h2>
      <p id={descriptionId}>{step.body}</p>
      <div className={s.tip}><span aria-hidden>✓</span><p>{step.tip}</p></div>
     </div>
     <div className={s.footer}>
      <button type="button" className={s.back} disabled={index===0} onClick={()=>move(index-1)}>{t.previous}</button>
      {last?<button type="button" className={s.next} onClick={finish}>{admin?t.adminAction:active?t.activeAction:t.partnerAction}<span aria-hidden>↗</span></button>:<button type="button" className={s.next} onClick={()=>move(index+1)}>{t.next}<span aria-hidden>→</span></button>}
     </div>
    </div>
   </div>
  </dialog>
 </>;
}
