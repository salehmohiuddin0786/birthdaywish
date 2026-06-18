"use client";

import { motion } from "framer-motion";
import { Gift } from "lucide-react";

export default function Celebration() {
  return (
    <section className="relative min-h-[80vh] overflow-hidden py-24">
      {[...Array(8)].map((_, i) => <span key={i} className="balloon" style={{
        left: `${i*13}%`, bottom: "-30%", color: i%2 ? "#ff4fd8" : "#8b5cf6",
        background: i%2 ? "#ff4fd8" : "#8b5cf6", opacity: .4, animationDelay: `${-i*1.3}s`
      }}/>)}
      <div className="section-shell relative z-10 flex min-h-[65vh] flex-col items-center justify-center text-center">
        <p className="eyebrow">Candles ready. Wish ready?</p>
        <motion.div animate={{ y: [0,-10,0] }} transition={{ repeat: Infinity, duration: 3 }} className="relative mt-10">
          <div className="absolute -top-9 left-1/2 h-10 w-5 -translate-x-1/2 rounded-[50%_50%_45%_45%] bg-gradient-to-t from-orange-500 to-yellow-100 shadow-[0_0_35px_#ffb347]" />
          <div className="mx-auto h-20 w-3 bg-gradient-to-b from-pink-300 to-violet-500" />
          <div className="h-20 w-56 rounded-t-[3rem] bg-gradient-to-b from-pink-200 to-pink-500 shadow-[0_0_60px_rgba(255,79,216,.25)] sm:w-72" />
          <div className="h-24 w-72 rounded-t-[3rem] bg-gradient-to-b from-violet-300 to-violet-700 sm:w-96" />
          <div className="h-8 w-80 rounded-b-3xl bg-amber-100/80 sm:w-[430px]" />
        </motion.div>
        <h2 className="font-display gold-glow mt-12 text-5xl sm:text-8xl">Make a wish, Mohammed.</h2>
        <p className="mt-5 text-white/45">We hope it finds its way to you.</p>
        <div className="mt-8 flex gap-4">{[0,1,2].map(i => <motion.div key={i} animate={{ rotate: [0,8,-8,0] }} transition={{ repeat: Infinity, delay: i*.3 }} className="rounded-xl bg-white/5 p-4"><Gift className="text-amber-200/70"/></motion.div>)}</div>
      </div>
    </section>
  );
}
