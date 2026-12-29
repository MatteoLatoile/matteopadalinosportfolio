"use client";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { useI18n } from "@/i18n/context";
import { partnerText } from "@/lib/partner-text";
import { workspaceText } from "@/lib/partner-workspace-text";
import type { Profile, Lead, Payment } from "@/lib/partners-server";
import s from "./partner-workspace.module.css";
import { simpleText } from "@/lib/partner-simple-text";

type Snapshot={accountId:string;admin:boolean;profile:Profile|null;profiles:Profile[];leads:Lead[];payments:Payment[]};
type T=typeof partnerText[keyof typeof partnerText];
type W=typeof workspaceText[keyof typeof workspaceText];
type Mode="login"|"signup"|"confirm"|"recover"|"reset";
type View="overview"|"partners"|"pipeline"|"wallet";
type Action=(value:Record<string,unknown>)=>Promise<boolean>;
const currencies=["EUR","SAR","USD"] as const;
const stages=["new","won","lost"];
const stageOf=(status:string)=>status==="won"||status==="lost"?status:"new";
const leadName=(lead:Lead,admin=false)=>lead.partner_label||(admin&&lead.label)||lead.reference;
class RequestError extends Error { constructor(public key:string){super(key);} }
async function call<T>(body:Record<string,unknown>):Promise<T>{
 try {
  const response=await fetch("/api/partners",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body),cache:"no-store"});
  const json=await response.json();
  if(!response.ok)throw new RequestError(json.error??"unavailable");
  return json as T;
 } catch(e){if(e instanceof RequestError)throw e;throw new RequestError("unavailable");}
}
const statusLabel=(t:T,k:string)=>t.statuses[k as keyof T["statuses"]]??k;
const money=(value:number,currency:string,locale:string)=>new Intl.NumberFormat(locale,{style:"currency",currency}).format(value/100);
function totals(rows:Payment[],field:"amount_cents"|"commission_cents",locale:string,status?:string){
 const lines=currencies.map(c=>({c,amount:rows.filter(r=>r.currency===c&&(status?r.status===status:r.status!=="void")).reduce((n,r)=>n+r[field],0)})).filter(r=>r.amount!==0);
 return lines.length?lines.map(r=>money(r.amount,r.c,locale)).join(" · "):"—";
}
function Badge({status,t}:{status:string;t:T}){return <span className={s.badge} data-status={status}><span/>{statusLabel(t,status)}</span>;}
function Empty({children,action}:{children:ReactNode;action?:ReactNode}){return <div className={s.empty}><div className={s.emptyIcon} aria-hidden>＋</div><p>{children}</p>{action}</div>;}
function Stat({label,value,note}:{label:string;value:ReactNode;note?:string}){return <article className={s.stat}><span>{label}</span><strong>{value}</strong>{note&&<small>{note}</small>}</article>;}
function Panel({title,action,children}:{title:string;action?:ReactNode;children:ReactNode}){return <section className={s.panel}><div className={s.panelHead}><h2>{title}</h2>{action}</div>{children}</section>;}

