"use client";
import {useCallback,useEffect,useRef,useState} from "react";
import dynamic from "next/dynamic";
import Lenis from "lenis";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import {asset,chapters,stack,projects,CONTACT} from "../lib/content";
const InkWorld=dynamic(()=>import("./InkWorld"),{ssr:false,loading:()=> <div className="world-placeholder"><span>INITIALIZING THREE.JS</span><strong>Mixing ink…</strong></div>});
const starts=[0,.25,.55,.82];
const num=(i:number)=>String(i+1).padStart(2,"0");
function Emblem(){return <svg className="emblem" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M14 55c2-12 8-15 17-17 6 3 9 5 12 3 5 4 8 8 9 14M23 38l1-16c-2-8 4-13 13-12s13 8 10 15l-4 11-8 5-9-5M26 23l17-1M30 25l-2 7 5 3M32 37l7-1M21 19l5-10 15 1 8 8-7-3-10 1-7 7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round"/><rect x="22" y="22" width="12" height="9" rx="3" fill="none" stroke="currentColor" strokeWidth="2"/><rect x="36" y="22" width="12" height="9" rx="3" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M13 53L25 42l6 8 9-8 12 11" fill="#d9480f" stroke="currentColor" strokeWidth="1.5"/></svg>}
function MiniPanel({chapter}:{chapter:number}){
 return <div className="mini-panel" aria-hidden="true">
  <div className="mini-caption">{["FIELD NOTES // 01","ENGINE STATUS // 02","SYSTEM MAP // 03","SIGNAL // 04"][chapter]}</div>
  {chapter===0?<div className="terminal"><div><i/><i/><i/></div><p><span>vishwajeet.guru</span>: ~</p><p className="type-line">&gt; init()</p><p className="type-line two">&gt; story.begin()</p><b className="cursor">▮</b></div>
  :chapter===1?<div className="gauge"><div className="dial"><div className="needle"/><strong>95<span>+</span></strong></div><small>PERFORMANCE TARGET</small></div>
  :chapter===2?<div className="orbit-mini"><i/><i/><i/><b>04</b><small>WORLDS / EXPLORE</small></div>
  :<div className="signal"><div><i/><i/><i/><b/></div><small>TRANSMISSION READY</small></div>}
 </div>
}
export default function ComicPortfolio(){
 const [active,setActive]=useState(0),[progress,setProgress]=useState(0),[intro,setIntro]=useState(true),[audioOn,setAudioOn]=useState(false),[auto,setAuto]=useState(false),[drawer,setDrawer]=useState<number|null>(null),[skill,setSkill]=useState<number|null>(null),[contactNote,setContactNote]=useState(false);
 const railRef=useRef<HTMLDivElement>(null),progressRef=useRef<HTMLDivElement>(null),lenisRef=useRef<Lenis|null>(null),audioRef=useRef<{ctx:AudioContext;gain:GainNode;source:AudioBufferSourceNode}|null>(null),modalRef=useRef<HTMLDialogElement>(null),returnFocus=useRef<HTMLElement|null>(null),activeRef=useRef(0),lastProgress=useRef(-1),stageRef=useRef<HTMLDivElement>(null);
 const go=useCallback((i:number)=>{const rail=railRef.current;if(!rail)return;const top=rail.getBoundingClientRect().top+window.scrollY+(i===0?0:starts[i]+.028)*Math.max(0,rail.offsetHeight-window.innerHeight)+3;if(lenisRef.current)lenisRef.current.scrollTo(Math.max(0,top),{duration:.95});else window.scrollTo({top:Math.max(0,top),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})},[]);
 useEffect(()=>{const id=setTimeout(()=>setIntro(false),matchMedia("(prefers-reduced-motion: reduce)").matches?100:1650);return()=>clearTimeout(id)},[]);
 useEffect(()=>{
  gsap.registerPlugin(ScrollTrigger);const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  let lenis:Lenis|null=null,raf=0;if(!reduce){lenis=new Lenis({duration:.95,smoothWheel:true,anchors:false});lenisRef.current=lenis;lenis.on("scroll",ScrollTrigger.update);const tick=(t:number)=>{lenis?.raf(t);raf=requestAnimationFrame(tick)};raf=requestAnimationFrame(tick)}
  const scroll=()=>{const rail=railRef.current;if(!rail)return;const p=Math.max(0,Math.min(1,-rail.getBoundingClientRect().top/Math.max(1,rail.offsetHeight-window.innerHeight)));let idx=0;starts.forEach((s,i)=>{if(p>=s)idx=i});if(idx!==activeRef.current){activeRef.current=idx;setActive(idx);setSkill(null);setContactNote(false)}const local=(p-starts[idx])/((starts[idx+1]??1)-starts[idx]);if(Math.abs(local-lastProgress.current)>.009){setProgress(local);lastProgress.current=local}progressRef.current?.style.setProperty("--progress",String(p))};
  window.addEventListener("scroll",scroll,{passive:true});window.addEventListener("resize",scroll);scroll();
  const trigger=railRef.current?ScrollTrigger.create({trigger:railRef.current,start:"top top",end:"bottom bottom",onUpdate:scroll}):null;
  return()=>{window.removeEventListener("scroll",scroll);window.removeEventListener("resize",scroll);trigger?.kill();lenis?.destroy();lenisRef.current=null;cancelAnimationFrame(raf)};
 },[]);
 useEffect(()=>{if(!auto||drawer!==null)return;const t=setTimeout(()=>{if(activeRef.current===3){setAuto(false)}else go(activeRef.current+1)},6500);return()=>clearTimeout(t)},[auto,active,drawer,go]);
 useEffect(()=>{if(drawer!==null){modalRef.current?.showModal();lenisRef.current?.stop()}else{if(modalRef.current?.open)modalRef.current.close();lenisRef.current?.start();returnFocus.current?.focus()}},[drawer]);
 useEffect(()=>()=>{const a=audioRef.current;if(a){a.source.stop();void a.ctx.close()}},[]);
 async function toggleSound(){try{if(!audioRef.current){const ctx=new AudioContext();const buf=ctx.createBuffer(1,ctx.sampleRate*4,ctx.sampleRate),data=buf.getChannelData(0);let last=0;for(let j=0;j<data.length;j++){last=.975*last+.025*(Math.random()*2-1);data[j]=last}const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain();source.buffer=buf;source.loop=true;filter.type="lowpass";filter.frequency.value=300;gain.gain.value=0;source.connect(filter).connect(gain).connect(ctx.destination);source.start();audioRef.current={ctx,gain,source}}
 const a=audioRef.current;await a.ctx.resume();a.gain.gain.setTargetAtTime(audioOn?0:.17,a.ctx.currentTime,.15);setAudioOn(!audioOn)}catch{setAudioOn(false)}}
 const openProject=useCallback((i:number)=>{returnFocus.current=document.activeElement as HTMLElement;setDrawer(i)},[]);
 const ch=chapters[active],whatsapp=CONTACT.whatsapp.length>=8?"https://wa.me/"+CONTACT.whatsapp+"?text="+encodeURIComponent("Hi Vishwajeet, let's build something together."):"";
 return <main className="portfolio">
  <a className="skip-link" href="#story" onClick={e=>{e.preventDefault();setIntro(false);go(0)}}>Skip intro</a>
  {intro&&<div className="intro"><div className="intro-mark"><Emblem/></div><p>VISHWAJEET.GURU / A STORY IN FOUR CHAPTERS</p><h1>THE CODE<br/><em>ALCHEMIST.</em></h1><small>REAL-TIME INK WORLDS · THREE.JS</small><button onClick={()=>setIntro(false)}>Enter the story</button><div className="paper-tear"/></div>}
  <div className="progress-track" ref={progressRef} aria-hidden="true"><i/></div>
  <div className="sticky-stage"><div className="comic-frame" id="story">
   <header className="masthead"><a href="#story" className="brand" onClick={e=>{e.preventDefault();setAuto(false);go(0)}}><Emblem/><span>VISHWAJEET.GURU<small>THE CODE ALCHEMIST</small></span></a><nav aria-label="Story chapters">{chapters.map((c,i)=><button key={c.id} aria-current={active===i?"step":undefined} onClick={()=>{setAuto(false);go(i)}}><span>{num(i)}.</span> {c.nav}</button>)}</nav><div className="status"><i/> LIVE 3D</div></header>
   <div className={"scenes scene-"+active} ref={stageRef}>
    <InkWorld active={active} progress={progress} onProject={openProject}/>
    <div className="stage-top" key={"top-"+active}><div className="chapter-copy"><div className="chapter-kicker">CHAPTER {num(active)} / 04</div><h2>{ch.title}<span>.</span></h2><p>{active===0?"I turn quiet ideas into living digital worlds.":active===1?"Where logic becomes creation.":active===2?"Four portals. Four different stories.":"The next story is ours to make."}</p></div><MiniPanel chapter={active}/></div>
    <div className="stage-bottom" key={"bottom-"+active}>
     <div className="chapter-copy story-note"><b>{num(active)} // {ch.nav}</b><p>{ch.left}</p></div>
     {active===0&&<div className="world-cta"><span>VISHWAJEET GAWARGURU</span><b>FULL-STACK WEB DEVELOPER</b><small>5 YEARS • CREATIVE ENGINEERING</small><button onClick={()=>{setAuto(false);go(1)}}>Explore the engine →</button></div>}
     {active===1&&<div className="world-cta skill-box"><span>TECHNOLOGY STACK / SELECT MODULE</span><div className="stack-grid">{stack.map((s,i)=><button key={s.name} aria-pressed={skill===i} onClick={()=>setSkill(skill===i?null:i)}>{s.name}</button>)}</div>{skill!==null&&<p className="skill-description" role="status">{stack[skill].detail}</p>}</div>}
     {active===2&&<div className="world-cta project-box"><span>SELECT A FLOATING WORLD OR A CASE STUDY</span><div className="project-grid">{projects.map((p,i)=><button key={p.name} onClick={()=>openProject(i)} aria-label={"Open "+p.name+" case study"}><small>{num(i)}</small>{p.name} ↗</button>)}</div></div>}
     {active===3&&<div className="world-cta transmission"><span>TRANSMISSION CENTER</span><b>WRITE THE NEXT CHAPTER.</b><a href={"mailto:"+CONTACT.email+"?subject="+encodeURIComponent("Let's build together")}>Send a transmission ↗</a>{whatsapp?<a href={whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp direct ↗</a>:<button onClick={()=>setContactNote(!contactNote)}>WhatsApp / Contact options</button>}{contactNote&&<p className="contact-note">WhatsApp not published yet. <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer">Message on Instagram ↗</a></p>}<a download href={asset("/downloads/Vishwajeet-Gawarguru-Resume.pdf")}>Download resume ↓</a></div>}
    </div>
   </div>
   <footer className="control-strip"><span className="control-caption">INK WORLDS // V2</span><div className="chapter-dots">{chapters.map((_,i)=><button key={i} aria-label={"Go to chapter "+num(i)} aria-current={active===i?"step":undefined} onClick={()=>{setAuto(false);go(i)}}>{num(i)}</button>)}</div><div className="motion-controls"><button className={"auto-btn"+(auto?" enabled":"")} aria-pressed={auto} onClick={()=>{if(!auto&&active===3)go(0);setAuto(!auto)}}>{auto?"Ⅱ Pause":"▶ Auto story"}</button><button className={"waveform "+(audioOn?"playing":"")} aria-label={audioOn?"Mute ambient audio":"Enable ambient audio"} aria-pressed={audioOn} onClick={()=>void toggleSound()}>{[12,22,30,16,24].map((h,j)=><i key={j} style={{height:h,animationDelay:j*.09+"s"}}/>)}</button><button className="scroll-cue" onClick={()=>{setAuto(false);go(active===3?0:active+1)}}>{active===3?"Top ↑":"Next ↓"}</button></div></footer>
  </div></div>
  <div className="scroll-rail" ref={railRef} aria-hidden="true"/>
  <dialog className="case-dialog" ref={modalRef} onCancel={e=>{e.preventDefault();setDrawer(null)}} onClick={e=>{if(e.target===modalRef.current)setDrawer(null)}} aria-labelledby="case-title">{drawer!==null&&<article><button className="close-case" onClick={()=>setDrawer(null)} aria-label="Close case study">×</button><p className="case-kicker">CASE STUDY // {num(drawer)}</p><h2 id="case-title">{projects[drawer].name}</h2><p className="case-type">{projects[drawer].type}</p><div className="case-stamp">{projects[drawer].metric}</div><h3>{projects[drawer].role}</h3><p>{projects[drawer].description}</p><div className="tech-list">{projects[drawer].tech.map(t=><span key={t}>{t}</span>)}</div><p className="case-note">Illustrated portfolio showcase. Project-specific performance metrics are not published.</p><a href={CONTACT.github} target="_blank" rel="noopener noreferrer">Browse my GitHub ↗</a></article>}</dialog>
 </main>
}
