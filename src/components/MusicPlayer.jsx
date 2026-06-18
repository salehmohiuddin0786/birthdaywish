"use client";

import { motion } from "framer-motion";
import { Music2, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function MusicPlayer({ requested }) {
  const audio = useRef(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (requested && audio.current) {
      audio.current.play().then(() => setPlaying(true)).catch(() => {});
    }
  }, [requested]);
  const toggle = () => {
    if (!audio.current) return;
    if (playing) audio.current.pause(); else audio.current.play().catch(() => {});
    setPlaying(!playing);
  };
  return (
    <>
      <audio ref={audio} loop src="https://cdn.pixabay.com/download/audio/2022/10/25/audio_946bc3ea98.mp3?filename=happy-birthday-to-you-piano-version-13976.mp3" />
      <motion.div initial={{ y: 80 }} animate={{ y: 0 }} className="glass fixed bottom-4 right-4 z-[90] flex items-center gap-3 rounded-full p-2 pr-4">
        <button onClick={toggle} aria-label={playing ? "Pause music" : "Play music"} className="grid size-11 place-items-center rounded-full bg-white text-black">
          {playing ? <Pause size={17} fill="currentColor"/> : <Play size={17} fill="currentColor"/>}
        </button>
        <div className="hidden sm:block"><p className="text-[10px] uppercase tracking-[.18em] text-white/35">Now playing</p><p className="text-xs">A birthday melody</p></div>
        <Music2 size={15} className={playing ? "animate-bounce text-pink-300" : "text-white/30"} />
      </motion.div>
    </>
  );
}
