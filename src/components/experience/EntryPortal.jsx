"use client";

import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { ArrowRight, Orbit } from "lucide-react";
import { useState } from "react";
import MemoryWorld from "./MemoryWorld";

export default function EntryPortal({ onEnter }) {
  const [entering, setEntering] = useState(false);
  const enter = () => {
    setEntering(true);
    setTimeout(onEnter, 1250);
  };
  return (
    <motion.section animate={entering ? { scale:4, opacity:0, filter:"blur(18px)" } : { scale:1 }}
      transition={{ duration:1.25, ease:[.76,0,.24,1] }}
      className="fixed inset-0 z-[250] flex items-center justify-center overflow-hidden bg-[#02030a]">
      <MemoryWorld className="absolute inset-0"/>
      <div className="portal-ring absolute size-[92vw] max-h-[780px] max-w-[780px] sm:size-[86vw]"/>
      <div className="relative z-10 px-5 text-center">
        <p className="chapter-kicker">Memoryverse AI presents</p>
        <h1 className="display glitch mt-5 text-[clamp(2.9rem,14vw,9rem)] leading-[.84] tracking-[-.055em]">
          ENTER THE<br/><span className="neon-text">MEMORYVERSE</span>
        </h1>
        <div className="mono mx-auto mt-7 h-6 text-[10px] tracking-[.22em] text-cyan-100/55 sm:text-xs">
          <TypeAnimation sequence={["Six planets. One extraordinary life.",1500,"Destination: Mohammed's story.",1500]} repeat={Infinity}/>
        </div>
        <motion.button onClick={enter} whileHover={{scale:1.06}} whileTap={{scale:.96}}
          className="mx-auto mt-9 flex items-center gap-3 rounded-full border border-cyan-200/35 bg-cyan-200 px-5 py-3.5 text-[10px] font-black tracking-[.14em] text-[#02030a] shadow-[0_0_55px_rgba(98,239,255,.35)] sm:gap-4 sm:px-7 sm:py-4 sm:text-xs sm:tracking-[.2em]">
          <Orbit size={18}/> BEGIN JOURNEY <ArrowRight size={16}/>
        </motion.button>
      </div>
    </motion.section>
  );
}
