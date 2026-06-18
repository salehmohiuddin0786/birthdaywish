"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useMotionValue, useSpring } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ReactConfetti from "react-confetti";
import confetti from "canvas-confetti";
import {
  BookOpen, ChevronDown, Cloud, Coffee, Gamepad2, Heart, LockKeyhole, MessageCircle, Music,
  Plane, Play, Rocket, ShieldCheck, Smile, Sparkles, Star, Trophy, Camera, X
} from "lucide-react";
import MemoryWorld from "./MemoryWorld";

const planets = [
  ["birth","01","BIRTH"],["childhood","02","CHILDHOOD"],["school","03","SCHOOL"],
  ["college","04","COLLEGE"],["today","05","TODAY"],["future","06","FUTURE"],
];

const photos = [
  "/memories/childhood.png",
  "/memories/school.png",
  "/memories/college.png",
  "/memories/childhood.png",
];

function useInterfaceSound(enabled) {
  return () => {
    if (!enabled) return;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    const context = new AudioContext();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "sine"; oscillator.frequency.setValueAtTime(540,context.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(1100,context.currentTime+.12);
    gain.gain.setValueAtTime(.035,context.currentTime); gain.gain.exponentialRampToValueAtTime(.001,context.currentTime+.14);
    oscillator.connect(gain).connect(context.destination); oscillator.start(); oscillator.stop(context.currentTime+.15);
  };
}

function ChapterTitle({ index, kicker, title, copy }) {
  return (
    <motion.div initial={{ opacity:0,y:40 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true,margin:"-15%" }} transition={{ duration:.9,ease:[.16,1,.3,1] }}>
      <p className="chapter-kicker">{index}{" // "}{kicker}</p>
      <h2 className="display mt-5 max-w-4xl text-[clamp(2.55rem,11vw,7.5rem)] leading-[.92] tracking-[-.045em] sm:leading-[.88] sm:tracking-[-.055em]">{title}</h2>
      {copy && <p className="mt-7 max-w-xl text-sm leading-7 text-white/45 sm:text-base">{copy}</p>}
    </motion.div>
  );
}

function PlanetNav() {
  const [active,setActive]=useState("birth");
  useEffect(()=>{
    const observer=new IntersectionObserver((entries)=>entries.forEach(entry=>entry.isIntersecting&&setActive(entry.target.id)),{rootMargin:"-42% 0px -42% 0px"});
    planets.forEach(([id])=>{const node=document.getElementById(id);if(node)observer.observe(node)});
    return()=>observer.disconnect();
  },[]);
  return <nav className="fixed right-3 top-1/2 z-[125] hidden -translate-y-1/2 flex-col gap-3 lg:flex">
    {planets.map(([id,number,label])=><button key={id} onClick={()=>document.getElementById(id)?.scrollIntoView({behavior:"smooth"})}
      className="group pointer-events-auto flex items-center justify-end gap-3">
      <span className={`mono text-[8px] tracking-[.18em] transition ${active===id?"text-cyan-200":"text-white/0 group-hover:text-white/45"}`}>{number} {label}</span>
      <span className={`block rounded-full border transition-all ${active===id?"size-3 border-cyan-200 bg-cyan-300 shadow-[0_0_14px_#62efff]":"size-2 border-white/25"}`}/>
    </button>)}
  </nav>;
}

function Soundscape({ enabled }) {
  const context=useRef(null);
  useEffect(()=>{
    if(!enabled){context.current?.close();context.current=null;return}
    const AudioContext=window.AudioContext||window.webkitAudioContext;
    const ctx=new AudioContext(); context.current=ctx;
    const master=ctx.createGain(); master.gain.value=.025; master.connect(ctx.destination);
    [55,82.4,110].forEach((frequency,index)=>{
      const osc=ctx.createOscillator(),gain=ctx.createGain();
      osc.type=index===1?"sine":"triangle";osc.frequency.value=frequency;gain.gain.value=.4/(index+1);
      osc.connect(gain).connect(master);osc.start();
    });
    return()=>{ctx.close();context.current=null};
  },[enabled]);
  return null;
}

function Portal() {
  const section = useRef(null);
  const ring = useRef(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.to(ring.current,{ scale:4.5,rotation:140,opacity:0,ease:"power2.in",scrollTrigger:{trigger:section.current,start:"top top",end:"bottom bottom",scrub:1}});
      gsap.to(".portal-copy",{ y:-180,opacity:0,scrollTrigger:{trigger:section.current,start:"20% top",end:"65% top",scrub:1}});
    },section);
    return () => ctx.revert();
  },[]);
  return (
    <section id="birth" ref={section} className="scene h-[190vh] bg-[radial-gradient(circle_at_center,rgba(40,120,255,.18),transparent_35%)]">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        <MemoryWorld className="absolute inset-0 opacity-70"/>
        <div ref={ring} className="portal-ring absolute size-[88vw] max-h-[720px] max-w-[720px] sm:size-[70vw]" />
        <div className="portal-copy relative z-10 px-5 text-center">
          <p className="chapter-kicker">Temporal coordinate acquired</p>
          <h1 className="display glitch mt-5 text-[clamp(2.8rem,14vw,9rem)] leading-[.84] tracking-[-.05em]">WELCOME TO<br/><span className="neon-text">YEAR 2005</span></h1>
          <p className="mono mx-auto mt-7 max-w-lg text-[8px] leading-5 tracking-[.14em] text-white/45 sm:mt-8 sm:text-[10px] sm:leading-6 sm:tracking-[.22em]">SUBJECT IDENTIFIED // MOHAMMED SALEH MOHIUDDIN<br/>SCROLL TO CROSS THE EVENT HORIZON</p>
          <motion.div animate={{y:[0,9,0]}} transition={{repeat:Infinity,duration:1.8}} className="mx-auto mt-8 grid size-10 place-items-center rounded-full border border-cyan-200/20"><ChevronDown size={16}/></motion.div>
        </div>
      </div>
    </section>
  );
}

