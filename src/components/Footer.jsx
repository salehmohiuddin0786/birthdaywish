"use client";

import { Heart, Share2 } from "lucide-react";

export default function Footer() {
  const share = async () => {
    const data = { title: "Happy Birthday Mohammed!", text: "A special birthday celebration for Mohammed Saleh Mohiuddin", url: location.href };
    if (navigator.share) await navigator.share(data).catch(() => {});
    else await navigator.clipboard.writeText(location.href);
  };
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="section-shell flex flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
        <div><p className="font-display text-xl">23 · 05</p><p className="mt-1 text-xs tracking-wider text-white/30">MADE WITH LOVE, JUST FOR MOHAMMED</p></div>
        <p className="flex items-center gap-2 text-xs text-white/35">Another beautiful trip around the sun <Heart size={13} className="text-pink-400" fill="currentColor"/></p>
        <button onClick={share} className="flex items-center gap-2 rounded-full border border-white/10 px-5 py-2.5 text-xs text-white/60 hover:bg-white/5"><Share2 size={14}/> Share the celebration</button>
      </div>
    </footer>
  );
}
