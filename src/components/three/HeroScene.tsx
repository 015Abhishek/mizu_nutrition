import { Float } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Group } from "three";

// Lightweight procedural "ingredients": no textures or model downloads.
function Rig({ children }: { children: ReactNode }) {
  const group = useRef<Group>(null);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useFrame(() => {
    const g = group.current;
    if (!g) return;
    g.rotation.y += (pointer.current.x * 0.18 - g.rotation.y) * 0.04;
    g.rotation.x += (pointer.current.y * 0.12 - g.rotation.x) * 0.04;
  });

  return <group ref={group}>{children}</group>;
}

function Citrus({ position, color, size = 0.55 }: { position: [number, number, number]; color: string; size?: number }) {
  return (
    <Float speed={1.2} rotationIntensity={0.6} floatIntensity={1.1}>
      <mesh position={position} scale={[1, 0.94, 1]}>
        <sphereGeometry args={[size, 40, 40]} />
        <meshStandardMaterial color={color} roughness={0.55} />
      </mesh>
    </Float>
  );
}

function Avocado({ position }: { position: [number, number, number] }) {
  return (
    <Float speed={1} rotationIntensity={0.8} floatIntensity={1}>
      <group position={position} rotation={[0.3, 0.4, -0.5]}>
        <mesh scale={[0.78, 1.15, 0.5]}>
          <sphereGeometry args={[0.6, 40, 40]} />
          <meshStandardMaterial color="#3f6b2a" roughness={0.7} />
        </mesh>
        <mesh position={[0, -0.02, 0.2]} scale={[0.66, 1, 0.3]}>
          <sphereGeometry args={[0.58, 40, 40]} />
          <meshStandardMaterial color="#d8e48a" roughness={0.8} />
        </mesh>
        <mesh position={[0, -0.2, 0.34]}>
          <sphereGeometry args={[0.2, 32, 32]} />
          <meshStandardMaterial color="#7a4a21" roughness={0.5} />
        </mesh>
      </group>
    </Float>
  );
}

function Leaf({ position, rotation, color = "#69c522" }: { position: [number, number, number]; rotation: [number, number, number]; color?: string }) {
  return (
    <Float speed={1.6} rotationIntensity={1.2} floatIntensity={1.4}>
      <mesh position={position} rotation={rotation} scale={[0.42, 0.9, 0.06]}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial color={color} roughness={0.6} />
      </mesh>
    </Float>
  );
}

export default function HeroScene() {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  // Pause rendering while the hero is off-screen.
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry?.isIntersecting ?? false));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} aria-hidden className="pointer-events-none absolute -inset-10">
      <Canvas
        dpr={[1, 1.5]}
        frameloop={visible ? "always" : "never"}
        camera={{ position: [0, 0, 8], fov: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      >
        <ambientLight intensity={1.6} />
        <directionalLight position={[4, 6, 6]} intensity={2.2} />
        <Rig>
          <Citrus position={[-2.5, 2.1, 0]} color="#f5a53b" />
          <Citrus position={[2.55, -2.2, 0.4]} color="#f5d66d" size={0.42} />
          <Avocado position={[2.5, 2.0, -0.3]} />
          <Leaf position={[-2.6, -1.9, 0.2]} rotation={[0.2, 0.3, 0.7]} />
          <Leaf position={[-2.1, -2.4, -0.4]} rotation={[0.1, -0.3, -0.4]} color="#a8bfa3" />
          <Leaf position={[1.5, 2.6, 0.3]} rotation={[0.4, 0.2, -0.9]} />
          <Citrus position={[-2.7, 0.2, -0.6]} color="#ef8979" size={0.22} />
        </Rig>
      </Canvas>
    </div>
  );
}
