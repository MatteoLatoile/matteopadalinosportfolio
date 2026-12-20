"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { scrollState } from "@/lib/scroll-state";
import type { Quality } from "./resources";

const TAU = Math.PI * 2;

// A continuous, asymmetric molten ribbon. The profile alternates between
// polished bulges and narrow, folded edges rather than a uniform tube.
class Sculpture extends THREE.Curve<THREE.Vector3> { constructor(){super()}
  getPoint(u: number, p = new THREE.Vector3()) {
    const t = u * TAU;
    const r = 1.02 + .42 * Math.cos(3*t+.4) + .12*Math.sin(t+.8);
    return p.set(
      r * Math.cos(2*t) * 1.27,
      r * Math.sin(2*t) * .91,
      .58 * Math.sin(3*t+.4) + .12*Math.cos(2*t)
    );
  }
}

function castMetal(quality: Quality) {
  const curve = new Sculpture();
  const steps = quality === "full" ? 384 : 240;
  const radial = quality === "full" ? 64 : 40;
  const frames = curve.computeFrenetFrames(steps, true);
  const vertices = new Float32Array(steps*radial*3);
  const indices: number[] = [];
  const p = new THREE.Vector3();
  for(let i=0;i<steps;i++){
    const u=i/steps, t=u*TAU;
    curve.getPointAt(u,p);
    const fullness=.25+.085*Math.sin(3*t+1.7)+.055*Math.cos(5*t-.4);
    const twist=.65*Math.sin(2*t+.55)+.33*Math.cos(3*t);
    const width=fullness*(1.34+.27*Math.sin(2*t));
    const thickness=fullness*(.79+.16*Math.cos(4*t));
    for(let j=0;j<radial;j++){
      const a=j/radial*TAU;
      const lip=1+.05*Math.cos(3*a+3*t);
      const x=Math.cos(a)*width*lip, y=Math.sin(a)*thickness*lip;
      const n=x*Math.cos(twist)-y*Math.sin(twist);
      const b=x*Math.sin(twist)+y*Math.cos(twist);
      const q=(i*radial+j)*3;
      vertices[q]=p.x+frames.normals[i].x*n+frames.binormals[i].x*b;
      vertices[q+1]=p.y+frames.normals[i].y*n+frames.binormals[i].y*b;
      vertices[q+2]=p.z+frames.normals[i].z*n+frames.binormals[i].z*b;
      const a0=i*radial+j,a1=i*radial+(j+1)%radial;
      const b0=((i+1)%steps)*radial+j,b1=((i+1)%steps)*radial+(j+1)%radial;
      indices.push(a0,a1,b1,a0,b1,b0);
    }
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute("position",new THREE.BufferAttribute(vertices,3));
  g.setIndex(indices);g.computeVertexNormals();g.computeBoundingSphere();
  return g;
}

// Virtual HDR photo studio: different surfaces, strip lights and black flags
// make a silver reflection rather than a tinted plastic-looking surface.
function studio(gl: THREE.WebGLRenderer){
  const s=new THREE.Scene();
  s.background=new THREE.Color("#272b2e");
  const plane=new THREE.PlaneGeometry(1,1);
  const mats:THREE.MeshBasicMaterial[]=[];
  function card(x:number,y:number,z:number,w:number,h:number,c:string,power:number,roll=0){
    const m=new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(power),side:THREE.DoubleSide});
    mats.push(m);
    const mesh=new THREE.Mesh(plane,m);
    mesh.position.set(x,y,z);mesh.scale.set(w,h,1);mesh.lookAt(0,0,0);mesh.rotateZ(roll);s.add(mesh);
  }
  card(-2,3.6,2.4,7,4,"#fff9ef",4.8,-.2);
  card(3.6,1.3,1.9,.65,6,"#ffffff",7,.12);
  card(3.9,-.25,-1.7,2.8,4,"#cae0df",1.6);
  card(-3.8,.2,-.8,2,5,"#e4eaf2",2.8,.24);
  card(0,-3.8,.6,8,5,"#f6f3ed",2.25);
  card(1,3,-4,4,1,"#ffffff",4);
  card(-1,-.1,4,2.2,4.1,"#090b0d",.26);
  card(-1.1,-1.5,-4,3,1.1,"#879e97",.9);
  const gen=new THREE.PMREMGenerator(gl);
  const output=gen.fromScene(s,.012,.1,30);
  gen.dispose();plane.dispose();mats.forEach(m=>m.dispose());
  return output;
}
function damp(a:number,b:number,k:number,dt:number){return a+(b-a)*(1-Math.exp(-k*dt))}
function World({quality,onReady}:{quality:Quality;onReady?:()=>void}){
  const {gl,size}=useThree();
  const root=useRef<THREE.Group>(null);
  const geometry=useMemo(()=>castMetal(quality),[quality]);
  const material=useMemo(()=>new THREE.MeshPhysicalMaterial({
    color:"#e8e8e8",metalness:1,roughness:.045,envMapIntensity:1.35,
    clearcoat:.12,clearcoatRoughness:.08
  }),[]);
  const motion=useRef({x:0,y:0,s:0,t:0,ready:false});
  useEffect(()=>{
    const env=studio(gl);material.setValues({envMap:env.texture});Object.assign(material,{needsUpdate:true});
    return()=>{material.setValues({envMap:null});env.dispose()};
  },[gl,material]);
  useEffect(()=>()=>geometry.dispose(),[geometry]);
  useEffect(()=>()=>material.dispose(),[material]);
  useFrame((state,delta)=>{
    const dt=Math.min(delta,.05), m=motion.current;
    m.t+=dt; const t=m.t;
    m.x=damp(m.x,scrollState.pointerActive?scrollState.pointerX:0,2.15,dt);
    m.y=damp(m.y,scrollState.pointerActive?scrollState.pointerY:0,2.15,dt);
    m.s=damp(m.s,scrollState.heroExit,3.4,dt);
    if(!m.ready){m.ready=true;onReady?.()}
    const aspect=size.width/Math.max(1,size.height);
    const narrow=aspect<1.2;
    const desktopFit=THREE.MathUtils.smoothstep(aspect,1.2,1.85);
    const z=narrow?Math.max(5.7,5.2/aspect):5.45;
    state.camera.position.set(m.x*.25,-m.y*.19,z-m.s*.85);
    state.camera.lookAt(0,0,0);
    if(root.current){
      // Bounded motion, like a slow studio turntable on an analog camera.
      root.current.position.set(narrow?0:.44+.18*desktopFit,.04+Math.sin(t*.53)*.10+m.s*.55,0);
      root.current.rotation.set(.32+.19*Math.sin(t*.31)+m.y*.15,-.22+.36*Math.sin(t*.24)+m.x*.20,-.24+.16*Math.sin(t*.19));
      const scale=(narrow?.86:.78+.30*desktopFit)*(1-.045*Math.exp(-t*1.2));
      root.current.scale.setScalar(scale);
    }
  });
  return <group ref={root}><mesh geometry={geometry} material={material}/></group>;
}

export type NoyauSceneProps={quality:Quality;active:boolean;onReady?:()=>void};
export default function NoyauScene({quality,active,onReady}:NoyauSceneProps){
  return <Canvas frameloop={active?"always":"never"}
    dpr={quality==="full"?[1,1.5]:[1,1.15]}
    camera={{position:[0,0,5.45],fov:42,near:.15,far:30}}
    gl={{alpha:true,antialias:quality==="full",powerPreference:"high-performance",toneMapping:THREE.ACESFilmicToneMapping}}
    onCreated={({gl})=>{gl.setClearColor(0,0);gl.toneMappingExposure=1.1}}
    style={{width:"100%",height:"100%"}}>
    <World quality={quality} onReady={onReady}/>
  </Canvas>;
}



