"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Grid, MeshDistortMaterial, Float } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

// Estado compartido entre la UI (scroll, hover) y la escena 3D.
export const sceneState = { p: 0, accent: "#ff2e88" };

function Dust() {
  const ref = useRef();
  const pos = useMemo(() => {
    const a = new Float32Array(2400 * 3);
    for (let i = 0; i < 2400; i++) {
      const r = 4 + Math.random() * 10, t = Math.random() * 6.283, u = Math.acos(2 * Math.random() - 1);
      a.set([r * Math.sin(u) * Math.cos(t), r * Math.sin(u) * Math.sin(t) * 0.6, r * Math.cos(u)], i * 3);
    }
    return a;
  }, []);
  useFrame((_, dt) => {
    ref.current.rotation.y += dt * 0.015;
    ref.current.position.y = sceneState.p * 3;
  });
  return (
    <points ref={ref}>
      <bufferGeometry><bufferAttribute attach="attributes-position" args={[pos, 3]} /></bufferGeometry>
      <pointsMaterial size={0.018} color="#9fb4d6" transparent opacity={0.7} sizeAttenuation depthWrite={false} />
    </points>
  );
}

function Core() {
  const g = useRef(), wire = useRef(), rings = useRef();
  const { viewport } = useThree();
  const col = useMemo(() => new THREE.Color(), []);
  useFrame((s, dt) => {
    const wide = viewport.width > 7, p = sceneState.p, k = 1 - Math.exp(-4 * dt);
    g.current.position.x += ((wide ? viewport.width * 0.2 : 0) - g.current.position.x) * k;
    // En móvil el núcleo se hace más pequeño y sube a la parte alta, sobre el texto.
    g.current.position.y = (wide ? 0 : viewport.height * 0.25) + p * 1.5;
    g.current.scale.setScalar((1 - p * 0.35) * (wide ? 1 : 0.42));
    g.current.rotation.y += ((s.pointer.x * 0.5 + p * Math.PI * 3) - g.current.rotation.y) * k;
    g.current.rotation.x += ((-s.pointer.y * 0.3) - g.current.rotation.x) * k;
    wire.current.rotation.y += dt * 0.12;
    rings.current.children.forEach((r, i) => { r.rotation.x += dt * 0.1 * (i + 1); r.rotation.y += dt * 0.07 * (3 - i); });
    col.set(sceneState.accent);
    wire.current.material.color.lerp(col, k);
    rings.current.children.forEach((r) => r.material.color.lerp(col, k));
  });
  return (
    <group ref={g}>
      <Float speed={1.4} floatIntensity={0.6}>
        <mesh>
          <icosahedronGeometry args={[1.25, 12]} />
          <MeshDistortMaterial color="#10121c" roughness={0.25} metalness={0.9} distort={0.35} speed={1.6} />
        </mesh>
        <mesh ref={wire}>
          <icosahedronGeometry args={[1.55, 2]} />
          <meshBasicMaterial wireframe color="#ff2e88" transparent opacity={0.55} />
        </mesh>
        <group ref={rings}>
          {[2.1, 2.5, 2.9].map((r) => (
            <mesh key={r}>
              <torusGeometry args={[r, 0.006, 8, 160]} />
              <meshBasicMaterial color="#ff2e88" transparent opacity={0.8} />
            </mesh>
          ))}
        </group>
      </Float>
    </group>
  );
}

export default function Scene() {
  return (
    <Canvas
      className="!fixed inset-0"
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.4, 7.5], fov: 45 }}
      eventSource={typeof document !== "undefined" ? document.body : undefined}
      eventPrefix="client"
      aria-hidden
    >
      <ambientLight intensity={0.35} />
      <pointLight position={[4, 3, 4]} intensity={90} color="#2ee6ff" />
      <pointLight position={[-4, -2, 3]} intensity={90} color="#ff2e88" />
      <Core />
      <Dust />
      <Grid position={[0, -2.8, 0]} args={[40, 40]} cellSize={0.6} cellThickness={0.6} cellColor="#3a1a35" sectionSize={3} sectionThickness={1} sectionColor="#ff2e88" fadeDistance={24} fadeStrength={1.6} infiniteGrid />
    </Canvas>
  );
}
