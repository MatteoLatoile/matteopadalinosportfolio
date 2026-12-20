"use client";
import {useEffect,useRef} from "react";

const vertex = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
const fragment = `
precision mediump float;
uniform vec2 res;
uniform vec2 pointer;
uniform float time;
uniform float mode;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.04+17.3;a*=.5;}return v;}
float field(vec2 p,float t){p+=.48*vec2(sin(p.y*2.4+t),cos(p.x*2.8-t*.7));return sin(p.x*4.+sin(p.y*3.1+t)*1.9)+cos(p.y*5.2+sin(p.x*2.8-t)*1.7);}
void main(){
  vec2 uv=gl_FragCoord.xy/res;vec2 p=(gl_FragCoord.xy-.5*res)/res.y;
  p-=pointer*.17;float t=time*.32;float a=atan(p.y,p.x);float r=length(p);
  vec3 col;
  if(mode<.5){
    float f=field(p*1.4,t);float dx=field(p*1.4+vec2(.008,0.),t)-f;float dy=field(p*1.4+vec2(0.,.008),t)-f;
    vec3 norm=normalize(vec3(-dx*12.,-dy*12.,.27));vec3 rr=reflect(vec3(0.,0.,-1.),norm);
    float stripe=smoothstep(.28,.49,sin(rr.x*8.+rr.y*3.1));float shine=pow(max(0.,dot(rr,normalize(vec3(.2,.65,.74)))),8.);
    col=mix(vec3(.045,.075,.064),vec3(.79,.88,.82),stripe)+shine*.38;
    float shape=(1.-smoothstep(.85,1.03,r+.075*sin(a*5.+t)));col=mix(vec3(.055,.08,.07),col,shape);
  } else if(mode<1.5){
    vec2 q=p*4.;float f=fbm(q+vec2(t*.33,-t*.18)+1.4*vec2(fbm(q*.53+t),fbm(q*.43-t)));
    float ring=abs(fract(f*22.)-.5);float l=1.-smoothstep(.05,.17,ring);
    col=mix(vec3(.035,.07,.06),vec3(.26,.66,.49),f*f*1.8);
    col+=l*vec3(.40,.67,.48)*(.45+.4*sin(f*40.+t));
  }else{
    float w=sin(p.x*13.+sin(p.y*8.+t)*2.5)+sin(p.y*17.+sin(p.x*9.-t)*2.3);
    float optical=.5+.5*sin(8.*r-3.*a+t+w);
    float bars=smoothstep(.40,.57,optical);
    col=mix(vec3(.09,.065,.10),vec3(.86,.32,.13),bars);
    col+=.24*vec3(.95,.68,.42)*pow(max(0.,sin(w*2.1+t)),4.);
  }
  float vign=(1.-smoothstep(.18,.95,length(uv-.5)));col*=.68+.32*vign;
  col+=(hash(gl_FragCoord.xy+floor(time*12.))-.5)*.055;
  gl_FragColor=vec4(clamp(col,0.,1.),1.);
}`;
export function LabShader({mode,className}:{mode:number;className?:string}){
  const canvasRef=useRef<HTMLCanvasElement>(null),modeRef=useRef(mode);
  useEffect(()=>{modeRef.current=mode},[mode]);
  useEffect(()=>{
    const canvas=canvasRef.current;if(!canvas)return;
    const gl=canvas.getContext("webgl",{alpha:false,antialias:false,preserveDrawingBuffer:false});if(!gl)return;
    function compile(type:number,src:string){const shader=gl!.createShader(type);if(!shader)return null;gl!.shaderSource(shader,src);gl!.compileShader(shader);if(!gl!.getShaderParameter(shader,gl!.COMPILE_STATUS)){gl!.deleteShader(shader);return null}return shader}
    const vs=compile(gl.VERTEX_SHADER,vertex),fs=compile(gl.FRAGMENT_SHADER,fragment);
    if(!vs||!fs){if(vs)gl.deleteShader(vs);if(fs)gl.deleteShader(fs);return}
    const program=gl.createProgram();if(!program)return;
    gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS)){gl.deleteProgram(program);gl.deleteShader(vs);gl.deleteShader(fs);return}
    const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);gl.useProgram(program);
    const a=gl.getAttribLocation(program,"a");gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
    const res=gl.getUniformLocation(program,"res"),tm=gl.getUniformLocation(program,"time"),which=gl.getUniformLocation(program,"mode"),pointer=gl.getUniformLocation(program,"pointer");
    const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible=false,raf=0,prev=0,t=0,x=0,y=0,px=0,py=0,prior=-1;
    const draw=()=>{gl.viewport(0,0,canvas.width,canvas.height);gl.uniform2f(res,canvas.width,canvas.height);gl.uniform1f(tm,t);gl.uniform1f(which,modeRef.current);gl.uniform2f(pointer,px,py);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);prior=modeRef.current;canvas.dataset.rendered="true"};
    const resize=()=>{const b=canvas.getBoundingClientRect(),scale=Math.min(1,1100/Math.max(1,b.width));canvas.width=Math.max(1,Math.round(b.width*scale));canvas.height=Math.max(1,Math.round(b.height*scale));draw()};
    const tick=(now:number)=>{if(visible&&!document.hidden&&now-prev>40){if(!reduced.matches){t+=Math.min((now-prev)/1000,.05);px+=(x-px)*.07;py+=(y-py)*.07;draw()}else if(prior!==modeRef.current)draw();prev=now}raf=requestAnimationFrame(tick)};
    const move=(e:PointerEvent)=>{const b=canvas.getBoundingClientRect();x=(e.clientX-b.left)/b.width*2-1;y=1-(e.clientY-b.top)/b.height*2};
    const leave=()=>{x=y=0};
    const ro=new ResizeObserver(resize);ro.observe(canvas);const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)draw()});io.observe(canvas);
    canvas.addEventListener("pointermove",move);canvas.addEventListener("pointerleave",leave);resize();raf=requestAnimationFrame(tick);
    return()=>{cancelAnimationFrame(raf);ro.disconnect();io.disconnect();canvas.removeEventListener("pointermove",move);canvas.removeEventListener("pointerleave",leave);gl.deleteBuffer(buffer);gl.deleteProgram(program);gl.deleteShader(vs);gl.deleteShader(fs)};
  },[]);
  return <canvas ref={canvasRef} className={className} aria-hidden="true"/>;
}
