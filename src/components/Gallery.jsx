"use client";
/* eslint-disable @next/next/no-img-element */

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { X, Maximize2 } from "lucide-react";

const memories = [
  { title: "The Golden Hour", note: "That smile belongs in a museum.", image: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=1000&q=85" },
  { title: "Little Adventures", note: "Collect moments, not things.", image: "https://images.unsplash.com/photo-1506869640319-fe1a24fd76dc?auto=format&fit=crop&w=1000&q=85" },
  { title: "Good Times", note: "Laughter looks good on you.", image: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=1000&q=85" },
  { title: "Core Memories", note: "The people make the place.", image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1000&q=85" },
  { title: "Celebrate Everything", note: "Especially today.", image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1000&q=85" },
];

export default function Gallery() {
  const [active, setActive] = useState(null);
  return (
    <section className="py-24 sm:py-36">
      <div className="section-shell">
        <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div><p className="eyebrow">Through the years</p><h2 className="font-display mt-3 text-5xl sm:text-7xl">The memory vault</h2></div>
          <p className="max-w-sm text-sm leading-6 text-white/45">A handful of moments, a lifetime of stories. Replace these with your favorite photos anytime.</p>
        </div>
        <div className="grid auto-rows-[220px] grid-cols-2 gap-3 md:grid-cols-4">
          {memories.map((item, i) => (
            <motion.button key={item.title} onClick={() => setActive(item)} whileHover={{ scale: .985 }}
              className={`group relative overflow-hidden rounded-2xl text-left ${i === 0 ? "col-span-2 row-span-2" : i === 3 ? "col-span-2" : ""}`}>
              <img src={item.image} alt={item.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/5 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5"><p className="font-display text-xl">{item.title}</p><p className="mt-1 text-xs text-white/45">{item.note}</p></div>
              <Maximize2 className="absolute right-4 top-4 opacity-0 transition group-hover:opacity-100" size={17} />
            </motion.button>
          ))}
        </div>
      </div>
      <AnimatePresence>
        {active && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={() => setActive(null)} className="fixed inset-0 z-[150] grid place-items-center bg-black/90 p-5 backdrop-blur-xl">
          <motion.div initial={{ scale: .9 }} animate={{ scale: 1 }} onClick={(e) => e.stopPropagation()} className="relative max-w-4xl">
            <img src={active.image} alt={active.title} className="max-h-[80vh] rounded-3xl object-contain" />
            <button onClick={() => setActive(null)} className="absolute right-3 top-3 rounded-full bg-black/60 p-3"><X size={18}/></button>
          </motion.div>
        </motion.div>}
      </AnimatePresence>
    </section>
  );
}
