"use client";

import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function seededRandom(seed: number) {
  const value = Math.sin(seed * 12.9898) * 43758.5453;
  return value - Math.floor(value);
}

function Particles({ count = 2000 }: { count?: number }) {
  const meshRef = useRef<THREE.Points>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const radius = 8 + seededRandom(i + 1) * 12;
      const theta = seededRandom(i + 2) * Math.PI * 2;
      const phi = Math.acos(2 * seededRandom(i + 3) - 1);

      pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = radius * Math.cos(phi);

      const t = seededRandom(i + 4);
      col[i * 3] = 0.4 + t * 0.3; // R
      col[i * 3 + 1] = 0.4 + t * 0.3; // G
      col[i * 3 + 2] = 0.8 + t * 0.2; // B
    }
    return [pos, col];
  }, [count]);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x += delta * 0.03;
    meshRef.current.rotation.y += delta * 0.05;

    // Subtle mouse parallax
    const targetX = mouseRef.current.x * 0.3;
    const targetY = mouseRef.current.y * 0.2;
    meshRef.current.rotation.x +=
      (targetY - meshRef.current.rotation.x) * 0.02;
    meshRef.current.rotation.y +=
      (targetX - meshRef.current.rotation.y) * 0.02;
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
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
          count={count}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

function FloatingOrbs() {
  const groupRef = useRef<THREE.Group>(null);
  const orbCount = 5;

  const orbs = useMemo(
    () =>
      Array.from({ length: orbCount }, (_, i) => ({
        position: [
          (seededRandom(i + 20) - 0.5) * 15,
          (seededRandom(i + 30) - 0.5) * 10,
          (seededRandom(i + 40) - 0.5) * 10 - 5,
        ] as [number, number, number],
        color: i % 2 === 0 ? "#6366f1" : "#06b6d4",
        size: 0.4 + seededRandom(i + 50) * 0.4,
        speed: 0.2 + seededRandom(i + 60) * 0.3,
        offset: seededRandom(i + 70) * Math.PI * 2,
      })),
    []
  );

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.02;
  });

  return (
    <group ref={groupRef}>
      {orbs.map((orb, i) => (
        <mesh key={i} position={orb.position}>
          <sphereGeometry args={[orb.size, 16, 16]} />
          <meshBasicMaterial
            color={orb.color}
            transparent
            opacity={0.15}
          />
        </mesh>
      ))}
    </group>
  );
}

export function ParticleBackground() {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 15], fov: 60 }}
        dpr={[1, 2]}
        gl={{
          antialias: false,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >
        <Particles count={2500} />
        <FloatingOrbs />
      </Canvas>
    </div>
  );
}