function GalaxyMap() {
  return <section className="scene flex min-h-[115vh] items-center overflow-hidden bg-[#02030a] py-28">
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(40,120,255,.14),transparent_55%)]"/>
    {[...Array(70)].map((_,i)=><i key={i} className="absolute size-px rounded-full bg-white" style={{left:`${(i*47)%100}%`,top:`${(i*71)%100}%`,opacity:.2+(i%5)/10}}/>)}
    <div className="scene-shell relative z-10">
      <p className="chapter-kicker text-center">Galaxy map // Six life coordinates detected</p>
      <div className="relative mx-auto mt-16 hidden h-[670px] max-w-5xl md:block">
        <svg className="absolute inset-0 h-full w-full opacity-25"><path d="M70 420 C 230 120, 390 580, 550 250 S 820 100, 950 360" fill="none" stroke="#62efff" strokeDasharray="7 12"/></svg>
        {planets.map(([id,number,label],i)=><motion.button key={id} animate={{y:[0,-12,0]}} transition={{duration:3+i*.35,repeat:Infinity}}
          onClick={()=>document.getElementById(id)?.scrollIntoView({behavior:"smooth"})}
          className="absolute group" style={{left:`${5+i*17}%`,top:`${i%2?50:18}%`}}>
          <span className="block rounded-full border border-cyan-200/40 bg-gradient-to-br from-cyan-300/30 via-violet-600/40 to-pink-500/25 shadow-[0_0_45px_rgba(98,239,255,.18)] transition duration-500 group-hover:scale-125 group-hover:shadow-[0_0_70px_rgba(98,239,255,.45)]" style={{width:55+i*7,height:55+i*7}}/>
          <span className="mono mt-4 block text-left text-[8px] tracking-[.2em] text-white/50">{number}<br/><b className="text-cyan-100">{label}</b></span>
        </motion.button>)}
        <p className="display absolute bottom-5 right-0 max-w-xl text-right text-4xl italic text-white/50 sm:text-6xl">A whole universe,<br/>hidden in one life.</p>
      </div>
      <div className="mt-10 grid grid-cols-2 gap-3 md:hidden">
        {planets.map(([id,number,label],i)=><motion.button key={id} whileTap={{scale:.96}}
          onClick={()=>document.getElementById(id)?.scrollIntoView({behavior:"smooth"})}
          className="holo-panel flex min-h-36 flex-col items-center justify-center rounded-2xl p-4 text-center">
          <motion.span animate={{y:[0,-6,0]}} transition={{duration:3+i*.25,repeat:Infinity}}
            className="block rounded-full border border-cyan-200/40 bg-gradient-to-br from-cyan-300/30 via-violet-600/40 to-pink-500/25 shadow-[0_0_28px_rgba(98,239,255,.2)]"
            style={{width:50+i*3,height:50+i*3}}/>
          <span className="mono mt-4 text-[8px] tracking-[.18em] text-white/50">{number} <b className="text-cyan-100">{label}</b></span>
        </motion.button>)}
        <p className="display col-span-2 mt-5 text-center text-3xl italic text-white/50">A whole universe,<br/>hidden in one life.</p>
      </div>
    </div>
  </section>;
}