export function PartnerWorkspace(){
 const {locale,href}=useI18n(),t=partnerText[locale],w=workspaceText[locale];
 const [snapshot,setSnapshot]=useState<Snapshot|null>(null),[ready,setReady]=useState(false),[signed,setSigned]=useState(false);
 const [mode,setMode]=useState<Mode>("login"),[busy,setBusy]=useState(false),[notice,setNotice]=useState<{kind:"error"|"success";text:string}|null>(null);
 const [view,setView]=useState<View>("overview"),[stale,setStale]=useState(false);
 const [email,setEmail]=useState(""),[password,setPassword]=useState(""),[confirm,setConfirm]=useState(""),[visible,setVisible]=useState(false);
 const [resetReady,setResetReady]=useState(false);
 const first=useRef<Promise<{snapshot?:Snapshot;reset?:boolean;mode:Mode}>|null>(null);
 const setData=(value:Snapshot)=>{setSnapshot(value);setSigned(true);setStale(false);};
 function translate(e:unknown){
  const k=e instanceof RequestError?e.key:"unavailable";
  if(k==="unavailable")return w.network;
  if(k==="reset_expired")return w.resetExpired;
  if(k==="weak_password")return w.weakPassword;
  if(k==="same_password")return w.samePassword;
  if(k==="account_exists")return w.accountExists;
  if(k==="referral_unavailable")return simpleText[locale].declarationUnavailable;
  return t.errors[k as keyof T["errors"]]??w.network;
 }
 useEffect(()=>{
  let active=true;
  const startup=async()=>{
   const url=new URL(window.location.href),requested=url.searchParams.get("mode");
   const code=url.searchParams.get("code");
   if(requested==="reset"){
    if(code){
     await call({action:"recover_exchange",code});
     url.searchParams.delete("code");window.history.replaceState(null,"",url.pathname+url.search);
    }else await call({action:"recover_status"});
    return {mode:"reset" as Mode,reset:true};
   }
   if(url.hash.includes("access_token")||url.hash.includes("error_description"))window.history.replaceState(null,"",url.pathname+url.search);
   const m=requested==="signup"?"signup":"login";
   try{return {mode:m as Mode,snapshot:await call<Snapshot>({action:"overview"})};}
   catch(e){if(e instanceof RequestError&&e.key==="session_required")return {mode:m as Mode};throw e;}
  };
  const promise=first.current??startup();first.current=promise;
  promise.then(result=>{if(!active)return;setMode(result.mode);if(result.snapshot){setSnapshot(result.snapshot);setSigned(true);}if(result.reset)setResetReady(true);})
   .catch(e=>{if(!active)return;const requested=new URL(window.location.href).searchParams.get("mode");if(requested==="reset")setMode("recover");else if(requested==="signup")setMode("signup");setNotice({kind:"error",text:e instanceof RequestError&&e.key==="reset_expired"?w.resetExpired:w.network});})
   .finally(()=>{if(active)setReady(true);});
  return()=>{active=false;};
 },[w]);
 function error(e:unknown){if(e instanceof RequestError&&e.key==="session_required"){setSnapshot(null);setSigned(false);setMode("login");}setNotice({kind:"error",text:translate(e)});}
 function changeMode(next:Mode){setMode(next);setNotice(null);setPassword("");setConfirm("");setVisible(false);}
 const refresh=async()=>{setBusy(true);setNotice(null);try{setData(await call<Snapshot>({action:"overview"}));}catch(e){setStale(true);error(e);}finally{setBusy(false);}};
 const act:Action=async(body)=>{
  setBusy(true);setNotice(null);
  try{
   const result=await call<{ok:true;overview?:Snapshot}>(body);
   if(result.overview)setData(result.overview);else setStale(true);
   setNotice({kind:"success",text:result.overview?t.success:w.savedSync});return true;
  }catch(e){error(e);return false;}finally{setBusy(false);}
 };
 async function authenticate(e:FormEvent){
  e.preventDefault();if(busy)return;
  if((mode==="signup"||mode==="reset")&&password!==confirm){setNotice({kind:"error",text:w.mismatch});return;}
  setBusy(true);setNotice(null);
  try{
   if(mode==="reset"){
    await call({action:"reset_password",password});changeMode("login");setResetReady(false);setNotice({kind:"success",text:w.resetOk});
    window.history.replaceState(null,"",window.location.pathname);
   }else if(mode==="recover"){
    await call({action:"recover",email,locale});setNotice({kind:"success",text:w.sent});
   }else {
    const result=await call<{ok:true;overview?:Snapshot}>({action:mode,email,password,locale});
    setPassword("");setConfirm("");
    if(mode==="signup")setMode("confirm");
    else {setSigned(true);if(result.overview)setData(result.overview);else setStale(true);}
   }
  }catch(e){error(e);}finally{setBusy(false);}
 }
 async function resend(){setBusy(true);setNotice(null);try{await call({action:"resend",email,locale});setNotice({kind:"success",text:w.sent});}catch(e){error(e);}finally{setBusy(false);}}
 async function logout(){setBusy(true);try{await call({action:"logout"});setSnapshot(null);setSigned(false);setStale(false);setView("overview");changeMode("login");}catch(e){error(e);}finally{setBusy(false);}}
 async function copy(value:string){try{await navigator.clipboard.writeText(value);setNotice({kind:"success",text:w.copied});}catch{setNotice({kind:"error",text:w.network});}}
 const alert=notice&&<div role={notice.kind==="error"?"alert":"status"} className={s.notice} data-kind={notice.kind}><span aria-hidden>{notice.kind==="error"?"!":"✓"}</span><p>{notice.text}</p><button aria-label={w.close} onClick={()=>setNotice(null)}>×</button></div>;
 if(!ready)return <div className={s.shell}><div className={s.loading}><span className={s.spinner}/>{t.loading}</div></div>;
 if(!signed||!snapshot||mode==="reset"){
  if(signed&&mode!=="reset"&&!snapshot)return <div className={s.shell}><div className={s.recoveryCard}><h1>{w.syncFailed}</h1>{alert}<button className={s.primary} disabled={busy} onClick={refresh}>{busy?w.busy:w.retry}</button><button className={s.textButton} onClick={logout} disabled={busy}>{t.logout}</button></div></div>;
  const title=mode==="signup"?w.signupTitle:mode==="confirm"?w.confirmTitle:mode==="recover"?w.recoverTitle:mode==="reset"?w.resetTitle:w.loginTitle;
  const desc=mode==="signup"?w.signupDesc:mode==="confirm"?w.confirmDesc:mode==="recover"?w.recoverDesc:mode==="reset"?w.resetDesc:w.loginDesc;
  return <div className={s.shell}><div className={s.authFrame}>
   <aside className={s.authArt}><Link href={href("partners")} className={s.back}>← {w.back}</Link><div className={s.artContent}><div className={s.wordmark}>MP<span>.</span></div><p>{w.workspace}</p><div className={s.artOrbit}/><div className={s.artRate}>15<span>%</span></div><p className={s.artFoot}>{t.rateDetail}</p></div></aside>
   <div className={s.authSide}><div className={s.authInner}><Link className={s.mobileBack} href={href("partners")}>← {w.back}</Link><p className={s.kicker}>{w.workspace}</p><h1>{title}</h1><p className={s.description}>{desc}</p>{alert}
    {mode==="confirm"?<div className={s.authForm}><div className={s.confirmMail}>{email}</div><button className={s.primary} disabled={busy} onClick={()=>changeMode("login")}>{t.signIn} <span>↗</span></button><button className={s.secondary} disabled={busy} onClick={resend}>{busy?w.busy:w.resend}</button></div>:
    <form className={s.authForm} onSubmit={authenticate}>
     {mode!=="reset"&&<label>{t.email}<input dir="ltr" type="email" placeholder={w.emailHint} autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} required /></label>}
     {mode!=="recover"&&<div className={s.passwordField}><div className={s.labelRow}><label htmlFor="partner-password">{w.password}</label>{mode==="login"&&<button type="button" className={s.textButton} onClick={()=>changeMode("recover")}>{w.forgot}</button>}</div><div className={s.passwordWrap}><input id="partner-password" type={visible?"text":"password"} placeholder={w.passwordHint} value={password} onChange={e=>setPassword(e.target.value)} minLength={mode==="login"?1:8} maxLength={128} autoComplete={mode==="login"?"current-password":"new-password"} required/><button type="button" onClick={()=>setVisible(!visible)} aria-pressed={visible}>{visible?w.hide:w.show}</button></div>{mode!=="login"&&<small>{w.minimum}</small>}</div>}
     {(mode==="signup"||mode==="reset")&&<label>{w.confirmPassword}<input type={visible?"text":"password"} value={confirm} onChange={e=>setConfirm(e.target.value)} required autoComplete="new-password" minLength={8}/></label>}
     <button className={s.primary} disabled={busy||(mode==="reset"&&!resetReady)}>{busy?<><span className={s.spinner}/>{w.busy}</>:<>{mode==="signup"?t.signUp:mode==="recover"?w.sendReset:mode==="reset"?w.resetSave:t.signIn}<span>↗</span></>}</button>
     {mode==="login"&&notice?.kind==="error"&&email&&<button type="button" className={s.textButton} disabled={busy} onClick={resend}>{w.resend}</button>}
    </form>}
    {mode!=="confirm"&&<div className={s.switchMode}>{mode==="login"?<>{w.accountQuestion} <button onClick={()=>changeMode("signup")} disabled={busy}>{t.signUp}</button></>:<>{w.existing} <button onClick={()=>changeMode("login")} disabled={busy}>{t.signIn}</button></>}</div>}
    <Link className={s.terms} href={href("partners")+"#conditions"}>{w.termsLink} ↗</Link>
   </div></div></div></div>;
 }
 const data=snapshot,d=simpleText[locale];
 const tabs:{id:View;label:string}[]=data.admin?[
  {id:"partners",label:w.partners},{id:"pipeline",label:d.clients},{id:"wallet",label:d.commissions}
 ]:[{id:"overview",label:d.mySpace},{id:"wallet",label:d.gains}];
 const actualView=tabs.some(tab=>tab.id===view)?view:tabs[0].id;
 const pending=data.profiles.filter(p=>p.status==="pending").length;
 const link=data.profile?.status==="active"?window.location.origin+href("home")+"?ref="+data.profile.code:"";
 return <div className={s.shell}><div className={s.simpleDashboard}>
  <header className={s.simpleHeader}><div><Link href={href("partners")} className={s.textButton}>← {w.back}</Link><h1>{data.admin?t.admin:d.mySpace}</h1></div><div className={s.sync}><button className={s.secondary} disabled={busy} onClick={refresh}>{busy?<span className={s.spinner}/>:<span>↻</span>}{t.refresh}</button><button className={s.secondary} disabled={busy} onClick={logout}>{t.logout}</button></div></header>
  {(data.admin||data.profile?.status==="active")&&<nav className={s.simpleTabs} aria-label={w.workspace}>{tabs.map(tab=><button key={tab.id} aria-current={actualView===tab.id?"page":undefined} onClick={()=>setView(tab.id)}>{tab.label}{tab.id==="partners"&&pending>0&&<em>{pending}</em>}</button>)}</nav>}
  {alert}{stale&&<div className={s.stale} role="status">{w.notSynced} · <button onClick={refresh} disabled={busy}>{w.retry}</button></div>}
  {data.admin?<AdminView key={actualView} data={data} view={actualView} w={w} t={t} locale={locale} busy={busy||stale} act={act}/>:<PartnerView data={data} view={actualView} t={t} w={w} locale={locale} busy={busy||stale} act={act} link={link} copy={copy} terms={href("partners")+"#conditions"} contact={href("contact")}/>}
 </div></div>;
}

