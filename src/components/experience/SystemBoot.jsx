"use client";

import { AnimatePresence, motion } from "framer-motion";
import Lottie from "lottie-react";
import { useEffect, useMemo, useState } from "react";

const lines = [
  "BOOTING MEMORYVERSE AI...",
  "SCANNING LIFE JOURNEY...",
  "LOADING MEMORIES...",
  "ANALYZING HAPPINESS INDEX...",
  "GENERATING SURPRISE...",
  "ACCESS GRANTED",
];

export default function SystemBoot({ onComplete }) {
  const [line, setLine] = useState(0);
  const [exit, setExit] = useState(false);
  const animationData = useMemo(() => ({
    v:"5.7.4",fr:60,ip:0,op:120,w:300,h:300,nm:"scanner",ddd:0,assets:[],
    layers:[{ddd:0,ind:1,ty:4,nm:"rings",sr:1,ks:{o:{a:0,k:100},r:{a:1,k:[{t:0,s:[0]},{t:120,s:[360]}]},p:{a:0,k:[150,150,0]},a:{a:0,k:[0,0,0]},s:{a:0,k:[100,100,100]}},ao:0,shapes:[{ty:"gr",it:[{ty:"el",p:{a:0,k:[0,0]},s:{a:0,k:[220,220]}},{ty:"st",c:{a:0,k:[.38,.94,1,1]},o:{a:0,k:90},w:{a:0,k:2},d:[{n:"d",v:{a:0,k:12}},{n:"g",v:{a:0,k:8}}]},{ty:"tr",p:{a:0,k:[0,0]},a:{a:0,k:[0,0]},s:{a:0,k:[100,100]},r:{a:0,k:0},o:{a:0,k:100},sk:{a:0,k:0},sa:{a:0,k:0}}]}],ip:0,op:120,st:0,bm:0}]
  }), []);

  useEffect(() => {
    const timer = setInterval(() => setLine((value) => Math.min(value + 1, lines.length - 1)), 480);
    const finish = setTimeout(() => {
      clearInterval(timer);
      setExit(true);
      setTimeout(onComplete, 900);
    }, 3600);
    return () => { clearInterval(timer); clearTimeout(finish); };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!exit && (
        <motion.section exit={{ opacity:0, scale:1.08, filter:"blur(20px)" }} transition={{ duration:.9 }}
          className="fixed inset-0 z-[300] grid place-items-center overflow-hidden bg-[#02030a] px-5">
          <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(98,239,255,.12)_1px,transparent_1px),linear-gradient(90deg,rgba(98,239,255,.12)_1px,transparent_1px)] [background-size:45px_45px]" />
          <div className="absolute inset-x-0 h-px bg-cyan-300 shadow-[0_0_25px_#62efff] [animation:scan_2s_linear_infinite]" />
          <div className="relative w-full max-w-2xl text-center">
            <Lottie animationData={animationData} className="mx-auto -mb-7 w-52 opacity-80 sm:w-64" />
            <p className="mono text-[10px] tracking-[.4em] text-cyan-300/50">MEMORYVERSE // AI CORE 05.23</p>
            <div className="mt-8 min-h-32 text-left mono text-xs sm:text-sm">
              {lines.slice(0,line+1).map((text,index) => (
                <motion.p initial={{ opacity:0,x:-12 }} animate={{ opacity:1,x:0 }} key={text}
                  className={`mb-3 ${index === lines.length-1 ? "text-[#baff66] text-base font-bold" : "text-cyan-100/60"}`}>
                  <span className="mr-3 text-cyan-400">&gt;</span>{text}
                  {index === line && index < lines.length-1 && <span className="ml-2 inline-block size-2 bg-cyan-300 [animation:blink_.6s_infinite]" />}
                </motion.p>
              ))}
            </div>
            <div className="mt-5 h-px overflow-hidden bg-white/10"><motion.div className="h-full bg-cyan-300 shadow-[0_0_12px_#62efff]" animate={{ width:`${((line+1)/lines.length)*100}%` }} /></div>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
