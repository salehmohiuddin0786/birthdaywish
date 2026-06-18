"use client";

import { motion } from "framer-motion";
import { Heart, Star } from "lucide-react";

const words = "You are the kind of person who makes ordinary moments feel special. May your next chapter be louder with laughter, richer with memories, and brighter than every candle on your cake.".split(" ");

export default function Message() {
  return (
    <section className="relative py-24 sm:py-36">
      <div className="section-shell relative max-w-4xl text-center">
        <Heart className="absolute -left-2 top-10 text-pink-400/30" />
        <Star className="absolute -right-2 bottom-10 text-amber-200/30" />
        <p className="eyebrow">From the heart</p>
        <div className="font-display mt-7 text-3xl leading-[1.45] sm:text-5xl">
          {words.map((word, i) => (
            <motion.span key={i} initial={{ opacity: .12 }} whileInView={{ opacity: 1 }}
              viewport={{ once: true }} transition={{ delay: i * .025 }} className="mr-[.26em] inline-block">
              {word}
            </motion.span>
          ))}
        </div>
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          className="mt-10 text-sm italic tracking-wider text-amber-200/70">— This day is yours. Make it unforgettable.</motion.p>
      </div>
    </section>
  );
}
