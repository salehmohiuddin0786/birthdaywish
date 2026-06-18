"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles, Stars } from "@react-three/drei";
import { useEffect, useRef, useState } from "react";

function PortalCore({ variant = "portal", mobile = false }) {
  const group = useRef();
  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.z += delta * .12;
    group.current.rotation.y = Math.sin(state.clock.elapsedTime * .35) * .25;
  });
  if (variant === "cake") return (
    <group ref={group} rotation={[.08,0,0]}>
      {[0,1,2].map((i) => <mesh key={i} position={[0,-1+i*.65,0]}>
        <cylinderGeometry args={[1.5-i*.25,1.65-i*.25,.65,48]} />
        <meshStandardMaterial color={i%2 ? "#8b5cf6" : "#ff3fcf"} metalness={.35} roughness={.25} emissive={i%2 ? "#351176" : "#5f0d4d"} />
      </mesh>)}
      {[...Array(7)].map((_,i)=><group key={i} position={[(i-3)*.35,1.05,0]}><mesh><cylinderGeometry args={[.035,.04,.45,12]}/><meshStandardMaterial color="#62efff"/></mesh><pointLight position={[0,.32,0]} intensity={2} color="#ffb347"/></group>)}
      <Sparkles count={mobile ? 38 : 100} scale={6} size={3} color="#ffe5a5" />
    </group>
  );
  return (
    <group ref={group}>
      {[1.25,1.65,2.05].map((size,i)=><mesh key={size} rotation={[i*.4,i*.8,0]}>
        <torusGeometry args={[size,.035+i*.018,16,180]}/>
        <meshStandardMaterial color={i===1?"#ff3fcf":"#62efff"} emissive={i===1?"#ff3fcf":"#2878ff"} emissiveIntensity={4}/>
      </mesh>)}
      <mesh><icosahedronGeometry args={[.65,2]}/><meshStandardMaterial color="#0c1534" wireframe emissive="#62efff" emissiveIntensity={2}/></mesh>
      <Sparkles count={mobile ? 44 : 120} scale={7} size={2.5} speed={1.2} color="#62efff"/>
    </group>
  );
}

export default function MemoryWorld({ variant = "portal", className = "" }) {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)");
    const update = () => setMobile(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return (
    <div className={className}>
      <Canvas camera={{ position:[0,0,7], fov:mobile ? 52 : 45 }} dpr={mobile ? 1 : [1,1.5]} gl={{ antialias: !mobile, powerPreference:"high-performance" }}>
        <ambientLight intensity={1.3}/>
        <pointLight position={[4,3,5]} intensity={25} color="#62efff"/>
        <pointLight position={[-4,-2,3]} intensity={18} color="#ff3fcf"/>
        <Stars radius={40} depth={20} count={mobile ? 280 : 900} factor={2} fade speed={1}/>
        <Float speed={1.8} rotationIntensity={.25} floatIntensity={.6}><PortalCore variant={variant} mobile={mobile}/></Float>
      </Canvas>
    </div>
  );
}
