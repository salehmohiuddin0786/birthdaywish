"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import confetti from "canvas-confetti";
import { PartyPopper, X } from "lucide-react";

export default function Surprise() {
  const [open, setOpen] = useState(false);
  const celebrate = () => {
    setOpen(true);
    const end = Date.now() + 2400;
    const colors = ["#f6d585", "#ff4fd8", "#8b5cf6", "#65e9ff"];
    const fire = () => {
      confetti({ particleCount: 8, angle: 60, spread: 70, origin: { x: 0 }, colors });
      confetti({ particleCount: 8, angle: 120, spread: 70, origin: { x: 1 }, colors });
      if (Date.now() < end) requestAnimationFrame(fire);
    };
    fire();
  };
  return (
    <section className="py-24 text-center sm:py-36">
      <div className="section-shell">
        <motion.div whileInView={{ scale: [0.96,1], opacity: [0,1] }} className="relative overflow-hidden rounded-[2rem] border border-pink-400/20 bg-gradient-to-br from-violet-950 to-[#140718] px-5 py-20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,79,216,.25),transparent_45%)]" />
          <div className="relative"><p className="eyebrow">Psst… one more thing</p><h2 className="font-display mt-4 text-5xl sm:text-7xl">There&apos;s magic in this button.</h2>
          <p className="mx-auto mt-5 max-w-md text-white/45">For best results: tap with unreasonable amounts of birthday enthusiasm.</p>
          <motion.button animate={{ boxShadow: ["0 0 0 rgba(255,79,216,0)", "0 0 50px rgba(255,79,216,.35)", "0 0 0 rgba(255,79,216,0)"] }}
            transition={{ repeat: Infinity, duration: 2 }} onClick={celebrate} className="mt-9 rounded-full bg-gradient-to-r from-violet-500 to-pink-500 px-8 py-4 font-bold">
            Make some magic ✨
          </motion.button></div>
        </motion.div>
      </div>
      <AnimatePresence>{open && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[160] grid place-items-center bg-black/80 p-5 backdrop-blur-xl">
        <motion.div initial={{ scale: .5, rotate: -5 }} animate={{ scale: 1, rotate: 0 }} className="glass relative max-w-lg rounded-[2rem] p-10 text-center">
          <button onClick={() => setOpen(false)} className="absolute right-4 top-4 rounded-full bg-white/10 p-2"><X size={18}/></button>
          <PartyPopper className="mx-auto text-amber-200" size={50}/><h3 className="font-display mt-6 text-4xl text-gradient">The world is better with you in it.</h3>
          <p className="mt-5 leading-7 text-white/55">Here’s to a year of answered prayers, unexpected adventures, peaceful mornings, and happiness that stays. Happy Birthday, Mohammed!</p>
        </motion.div>
      </motion.div>}</AnimatePresence>
    </section>
  );
}