function Childhood() {
  return (
    <section id="childhood" className="scene overflow-hidden bg-[linear-gradient(#07162d,#132b55_48%,#170d31)] py-28 sm:py-40">
      {[...Array(6)].map((_,i)=><motion.div key={i} animate={{x:[-30,30,-30],y:[0,-15,0]}} transition={{duration:8+i,repeat:Infinity}} className="absolute text-white/20" style={{top:`${10+i*13}%`,left:`${(i*23)%90}%`}}><Cloud size={70+i*14}/></motion.div>)}
      <div className="scene-shell relative z-10">
        <ChapterTitle index="01" kicker="Childhood World" title={<>Where imagination had <span className="neon-text italic">no gravity.</span></>} copy="Before the world had rules, every room was a kingdom and every ordinary day was an expedition."/>
        <div className="relative mt-12 md:mt-20 md:h-[820px]">
          <motion.div animate={{x:["-15vw","90vw"],y:[130,-60],rotate:[-8,12]}} transition={{duration:14,repeat:Infinity,ease:"linear"}} className="absolute z-20"><Plane className="text-cyan-100" size={46}/></motion.div>
          <motion.div animate={{rotate:[-8,8,-8],y:[0,-30,0]}} transition={{duration:5,repeat:Infinity}} className="absolute left-[4%] top-[42%] text-pink-300"><Gamepad2 size={80}/></motion.div>
          <div className="grid gap-4 md:block">
          {photos.slice(0,3).map((image,i)=><motion.div key={`${image}-${i}`} whileInView={{opacity:1,scale:1,rotate: i===1?5:-6}} initial={{opacity:0,scale:.6,rotate:0}} viewport={{once:true}} transition={{delay:i*.18,duration:.8}}
            className="float-card relative left-0 top-auto w-full overflow-hidden rounded-2xl border border-cyan-200/25 bg-black p-2 md:absolute md:left-[var(--memory-left)] md:top-[var(--memory-top)] md:w-[58vw] md:max-w-[330px]" style={{"--memory-left":`${i*27+5}%`,"--memory-top":`${i%2?34:7}%`,zIndex:i}}>
            <img src={image} alt="A childhood memory" className="aspect-[4/5] w-full rounded-xl object-cover opacity-80"/><p className="mono p-3 text-[9px] tracking-[.2em] text-cyan-100/55">MEMORY_FRAGMENT_0{i+1}</p>
          </motion.div>)}
          </div>
          <div className="mt-8 text-center display text-3xl italic text-white/70 md:absolute md:bottom-4 md:right-0 md:mt-0 md:max-w-md md:text-right sm:text-5xl">“The smallest moments became the biggest memories.”</div>
        </div>
      </div>
    </section>
  );
}