type ViewProps={data:Snapshot;view:View;w:W;t:T;locale:keyof typeof simpleText;busy:boolean;act:Action};
function AdminView({data,view,w,t,locale,busy,act}:ViewProps){
 const [showForm,setShowForm]=useState(false),[partner,setPartner]=useState(""),[label,setLabel]=useState(""),[lead,setLead]=useState(""),[receipt,setReceipt]=useState(""),[amount,setAmount]=useState(""),[currency,setCurrency]=useState("EUR");
 const [search,setSearch]=useState(""),[filter,setFilter]=useState("all");
 const active=data.profiles.filter(p=>p.status==="active"),won=data.leads.filter(l=>l.status==="won");
 const d=simpleText[locale];
 const filterOptions=view==="partners"?["pending","active","declined","suspended"]:view==="pipeline"?stages:["due","paid","void"];
 const matches=(status:string,text:string)=> (!filterOptions.includes(filter)||status===filter)&&text.toLowerCase().includes(search.trim().toLowerCase());
 const filteredProfiles=data.profiles.filter(p=>matches(p.status,p.name+" "+p.email+" "+p.code)).sort((a,b)=>Number(b.status==="pending")-Number(a.status==="pending"));
 const filteredLeads=data.leads.filter(l=>matches(stageOf(l.status),l.reference+" "+leadName(l,true)+" "+(data.profiles.find(p=>p.user_id===l.partner_id)?.name??"")));
 const filteredPayments=data.payments.filter(p=>matches(p.status,p.receipt+" "+(data.leads.find(l=>l.id===p.lead_id)?.reference??"")));
 const filters=<div className={s.filters}><input value={search} onChange={e=>setSearch(e.target.value)} placeholder={w.search} aria-label={w.search}/><select value={filterOptions.includes(filter)?filter:"all"} onChange={e=>setFilter(e.target.value)} aria-label={w.all}><option value="all">{w.all}</option>{filterOptions.map(k=><option key={k} value={k}>{view==="pipeline"?d.stages[k as keyof typeof d.stages]:statusLabel(t,k)}</option>)}</select></div>;
 if(view==="partners")return <Panel title={d.managePartners} action={<span className={s.count}>{filteredProfiles.length}</span>}>{filters}{!filteredProfiles.length?<Empty>{data.profiles.length?w.noResults:w.noPartners}</Empty>:<div className={s.partnerList}>{filteredProfiles.map(p=><article key={p.user_id}><div className={s.avatar}>{p.name.slice(0,2).toUpperCase()}</div><div className={s.partnerInfo}><h3>{p.name}</h3><span>{p.email}</span><p>{p.activity}</p><small dir="ltr">{p.code}</small></div><div className={s.profileActions}><Badge status={p.status} t={t}/><div>{[["active",t.approve],["declined",t.reject],["suspended",t.suspend]].filter(([v])=>v!==p.status).map(([v,label])=><button className={v==="active"?s.smallPrimary:s.secondary} key={v} disabled={busy} onClick={()=>act({action:"partner_status",id:p.user_id,status:v})}>{label}</button>)}</div></div></article>)}</div>}</Panel>;
 const paymentForm=<Panel title={w.addPayment} action={<button className={s.secondary} onClick={()=>setLead("")}>{w.close}</button>}><div className={s.inlineForm}><form onSubmit={async e=>{e.preventDefault();if(await act({action:"payment",leadId:lead,amountCents:Math.round(Number(amount)*100),currency,receipt})){setReceipt("");setAmount("");setLead("");}}}><label>{t.ref}<select required value={lead} onChange={e=>setLead(e.target.value)}><option value="">{t.select}</option>{won.map(l=><option key={l.id} value={l.id}>{leadName(l,true)}</option>)}</select></label><label>{t.receipt}<input required value={receipt} minLength={2} onChange={e=>setReceipt(e.target.value)}/></label><label>{t.amount}<input type="number" required min=".01" max="1000000" step=".01" value={amount} onChange={e=>setAmount(e.target.value)}/></label><label>{t.currency}<select value={currency} onChange={e=>setCurrency(e.target.value)}>{currencies.map(c=><option key={c}>{c}</option>)}</select></label><div className={s.previewCommission}>{t.commission}<strong>{money(Math.round((Number(amount)||0)*15),currency,locale)}</strong></div><button className={s.smallPrimary} disabled={busy}>{t.save}</button></form></div></Panel>;
 if(view==="pipeline")return <>{lead&&paymentForm}<Panel title={d.clients} action={<button className={s.smallPrimary} disabled={busy} onClick={()=>setShowForm(!showForm)}>{showForm?w.close:"+ "+d.newClient}</button>}>
   {showForm&&<div className={s.inlineForm}>{!active.length?<Empty>{w.noActive}</Empty>:<form onSubmit={async e=>{e.preventDefault();if(await act({action:"manual_lead",partnerId:partner,label})){setLabel("");setShowForm(false);}}}><p>{w.manualNote}</p><label>{t.partner}<select required value={partner} onChange={e=>setPartner(e.target.value)}><option value="">{t.select}</option>{active.map(p=><option key={p.user_id} value={p.user_id}>{p.name}</option>)}</select></label><label>{t.labelLead}<input required minLength={2} maxLength={160} value={label} onChange={e=>setLabel(e.target.value)}/></label><button className={s.smallPrimary} disabled={busy}>{t.save}</button></form>}</div>}
   <p className={s.hint}>{d.verify}</p>{filters}<LeadTable rows={filteredLeads} data={data} t={t} w={w} locale={locale} busy={busy} act={act} admin filtered={data.leads.length>0} onPayment={id=>{setLead(id);setShowForm(false);}}/></Panel></>;
 return <><div className={s.stats}><Stat label={w.total} value={totals(data.payments,"amount_cents",locale)}/><Stat label={w.due} value={totals(data.payments,"commission_cents",locale,"due")}/><Stat label={w.paid} value={totals(data.payments,"commission_cents",locale,"paid")}/></div>
  <Panel title={d.commissions}>

   <p className={s.hint}>{w.commissionInfo}</p>{filters}<Payments rows={filteredPayments} data={data} w={w} t={t} locale={locale} busy={busy} act={act} admin filtered={data.payments.length>0}/></Panel></>;
}

