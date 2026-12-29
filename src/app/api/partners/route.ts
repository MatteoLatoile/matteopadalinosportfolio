import { createHash, randomBytes } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { ApiError, auth, config, db, first, isCode, isUuid, type Profile, type Lead, type Payment, type User, type Session } from "@/lib/partners-server";

const cookie="mp-partner-session";
const refreshCookie="mp-partner-refresh";
const reply=(data:unknown,status=200)=>NextResponse.json(data,{status,headers:{"Cache-Control":"no-store, private"}});
const secure=process.env.NODE_ENV==="production";
const cookieOptions={httpOnly:true,secure,sameSite:"lax" as const,path:"/api/partners"};
function setSession(res:NextResponse, session:Session){
  res.cookies.set(cookie,session.access_token,{...cookieOptions,maxAge:session.expires_in});
  res.cookies.set(refreshCookie,session.refresh_token,{...cookieOptions,maxAge:60*60*24*7});
  return res;
}
function clearSession(res:NextResponse){res.cookies.set(cookie,"",{...cookieOptions,maxAge:0});res.cookies.set(refreshCookie,"",{...cookieOptions,maxAge:0});return res;}
function field(value:unknown,min:number,max:number){
  if(typeof value!=="string"||value.trim().length<min||value.trim().length>max)throw new ApiError("invalid");
  return value.trim();
}
function choice<T extends string>(value:unknown,list:readonly T[]):T{
  if(typeof value!=="string"||!list.includes(value as T))throw new ApiError("invalid");
  return value as T;
}
function emailOf(value:unknown){
  const email=field(value,3,254).toLowerCase();
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))throw new ApiError("invalid");
  return email;
}
function passwordOf(value:unknown,min=8){
  if(typeof value!=="string"||value.length<min||value.length>128)throw new ApiError("invalid");
  return value;
}
function identity(body:Record<string,unknown>,min=8){return {email:emailOf(body.email),password:passwordOf(body.password,min)};
}
async function sessionFor(req:NextRequest){
  const token=req.cookies.get(cookie)?.value;
  let session:Session|undefined;
  let user:User|undefined;
  if(token){
    try{user=await auth<User>("user","GET",undefined,token);}
    catch(e){if(!(e instanceof ApiError)||e.code!=="auth_failed")throw e;}
  }
  if(!user){
    const refresh=req.cookies.get(refreshCookie)?.value;
    if(refresh){
      try{session=await auth<Session>("token?grant_type=refresh_token","POST",{refresh_token:refresh});user=session.user;}
      catch(e){if(e instanceof ApiError&&e.code==="auth_failed")throw new ApiError("session_required",401);throw e;}
    }
  }
  if(!user||!user.email||!user.email_confirmed_at)throw new ApiError("session_required",401);
  return {user,session,admin:user.email.toLowerCase()===config().admin};
}
async function myProfile(id:string){return first(await db<Profile[]>("partner_profiles?user_id=eq."+id+"&select=*"));}
async function findLead(id:unknown){if(!isUuid(id))throw new ApiError("invalid");const lead=first(await db<Lead[]>("partner_leads?id=eq."+id+"&select=*"));if(!lead)throw new ApiError("not_found",404);return lead;}
async function overview(user:User,admin:boolean){
  if(admin){
    const [profiles,leads,payments]=await Promise.all([
      db<Profile[]>("partner_profiles?select=*&order=created_at.desc&limit=1000"),
      db<Lead[]>("partner_leads?select=*&order=created_at.desc&limit=1000"),
      db<Payment[]>("partner_payments?select=*&order=created_at.desc&limit=1000")
    ]);
    return {accountId:user.id,admin:true,profile:null,profiles,leads,payments};
  }
  const profile=await myProfile(user.id);
  if(!profile)return {accountId:user.id,admin:false,profile:null,profiles:[],leads:[],payments:[]};
  const leads=await db<Lead[]>("partner_leads?partner_id=eq."+user.id+"&select=id,partner_id,reference,partner_label,status,created_at&order=created_at.desc&limit=1000");
  const payments=leads.length?await db<Payment[]>("partner_payments?lead_id=in.("+leads.map(l=>l.id).join(",")+")&select=id,lead_id,amount_cents,currency,commission_cents,status,created_at,paid_at&order=created_at.desc&limit=1000"):[];
  return {accountId:user.id,admin:false,profile,profiles:[],leads,payments};
}
const verifierCookie="mp-recovery-verifier";
const recoveryCookie="mp-recovery-token";
function portalUrl(req:NextRequest,locale:unknown,mode:string){
  const lang=locale==="ar"?"ar":locale==="en"?"en":"fr";
  return req.nextUrl.origin+"/"+lang+"/"+(lang==="fr"?"partenaires":"partners")+"/portal?mode="+mode;
}
function clearRecovery(res:NextResponse){
  for(const name of [verifierCookie,recoveryCookie])res.cookies.set(name,"",{...cookieOptions,maxAge:0});
  return res;
}
export async function POST(req:NextRequest){
  let renewed:Session|undefined;
  try{
    if(req.headers.get("origin")!==req.nextUrl.origin)throw new ApiError("forbidden",403);
    if(!req.headers.get("content-type")?.startsWith("application/json"))throw new ApiError("invalid");
    const raw=await req.text();if(raw.length>8000)throw new ApiError("invalid");
    const body=JSON.parse(raw) as Record<string,unknown>;
    const action=body.action;
    config();
    if(action==="signup"){
      try{await auth("signup?redirect_to="+encodeURIComponent(portalUrl(req,body.locale,"login")),"POST",identity(body));}
      catch(e){if(!(e instanceof ApiError)||e.code!=="account_exists")throw e;}
      return reply({ok:true});
    }
    if(action==="resend"){
      try{await auth("resend?redirect_to="+encodeURIComponent(portalUrl(req,body.locale,"login")),"POST",{email:emailOf(body.email),type:"signup"});}
      catch(e){if(!(e instanceof ApiError)||!["auth_failed","account_exists"].includes(e.code))throw e;}
      return reply({ok:true});
    }
    if(action==="recover"){
      const verifier=randomBytes(32).toString("base64url");
      const challenge=createHash("sha256").update(verifier).digest("base64url");
      await auth("recover?redirect_to="+encodeURIComponent(portalUrl(req,body.locale,"reset")),"POST",{email:emailOf(body.email),code_challenge:challenge,code_challenge_method:"s256"});
      const res=clearRecovery(reply({ok:true}));
      res.cookies.set(verifierCookie,verifier,{...cookieOptions,maxAge:60*60});
      return res;
    }
    if(action==="recover_exchange"){
      const verifier=req.cookies.get(verifierCookie)?.value;
      if(!verifier)throw new ApiError("reset_expired",400);
      let session:Session;
      try{session=await auth<Session>("token?grant_type=pkce","POST",{auth_code:field(body.code,1,1024),code_verifier:verifier});}
      catch(e){if(e instanceof ApiError&&e.code==="auth_failed")throw new ApiError("reset_expired",400);throw e;}
      const res=clearRecovery(reply({ok:true}));
      res.cookies.set(recoveryCookie,session.access_token,{...cookieOptions,maxAge:Math.min(900,session.expires_in)});
      return res;
    }
    if(action==="recover_status"){
      const token=req.cookies.get(recoveryCookie)?.value;
      if(!token)throw new ApiError("reset_expired",400);
      try{await auth("user","GET",undefined,token);}
      catch(e){if(e instanceof ApiError&&e.code==="auth_failed")throw new ApiError("reset_expired",400);throw e;}
      return reply({ok:true});
    }
    if(action==="reset_password"){
      const token=req.cookies.get(recoveryCookie)?.value;
      if(!token)throw new ApiError("reset_expired",400);
      try{await auth("user","PUT",{password:passwordOf(body.password)},token);}
      catch(e){if(e instanceof ApiError&&e.code==="auth_failed")throw new ApiError("reset_expired",400);throw e;}
      return clearRecovery(clearSession(reply({ok:true})));
    }
    if(action==="login"){
      const session=await auth<Session>("token?grant_type=password","POST",identity(body,1));
      if(!session.user.email_confirmed_at)throw new ApiError("confirm_email",401);
      // Supabase has already authenticated this user; avoid another /auth/user request.
      const admin=session.user.email?.toLowerCase()===config().admin;
      let snapshot;
      try{snapshot=await overview(session.user,admin);}
      catch{console.warn("[PARTNERS API] Login succeeded; dashboard needs refresh");}
      return clearRecovery(setSession(reply({ok:true,overview:snapshot}),session));
    }
    if(action==="logout"){
      const token=req.cookies.get(cookie)?.value;
      if(token){try{await auth("logout","POST",undefined,token);}catch{/* clear local cookies even if remote session expired */}}
      return clearSession(reply({ok:true}));
    }
    if(action==="referral"){
      if(!isUuid(body.id)||!isCode(body.code))throw new ApiError("invalid");
      const reference=await db<string|null>("rpc/record_partner_lead","POST",{p_code:body.code,p_id:body.id});
      if(!reference)throw new ApiError("referral_unavailable",404);
      return reply({reference});
    }
    const {user,session,admin}=await sessionFor(req);
    renewed=session;
    if(action==="apply"){
      if(admin)throw new ApiError("forbidden",403);
      if(await myProfile(user.id))throw new ApiError("duplicate",409);
      if(body.accept!==true)throw new ApiError("invalid");
      await db("partner_profiles","POST",{user_id:user.id,email:user.email,name:field(body.name,2,100),activity:field(body.activity,5,1200)});
    }else if(action==="declare_lead"){
      if(admin)throw new ApiError("forbidden",403);
      if(!isUuid(body.id)||body.consent!==true)throw new ApiError("invalid");
      const label=field(body.label,2,120);
      const reference=await db<string|null>("rpc/declare_partner_lead","POST",{p_partner_id:user.id,p_id:body.id,p_label:label});
      if(!reference)throw new ApiError("referral_unavailable",409);
    }else if(action!=="overview"){
      if(!admin)throw new ApiError("forbidden",403);
      if(action==="partner_status"){
        if(!isUuid(body.id))throw new ApiError("invalid");
        const status=choice(body.status,["active","declined","suspended","pending"]);
        await db("partner_profiles?user_id=eq."+body.id,"PATCH",{status});
      }else if(action==="manual_lead"){
        if(!isUuid(body.partnerId))throw new ApiError("invalid");
        const p=await myProfile(body.partnerId);
        if(!p||p.status!=="active")throw new ApiError("invalid");
        await db("partner_leads","POST",{partner_id:p.user_id,label:field(body.label,2,160)});
      }else if(action==="lead_status"){
        const lead=await findLead(body.id);
        const status=choice(body.status,["new","qualified","proposal","won","lost"]);
        if(lead.status==="won"&&status!=="won"&&(await db<Payment[]>("partner_payments?lead_id=eq."+lead.id+"&status=neq.void&select=id&limit=1")).length)throw new ApiError("payment_exists",409);
        await db("partner_leads?id=eq."+lead.id,"PATCH",{status,label:typeof body.label==="string"?body.label.trim().slice(0,160):lead.label});
      }else if(action==="payment"){
        const lead=await findLead(body.leadId);
        if(lead.status!=="won")throw new ApiError("not_won");
        const amount=body.amountCents;
        if(typeof amount!=="number"||!Number.isInteger(amount)||amount<1||amount>100000000)throw new ApiError("invalid");
        await db("partner_payments","POST",{lead_id:lead.id,receipt:field(body.receipt,2,100),amount_cents:amount,currency:choice(body.currency,["EUR","SAR","USD"])});
      }else if(action==="payment_status"){
        if(!isUuid(body.id))throw new ApiError("invalid");
        const status=choice(body.status,["paid","void"]);
        const changed=await db<Payment[]>("partner_payments?id=eq."+body.id+"&status=eq.due","PATCH",{status,paid_at:status==="paid"?new Date().toISOString():null});
        if(!changed.length)throw new ApiError("not_found",404);
      }else throw new ApiError("not_found",404);
    }
    let res:NextResponse;
    if(action==="overview")res=reply(await overview(user,admin));
    else {
      // Return fresh data if available, but never report a committed write as failed.
      let snapshot;
      try{snapshot=await overview(user,admin);}
      catch{console.warn("[PARTNERS API] Write succeeded; dashboard needs refresh");}
      res=reply({ok:true,overview:snapshot});
    }
    return session?setSession(res,session):res;
  }catch(e){
    const res=e instanceof ApiError?reply({error:e.code},e.status):
      e instanceof SyntaxError?reply({error:"invalid"},400):reply({error:"unavailable"},503);
    if(!(e instanceof ApiError)&&!(e instanceof SyntaxError))console.error("[PARTNERS API]",e instanceof Error?e.name:"Unknown");
    return renewed?setSession(res,renewed):res;
  }
}