function School({ sound }) {
  const beep = useInterfaceSound(sound);
  const achievements=[["FIRST VICTORY","Dreamer badge acquired",Trophy],["KNOWLEDGE +100","Curiosity fully upgraded",BookOpen],["LOYAL ALLY","Friendships forged",ShieldCheck]];
  return (
    <section id="school" className="scene overflow-hidden bg-[#050710] py-28 sm:py-40">
      <div className="grid-floor absolute inset-x-[-20%] bottom-[-35%] h-[80%]"/>
      <div className="scene-shell relative z-10">
        <ChapterTitle index="02" kicker="School Dimension" title={<>Every lesson was an <span className="neon-text">unlock.</span></>} copy="A world of first wins, impossible homework, legendary friendships, and experience points earned the hard way."/>
        <div className="mt-20 grid gap-5 lg:grid-cols-[.8fr_1.2fr]">
          <div className="holo-panel hud-corner relative min-h-[520px] overflow-hidden rounded-2xl p-7">
            <img src="/memories/school.png" alt="School memory universe" className="absolute inset-0 h-full w-full object-cover opacity-45"/>
            <div className="absolute inset-0 bg-gradient-to-t from-[#050710] via-[#050710]/70 to-transparent"/>
            <div className="relative z-10">
            <p className="mono text-[10px] tracking-[.25em] text-cyan-300">PLAYER PROFILE</p>
            <div className="mt-8 flex items-end justify-between"><span className="display text-5xl sm:text-7xl">LVL 12</span><span className="mono text-[10px] text-[#baff66] sm:text-xs">XP 8,420</span></div>
            <div className="mt-5 h-2 overflow-hidden bg-white/10"><motion.div whileInView={{width:"86%"}} initial={{width:0}} viewport={{once:true}} transition={{duration:1.8}} className="h-full bg-gradient-to-r from-cyan-400 to-violet-500 shadow-[0_0_18px_#62efff]"/></div>
            <p className="mt-56 text-sm leading-7 text-white/65 sm:mt-72">Main quest: become someone your younger self would look up to.</p>
            </div>
          </div>
          <div className="space-y-3">
            {achievements.map(([title,copy,Icon],i)=><motion.button onMouseEnter={beep} key={title} initial={{opacity:0,x:40}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{delay:i*.15}}
              className="holo-panel group flex w-full items-center gap-3 rounded-xl p-4 text-left sm:gap-5 sm:p-5">
              <span className="grid size-12 shrink-0 place-items-center rounded-lg border border-cyan-200/20 bg-cyan-300/5 text-cyan-200 group-hover:shadow-[0_0_25px_rgba(98,239,255,.3)]"><Icon/></span>
              <span className="min-w-0 flex-1"><b className="mono text-[10px] tracking-[.1em] sm:text-sm sm:tracking-[.15em]">{title}</b><small className="mt-1 block text-xs text-white/35">{copy}</small></span>
              <span className="mono hidden text-[9px] text-[#baff66] sm:block">UNLOCKED</span>
            </motion.button>)}
          </div>
        </div>
      </div>
    </section>
  );
}

function College() {
  return (
    <section id="college" className="scene cyber-city overflow-hidden py-28 sm:py-40">
      <img src="/memories/college.png" alt="College era in a futuristic city" className="absolute inset-0 h-full w-full object-cover opacity-30"/>
      <div className="absolute inset-0 bg-gradient-to-r from-[#02030a] via-[#02030a]/60 to-[#02030a]/20"/>
      <div className="pointer-events-none absolute inset-0 hidden overflow-hidden opacity-25 md:block">
        {[...Array(45)].map((_,i)=><motion.i key={i} animate={{y:["-10vh","110vh"]}} transition={{duration:.8+(i%5)*.2,repeat:Infinity,delay:(i%10)*-.15,ease:"linear"}} className="absolute h-16 w-px bg-cyan-200" style={{left:`${(i*37)%100}%`}}/>)}
      </div>
      {[...Array(14)].map((_,i)=><div key={i} className="building" style={{left:`${i*8-4}%`,width:`${5+(i%4)*2}%`,height:`${16+(i*17)%50}%`}}/>)}
      <div className="absolute inset-x-[30%] bottom-0 h-[55%] [clip-path:polygon(45%_0,55%_0,100%_100%,0_100%)] bg-cyan-400/5">
        {[0,1,2,3].map(i=><span key={i} className="road-line absolute left-1/2 h-12 w-1 bg-pink-300" style={{top:`${i*28}%`}}/>)}
      </div>
      <div className="scene-shell relative z-10">
        <ChapterTitle index="03" kicker="College Era" title={<>The city got bigger.<br/><span className="neon-text">So did the dreams.</span></>} copy="New coordinates. New people. New versions of yourself—tested beneath neon skies."/>
        <div className="mt-20 flex flex-wrap gap-4">
          {["LATE NIGHT IDEAS","FOUND MY PEOPLE","COURAGE +42","NEW HORIZONS"].map((text,i)=><motion.div key={text} initial={{opacity:0,y:80}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.12}}
            className="holo-panel hud-corner relative min-w-0 basis-[calc(50%-0.5rem)] flex-1 rounded-xl p-5 sm:min-w-[220px] sm:p-6">
            <span className="mono text-[9px] text-pink-300">SOCIAL MEMORY // 0{i+1}</span><p className="mt-8 text-lg font-bold tracking-wider">{text}</p>
          </motion.div>)}
        </div>
      </div>
    </section>
  );
}

function Counter({ value, suffix = "" }) {
  const ref=useRef(null); const [number,setNumber]=useState(0);
  useEffect(()=>{let frame,start;const run=t=>{start??=t;const p=Math.min((t-start)/1600,1);setNumber(Math.floor(value*(1-Math.pow(1-p,3))));if(p<1)frame=requestAnimationFrame(run)};frame=requestAnimationFrame(run);return()=>cancelAnimationFrame(frame)},[value]);
  return <span ref={ref}>{number.toLocaleString()}{suffix}</span>;
}