function PartnerView({data,view,t,w,locale,busy,act,link,copy,terms,contact}:ViewProps&{link:string;copy:(v:string)=>void;terms:string;contact:string}){
 const [name,setName]=useState(""),[activity,setActivity]=useState(""),[accept,setAccept]=useState(false);
 const d=simpleText[locale],profile=data.profile,active=profile?.status==="active";
 const [declaring,setDeclaring]=useState(false),[label,setLabel]=useState(""),[consent,setConsent]=useState(false);
 const requestId=useRef<string|null>(null);
 if(!profile||!active){
  return <>{!profile?<Panel title={w.applyTitle}><p className={s.hint}>{w.applyDesc}</p><form className={s.applyForm} onSubmit={e=>{e.preventDefault();act({action:"apply",name,activity,accept});}}><label>{t.name}<input placeholder={w.nameHint} required minLength={2} maxLength={100} value={name} onChange={e=>setName(e.target.value)}/></label><label>{t.activity}<textarea placeholder={w.activityHint} required minLength={5} maxLength={1200} rows={5} value={activity} onChange={e=>setActivity(e.target.value)}/></label><label className={s.check}><input type="checkbox" required checked={accept} onChange={e=>setAccept(e.target.checked)}/>{t.accept}</label><Link className={s.textButton} href={terms}>{w.termsLink} ↗</Link><button className={s.primary} disabled={busy}>{t.apply} ↗</button></form></Panel>:<Panel title={w.applyTitle}><div className={s.applicationStatus}><Badge status={profile.status} t={t}/><h3>{t[profile.status as "pending"|"declined"|"suspended"]}</h3><p>{profile.status==="pending"?w.pendingInfo:w.inactiveInfo}</p></div></Panel>}
{profile&&data.leads.length>0&&<Panel title={t.leads}><LeadTable rows={data.leads} data={data} w={w} t={t} locale={locale} busy={busy} act={act}/></Panel>}{profile&&data.payments.length>0&&<Panel title={t.payments}><Payments rows={data.payments} data={data} w={w} t={t} locale={locale} busy={busy} act={act}/></Panel>}
  </>;
 }
 if(view==="wallet")return <><div className={s.stats}><Stat label={w.due} value={totals(data.payments,"commission_cents",locale,"due")}/><Stat label={w.paid} value={totals(data.payments,"commission_cents",locale,"paid")}/></div><Panel title={d.gains}><p className={s.hint}>{w.commissionInfo}</p><Payments rows={data.payments} data={data} w={w} t={t} locale={locale} busy={busy} act={act}/></Panel></>;
 return <>
  <div className={s.simpleHero}><div><Badge status="active" t={t}/><h2>{w.welcome}, {profile.name}.</h2><p>{d.intro}</p><button className={s.primary} disabled={busy} onClick={()=>setDeclaring(true)}>{d.newClient} +</button></div><div className={s.simpleRate}><strong>15%</strong><span>{d.rate}</span></div></div>
  {declaring&&<Panel title={d.newClient} action={<button className={s.secondary} onClick={()=>setDeclaring(false)}>{w.close}</button>}><p className={s.hint}>{d.declareHint}</p><form className={s.applyForm} onSubmit={async e=>{e.preventDefault();if(busy)return;requestId.current??=crypto.randomUUID();if(await act({action:"declare_lead",id:requestId.current,label,consent})){requestId.current=null;setLabel("");setConsent(false);setDeclaring(false);}}}><label>{d.clientName}<input required minLength={2} maxLength={120} value={label} onChange={e=>{setLabel(e.target.value);requestId.current=null;}} /></label><label className={s.check}><input type="checkbox" required checked={consent} onChange={e=>setConsent(e.target.checked)}/>{d.consent}</label><button className={s.primary} disabled={busy}>{d.declare}</button></form></Panel>}
  <Panel title={d.myClients}><LeadTable rows={data.leads} data={data} t={t} w={w} locale={locale} busy={busy} act={act}/>{data.leads.length>0&&<p className={s.followUp}>{d.followUp} <Link href={contact} className={s.textButton}>{d.contact}</Link></p>}</Panel>
  <Panel title={t.yourLink}><p className={s.hint}>{w.shareInfo}</p><div className={s.shareInput}><input aria-label={t.yourLink} value={link} readOnly dir="ltr"/><button className={s.smallPrimary} onClick={()=>copy(link)}>{t.copy}</button></div><details className={s.simpleDetails}><summary>{t.kit}</summary><blockquote className={s.pitch}>{t.pitch}<br/>{link}</blockquote><button className={s.secondary} onClick={()=>copy(t.pitch+"\n"+link)}>{t.copy}</button></details></Panel>
 </>;
}

