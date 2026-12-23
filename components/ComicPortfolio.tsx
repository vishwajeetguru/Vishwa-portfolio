"use client";
import {useCallback,useEffect,useRef,useState,type CSSProperties,type PointerEvent} from "react";
import dynamic from "next/dynamic";
import Lenis from "lenis";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import {asset,chapters,stack,projects,CONTACT} from "../lib/content";
const InkParticles=dynamic(()=>import("./InkParticles"),{ssr:false});
const starts=[0,.25,.55,.82];
const mobileQuery="(max-width: 800px), (max-height: 520px) and (orientation: landscape)";
const detailPositions=[
 [32.45,16.35,10.55,9.6],[48.15,9.1,10.5,7.5],[30.35,32.85,9.65,6.8],[61.05,14.5,8.9,8],[62.85,25.65,9.55,7.2],[62.75,38.25,9.7,9.5]
];
const projectPositions=[[25.2,10.8,13,55],[39,14,11.5,49],[54,20,11.5,46],[63.6,7,13.5,61]];
const rect=(a:number[]):CSSProperties=>({left:a[0]+"%",top:a[1]+"%",width:a[2]+"%",height:a[3]+"%"});
function num(i:number){return String(i+1).padStart(2,"0")}
function Illustration({i,active}:{i:number;active:boolean}){
 const n=num(i);
 return <>
  <img className="scene-art" src={asset("/scenes/chapter-"+n+".webp")} alt="" aria-hidden="true" loading={i===0||active?"eager":"lazy"} decoding="async"/>
  <img className="mobile-art" src={asset("/scenes/chapter-"+n+"-mobile.webp")} alt={["Ink-drawn explorer walking with a glowing lantern","Explorer using an amber-lit creation console","Floating illustrated towers representing four digital projects","The explorer facing an illuminated portal"][i]} loading={i===0?"eager":"lazy"} decoding="async"/>
  <div className="detail detail-left"><img src={asset("/scenes/chapter-"+n+"-detail-1.webp")} alt={["Laptop terminal","Typing code","Fabiia website illustration","Typing a message"][i]} loading="lazy"/></div>
  <div className="detail detail-right"><img src={asset("/scenes/chapter-"+n+"-detail-2.webp")} alt={["Glowing code rings","Analog performance gauge","CRM dashboard illustration","Radio transmission tower"][i]} loading="lazy"/>{i===1&&<div className="gauge-target"><b>95+</b><small>PAGE SPEED TARGET</small></div>}</div>
 </>
}
export default function ComicPortfolio(){
 const [active,setActive]=useState(0),[mobile,setMobile]=useState(false),[intro,setIntro]=useState(true),[audioOn,setAudioOn]=useState(false),[drawer,setDrawer]=useState<number|null>(null),[skill,setSkill]=useState<number|null>(null),[contactNote,setContactNote]=useState(false);
 const storyRef=useRef<HTMLDivElement>(null),railRef=useRef<HTMLDivElement>(null),progressRef=useRef<HTMLDivElement>(null),lenisRef=useRef<Lenis|null>(null),audioRef=useRef<{ctx:AudioContext;gain:GainNode;source:AudioBufferSourceNode}|null>(null),modalRef=useRef<HTMLDialogElement>(null),returnFocus=useRef<HTMLElement|null>(null),activeRef=useRef(0);
 const update=useCallback((index:number)=>{if(activeRef.current!==index){activeRef.current=index;setActive(index);setSkill(null);}},[]);
 const go=useCallback((i:number)=>{
  const isMobile=matchMedia(mobileQuery).matches;
  let top=0;
  if(isMobile){const el=document.getElementById("chapter-"+chapters[i].id);if(el)top=el.getBoundingClientRect().top+window.scrollY-95}
  else {const rail=railRef.current;if(rail)top=rail.getBoundingClientRect().top+window.scrollY+starts[i]*Math.max(0,rail.offsetHeight-window.innerHeight)+2}
  if(lenisRef.current)lenisRef.current.scrollTo(Math.max(0,top),{duration:1.05});else window.scrollTo({top:Math.max(0,top),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
 },[]);
 useEffect(()=>{
  const mq=matchMedia(mobileQuery),motion=matchMedia("(prefers-reduced-motion: reduce)");
  const change=()=>setMobile(mq.matches);change();mq.addEventListener("change",change);
  const id=setTimeout(()=>setIntro(false),motion.matches?150:1800);
  return()=>{clearTimeout(id);mq.removeEventListener("change",change)};
 },[]);
 useEffect(()=>{
  gsap.registerPlugin(ScrollTrigger);
  const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  let lenis:Lenis|null=null,raf=0;
  if(!reduce&&!mobile){lenis=new Lenis({duration:1.15,smoothWheel:true,anchors:false});lenisRef.current=lenis;lenis.on("scroll",ScrollTrigger.update);
   const tick=(time:number)=>{lenis?.raf(time);raf=requestAnimationFrame(tick)};raf=requestAnimationFrame(tick)}
  const scroll=()=>{
   if(mobile){const nodes=[...document.querySelectorAll<HTMLElement>(".chapter")];let best=0;nodes.forEach((el,i)=>{if(el.getBoundingClientRect().top<window.innerHeight*.48)best=i});update(best)}
   else{const el=railRef.current;if(el){const p=Math.max(0,Math.min(1,-el.getBoundingClientRect().top/Math.max(1,el.offsetHeight-window.innerHeight)));let idx=0;starts.forEach((s,i)=>{if(p>=s)idx=i});update(idx);
    if(!reduce&&storyRef.current){const local=(p-starts[idx])/((starts[idx+1]??1)-starts[idx]);storyRef.current.style.setProperty("--scrub",String(local));}}}
   const range=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);progressRef.current?.style.setProperty("--progress",String(Math.min(1,window.scrollY/range)));
  };
  window.addEventListener("scroll",scroll,{passive:true});window.addEventListener("resize",scroll);scroll();
  const triggers:ScrollTrigger[]=[];
  if(!mobile&&railRef.current){triggers.push(ScrollTrigger.create({trigger:railRef.current,start:"top top",end:"bottom bottom",onUpdate:scroll}));}
  return()=>{window.removeEventListener("scroll",scroll);window.removeEventListener("resize",scroll);triggers.forEach(t=>t.kill());lenis?.destroy();lenisRef.current=null;cancelAnimationFrame(raf)};
 },[mobile,update]);
 useEffect(()=>{
  if(intro||mobile||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const node=document.querySelector(".chapter.is-active");if(!node)return;
  const ctx=gsap.context(()=>{gsap.fromTo(node.querySelectorAll(".narrative"),{clipPath:"inset(0 100% 0 0)"},{clipPath:"inset(0 0% 0 0)",duration:.65,stagger:.15,ease:"power2.out"});gsap.fromTo(node.querySelectorAll(".detail"),{y:14,opacity:.3},{y:0,opacity:1,duration:.75,stagger:.08,ease:"power2.out"})},node);
  return()=>ctx.revert()
 },[active,intro,mobile]);
 useEffect(()=>{if(drawer!==null){modalRef.current?.showModal();lenisRef.current?.stop()}else {if(modalRef.current?.open)modalRef.current.close();lenisRef.current?.start();returnFocus.current?.focus()}},[drawer]);
 useEffect(()=>()=>{const a=audioRef.current;if(a){a.source.stop();void a.ctx.close()}},[]);
 async function toggleSound(){
  try{
   if(!audioRef.current){const ctx=new AudioContext(); const buffer=ctx.createBuffer(1,ctx.sampleRate*3,ctx.sampleRate),data=buffer.getChannelData(0);let last=0;for(let j=0;j<data.length;j++){last=.96*last+.04*(Math.random()*2-1);data[j]=last}
    const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain();source.buffer=buffer;source.loop=true;filter.type="lowpass";filter.frequency.value=370;gain.gain.value=0;source.connect(filter).connect(gain).connect(ctx.destination);source.start();audioRef.current={ctx,gain,source}
   }
   const a=audioRef.current;await a.ctx.resume();const next=!audioOn;a.gain.gain.setTargetAtTime(next?.12:0,a.ctx.currentTime,.2);setAudioOn(next);
  }catch{setAudioOn(false)}
 }
 function openProject(i:number,e:React.MouseEvent<HTMLElement>){returnFocus.current=e.currentTarget;setDrawer(i)}
 function tilt(e:PointerEvent<HTMLButtonElement>){if(e.pointerType==="touch")return;const box=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty("--rx",((e.clientY-box.top)/box.height-.5)*-16+"deg");e.currentTarget.style.setProperty("--ry",((e.clientX-box.left)/box.width-.5)*18+"deg")}
 function clearTilt(e:PointerEvent<HTMLButtonElement>){e.currentTarget.style.setProperty("--rx","0deg");e.currentTarget.style.setProperty("--ry","0deg")}
 const whatsapp=CONTACT.whatsapp.length>=8?"https://wa.me/"+CONTACT.whatsapp+"?text="+encodeURIComponent("Hi Vishwajeet, let's build something together."):"";
 return <main className="portfolio" ref={storyRef}>
  <a className="skip-link" href="#chapter-canvas" onClick={e=>{e.preventDefault();setIntro(false);go(0)}}>Skip intro</a>
  {intro&&<div className="intro" aria-label="Intro screen"><div className="intro-mark"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="43"/></svg><img src={asset("/scenes/portrait.webp")} alt=""/></div><p>A STORY IN FOUR CHAPTERS</p><h1>The Code<br/><em>Alchemist.</em></h1><small>VISHWAJEET.GURU / CREATIVE ENGINEERING</small><button onClick={()=>setIntro(false)}>Enter story ↘</button><div className="paper-tear"/></div>}
  <div className="progress-track" ref={progressRef} aria-hidden="true"><i/></div>
  <div className="sticky-stage">
   <div className="comic-frame">
    <header className="masthead"><a href="#chapter-canvas" className="brand" onClick={e=>{e.preventDefault();go(0)}}><img src={asset("/scenes/portrait.webp")} alt=""/><span>VISHWAJEET.GURU</span></a>
     <nav aria-label="Story chapters">{chapters.map((ch,i)=><a key={ch.id} href={"#chapter-"+ch.id} aria-current={active===i?"step":undefined} onClick={e=>{e.preventDefault();go(i)}}><span>{num(i)}:</span> {ch.nav}</a>)}</nav>
    </header>
    <div className="scenes">
     {chapters.map((ch,i)=><section key={ch.id} id={"chapter-"+ch.id} className={"chapter chapter-"+i+(active===i?" is-active":"")} aria-hidden={!mobile&&active!==i} inert={!mobile&&active!==i}>
      <h2 className="chapter-heading">{num(i)}. {ch.title}</h2>
      <Illustration i={i} active={active===i}/>
      <div className="light-glow" aria-hidden="true"/>
      <div className="narrative narrative-left"><b>CHAPTER {num(i)} // {ch.title}.</b><p>{ch.left}</p></div>
      <div className="narrative narrative-right"><p>{ch.right}</p></div>
      {i===1&&<div className="stack-controls" aria-label="Technology stack">{stack.map((s,j)=><button style={rect(detailPositions[j])} className={skill===j?"selected":""} key={s.name} onClick={()=>setSkill(skill===j?null:j)} title={s.detail}>{s.name}</button>)}{skill!==null&&<div className="stack-detail" role="status"><b>{stack[skill].name}</b><p>{stack[skill].detail}</p><button onClick={()=>setSkill(null)} aria-label="Close skill">×</button></div>}</div>}
      {i===2&&<div className="project-controls" aria-label="Select a project">{projects.map((p,j)=><button className="project-hotspot" style={rect(projectPositions[j])} key={p.name} onPointerMove={tilt} onPointerLeave={clearTilt} onClick={e=>openProject(j,e)} aria-label={"Open "+p.name+" case study"}><span>{p.name}<small>Open case study ↗</small></span></button>)}</div>}
      {i===3&&<div className="transmission"><h3>TRANSMISSION CENTER //<br/>WRITE THE NEXT CHAPTER</h3><a className="transmission-btn" href={"mailto:"+CONTACT.email+"?subject="+encodeURIComponent("Let's build together")}><b>SEND A TRANSMISSION ↗</b><small>{CONTACT.email}</small></a>{whatsapp?<a className="transmission-btn" href={whatsapp} target="_blank" rel="noopener noreferrer"><b>WHATSAPP DIRECT ↗</b><small>CHAT WITH VISHWAJEET</small></a>:<button className="transmission-btn" onClick={()=>setContactNote(!contactNote)}><b>WHATSAPP DIRECT ↗</b><small>CONTACT OPTIONS</small></button>}
       {contactNote&&<div className="contact-note">WhatsApp number not yet published. <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer">Message on Instagram ↗</a></div>}
       <a className="transmission-btn" href={asset("/downloads/Vishwajeet-Gawarguru-Resume.pdf")} download><b>DOWNLOAD RESUME ↓</b><small>5 YEARS FULL-STACK</small></a><div className="footer-tag">REMOTE • CONTRACTS • CREATIVE ENGINEERING</div>
      </div>}
      <div className="utility"><button className={"waveform "+(audioOn?"playing":"")} aria-label={audioOn?"Mute ambient audio":"Enable ambient audio"} aria-pressed={audioOn} onClick={()=>void toggleSound()}>{[12,22,30,16,24,10].map((h,j)=><i key={j} style={{height:h,animationDelay:j*.09+"s"}}/>)}</button><button className="scroll-cue" onClick={()=>go(i===3?0:i+1)}>{ch.cue} {i===3?"↑":"↓"}</button></div>
     </section>)}
     {!mobile&&<InkParticles active={active}/>}
    </div>
   </div>
  </div>
  <div className="scroll-rail" ref={railRef} aria-hidden="true"/>
  <dialog className="case-dialog" ref={modalRef} onCancel={e=>{e.preventDefault();setDrawer(null)}} onClick={e=>{if(e.target===modalRef.current)setDrawer(null)}} aria-labelledby="case-title">
  {drawer!==null&&<article><button className="close-case" onClick={()=>setDrawer(null)} aria-label="Close case study">×</button><p className="case-kicker">CASE STUDY // {num(drawer)}</p><h2 id="case-title">{projects[drawer].name}</h2><p className="case-type">{projects[drawer].type}</p><div className="case-stamp">{projects[drawer].metric}</div><h3>{projects[drawer].role}</h3><p>{projects[drawer].description}</p><div className="tech-list">{projects[drawer].tech.map(t=><span key={t}>{t}</span>)}</div><p className="case-note">Illustrated portfolio showcase. Project-specific performance metrics are not published.</p><a href={CONTACT.github} target="_blank" rel="noopener noreferrer">Browse my GitHub ↗</a></article>}
  </dialog>
 </main>
}
