"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

function Counter({ to, suffix = "" }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true });
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!seen) return;
    let start; const duration = 1400;
    const tick = (t) => {
      start ??= t;
      const p = Math.min((t-start)/duration, 1);
      setValue(Math.floor(to * (1 - Math.pow(1-p, 3))));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [seen, to]);
  return <span ref={ref}>{value.toLocaleString()}{suffix}</span>;
}

export default function AgeCounter() {
  const stats = [
    { value: 365, suffix: "+", label: "new chances ahead" },
    { value: 8760, suffix: "", label: "hours to make magic" },
    { value: 1000000, suffix: "+", label: "reasons to smile" },
  ];
  return (
    <section className="py-24 sm:py-36">
      <div className="section-shell overflow-hidden rounded-[2rem] border border-amber-200/15 bg-[radial-gradient(circle_at_top,#3d2457,transparent_55%),#0b0711] px-5 py-16 text-center sm:p-20">
        <p className="eyebrow">Your next trip around the sun</p>
        <h2 className="font-display gold-glow mt-4 text-6xl sm:text-8xl">Begins now.</h2>
        <p className="mx-auto mt-5 max-w-lg text-white/45">May 23 isn’t just a date. It’s the day the world received one of its favorite people.</p>
        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-3">
          {stats.map((stat) => <motion.div whileInView={{ opacity: [0,1], y: [15,0] }} key={stat.label} className="bg-[#0b0711]/90 p-8">
            <div className="font-display text-3xl text-gradient sm:text-4xl"><Counter to={stat.value} suffix={stat.suffix}/></div>
            <p className="mt-2 text-xs uppercase tracking-[.16em] text-white/35">{stat.label}</p>
          </motion.div>)}
        </div>
      </div>
    </section>
  );
}