function LeadTable({rows,data,t,w,locale,busy,act,admin=false,filtered=false,onPayment}:{rows:Lead[];data:Snapshot;t:T;w:W;locale:keyof typeof simpleText;busy:boolean;act:Action;admin?:boolean;filtered?:boolean;onPayment?:(id:string)=>void}){
 const d=simpleText[locale];
 if(!rows.length)return <Empty>{filtered?w.noResults:admin?d.emptyAdmin:d.emptyPartner}</Empty>;
 return <div className={s.tableWrap}><table><thead><tr><th>{d.clientName}</th>{admin&&<th>{t.partner}</th>}<th>{t.date}</th><th>{t.status}</th></tr></thead><tbody>{rows.map(l=><tr key={l.id}><td><strong>{leadName(l,admin)}</strong>{leadName(l,admin)!==l.reference&&<small>{l.reference}</small>}</td>{admin&&<td>{data.profiles.find(p=>p.user_id===l.partner_id)?.name??"—"}</td>}<td>{new Date(l.created_at).toLocaleDateString(locale)}</td><td>{admin?<div className={s.statusSelect}><select aria-label={t.status+" "+l.reference} disabled={busy} value={stageOf(l.status)} onChange={e=>act({action:"lead_status",id:l.id,status:e.target.value})}>{stages.map(v=><option key={v} value={v}>{d.stages[v as keyof typeof d.stages]}</option>)}</select>{l.status==="won"&&onPayment&&<button className={s.smallPrimary} disabled={busy} onClick={()=>onPayment(l.id)}>{d.recordPayment}</button>}</div>:<span className={s.badge} data-status={stageOf(l.status)}>{d.stages[stageOf(l.status)]}</span>}</td></tr>)}</tbody></table></div>;
}
function Payments({rows,data,w,t,locale,busy,act,admin=false,filtered=false}:{rows:Payment[];data:Snapshot;t:T;w:W;locale:keyof typeof simpleText;busy:boolean;act:Action;admin?:boolean;filtered?:boolean}){
 if(!rows.length)return <Empty>{filtered?w.noResults:w.noPayments}</Empty>;
 return <div className={s.tableWrap}><table><thead><tr><th>{simpleText[locale].clientName}</th>{admin&&<th>{t.partner}</th>}<th>{t.amount}</th><th>{t.commission}</th><th>{t.status}</th>{admin&&<th>{t.save}</th>}</tr></thead><tbody>{rows.map(p=><tr key={p.id}><td><strong>{data.leads.find(l=>l.id===p.lead_id)?.reference??"—"}</strong>{admin&&<small>{p.receipt}</small>}</td>{admin&&<td>{data.profiles.find(profile=>profile.user_id===data.leads.find(l=>l.id===p.lead_id)?.partner_id)?.name??"-"}</td>}<td>{money(p.amount_cents,p.currency,locale)}</td><td><strong>{money(p.commission_cents,p.currency,locale)}</strong></td><td><Badge status={p.status} t={t}/></td>{admin&&<td>{p.status==="due"&&<div className={s.rowActions}><button className={s.smallPrimary} disabled={busy} onClick={()=>{if(window.confirm(w.confirmPay))act({action:"payment_status",id:p.id,status:"paid"});}}>{t.pay}</button><button className={s.secondary} disabled={busy} onClick={()=>{if(window.confirm(w.confirmVoid))act({action:"payment_status",id:p.id,status:"void"});}}>{t.cancel}</button></div>}</td>}</tr>)}</tbody></table></div>;
}
