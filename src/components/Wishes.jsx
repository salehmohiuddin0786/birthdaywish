"use client";

import { Quote } from "lucide-react";

const wishes = [
  { name: "Your Family", text: "Watching you grow into the person you are has been our greatest joy. Keep shining, always." },
  { name: "Your Best Friend", text: "Another year older, somehow still no wiser—and that’s exactly why we love you." },
  { name: "Your People", text: "May every room you enter feel warmer, every dream feel closer, and every day feel worthwhile." },
  { name: "The Universe", text: "I saved a few extra stars for you tonight. You’ve earned them." },
];

export default function Wishes() {
  const doubled = [...wishes, ...wishes];
  return (
    <section className="overflow-hidden py-24 sm:py-36">
      <div className="section-shell mb-12 text-center"><p className="eyebrow">Love, delivered</p><h2 className="font-display mt-3 text-5xl sm:text-7xl">Wishes for you</h2></div>
      <div className="marquee gap-5 px-3 hover:[animation-play-state:paused]">
        {doubled.map((wish, i) => <article key={i} className="glass w-[320px] shrink-0 rounded-3xl p-7 sm:w-[400px]">
          <Quote className="mb-8 text-pink-300/60" /><p className="font-display text-xl leading-8 text-white/85">“{wish.text}”</p>
          <div className="mt-7 h-px bg-white/10" /><p className="mt-4 text-xs uppercase tracking-[.2em] text-amber-200/65">{wish.name}</p>
        </article>)}
      </div>
    </section>
  );
}
