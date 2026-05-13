import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function seededRandom(seed: number) {
  const value = Math.sin(seed * 12.9898) * 43758.5453;
  return value - Math.floor(value);
}

function Particles() {
  const points = useRef<THREE.Points>(null);
  const count = 6000;
  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const radius = 8 + seededRandom(i + 1) * 14;
      const theta = seededRandom(i + 2) * Math.PI * 2;
      const phi = Math.acos(2 * seededRandom(i + 3) - 1);
      pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = radius * Math.cos(phi);
      const tint = seededRandom(i + 4);
      col[i * 3] = 0.38 + tint * 0.25;
      col[i * 3 + 1] = 0.35 + tint * 0.45;
      col[i * 3 + 2] = 0.7 + tint * 0.25;
    }
    return [pos, col];
  }, []);

  useFrame((state, delta) => {
    if (!points.current) return;
    points.current.rotation.x += delta * 0.018;
    points.current.rotation.y += delta * 0.028;
    points.current.position.x = state.pointer.x * 0.35;
    points.current.position.y = state.pointer.y * 0.2;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        vertexColors
        transparent
        opacity={0.85}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

export function ParticleBackground() {
  return (
    <div className="particle-layer" aria-hidden="true">
      <Canvas camera={{ position: [0, 0, 16], fov: 60 }} dpr={[1, 1.5]}>
        <Particles />
      </Canvas>
    </div>
  );
}
