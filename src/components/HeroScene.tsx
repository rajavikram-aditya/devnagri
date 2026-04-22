"use client";

/* ============================================================
   HeroScene — Three.js golden dust particle system
   Rendered inside a React Three Fiber Canvas.
   Dynamically imported by Hero.tsx with ssr: false.
   ============================================================ */

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function GoldenParticles() {
  const meshRef = useRef<THREE.Points>(null!);
  const count = 600;

  /* Generate random particle positions in a wide field */
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;       // x
      pos[i * 3 + 1] = (Math.random() - 0.5) * 14;   // y
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10;   // z
    }
    return pos;
  }, []);

  /* Slowly drift particles upward, wrap around */
  useFrame((_, delta) => {
    if (!meshRef.current) return;
    const arr = meshRef.current.geometry.attributes.position
      .array as Float32Array;
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 1] += delta * 0.15; // drift up
      if (arr[i * 3 + 1] > 7) arr[i * 3 + 1] = -7; // wrap
    }
    meshRef.current.geometry.attributes.position.needsUpdate = true;
    meshRef.current.rotation.y += delta * 0.02;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color="#ffb347"
        transparent
        opacity={0.7}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 60 }}
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
      }}
      gl={{ alpha: true, antialias: false }}
      dpr={[1, 1.5]}
    >
      <GoldenParticles />
    </Canvas>
  );
}
