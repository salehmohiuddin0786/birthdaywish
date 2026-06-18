"use client";

import { motion } from "framer-motion";
import { Baby, BookOpen, GraduationCap, Rocket } from "lucide-react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const moments = [
  { icon: Baby, era: "Chapter 01", title: "Childhood", text: "Where the wonder began—curious eyes, tiny adventures, and a world waiting to be discovered." },
  { icon: BookOpen, era: "Chapter 02", title: "School Life", text: "Friendships, first dreams, inside jokes, and lessons that never appeared in any textbook." },
  { icon: GraduationCap, era: "Chapter 03", title: "College Life", text: "Bigger dreams, brave choices, and the beginning of becoming exactly who you are." },
  { icon: Rocket, era: "Chapter 04", title: "Present Day", text: "Still growing. Still glowing. Building a life worth celebrating—one bold day at a time." },
];

export default function Timeline() {
  const section = useRef(null);
  const line = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const tween = gsap.fromTo(line.current, { scaleY: 0 }, {
      scaleY: 1,
      ease: "none",
      scrollTrigger: { trigger: section.current, start: "top 65%", end: "bottom 75%", scrub: 1 },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <section ref={section} className="relative py-24 sm:py-36">
      <div ref={line} className="absolute left-1/2 top-40 h-[70%] w-px origin-top bg-gradient-to-b from-violet-500 via-pink-400 to-transparent max-md:hidden" />
      <div className="section-shell">
        <div className="mb-16 text-center"><p className="eyebrow">Your beautiful journey</p><h2 className="font-display mt-3 text-5xl sm:text-7xl">A life in chapters</h2></div>
        <div className="space-y-7 md:space-y-16">
          {moments.map((item, i) => (
            <motion.div key={item.title} initial={{ opacity: 0, x: i%2 ? 60 : -60 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }} transition={{ duration: .7 }}
              className={`flex md:w-[calc(50%-2rem)] ${i%2 ? "md:ml-auto" : ""}`}>
              <div className="glass w-full rounded-3xl p-7 sm:p-9">
                <div className="mb-7 flex items-center justify-between"><item.icon className="text-amber-200" /><span className="eyebrow">{item.era}</span></div>
                <h3 className="font-display text-3xl">{item.title}</h3><p className="mt-3 leading-7 text-white/45">{item.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
