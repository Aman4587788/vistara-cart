"use client";

import React, { useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";

const stars = new Float32Array(3000 * 3);
for (let i = 0; i < stars.length; i++) {
  stars[i] = (Math.random() - 0.5) * 3;
}

function StarField() {
  const ref = useRef<THREE.Points>(null!);

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 20;
      ref.current.rotation.y -= delta / 25;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={stars} stride={3} frustumCulled>
        <PointMaterial
          transparent
          color="#ffffff"
          size={0.005}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  );
}

export default function Cosmos() {
  return (
    <section className="relative h-[500px] w-full bg-[#050505] overflow-hidden border-y border-[var(--border-color)]">
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center pointer-events-none px-4">
        <h2 className="text-white font-[family-name:var(--font-cormorant)] text-5xl md:text-7xl italic">
          Beyond Borders
        </h2>
        <p className="text-blue-400 text-[10px] tracking-[5px] uppercase mt-4 font-bold">
          Global Shipping • Infinite Style
        </p>
      </div>

      <Canvas camera={{ position: [0, 0, 1] }}>
        <StarField />
      </Canvas>
      
      <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black pointer-events-none opacity-60"></div>
    </section>
  );
}