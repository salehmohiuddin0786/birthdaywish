"use client";

import { useEffect, useState } from "react";
import Lenis from "lenis";
import SystemBoot from "@/components/experience/SystemBoot";
import TimeMachine from "@/components/experience/TimeMachine";
import ExperienceHUD from "@/components/experience/ExperienceHUD";
import EntryPortal from "@/components/experience/EntryPortal";

export default function Home() {
  const [booted, setBooted] = useState(false);
  const [entered, setEntered] = useState(false);
  const [sound, setSound] = useState(false);

  useEffect(() => {
    if (!booted) return;
    const lenis = new Lenis({ duration: 1.25, smoothWheel: true, touchMultiplier: 1.1 });
    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [booted]);

  return (
    <main className="experience-root">
      <div className="film-grain" />
      <div className="scanlines" />
      {!booted ? (
        <SystemBoot onComplete={() => setBooted(true)} />
      ) : !entered ? (
        <EntryPortal onEnter={() => setEntered(true)} />
      ) : (
        <>
          <ExperienceHUD sound={sound} onSound={() => setSound((value) => !value)} />
          <TimeMachine sound={sound} />
        </>
      )}
    </main>
  );
}
