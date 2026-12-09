"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Grid, Float } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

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

// Zorro low-poly hecho solo con geometrías de three: sólido oscuro + malla de alambre.
function Part({ g, mat, ...p }) {
  return (
    <group {...p}>
      <mesh>{g}<meshStandardMaterial color="#10121c" metalness={0.9} roughness={0.3} polygonOffset polygonOffsetFactor={1} /></mesh>
      <mesh material={mat}>{g}</mesh>
    </group>
  );
}

function Animal({ mat }) {
  const tail = useRef(), head = useRef();
  useFrame((s) => {
    const t = s.clock.elapsedTime;
    tail.current.rotation.z = 2.3 + Math.sin(t * 2) * 0.25;
    head.current.rotation.z = Math.sin(t * 0.9) * 0.06;
  });
  const legs = [[0.7, 0.22], [0.7, -0.22], [-0.7, 0.22], [-0.7, -0.22]];
  return (
    <group rotation={[0, -0.7, 0]} scale={0.95} position={[0, -0.2, 0]}>
      <Part mat={mat} g={<capsuleGeometry args={[0.36, 1.2, 4, 8]} />} rotation={[0, 0, Math.PI / 2]} />
      {legs.map(([x, z]) => <Part key={x + "" + z} mat={mat} g={<cylinderGeometry args={[0.08, 0.05, 0.75, 5]} />} position={[x, -0.55, z]} />)}
      <group ref={head} position={[1.2, 0.38, 0]}>
        <Part mat={mat} g={<icosahedronGeometry args={[0.34, 1]} />} scale={[1.1, 0.9, 0.9]} />
        <Part mat={mat} g={<coneGeometry args={[0.15, 0.5, 6]} />} rotation={[0, 0, -Math.PI / 2]} position={[0.45, -0.07, 0]} />
        <Part mat={mat} g={<coneGeometry args={[0.12, 0.38, 4]} />} position={[-0.05, 0.42, 0.17]} rotation={[0.2, 0, 0.1]} />
        <Part mat={mat} g={<coneGeometry args={[0.12, 0.38, 4]} />} position={[-0.05, 0.42, -0.17]} rotation={[-0.2, 0, 0.1]} />
      </group>
      <group ref={tail} position={[-1.1, 0.15, 0]} rotation={[0, 0, 2.3]}>
        <Part mat={mat} g={<capsuleGeometry args={[0.15, 0.7, 4, 6]} />} position={[0, 0.45, 0]} />
      </group>
    </group>
  );
}

function Core() {
  const g = useRef(), rings = useRef();
  const mat = useMemo(() => new THREE.MeshBasicMaterial({ wireframe: true, color: "#ff2e88", transparent: true, opacity: 0.6 }), []);
  const { viewport, size } = useThree();
  const col = useMemo(() => new THREE.Color(), []);
  useFrame((s, dt) => {
    const wide = size.width > 768, p = sceneState.p, k = 1 - Math.exp(-4 * dt);
    g.current.position.x += ((wide ? viewport.width * 0.2 : 0) - g.current.position.x) * k;
    g.current.position.y = wide ? p * 1.5 : 0;
    g.current.scale.setScalar(wide ? 1 - p * 0.35 : 0.72);
    g.current.rotation.y += ((s.pointer.x * 0.5 + p * Math.PI * 3) - g.current.rotation.y) * k;
    g.current.rotation.x += ((-s.pointer.y * 0.3) - g.current.rotation.x) * k;
    rings.current.children.forEach((r, i) => { r.rotation.x += dt * 0.1 * (i + 1); r.rotation.y += dt * 0.07 * (3 - i); });
    col.set(sceneState.accent);
    mat.color.lerp(col, k);
    rings.current.children.forEach((r) => r.material.color.lerp(col, k));
  });
  return (
    <group ref={g}>
      <Float speed={1.4} floatIntensity={0.6}>
        <Animal mat={mat} />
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
