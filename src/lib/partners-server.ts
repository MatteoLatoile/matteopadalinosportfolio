import "server-only";
import { Agent, fetch as undiciFetch, type RequestInit, type Response } from "undici";

// Reuse established TLS connections instead of reconnecting for every table.
const supabaseAgent = new Agent({
  connections: 2,
  pipelining: 1,
  connect: { timeout: 10000 },
  keepAliveTimeout: 30000,
  keepAliveMaxTimeout: 60000
});

export type Profile = { user_id:string; name:string; email:string; activity:string; code:string; status:string; created_at:string };
export type Lead = { id:string; partner_id:string; reference:string; status:string; label:string; partner_label?:string|null; created_at:string };
export type Payment = { id:string; lead_id:string; receipt:string; amount_cents:number; currency:string; commission_cents:number; status:string; created_at:string; paid_at:string|null };
export type User = { id:string; email?:string; email_confirmed_at?:string };
export type Session = { access_token:string; refresh_token:string; expires_in:number; user:User };
export class ApiError extends Error { constructor(public code:string, public status=400){super(code);} }
export function config(){
  const url=process.env.SUPABASE_URL?.replace(/\/+$/,"");
  const anon=process.env.SUPABASE_ANON_KEY;
  const secret=process.env.SUPABASE_SERVER_KEY;
  const admin=process.env.PARTNERS_ADMIN_EMAIL?.trim().toLowerCase();
  if(!url||!anon||!secret||!admin) throw new ApiError("not_configured",503);
  if(!url.startsWith("https://") && !url.startsWith("http://localhost:")) throw new ApiError("not_configured",503);
  return { url, anon, secret, admin };
}
export async function auth<T>(endpoint:string, method="GET", body?:unknown, token?:string):Promise<T>{
  const {url,anon}=config();
  const headers:Record<string,string>={apikey:anon,"Content-Type":"application/json"};
  if(token)headers.Authorization="Bearer "+token;else if(!anon.startsWith("sb_publishable_"))headers.Authorization="Bearer "+anon;
  const res=await fetchReliable(url+"/auth/v1/"+endpoint,{method,cache:"no-store",headers,body:body===undefined?undefined:JSON.stringify(body)});
  if(!res.ok){
    const failure=await res.json().catch(()=>({})) as {error_code?:string;code?:string};
    if(res.status===429)throw new ApiError("rate_limit",429);
    if(res.status>=500)throw new ApiError("unavailable",503);
    const code=failure.error_code??failure.code;
    if(code==="email_not_confirmed")throw new ApiError("confirm_email",401);
    if(code==="weak_password")throw new ApiError("weak_password",400);
    if(code==="user_already_exists"||code==="email_exists")throw new ApiError("account_exists",409);
    if(code==="same_password")throw new ApiError("same_password",400);
    throw new ApiError("auth_failed",401);
  }
  if(res.status===204)return null as T;
  return await res.json() as T;
}
export async function db<T>(endpoint:string, method="GET", body?:unknown):Promise<T>{
  const {url,secret}=config();
  const headers:Record<string,string>={apikey:secret,"Content-Type":"application/json",Prefer:"return=representation"};
  // Legacy JWT service-role keys require the matching bearer. New secret keys use apikey only.
  if(!secret.startsWith("sb_secret_"))headers.Authorization="Bearer "+secret;
  const res=await fetchReliable(url+"/rest/v1/"+endpoint,{method,cache:"no-store",headers,body:body===undefined?undefined:JSON.stringify(body)});
  if(!res.ok){
    await res.body?.cancel();
    if(res.status===409)throw new ApiError("duplicate",409);
    if(res.status>=500)throw new ApiError("unavailable",503);
    throw new ApiError("database_error",502);
  }
  if(res.status===204)return null as T;
  return await res.json() as T;
}
export const first = <T>(rows:T[]) => rows[0] ?? null;
export const isUuid=(x:unknown):x is string=>typeof x==="string"&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(x);
export const isCode=(x:unknown):x is string=>typeof x==="string"&&/^[a-f0-9]{16}$/.test(x);

function networkCode(error: unknown): string {
  if (!(error instanceof Error)) return "UNKNOWN";
  const cause = error.cause;
  if (typeof cause === "object" && cause !== null && "code" in cause && typeof cause.code === "string") return cause.code;
  return error.name;
}

async function fetchReliable(url: string, init: RequestInit): Promise<Response> {
  const isRead = init.method === "GET";
  const isLogin = new URL(url).pathname === "/auth/v1/token" &&
    new URL(url).searchParams.get("grant_type") === "password";
  for (let attempt = 0; ; attempt++) {
    try {
      const res = await undiciFetch(url, {
        ...init,
        dispatcher: supabaseAgent,
        redirect: "error",
        signal: AbortSignal.timeout(22000)
      });
      if (isRead && attempt === 0 && [502, 503, 504].includes(res.status)) {
        await res.body?.cancel();
        await new Promise(resolve => setTimeout(resolve, 350));
        continue;
      }
      return res;
    } catch (error) {
      const code = networkCode(error);
      // Password login may be retried only when the socket was never connected.
      // No signup, payment, refresh-token rotation or other mutation is replayed.
      const retry = attempt === 0 && (isRead || (isLogin && code === "UND_ERR_CONNECT_TIMEOUT"));
      console.warn("[PARTNERS NETWORK]", init.method, code, retry ? "retry" : "failed");
      if (!retry) throw new ApiError("unavailable", 503);
      await new Promise(resolve => setTimeout(resolve, 400));
    }
  }
}
