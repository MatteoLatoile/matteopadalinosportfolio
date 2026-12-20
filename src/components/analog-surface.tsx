"use client";

import {useEffect,useRef} from "react";

// Adapted from AnalogCinema v2 / GrainField, DustScratches and FilmStage:
// dust and gate weave; the fine/coarse stock is a baked CSS texture,
// with separate stepped transport animation.
function mulberry(seed:number){
  return()=>{let t=(seed+=0x6d2b79f5);t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296};
}
export function AnalogSurface({className}:{className?:string}){
  const ref=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const root=ref.current;if(!root)return;
    const dust=root.querySelector('canvas');if(!dust)return;
    const d=dust.getContext('2d');if(!d)return;
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame=0,visible=true,tick=0,id=0;
    const render=()=>{
      d.clearRect(0,0,dust.width,dust.height);
      const r=mulberry(7711+Math.floor(frame/2)*7919);
      for(let i=0;i<8;i++){
        if(r()>.6)continue;
        const x=r()*dust.width,y=r()*dust.height,rad=.4+Math.pow(r(),3)*2.1;
        d.fillStyle=r()>.6?"rgba(38,33,26,.25)":"rgba(255,255,245,.65)";
        d.beginPath();d.ellipse(x,y,rad*1.3,rad,.35,0,Math.PI*2);d.fill();
      }
      const shot=mulberry(3151+Math.floor(frame/45));
      if(shot()>.68){
        const x=shot()*dust.width,y=shot()*dust.height;
        d.strokeStyle="rgba(255,251,238,.23)";d.lineWidth=.6;
        d.beginPath();d.moveTo(x,y);d.lineTo(x+.8,y+45+shot()*110);d.stroke();
      }
      const stage=root.parentElement;
      if(stage&&!reduced.matches){
        const x=Math.sin(frame/19)*.58+(r()-.5)*.3,y=Math.sin(frame/27)*.44+(r()-.5)*.25;
        stage.style.setProperty("--weave-x",x.toFixed(2)+"px");stage.style.setProperty("--weave-y",y.toFixed(2)+"px");
        stage.style.setProperty("--exposure",(1+(r()-.5)*.014).toFixed(4));
      }
    };
    const resize=()=>{
      const b=root.getBoundingClientRect(),scale=Math.min(1,2200/Math.max(1,b.width));
      dust.width=Math.max(1,Math.round(b.width*scale));dust.height=Math.max(1,Math.round(b.height*scale));render();
    };
    const ro=new ResizeObserver(resize);ro.observe(root);resize();
    const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting});io.observe(root);
    const step=(now:number)=>{
      if(visible&&!document.hidden&&!reduced.matches&&now-tick>=83){tick=now;frame++;render()}
      id=requestAnimationFrame(step);
    };
    id=requestAnimationFrame(step);
    return()=>{cancelAnimationFrame(id);ro.disconnect();io.disconnect();root.parentElement?.style.removeProperty("--weave-x");root.parentElement?.style.removeProperty("--weave-y");root.parentElement?.style.removeProperty("--exposure")};
  },[]);
  return <div ref={ref} className={className} aria-hidden="true"><canvas/></div>
}



