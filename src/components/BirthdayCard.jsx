"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import { motion } from "framer-motion";

function GiftScene({ opened }) {
  const group = useRef();
  useFrame((state) => {
    if (group.current) group.current.rotation.y = Math.sin(state.clock.elapsedTime * .45) * .18;
  });
  return (
    <group ref={group} rotation={[.15, -.25, 0]}>
      <Float speed={2} rotationIntensity={.18} floatIntensity={.4}>
        <mesh position={[0, -.25, 0]}>
          <boxGeometry args={[2.2, 1.6, 2]} />
          <meshStandardMaterial color="#6d28d9" metalness={.55} roughness={.2} />
        </mesh>
        <mesh position={[0, -.25, 1.02]}><boxGeometry args={[.32, 1.63, .04]} /><meshStandardMaterial color="#f6d585" metalness={.7} /></mesh>
        <mesh position={[0, opened ? 1.45 : .68, opened ? -.5 : 0]} rotation={[opened ? -.75 : 0,0,0]}>
          <boxGeometry args={[2.35, .3, 2.12]} /><meshStandardMaterial color="#8b5cf6" metalness={.5} roughness={.2} />
        </mesh>
        <mesh position={[0, opened ? 1.45 : .7, opened ? -.5 : 0]} rotation={[opened ? -.75 : 0,0,0]}>
          <boxGeometry args={[.34, .34, 2.15]} /><meshStandardMaterial color="#f6d585" metalness={.7} />
        </mesh>
      </Float>
      <Sparkles count={opened ? 90 : 28} scale={4} size={3} speed={.8} color="#ffe8a3" />
    </group>
  );
}

export default function BirthdayCard() {
  const [opened, setOpened] = useState(false);
  return (
    <section id="card" className="relative py-24 sm:py-36">
      <div className="section-shell grid items-center gap-10 lg:grid-cols-2">
        <div>
          <p className="eyebrow">A little something for you</p>
          <h2 className="font-display mt-4 text-5xl leading-tight sm:text-7xl">One gift.<br/><span className="text-gradient italic">Infinite wishes.</span></h2>
          <p className="mt-6 max-w-lg leading-7 text-white/50">Some gifts are wrapped in paper. This one is wrapped in stardust, warm memories, and a ridiculous amount of good wishes.</p>
          <motion.button whileTap={{ scale: .96 }} onClick={() => setOpened(!opened)}
            className="mt-8 rounded-full border border-amber-200/30 bg-amber-200/10 px-6 py-3 text-sm text-amber-100">
            {opened ? "Close the gift" : "Tap to unwrap"} ✦
          </motion.button>
        </div>
        <div className="relative h-[430px] overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-violet-900/20 to-pink-900/10">
          <Canvas camera={{ position: [0, 1.2, 6], fov: 42 }}>
            <ambientLight intensity={1.5} />
            <pointLight position={[3, 4, 4]} intensity={25} color="#ffb6ef" />
            <pointLight position={[-3, 1, 2]} intensity={18} color="#65e9ff" />
            <GiftScene opened={opened} />
          </Canvas>
          <motion.div animate={{ opacity: opened ? 1 : 0, y: opened ? 0 : 20 }} className="pointer-events-none absolute inset-x-5 bottom-5 rounded-2xl border border-white/15 bg-black/55 p-5 text-center backdrop-blur-xl">
            <p className="font-display text-xl text-amber-100">May this year bring you everything your heart has been quietly wishing for.</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
