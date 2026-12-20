"use client";

import { useEffect, useRef } from "react";

export type ArtMode = "web" | "ai" | "automation" | "motion" | "three" | "saas" | "process";
const TAU = Math.PI * 2;
const palettes: Record<ArtMode, [string,string,string]> = {
  web:["#141c19","#89e5bb","#e2eee6"], ai:["#1a1823","#b9abf2","#e9e0fc"],
  automation:["#10231e","#8deac7","#e8f6eb"], motion:["#231a18","#f1a578","#f9ead7"],
  three:["#101a20","#83c6dd","#e9f4f1"], saas:["#1d2017","#cde399","#f0f4dc"],
  process:["#d9e8de","#35785b","#f4fff6"]
};
const mix = (a:number,b:number,t:number)=>a+(b-a)*t;
const clamp=(n:number)=>Math.max(0,Math.min(1,n));
const smooth=(v:number)=>{const t=clamp(v);return t*t*(3-2*t)};

function line(c:CanvasRenderingContext2D,points:number[][],stroke:string,width=1){
  c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=stroke;c.lineWidth=width;c.stroke();
}
function dot(c:CanvasRenderingContext2D,x:number,y:number,r:number,color:string){
  c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=color;c.fill();
}
function rect(c:CanvasRenderingContext2D,x:number,y:number,w:number,h:number,r:number,fill:string,stroke?:string){
  c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=1;c.stroke()}
}
type V=[number,number,number];
function project(p:V,ry:number,rx:number,s:number,ox:number,oy:number):V{
  const [x,y,z]=p, u=x*Math.cos(ry)+z*Math.sin(ry),v=-x*Math.sin(ry)+z*Math.cos(ry);
  const h=y*Math.cos(rx)-v*Math.sin(rx),d=y*Math.sin(rx)+v*Math.cos(rx);
  const perspective=5/(5-d);
  return [ox+u*s*perspective,oy+h*s*perspective,d];
}
function art(c:CanvasRenderingContext2D,w:number,h:number,mode:ArtMode,t:number,px:number,py:number,progress:number){
  const [bg,accent,white]=palettes[mode],s=Math.min(w,h),cx=w/2+px*s*.065,cy=h/2+py*s*.05;
  const grad=c.createRadialGradient(cx,cy,0,cx,cy,s*.78);
  grad.addColorStop(0,mode==="process"?"#eef4ed":bg);grad.addColorStop(1,mode==="process"?"#b3cfbd":"#0b100e");
  c.fillStyle=grad;c.fillRect(0,0,w,h);
  c.lineCap="round";c.lineJoin="round";
  const grid=s/16;
  c.globalAlpha=mode==="process"?.16:.11;
  for(let x=0;x<w;x+=grid)line(c,[[x,0],[x,h]],accent,.6);
  for(let y=0;y<h;y+=grid)line(c,[[0,y],[w,y]],accent,.6);
  c.globalAlpha=1;
  if(mode==="web"){
    // Floating wireframe surfaces: markup, layout and interaction layers.
    const a=s*.49,b=s*.33;
    for(let j=3;j>=0;j--){
      const dx=(j-1.5)*s*.065,dy=(j-1.5)*s*.075+Math.sin(t*.8+j)*s*.018;
      const x=cx-a/2+dx,y=cy-b/2-dy;
      c.globalAlpha=.68+j*.07;rect(c,x,y,a,b,5,j===0?"#182c24":"#203e32",accent);
      for(let k=0;k<4;k++)line(c,[[x+a*.09,y+b*(.19+k*.19)],[x+a*(k===0?.64:.43),y+b*(.19+k*.19)]],white,.8);
      rect(c,x+a*.68,y+b*.19,a*.22,b*.61,2,"#3b7056",accent);
    }
    c.globalAlpha=1;
  } else if(mode==="ai"){
    // Orbiting inference graph; each connection has an independent pulse.
    const nodes:number[][]=[];
    for(let i=0;i<64;i++){const a=i*2.399963, r=Math.sqrt((i+.5)/64)*s*.36;
      nodes.push([cx+Math.cos(a+t*.08)*r,cy+Math.sin(a+t*.08)*r*.87+Math.sin(i*1.7+t*.7)*s*.023]);}
    for(let i=0;i<nodes.length;i++)for(let j=i+1;j<nodes.length;j++){
      const d=Math.hypot(nodes[i][0]-nodes[j][0],nodes[i][1]-nodes[j][1]);
      if(d<s*.115){c.globalAlpha=(1-d/(s*.115))*.65;line(c,[nodes[i],nodes[j]],accent,.8);}
    }
    c.globalAlpha=1;nodes.forEach(([x,y],i)=>{dot(c,x,y,1.4+s*.003*(1+Math.sin(t*1.8+i)),i%7===0?white:accent);});
  } else if(mode==="automation"){
    for(let k=0;k<7;k++){
      const y=cy+(k-3)*s*.085;
      const path=[[cx-s*.39,y],[cx-s*.2,y],[cx-s*.09,cy],[cx+s*.12,cy],[cx+s*.24,y],[cx+s*.39,y]];
      c.globalAlpha=.42;line(c,path,accent,1.4);c.globalAlpha=1;
      const phase=(t*.38+k*.14)%1*(path.length-1),i=Math.floor(phase),q=phase-i;
      dot(c,mix(path[i][0],path[i+1][0],q),mix(path[i][1],path[i+1][1],q),3.2,white);
      rect(c,path[0][0]-5,y-5,10,10,2,bg,accent);rect(c,path[5][0]-5,y-5,10,10,2,bg,accent);
    }
    c.save();c.translate(cx,cy);c.rotate(t*.12);rect(c,-s*.075,-s*.075,s*.15,s*.15,8,"#215743",white);c.restore();
  } else if(mode==="motion"){
    for(let j=0;j<24;j++){
      const pts:number[][]=[];
      for(let i=0;i<=120;i++){const u=i/120,a=u*TAU;const r=s*(.14+j*.0065+.05*Math.cos(3*a+t*.5));pts.push([cx+r*Math.cos(a+t*.12+j*.011),cy+r*Math.sin(a+t*.12+j*.011)*.7]);}
      c.globalAlpha=.24+j*.027;line(c,pts,j%5===0?white:accent,j%5===0?2:1);
    }c.globalAlpha=1;
  } else if(mode==="three"){
    const ry=t*.23+px*.7,rx=.45+py*.4;
    for(let j=0;j<17;j++){
      const pts:number[][]=[];
      for(let i=0;i<=100;i++){const a=i/100*TAU,b=j/17*TAU;const r=1+.36*Math.cos(b+2*a);pts.push(project([r*Math.cos(a),.36*Math.sin(b+2*a),r*Math.sin(a)],ry,rx,s*.23,cx,cy));}
      c.globalAlpha=.45;line(c,pts,accent,.9);
    }c.globalAlpha=1;
    for(let i=0;i<24;i++){const a=i/24*TAU+t*.16;const p=project([1.38*Math.cos(a),.25*Math.sin(a*2),1.38*Math.sin(a)],ry,rx,s*.23,cx,cy);dot(c,p[0],p[1],2,white)}
  } else if(mode==="saas" || mode==="process"){
    const p=mode==="process"?progress:1, assembled=smooth((p-.2)/.8);
    const ry=(mode==="process"?.72:t*.15)+px*.25,rx=.43+py*.2;
    const pieces:{pos:V;d:number}[]=[];
    for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)for(let z=-1;z<=1;z++){
      const spacing=mode==="process"?mix(1.64,.82,assembled):1.05+Math.sin(t*.9+x+y+z)*.12;
      const pos:V=[x*spacing,y*spacing,z*spacing];pieces.push({pos,d:project(pos,ry,rx,1,0,0)[2]});
    }
    pieces.sort((a,b)=>a.d-b.d);
    const vertices:V[]=[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]];
    const faces=[[0,1,2,3],[4,7,6,5],[0,4,5,1],[3,2,6,7],[0,3,7,4],[1,5,6,2]];
    const cube=s*(mode==="process"?mix(.14,.28,assembled):.20);
    for(const {pos} of pieces){
      const ps=vertices.map(v=>project([pos[0]+v[0]*.34,pos[1]+v[1]*.34,pos[2]+v[2]*.34],ry,rx,cube,cx,cy));
      const ordered=faces.map(f=>({f,d:f.reduce((z,i)=>z+ps[i][2],0)/4})).sort((a,b)=>a.d-b.d);
      ordered.forEach(({f},i)=>{
        c.beginPath();f.forEach((k,j)=>j?c.lineTo(ps[k][0],ps[k][1]):c.moveTo(ps[k][0],ps[k][1]));c.closePath();
        if(mode==="process"){
          c.globalAlpha=.14+.83*smooth((p-.35)/.65);c.fillStyle=["#416c58","#88b29a","#bfe2cc","#e8f4e8","#64977c","#aad0b7"][i];c.fill();
          c.globalAlpha=.45+.5*(1-assembled);c.strokeStyle="#397c5b";
        }else{c.globalAlpha=.82;c.fillStyle=["#254331","#5a7b45","#94b66c","#d7edaa","#334a27","#769e58"][i];c.fill();c.strokeStyle=accent;}
        c.lineWidth=1;c.stroke();c.globalAlpha=1;
      });
    }
    if(mode==="process"&&p<.65){c.globalAlpha=(1-smooth(p/.65))*.54;line(c,[[cx-s*.41,cy],[cx+s*.41,cy]],accent);line(c,[[cx,cy-s*.41],[cx,cy+s*.41]],accent);c.globalAlpha=1;}
  }
  c.globalAlpha=.65;
  const inset=18,len=13;
  for(const [x,y,dx,dy] of [[inset,inset,1,1],[w-inset,inset,-1,1],[inset,h-inset,1,-1],[w-inset,h-inset,-1,-1]])line(c,[[x+dx*len,y],[x,y],[x,y+dy*len]],accent,.8);
  c.globalAlpha=1;
}
export function CreativeCanvas({mode,className,process=false}:{mode:ArtMode;className?:string;process?:boolean}){
  const canvasRef=useRef<HTMLCanvasElement>(null),modeRef=useRef(mode);
  useEffect(()=>{modeRef.current=mode;},[mode]);
  useEffect(()=>{
    const canvas=canvasRef.current;if(!canvas)return;
    const c=canvas.getContext("2d",{alpha:false});if(!c)return;
    const host=canvas.closest<HTMLElement>("[data-process]");
    const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible=false,raf=0,last=0,time=0,px=0,py=0,tx=0,ty=0,w=1,h=1;
    let prevMode:ArtMode | null=null,prevProgress=-1;
    const resize=()=>{const box=canvas.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio,1.5);w=Math.max(1,box.width);h=Math.max(1,box.height);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);c.setTransform(dpr,0,0,dpr,0,0);prevMode=null;draw()};
    const getProgress=()=>host?.dataset.processProgress!==undefined?Number(host.dataset.processProgress):1;
    function draw(){art(c!,w,h,modeRef.current,time,px,py,getProgress());prevMode=modeRef.current;prevProgress=getProgress();}
    const tick=(now:number)=>{
      if(visible&&!document.hidden&&now-last>31){
        if(!motion.matches){time+=Math.min((now-last)/1000,.05);px=mix(px,tx,.09);py=mix(py,ty,.09);draw();}
        else if(prevMode!==modeRef.current||prevProgress!==getProgress())draw();
        last=now;
      }
      raf=requestAnimationFrame(tick);
    };
    const pointer=(e:PointerEvent)=>{const b=canvas.getBoundingClientRect();tx=clamp((e.clientX-b.left)/b.width)*2-1;ty=clamp((e.clientY-b.top)/b.height)*2-1;};
    const leave=()=>{tx=ty=0};
    const ro=new ResizeObserver(resize);ro.observe(canvas);
    const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)draw()});io.observe(canvas);
    canvas.addEventListener("pointermove",pointer);canvas.addEventListener("pointerleave",leave);
    resize();raf=requestAnimationFrame(tick);
    return()=>{cancelAnimationFrame(raf);ro.disconnect();io.disconnect();canvas.removeEventListener("pointermove",pointer);canvas.removeEventListener("pointerleave",leave)};
  },[process]);
  return <canvas ref={canvasRef} className={className} aria-hidden="true"/>;
}

