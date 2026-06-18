"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Loader({ onComplete }) {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setProgress((p) => Math.min(100, p + 4)), 55);
    const done = setTimeout(() => {
      setVisible(false);
      setTimeout(onComplete, 700);
    }, 1800);
    return () => { clearInterval(timer); clearTimeout(done); };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div exit={{ opacity: 0, scale: 1.05 }} transition={{ duration: .7 }}
          className="fixed inset-0 z-[200] grid place-items-center overflow-hidden bg-[#05030b]">
          {[...Array(7)].map((_, i) => <span key={i} className="balloon" style={{
            left: `${8 + i * 15}%`, bottom: "-20%", color: i % 2 ? "#ff4fd8" : "#8b5cf6",
            background: i % 2 ? "#ff4fd8" : "#8b5cf6", animationDelay: `${i * -.8}s`
          }} />)}
          <div className="relative z-10 text-center">
            <motion.div animate={{ rotate: [0, -4, 4, 0], scale: [1, 1.08, 1] }}
              transition={{ repeat: Infinity, duration: 1.8 }} className="mb-6 text-6xl">🎂</motion.div>
            <p className="eyebrow mb-4">Preparing something magical</p>
            <h1 className="font-display text-4xl text-gradient sm:text-6xl">23 · 05</h1>
            <div className="mx-auto mt-8 h-px w-52 overflow-hidden bg-white/10">
              <motion.div className="h-full bg-gradient-to-r from-violet-500 via-pink-400 to-amber-200"
                animate={{ width: `${progress}%` }} />
            </div>
            <p className="mt-3 text-xs tracking-[.3em] text-white/35">{progress}%</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
