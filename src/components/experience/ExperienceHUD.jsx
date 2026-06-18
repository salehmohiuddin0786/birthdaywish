"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";

export default function ExperienceHUD({ sound, onSound }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness:100, damping:25 });
  return (
    <div className="pointer-events-none fixed inset-0 z-[120]">
      <motion.div style={{ scaleX }} className="absolute left-0 top-0 h-[2px] w-full origin-left bg-gradient-to-r from-cyan-300 via-violet-500 to-pink-500 shadow-[0_0_14px_#62efff]" />
      <div className="absolute left-3 top-4 mono text-[7px] tracking-[.18em] text-cyan-200/45 sm:left-7 sm:top-5 sm:text-[9px] sm:tracking-[.25em]">
        MEMORY OS <span className="text-[#baff66]">● ONLINE</span>
      </div>
      <div className="absolute right-4 top-4 flex items-center gap-3 sm:right-7">
        <span className="mono hidden text-[9px] tracking-[.2em] text-white/35 sm:block">MAY 23 // 2005—∞</span>
        <button onClick={onSound} className="pointer-events-auto grid size-9 place-items-center rounded-full border border-cyan-200/15 bg-black/45 text-cyan-100 backdrop-blur-xl" aria-label="Toggle interface sound">
          {sound ? <Volume2 size={14}/> : <VolumeX size={14}/>}
        </button>
      </div>
      <div className="absolute bottom-5 left-5 mono text-[8px] tracking-[.2em] text-white/25 [writing-mode:vertical-rl]">TEMPORAL DEPTH</div>
    </div>
  );
}
