"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Gift, Sparkles } from "lucide-react";

export default function Hero({ onOpen }) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, 260]);
  const opacity = useTransform(scrollY, [0, 650], [1, 0]);

  const open = () => {
    onOpen();
    document.querySelector("#card")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-[100svh] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(139,92,246,.25),transparent_32%),radial-gradient(circle_at_20%_70%,rgba(255,79,216,.12),transparent_25%)]" />
      {[...Array(26)].map((_, i) => <i key={i} className="star" style={{
        left: `${(i * 37) % 100}%`, top: `${(i * 53) % 92}%`, animationDelay: `${i * .13}s`
      }} />)}
      {[0,1,2,3,4].map((i) => <span key={i} className="balloon" style={{
        left: `${3 + i * 24}%`, bottom: "-30%", color: ["#8b5cf6","#ff4fd8","#65e9ff"][i%3],
        background: ["#8b5cf6","#ff4fd8","#65e9ff"][i%3], opacity: .3, animationDelay: `${-i * 2.1}s`
      }} />)}

      <motion.div style={{ y, opacity }} className="section-shell relative z-10 flex min-h-[100svh] flex-col items-center justify-center py-24 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .2 }}
          className="glass mb-7 flex items-center gap-2 rounded-full px-4 py-2 text-xs tracking-[.22em] text-white/65">
          <Sparkles size={13} className="text-amber-200" /> A CELEBRATION WRITTEN IN THE STARS
        </motion.div>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .45 }} className="eyebrow mb-5">23 May · The best day of the year</motion.p>
        <motion.h1 initial={{ opacity: 0, scale: .9 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, .3, 1] }}
          className="gold-glow font-display text-[clamp(3.8rem,11vw,9rem)] leading-[.82] tracking-[-.055em]">
          Happy Birthday
          <span className="text-gradient mt-4 block text-[.56em] italic">Mohammed Saleh</span>
          <span className="mt-3 block text-[.22em] font-normal tracking-[.22em] text-white/55">MOHIUDDIN</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .8 }}
          className="mt-8 max-w-xl text-sm leading-7 text-white/55 sm:text-base">
          Tonight, the universe pauses for a moment—to celebrate your story, your light, and every beautiful chapter yet to come.
        </motion.p>
        <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: .97 }} onClick={open}
          className="group mt-9 flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-bold text-[#090511] shadow-[0_0_55px_rgba(255,255,255,.22)]">
          <Gift size={18} className="transition-transform group-hover:rotate-12" /> Open your surprise
        </motion.button>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-7 flex flex-col items-center gap-2 text-[10px] tracking-[.25em] text-white/30">
          SCROLL TO CELEBRATE <ArrowDown size={14} />
        </motion.div>
      </motion.div>
    </section>
  );
}
