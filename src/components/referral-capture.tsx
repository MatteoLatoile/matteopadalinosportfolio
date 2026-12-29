"use client";
import { useEffect, useSyncExternalStore } from "react";
import { usePathname, useSearchParams } from "next/navigation";

const key="mp-referral-v1";
const duration=60*24*60*60*1000;
const pattern=/^[a-f0-9]{16}$/;
export function referralCode(){
  if(typeof window==="undefined")return "";
  try{
    const value=JSON.parse(localStorage.getItem(key)||"null") as {code:string;until:number}|null;
    if(value&&pattern.test(value.code)&&value.until>Date.now())return value.code;
  }catch{}
  const code=new URLSearchParams(location.search).get("ref")?.toLowerCase()||"";
  return pattern.test(code)?code:"";
}
function subscribe(fn:()=>void){window.addEventListener("mp-referral",fn);window.addEventListener("storage",fn);return()=>{window.removeEventListener("mp-referral",fn);window.removeEventListener("storage",fn);};}
export function useReferral(){return useSyncExternalStore(subscribe,referralCode,()=>"");}
export function ReferralCapture(){
  const path=usePathname();
  const search=useSearchParams();
  useEffect(()=>{
    const code=referralCode();
    if(!code)return;
    try{
      const old=JSON.parse(localStorage.getItem(key)||"null") as {until:number;code:string}|null;
      if(!old||old.until<=Date.now()||!pattern.test(old.code))localStorage.setItem(key,JSON.stringify({code,until:Date.now()+duration}));
    }catch{}
    window.dispatchEvent(new Event("mp-referral"));
  },[path,search]);
  return null;
}