function Present() {
  const stats=[[21,"","YEARS LIVED"],[7,"K+","MEMORIES CREATED"],[100,"+","FRIENDS MADE"],[47,"","ACHIEVEMENTS EARNED"]];
  return (
    <section id="today" className="scene flex items-center overflow-hidden bg-[radial-gradient(circle_at_center,rgba(139,92,246,.25),transparent_38%)] py-28">
      <MemoryWorld className="absolute inset-0 opacity-45"/>
      <motion.div initial={{opacity:0,scale:.7}} whileInView={{opacity:.28,scale:1}} viewport={{once:true}} transition={{duration:1.2}}
        className="absolute left-1/2 top-1/2 h-[68vh] w-[94vw] max-w-[650px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[42%] border border-cyan-200/25 shadow-[0_0_100px_rgba(98,239,255,.18)] sm:h-[82vh] sm:w-[58vw]">
        <img src="/memories/college.png" alt="Mohammed's present-day cinematic profile" className="h-full w-full object-cover"/>
        <div className="absolute inset-0 bg-gradient-to-t from-[#050713] via-transparent to-[#050713]/30"/>
      </motion.div>
      <div className="scene-shell relative z-10 text-center">
        <motion.div initial={{scale:.4,opacity:0}} whileInView={{scale:1,opacity:1}} viewport={{once:true}} transition={{duration:1,ease:[.16,1,.3,1]}}>
          <p className="chapter-kicker">04 // Present day</p><p className="mono mt-6 text-[9px] tracking-[.22em] text-[#baff66] sm:mt-8 sm:text-xs sm:tracking-[.45em]">PROFILE UPGRADE COMPLETE</p>
          <h2 className="display neon-text mt-4 text-[clamp(3.6rem,18vw,11rem)] leading-none tracking-[-.07em]">LEVEL 21</h2><p className="glitch mt-2 text-base font-bold tracking-[.28em] sm:text-3xl sm:tracking-[.5em]">UNLOCKED</p>
          <h3 className="display mt-8 text-2xl sm:mt-10 sm:text-5xl">Mohammed Saleh Mohiuddin</h3>
        </motion.div>
        <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:mt-16 lg:grid-cols-4">
          {stats.map(([value,suffix,label])=><div key={label} className="bg-[#050713]/85 p-4 sm:p-9"><p className="display text-2xl text-cyan-200 sm:text-5xl"><Counter value={value} suffix={suffix}/></p><p className="mono mt-2 text-[7px] tracking-[.1em] text-white/35 sm:mt-3 sm:text-[10px] sm:tracking-[.18em]">{label}</p></div>)}
        </div>
      </div>
    </section>
  );
}

function AIAnalysis() {
  const stats=[
    ["SMILES GENERATED",9821,"+ sparks",Smile],["SELFIES CAPTURED",1247,"camera survived",Camera],
    ["LATE REPLIES",404,"still loading",MessageCircle],["TEA CONSUMED",2190,"cups estimated",Coffee],
    ["MEMES SHARED",8764,"culture preserved",Gamepad2],["PEOPLE INSPIRED",100,"and counting",Sparkles],
  ];
  return <section className="scene overflow-hidden bg-[#050711] py-28 sm:py-40">
    <img src="/memories/school.png" alt="" className="absolute right-0 top-0 h-full w-1/2 object-cover opacity-[.07]"/>
    <div className="absolute inset-x-0 top-1/2 h-px bg-cyan-300/20 shadow-[0_0_30px_#62efff]"/>
    <div className="scene-shell relative">
      <ChapterTitle index="05.5" kicker="AI Memory Analysis" title={<>Happiness index:<br/><span className="neon-text">off the charts.</span></>} copy="MEMORYVERSE AI analyzed 21 years of highly classified life data. The findings are scientifically questionable and emotionally accurate."/>
      <div className="mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map(([label,value,note,Icon],i)=><motion.div key={label} initial={{opacity:0,scale:.88}} whileInView={{opacity:1,scale:1}} viewport={{once:true}} transition={{delay:i*.08}}
          className="holo-panel hud-corner relative rounded-2xl p-6">
          <div className="flex items-start justify-between"><Icon className="text-cyan-200"/><span className="mono text-[8px] text-[#baff66]">VERIFIED*</span></div>
          <p className="display neon-text mt-8 text-4xl"><Counter value={value} suffix={value===100?"+":""}/></p>
          <p className="mono mt-3 text-[9px] tracking-[.18em]">{label}</p><p className="mt-2 text-xs text-white/30">{note}</p>
        </motion.div>)}
      </div>
    </div>
  </section>;
}

