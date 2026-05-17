"use client";

import { Suspense, useMemo, useState } from "react";
import { Canvas } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  OrbitControls,
  PresentationControls,
} from "@react-three/drei";
import { Check, Palette } from "lucide-react";

type PartKey = "keycap" | "plate" | "stick";

const COLORS: { name: string; hex: string }[] = [
  { name: "Pure White", hex: "#f5f5f5" },
  { name: "Stealth Black", hex: "#16181d" },
  { name: "Mint", hex: "#34d4c0" },
  { name: "Sky", hex: "#60c6ff" },
  { name: "Coral", hex: "#ff7a7a" },
  { name: "Lemon", hex: "#ffd166" },
  { name: "Lavender", hex: "#b19cff" },
];

const PARTS: { key: PartKey; label: string; sub: string }[] = [
  { key: "keycap", label: "キートップ", sub: "Keycaps" },
  { key: "plate", label: "ボトムプレート", sub: "Bottom plate" },
  { key: "stick", label: "アナログスティックカバー", sub: "Stick cap" },
];

export function Customizer3D() {
  const [colors, setColors] = useState<Record<PartKey, string>>({
    keycap: "#f5f5f5",
    plate: "#34d4c0",
    stick: "#16181d",
  });
  const [active, setActive] = useState<PartKey>("keycap");

  return (
    <section
      id="customizer"
      className="relative py-24 md:py-32 border-t border-border bg-gradient-to-b from-white to-surface-muted"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-3 py-1 text-xs text-muted">
            <Palette className="h-3.5 w-3.5 text-accent" />
            <span>3D Color Customizer</span>
          </div>
          <h2 className="mt-5 text-3xl md:text-5xl font-semibold tracking-tight">
            あなただけの一台を、
            <br />
            ブラウザの中で。
          </h2>
          <p className="mt-5 text-muted leading-relaxed">
            3Dプリントパーツ（PETG）のフィラメントカラーを組み合わせることで、
            あなただけのオリジナルデザインを生み出せます。
          </p>
        </div>

        <div className="mt-12 grid lg:grid-cols-5 gap-6">
          {/* Canvas */}
          <div className="lg:col-span-3 relative rounded-3xl border border-border bg-white overflow-hidden shadow-[0_30px_80px_-30px_rgba(15,23,42,0.18)]">
            <div className="absolute top-4 left-4 z-10 inline-flex items-center gap-2 rounded-full bg-white/70 backdrop-blur border border-border px-3 py-1 text-xs text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
              <span>ドラッグで回転</span>
            </div>
            <div className="h-[420px] md:h-[520px] w-full">
              <Canvas
                shadows
                dpr={[1, 2]}
                camera={{ position: [3.5, 3.4, 5.5], fov: 35 }}
              >
                <color attach="background" args={["#ffffff"]} />
                <ambientLight intensity={0.6} />
                <directionalLight
                  position={[5, 8, 5]}
                  intensity={1.2}
                  castShadow
                  shadow-mapSize-width={1024}
                  shadow-mapSize-height={1024}
                />
                <directionalLight position={[-6, 4, -3]} intensity={0.4} />
                <Suspense fallback={null}>
                  <PresentationControls
                    global
                    rotation={[0.15, -0.4, 0]}
                    polar={[-0.2, 0.4]}
                    azimuth={[-0.8, 0.8]}
                    snap
                    speed={1.2}
                    damping={0.18}
                  >
                    <ZureKeyboard colors={colors} />
                  </PresentationControls>
                  <ContactShadows
                    position={[0, -0.51, 0]}
                    opacity={0.45}
                    scale={12}
                    blur={2.6}
                    far={3}
                  />
                  <Environment preset="city" />
                </Suspense>
                <OrbitControls
                  enablePan={false}
                  enableZoom={false}
                  minPolarAngle={Math.PI / 3.5}
                  maxPolarAngle={Math.PI / 2.1}
                  enableRotate={false}
                />
              </Canvas>
            </div>
          </div>

          {/* Controls */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {PARTS.map((part) => {
              const isActive = active === part.key;
              return (
                <div
                  key={part.key}
                  className={`rounded-2xl border bg-white p-5 transition ${
                    isActive
                      ? "border-foreground/20 shadow-[0_20px_50px_-20px_rgba(15,23,42,0.18)]"
                      : "border-border"
                  }`}
                >
                  <button
                    onClick={() => setActive(part.key)}
                    className="w-full flex items-center justify-between text-left"
                  >
                    <div>
                      <div className="text-sm font-semibold">{part.label}</div>
                      <div className="text-xs text-muted font-mono mt-0.5">
                        {part.sub}
                      </div>
                    </div>
                    <div
                      className="h-7 w-7 rounded-full border border-border shadow-inner"
                      style={{ background: colors[part.key] }}
                    />
                  </button>

                  {isActive && (
                    <div className="mt-4 grid grid-cols-7 gap-2">
                      {COLORS.map((c) => {
                        const selected = colors[part.key] === c.hex;
                        return (
                          <button
                            key={c.hex}
                            title={c.name}
                            onClick={() =>
                              setColors((s) => ({ ...s, [part.key]: c.hex }))
                            }
                            className={`relative aspect-square rounded-full border transition ${
                              selected
                                ? "border-foreground scale-110"
                                : "border-border hover:scale-105"
                            }`}
                            style={{ background: c.hex }}
                          >
                            {selected && (
                              <span className="absolute inset-0 flex items-center justify-center">
                                <Check
                                  className="h-3.5 w-3.5"
                                  style={{
                                    color: isLight(c.hex) ? "#0b1220" : "#fff",
                                  }}
                                />
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="mt-2 rounded-2xl bg-foreground text-white p-5">
              <div className="text-xs text-white/60 font-mono">
                CURRENT BUILD
              </div>
              <div className="mt-2 flex items-center gap-3">
                {(["keycap", "plate", "stick"] as PartKey[]).map((k) => (
                  <div key={k} className="flex items-center gap-2">
                    <div
                      className="h-4 w-4 rounded-full border border-white/30"
                      style={{ background: colors[k] }}
                    />
                    <span className="text-xs text-white/80">
                      {PARTS.find((p) => p.key === k)?.sub}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function isLight(hex: string) {
  const c = hex.replace("#", "");
  const r = parseInt(c.substring(0, 2), 16);
  const g = parseInt(c.substring(2, 4), 16);
  const b = parseInt(c.substring(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.6;
}

function ZureKeyboard({ colors }: { colors: Record<PartKey, string> }) {
  // Keyboard layout: left analog stick + right 3x5 key grid + thumb row
  const cols = 5;
  const rows = 3;
  const keySize = 0.42;
  const keyGap = 0.06;
  const step = keySize + keyGap;

  const keys = useMemo(() => {
    const items: { x: number; z: number }[] = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        items.push({
          x: c * step - ((cols - 1) * step) / 2,
          z: r * step - ((rows - 1) * step) / 2,
        });
      }
    }
    return items;
  }, []);

  const thumbKeys = useMemo(() => {
    const items: { x: number; z: number }[] = [];
    const n = 3;
    for (let c = 0; c < n; c++) {
      items.push({
        x: c * step - ((n - 1) * step) / 2 + 0.2,
        z: rows * step - ((rows - 1) * step) / 2 + 0.05,
      });
    }
    return items;
  }, []);

  return (
    <group position={[0, 0, 0]}>
      {/* Bottom plate */}
      <mesh position={[0, -0.18, 0]} castShadow receiveShadow>
        <boxGeometry args={[5.4, 0.22, 2.4]} />
        <meshStandardMaterial
          color={colors.plate}
          roughness={0.55}
          metalness={0.05}
        />
      </mesh>

      {/* Top deck (subtle, same color as plate, slightly inset) */}
      <mesh position={[0, -0.04, 0]} castShadow receiveShadow>
        <boxGeometry args={[5.2, 0.06, 2.25]} />
        <meshStandardMaterial
          color={colors.plate}
          roughness={0.6}
          metalness={0.05}
        />
      </mesh>

      {/* Left side: analog stick housing */}
      <group position={[-1.65, 0.05, 0]}>
        {/* recessed base */}
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[0.7, 0.7, 0.12, 48]} />
          <meshStandardMaterial color={"#0b1220"} roughness={0.5} />
        </mesh>
        {/* stick base ring */}
        <mesh position={[0, 0.08, 0]} castShadow>
          <cylinderGeometry args={[0.42, 0.5, 0.1, 48]} />
          <meshStandardMaterial color={"#1c2638"} roughness={0.5} />
        </mesh>
        {/* stick shaft */}
        <mesh position={[0, 0.22, 0]} castShadow>
          <cylinderGeometry args={[0.08, 0.1, 0.22, 24]} />
          <meshStandardMaterial color={"#2a3243"} roughness={0.4} />
        </mesh>
        {/* stick cap (customizable) */}
        <mesh position={[0, 0.4, 0]} castShadow>
          <sphereGeometry args={[0.27, 32, 32]} />
          <meshStandardMaterial
            color={colors.stick}
            roughness={0.45}
            metalness={0.08}
          />
        </mesh>
        {/* concave top indicator */}
        <mesh position={[0, 0.5, 0]} castShadow>
          <cylinderGeometry args={[0.18, 0.22, 0.05, 32]} />
          <meshStandardMaterial
            color={colors.stick}
            roughness={0.6}
            metalness={0.05}
          />
        </mesh>
      </group>

      {/* Right side: key grid */}
      <group position={[1.1, 0.1, 0]}>
        {keys.map((k, i) => (
          <Keycap key={`k-${i}`} position={[k.x, 0, k.z]} color={colors.keycap} />
        ))}
        {thumbKeys.map((k, i) => (
          <Keycap
            key={`t-${i}`}
            position={[k.x, 0, k.z + 0.05]}
            color={colors.keycap}
            width={keySize}
            depth={keySize * 0.85}
          />
        ))}

        {/* accent key (pinky home position) */}
        <Keycap
          position={[keys[Math.floor((rows * cols) / 2) + 2].x, 0, keys[Math.floor((rows * cols) / 2) + 2].z]}
          color={"#34d4c0"}
        />
      </group>

      {/* small indicator LED */}
      <mesh position={[2.45, 0.02, -1.0]}>
        <sphereGeometry args={[0.04, 16, 16]} />
        <meshStandardMaterial
          color={"#34d4c0"}
          emissive={"#34d4c0"}
          emissiveIntensity={1.5}
        />
      </mesh>

      {/* logo dot */}
      <mesh position={[0, 0.01, 0.95]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.04, 0.06, 32]} />
        <meshStandardMaterial color={"#0b1220"} />
      </mesh>
    </group>
  );
}

function Keycap({
  position,
  color,
  width = 0.42,
  depth = 0.42,
}: {
  position: [number, number, number];
  color: string;
  width?: number;
  depth?: number;
}) {
  return (
    <group position={position}>
      {/* keycap base (slightly larger) */}
      <mesh position={[0, 0.07, 0]} castShadow receiveShadow>
        <boxGeometry args={[width, 0.14, depth]} />
        <meshStandardMaterial color={color} roughness={0.55} metalness={0.04} />
      </mesh>
      {/* keycap top (smaller inset for that sculpted look) */}
      <mesh position={[0, 0.16, 0]} castShadow>
        <boxGeometry args={[width * 0.78, 0.04, depth * 0.78]} />
        <meshStandardMaterial color={color} roughness={0.5} metalness={0.05} />
      </mesh>
    </group>
  );
}
