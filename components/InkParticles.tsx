"use client";
import {useEffect,useRef} from "react";
import * as THREE from "three";
/** Decorative renderer: never blocks the story or its controls. */
export default function InkParticles({active}:{active:number}){
 const ref=useRef<HTMLCanvasElement>(null),chapter=useRef(active);
 useEffect(()=>{chapter.current=active},[active]);
 useEffect(()=>{
  const canvas=ref.current;if(!canvas||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  let renderer:THREE.WebGLRenderer;
  try {renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:false,powerPreference:"low-power"});}catch{return;}
  const scene=new THREE.Scene();const camera=new THREE.OrthographicCamera(-1,1,1,-1,0.1,10);camera.position.z=2;
  const count=34,coords=new Float32Array(count*3),initial=new Float32Array(count*3);
  for(let i=0;i<count;i++){initial[3*i]=Math.random()*2-1;initial[3*i+1]=Math.random()*2-1;initial[3*i+2]=0;}
  const geo=new THREE.BufferGeometry(),pos=new THREE.BufferAttribute(coords,3);geo.setAttribute("position",pos);
  const mat=new THREE.PointsMaterial({size:0.007,color:0xe9a44f,transparent:true,opacity:.6,depthWrite:false});
  scene.add(new THREE.Points(geo,mat));renderer.setClearColor(0x000000,0);renderer.setPixelRatio(Math.min(devicePixelRatio,1.4));
  const size=()=>{const r=canvas.getBoundingClientRect();if(r.width&&r.height)renderer.setSize(r.width,r.height,false)};const ro=new ResizeObserver(size);ro.observe(canvas);size();
  let id=0,last=0; const loop=(ms:number)=>{id=requestAnimationFrame(loop);if(document.hidden||ms-last<30)return;last=ms;
   for(let i=0;i<count;i++){coords[i*3]=((initial[i*3]+1+ms*.000018)%2)-1;coords[i*3+1]=initial[i*3+1]+Math.sin(ms*.001+i)*.025;coords[i*3+2]=0;}
   pos.needsUpdate=true;mat.opacity=chapter.current===0||chapter.current===3?.48:.25;renderer.render(scene,camera);};id=requestAnimationFrame(loop);
  return()=>{cancelAnimationFrame(id);ro.disconnect();geo.dispose();mat.dispose();renderer.dispose();};
 },[]);
 return <canvas ref={ref} className="ink-particles" aria-hidden="true"/>;
}