function Vault({ sound }) {
  const [open,setOpen]=useState(false); const beep=useInterfaceSound(sound);
  const unlock=()=>{beep();setOpen(true)};
  return (
    <section className="scene bg-[#02040a] py-28 sm:py-40">
      <div className="scene-shell">
        <ChapterTitle index="05" kicker="Memory Vault" title={<>Some moments deserve <span className="neon-text">eternity.</span></>}/>
        <div className="relative mt-10 min-h-[520px] overflow-hidden rounded-3xl border border-cyan-200/10 bg-[radial-gradient(circle_at_center,rgba(98,239,255,.12),transparent_45%)] sm:mt-16 sm:min-h-[680px]">
          <AnimatePresence mode="wait">
            {!open ? <motion.div exit={{scale:1.5,opacity:0,filter:"blur(20px)"}} className="absolute inset-0 grid place-items-center">
              <motion.button whileHover={{scale:1.03}} onClick={unlock} className="vault-door relative grid size-[82vw] max-h-[430px] max-w-[430px] place-items-center rounded-full sm:size-[72vw]">
                <span className="grid size-20 place-items-center rounded-full border border-cyan-200/40 bg-black shadow-[0_0_50px_rgba(98,239,255,.2)] sm:size-28"><LockKeyhole className="text-cyan-200" size={32}/></span>
                <span className="mono absolute bottom-[18%] text-[9px] tracking-[.28em] text-cyan-100/60">TOUCH TO DECRYPT</span>
              </motion.button>
            </motion.div> :
            <motion.div initial={{opacity:0,scale:.8}} animate={{opacity:1,scale:1}} className="grid min-h-[520px] gap-3 p-3 sm:min-h-[680px] sm:grid-cols-2 sm:p-8">
              {photos.map((image,i)=><motion.div initial={{opacity:0,y:60}} animate={{opacity:1,y:0}} transition={{delay:i*.15}} key={`${image}-${i}`} className="group relative min-h-64 overflow-hidden rounded-2xl">
                <img src={image} alt="Memory vault fragment" className="h-full w-full object-cover opacity-70 transition duration-700 group-hover:scale-110 group-hover:opacity-100"/>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent"/><p className="mono absolute bottom-5 left-5 text-[9px] tracking-[.2em] text-cyan-100">ARCHIVE // MEMORY_0{i+1}</p>
                {i===2&&<Play className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" fill="white"/>}{i===3&&<Music className="absolute right-5 top-5 text-pink-300"/>}
              </motion.div>)}
            </motion.div>}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function WishesUniverse() {
  const wishes=["You make every room brighter.","May every impossible dream find you.","Stay curious. Stay kind. Stay unstoppable.","The best chapters haven't happened yet.","May peace always feel like home.","Keep becoming who you were meant to be."];
  const [active,setActive]=useState(null);
  return (
    <section className="scene min-h-[120vh] overflow-hidden bg-[radial-gradient(ellipse_at_center,rgba(40,120,255,.15),transparent_55%)] py-28 sm:py-40">
      <div className="scene-shell"><ChapterTitle index="07" kicker="Wishes Multiverse" title={<>Every wish has its own <span className="neon-text italic">orbit.</span></>}/>
        <p className="mono mt-7 text-[9px] tracking-[.2em] text-white/35">SELECT AN ENERGY ORB TO DECRYPT TRANSMISSION</p>
        <div className="mt-10 grid grid-cols-2 gap-5 md:relative md:mt-12 md:block md:h-[680px]">
          {wishes.map((wish,i)=><motion.button key={wish} onClick={()=>setActive(i)} animate={{y:[0,-25,0],x:[0,i%2?12:-12,0]}} transition={{duration:4+i*.4,repeat:Infinity}}
            className="relative left-0 top-auto mx-auto grid overflow-hidden rounded-full border border-cyan-200/40 bg-cyan-300/10 place-items-center shadow-[0_0_55px_rgba(98,239,255,.3),inset_0_0_30px_rgba(139,92,246,.25)] md:absolute md:left-[var(--orb-left)] md:top-[var(--orb-top)]"
            style={{"--orb-left":`${(i*31)%82}%`,"--orb-top":`${8+(i*27)%72}%`,width:70+(i%3)*25,height:70+(i%3)*25}}>
            <img src={photos[i%3]} alt="" className="absolute inset-0 h-full w-full object-cover opacity-55"/>
            <span className="absolute inset-0 bg-cyan-900/25"/><Heart size={18} className="relative z-10 text-pink-100" fill="rgba(255,255,255,.15)"/>
          </motion.button>)}
        </div>
      </div>
      <AnimatePresence>{active!==null&&<motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-[180] grid place-items-center bg-black/80 p-5 backdrop-blur-2xl">
        <motion.div initial={{scale:.4,rotate:-8}} animate={{scale:1,rotate:0}} exit={{scale:.4,opacity:0}} className="holo-panel hud-corner relative max-w-xl rounded-3xl p-6 text-center sm:p-10">
          <button onClick={()=>setActive(null)} className="absolute right-4 top-4 rounded-full border border-white/10 p-2"><X size={16}/></button>
          <div className="mx-auto grid size-20 place-items-center rounded-full bg-pink-400/10 shadow-[0_0_50px_rgba(255,63,207,.35)]"><Heart className="text-pink-200" fill="currentColor"/></div>
          <p className="chapter-kicker mt-8">Transmission decrypted</p><p className="display mt-6 text-2xl leading-9 sm:text-3xl sm:leading-10">“{wishes[active]}”</p>
          <button className="mono mt-8 flex items-center gap-2 mx-auto text-[9px] tracking-[.2em] text-cyan-200"><Play size={13}/> VOICE NOTE READY</button>
        </motion.div>
      </motion.div>}</AnimatePresence>
    </section>
  );
}

function Future() {
  const [year,setYear]=useState(2030);
  const section=useRef(null);
  useEffect(()=>{gsap.registerPlugin(ScrollTrigger);const trigger=ScrollTrigger.create({trigger:section.current,start:"top center",end:"bottom center",onUpdate:self=>setYear(self.progress<.33?2030:self.progress<.66?2040:2050)});return()=>trigger.kill()},[]);
  const data={2030:["DREAMS IN MOTION","Building something that matters."],2040:["LEGACY MODE","A life rich in people, purpose and peace."],2050:["ICON STATUS","Still curious. Still laughing. Still becoming."]};
  return (
    <section id="future" ref={section} className="scene min-h-[180vh] bg-[#03040b]">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="absolute inset-0 [background-image:linear-gradient(rgba(98,239,255,.06)_1px,transparent_1px),linear-gradient(90deg,rgba(98,239,255,.06)_1px,transparent_1px)] [background-size:55px_55px]"/>
        <div className="scene-shell relative z-10 grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div><p className="chapter-kicker">07 // Future simulation</p><p className="mono mt-6 text-xs tracking-[.25em] text-[#baff66]">ANALYZING FUTURE...</p>
            <AnimatePresence mode="wait"><motion.div key={year} initial={{opacity:0,y:30,filter:"blur(10px)"}} animate={{opacity:1,y:0,filter:"blur(0px)"}} exit={{opacity:0,y:-30}} className="mt-8">
              <h2 className="display neon-text text-[clamp(4.5rem,23vw,13rem)] leading-none">{year}</h2><h3 className="mt-5 text-base font-bold tracking-[.15em] sm:mt-6 sm:text-xl sm:tracking-[.25em]">{data[year][0]}</h3><p className="mt-4 text-sm text-white/45 sm:text-base">{data[year][1]}</p>
            </motion.div></AnimatePresence>
          </div>
          <div className="relative mx-auto size-[64vw] max-h-[470px] max-w-[470px] sm:size-[70vw]">
            <div className="portal-ring absolute inset-0"/><div className="portal-ring absolute inset-[18%]"/><Rocket className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-cyan-200" size={58}/>
          </div>
        </div>
      </div>
    </section>
  );
}

function Finale() {
  const ref=useRef(null); const visible=useInView(ref,{once:true,amount:.25}); const [width,setWidth]=useState(1200);
  useEffect(()=>{const resize=()=>setWidth(window.innerWidth);resize();window.addEventListener("resize",resize);return()=>window.removeEventListener("resize",resize)},[]);
  useEffect(()=>{if(!visible)return;const end=Date.now()+2500;const burst=()=>{confetti({particleCount:5,angle:60,spread:75,origin:{x:0},colors:["#62efff","#ff3fcf","#fff"]});confetti({particleCount:5,angle:120,spread:75,origin:{x:1},colors:["#8b5cf6","#ffcf6e","#fff"]});if(Date.now()<end)requestAnimationFrame(burst)};burst()},[visible]);
  return (
    <section ref={ref} className="scene flex min-h-[115vh] items-center overflow-hidden bg-[radial-gradient(circle_at_50%_65%,rgba(255,63,207,.24),transparent_35%),#02030a] py-28">
      {visible&&<ReactConfetti width={width} height={typeof window!=="undefined"?window.innerHeight:800} numberOfPieces={220} recycle={false} gravity={.08}/>}
      {[...Array(9)].map((_,i)=><motion.div key={i} animate={{y:["120vh","-30vh"],x:[0,i%2?30:-30],rotate:[-5,8]}} transition={{duration:9+i*.7,repeat:Infinity,delay:i*-1.4,ease:"linear"}}
        className="absolute bottom-0 rounded-[50%_50%_45%_45%] border border-white/25" style={{left:`${4+i*12}%`,width:34+(i%3)*10,height:44+(i%3)*12,background:i%2?"#8b5cf688":"#ff3fcf88",boxShadow:"0 0 24px currentColor"}}/>)}
      <MemoryWorld variant="cake" className="absolute inset-0 opacity-80"/>
      <div className="scene-shell relative z-10 text-center">
        <motion.p initial={{opacity:0}} whileInView={{opacity:1}} className="chapter-kicker">Final chapter // May 23</motion.p>
        <motion.h2 initial={{opacity:0,scale:.7}} whileInView={{opacity:1,scale:1}} viewport={{once:true}} transition={{duration:1.2,ease:[.16,1,.3,1]}} className="display glitch mt-8 text-[clamp(3.8rem,11vw,10rem)] leading-[.82] tracking-[-.06em]">
          HAPPY BIRTHDAY<br/><span className="neon-text">MOHAMMED</span>
        </motion.h2>
        <motion.p initial={{letterSpacing:".35em",opacity:0}} whileInView={{letterSpacing:".16em",opacity:1}} transition={{delay:.45,duration:1.2}} className="mt-7 text-[10px] font-black text-pink-200 sm:text-xl sm:tracking-[.28em]">YOU ARE THE MAIN CHARACTER</motion.p>
        <motion.p initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} transition={{delay:.6}} className="display mx-auto mt-9 max-w-2xl text-xl italic leading-9 text-white/65 sm:text-3xl">Every version of you brought us here. The child. The dreamer. The friend. The fighter. And the person still becoming.</motion.p>
        <p className="mono mt-10 text-[9px] tracking-[.22em] text-cyan-200 sm:mt-12 sm:text-xs sm:tracking-[.4em]">THE JOURNEY CONTINUES...</p>
        <div className="mx-auto mt-8 flex max-w-full items-center justify-center gap-2 rounded-full border border-white/10 bg-black/40 px-4 py-3 backdrop-blur-xl sm:mt-10 sm:w-fit sm:gap-3 sm:px-5"><Sparkles size={14} className="shrink-0 text-pink-300"/><span className="mono text-[7px] tracking-[.1em] sm:text-[9px] sm:tracking-[.18em]">NEXT CHAPTER: UNKNOWN & BEAUTIFUL</span><Star size={13} className="shrink-0 text-cyan-200"/></div>
      </div>
    </section>
  );
}

function MouseGlow() {
  const x=useMotionValue(-300),y=useMotionValue(-300);const sx=useSpring(x,{stiffness:80,damping:20}),sy=useSpring(y,{stiffness:80,damping:20});
  useEffect(()=>{const move=e=>{x.set(e.clientX-200);y.set(e.clientY-200)};window.addEventListener("pointermove",move);return()=>window.removeEventListener("pointermove",move)},[x,y]);
  return <motion.div style={{x:sx,y:sy}} className="pointer-events-none fixed left-0 top-0 z-[110] hidden size-[400px] rounded-full bg-cyan-300/[.035] blur-3xl md:block"/>;
}

export default function TimeMachine({ sound }) {
  return <><Soundscape enabled={sound}/><MouseGlow/><PlanetNav/><Portal/><GalaxyMap/><Childhood/><School sound={sound}/><College/><Present/><AIAnalysis/><Vault sound={sound}/><WishesUniverse/><Future/><Finale/></>;
}
