"use client";
import {useRef,useEffect,useState} from "react";
import * as T from "three";
import {makeStage,Stage} from "./world/scenes";
import {vertex,composite} from "./world/shaders";
export default function InkWorld({active,progress,onProject}:{active:number;progress:number;onProject:(index:number)=>void}){
 const canvas=useRef<HTMLCanvasElement>(null),state=useRef({active,progress,onProject}),[ready,setReady]=useState(false),[unavailable,setUnavailable]=useState(false);
 useEffect(()=>{state.current={active,progress,onProject}},[active,progress,onProject]);
 useEffect(()=>{
  const surface=canvas.current;if(!surface)return;let renderer:T.WebGLRenderer;
  try{renderer=new T.WebGLRenderer({canvas:surface,alpha:true,antialias:true,powerPreference:"high-performance",preserveDrawingBuffer:false});}catch{setUnavailable(true);return}
  renderer.setClearColor(0x000000,0);renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.NoToneMapping;renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.35));
  let stages:Stage[]=[];try{stages=[0,1,2,3].map(makeStage)}catch(e){console.error("Scene creation failed",e);renderer.dispose();setUnavailable(true);return}
  const targetFrom=new T.WebGLRenderTarget(1,1,{depthBuffer:true,type:T.UnsignedByteType}),targetTo=new T.WebGLRenderTarget(1,1,{depthBuffer:true,type:T.UnsignedByteType});
  const uniforms={uFrom:{value:targetFrom.texture},uTo:{value:targetTo.texture},uResolution:{value:new T.Vector2(1,1)},uTime:{value:0},uMix:{value:1},uFromChapter:{value:0},uToChapter:{value:0}};
  const postMat=new T.ShaderMaterial({uniforms,vertexShader:vertex,fragmentShader:composite,depthTest:false,depthWrite:false});
  const post=new T.Scene(),postCamera=new T.Camera();const quad=new T.Mesh(new T.PlaneGeometry(2,2),postMat);quad.frustumCulled=false;post.add(quad);
  let aspect=1,prev=state.current.active,current=prev,change=-10,raf=0,hover=-1,prevProgress=state.current.progress,smoothed=prevProgress,moving=0,last=0,frames=0;const pointer=new T.Vector2(),softPointer=new T.Vector2(),raycaster=new T.Raycaster();
  const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  const resize=()=>{const rect=surface.getBoundingClientRect();if(rect.width<2||rect.height<2)return;aspect=rect.width/rect.height;renderer.setSize(rect.width,rect.height,false);const sz=renderer.getDrawingBufferSize(new T.Vector2());targetFrom.setSize(sz.x,sz.y);targetTo.setSize(sz.x,sz.y);uniforms.uResolution.value.copy(sz);stages.forEach((s,i)=>{const minW=i===2?10.5:i===1?7.5:6.3;const h=Math.max(i===2?6.25:5.25,minW/aspect);s.camera.left=-h*aspect/2;s.camera.right=h*aspect/2;s.camera.top=h/2;s.camera.bottom=-h/2;s.camera.updateProjectionMatrix()})};
  const ro=new ResizeObserver(resize);ro.observe(surface);resize();
  function hit(event:PointerEvent){const box=surface!.getBoundingClientRect();pointer.set(2*(event.clientX-box.left)/box.width-1,1-2*(event.clientY-box.top)/box.height);if(current!==2)return -1;raycaster.setFromCamera(pointer,stages[2].camera);const hits=raycaster.intersectObjects(stages[2].targets,true);return hits.length?Number(hits[0].object.userData.projectIndex??-1):-1}
  const move=(e:PointerEvent)=>{hover=hit(e);surface!.style.cursor=hover>=0?"pointer":"default"};
  const leave=()=>{pointer.set(0,0);hover=-1;surface!.style.cursor="default"};
  const down=(e:PointerEvent)=>{const index=hit(e);if(index>=0)state.current.onProject(index)};
  surface.addEventListener("pointermove",move);surface.addEventListener("pointerleave",leave);surface.addEventListener("pointerup",down);
  const start=performance.now();
  const renderStage=(idx:number,rt:T.WebGLRenderTarget,t:number,p:number)=>{const stage=stages[idx];stage.update(t,p,reduce?0:moving,softPointer,hover);renderer.setRenderTarget(rt);renderer.clear();renderer.render(stage.scene,stage.camera)};
  function loop(now:number){raf=requestAnimationFrame(loop);if(document.hidden)return;const t=reduce?0:(now-start)/1000;if(now-last<15)return;last=now;
   const next=state.current.active;if(next!==current){prev=current;current=next;change=(now-start)/1000;hover=-1;}
   const fraction=reduce?1:Math.min(1,((now-start)/1000-change)/.95);
   smoothed+=(state.current.progress-smoothed)*.13;moving+=(Math.min(1,Math.abs(state.current.progress-prevProgress)*36)-moving)*.25;prevProgress=state.current.progress;softPointer.lerp(pointer,reduce?0:.07);
   if(fraction<1){renderStage(prev,targetFrom,t,1);renderStage(current,targetTo,t,smoothed)}
   else {renderStage(current,targetTo,t,smoothed);uniforms.uFrom.value=targetTo.texture}
   if(fraction<1)uniforms.uFrom.value=targetFrom.texture;
   uniforms.uTime.value=t;uniforms.uMix.value=fraction;uniforms.uFromChapter.value=fraction<1?prev:current;uniforms.uToChapter.value=current;
   renderer.setRenderTarget(null);renderer.render(post,postCamera);
   if(frames++===0){setReady(true);surface!.dataset.rendering="webgl";}surface!.dataset.frames=String(frames);
   if(frames%30===0){surface!.dataset.chapter=String(current);surface!.dataset.frames=String(frames);surface!.dataset.drawCalls=String(renderer.info.render.calls);surface!.dataset.transition=String(fraction.toFixed(2));}
  }
  raf=requestAnimationFrame(loop);
  const lost=(e:Event)=>{e.preventDefault();cancelAnimationFrame(raf);setUnavailable(true);setReady(false)};surface.addEventListener("webglcontextlost",lost);
  return()=>{cancelAnimationFrame(raf);ro.disconnect();surface.removeEventListener("pointermove",move);surface.removeEventListener("pointerleave",leave);surface.removeEventListener("pointerup",down);surface.removeEventListener("webglcontextlost",lost);const geo=new Set<T.BufferGeometry>(),materials=new Set<T.Material>();stages.forEach(s=>s.scene.traverse(o=>{const m=o as T.Mesh;if(m.geometry)geo.add(m.geometry);if(m.material){if(Array.isArray(m.material))m.material.forEach(a=>materials.add(a));else materials.add(m.material)}}));geo.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());targetFrom.dispose();targetTo.dispose();quad.geometry.dispose();postMat.dispose();renderer.dispose()};
 },[]);
 return <div className="world-viewport"><canvas ref={canvas} className="world-canvas" aria-label="Animated 3D comic world" style={{opacity:ready?1:0}}/>{!ready&&<div className="world-placeholder"><span>{unavailable?"WEBGL UNAVAILABLE":"MIXING INK…"}</span><strong>{unavailable?"The story continues.":"The living canvas"}</strong><small>{unavailable?"Enable hardware acceleration for the 3D scene. Navigation and project details still work.":"Initializing geometry and shaders"}</small></div>}</div>
}
