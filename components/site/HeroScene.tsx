"use client";

import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { DoubleSide, MathUtils, Mesh, MeshBasicMaterial, PlaneGeometry, PMREMGenerator, Scene, type Group } from "three";
import { Font, type FontData } from "three/examples/jsm/loaders/FontLoader.js";
import { TextGeometry } from "three/examples/jsm/geometries/TextGeometry.js";
import fontData from "./archivo-black-subset.json";
import SceneCanvas from "./SceneCanvas";

const WORD = "HARSH";
const NAV_PX = 92;

const { damp, clamp } = MathUtils;
const easeOutBack = (t: number) => 1 + 2.2 * Math.pow(t - 1, 3) + 1.2 * Math.pow(t - 1, 2);

interface LettersProps {
  running: boolean;
  still: boolean;
  /** Phones: plain lights instead of reflections, which are slow to prepare. */
  lite: boolean;
}

function Letters({ running, still, lite }: LettersProps) {
  const refs = useRef<(Group | null)[]>([]);
  const spin = useRef<number[]>(WORD.split("").map(() => 0));
  const age = useRef(still ? 10 : 0);
  const clock = useRef(0);
  const scroll = useRef(0);
  const { size, viewport } = useThree();

  // Reading scroll position or window size inside useFrame would force a layout pass every frame.
  useEffect(() => {
    const update = () => {
      scroll.current = clamp(window.scrollY / window.innerHeight, 0, 1);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const { letters, total, height } = useMemo(() => {
    const font = new Font(fontData as unknown as FontData);
    const glyphs = fontData.glyphs as Record<string, { ha: number }>;
    const placed = WORD.split("").reduce<{ x: number; geometry: TextGeometry }[]>((all, char, i) => {
      const width = glyphs[char].ha / 1000;
      const previous = i ? all[i - 1].x + glyphs[WORD[i - 1]].ha / 2000 : 0;
      const geometry = new TextGeometry(char, {
        font,
        size: 1,
        depth: 0.2,
        curveSegments: 10,
        bevelEnabled: true,
        bevelThickness: 0.025,
        bevelSize: 0.014,
        bevelSegments: 4,
      });
      geometry.center();
      return [...all, { x: previous + width / 2, geometry }];
    }, []);
    return { letters: placed, total: WORD.split("").reduce((w, c) => w + glyphs[c].ha / 1000, 0), height: 0.688 };
  }, []);

  const unit = viewport.height / size.height; // world units per CSS pixel at z = 0
  const narrow = size.width < 720;
  const scale = (viewport.width * (narrow ? 0.94 : 0.91)) / total;
  const stretch = narrow ? 1.75 : 1.38;
  const y = viewport.height / 2 - NAV_PX * unit - (height * scale * stretch) / 2;

  useFrame(({ pointer }, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    age.current += delta;
    if (running) clock.current += delta;
    const scrolled = scroll.current;
    const pointerX = (pointer.x * viewport.width) / 2 / scale;

    letters.forEach(({ x }, i) => {
      const letter = refs.current[i];
      if (!letter) return;
      const enter = clamp((age.current - 0.15 - i * 0.13) / 0.9, 0, 1);
      const arrive = easeOutBack(enter);
      const dx = x - total / 2 - pointerX;
      const near = still ? 0 : Math.exp(-dx * dx * 2.2);
      const wave = Math.sin(clock.current * 0.9 + i * 0.8);

      spin.current[i] = damp(spin.current[i], 0, 1.8, delta);
      const ry = -0.12 + wave * 0.09 + clamp(dx, -1, 1) * near * 0.9 + (1 - arrive) * 2.4 + spin.current[i];
      const rx = -pointer.y * near * 0.35 + scrolled * (0.9 + i * 0.16);
      letter.rotation.y = damp(letter.rotation.y, ry, 9, delta);
      letter.rotation.x = damp(letter.rotation.x, rx, 9, delta);
      letter.position.z = damp(letter.position.z, near * 0.25 - scrolled * 1.4, 7, delta);
      letter.position.y = (1 - arrive) * 1.6;
      letter.scale.setScalar(Math.max(enter ? arrive : 0, 0.0001));
    });
  });

  return (
    <group position={[(-total / 2) * scale, y, 0]} scale={[scale, scale * stretch, scale]}>
      {letters.map(({ x, geometry }, i) => (
        <group key={i} position={[x, 0, 0]}>
          <group
            ref={(node) => {
              refs.current[i] = node;
            }}
            scale={still ? 1 : 0.0001}
          >
            <mesh
              geometry={geometry}
              onClick={() => {
                if (!still) spin.current[i] += Math.PI * 2;
              }}
            >
              {lite ? (
                <meshStandardMaterial color="#FFB800" roughness={0.4} metalness={0.05} />
              ) : (
                <meshPhysicalMaterial color="#FFB800" roughness={0.32} metalness={0.05} clearcoat={0.6} clearcoatRoughness={0.2} envMapIntensity={0.45} />
              )}
            </mesh>
          </group>
        </group>
      ))}
    </group>
  );
}

// Soft boxes that give the letters their highlights.
const SOFT_BOXES = [
  { color: "#ffffff", intensity: 3, position: [0, 5, 3], size: [12, 2] },
  { color: "#ffffff", intensity: 2, position: [-6, 1, 4], size: [6, 1.2] },
  { color: "#ffd98a", intensity: 1.4, position: [6, 0, 4], size: [8, 1] },
] as const;

function StudioReflections() {
  const gl = useThree((state) => state.gl);
  const texture = useMemo(() => {
    const studio = new Scene();
    const plane = new PlaneGeometry();
    const materials = SOFT_BOXES.map(({ color, intensity, position, size }) => {
      const material = new MeshBasicMaterial({ color, side: DoubleSide, toneMapped: false });
      material.color.multiplyScalar(intensity);
      const box = new Mesh(plane, material);
      box.position.set(position[0], position[1], position[2]);
      box.scale.set(size[0], size[1], 1);
      box.lookAt(0, 0, 0);
      studio.add(box);
      return material;
    });
    const generator = new PMREMGenerator(gl);
    const { texture: reflections } = generator.fromScene(studio, 0, 0.1, 100, { size: 128 });
    generator.dispose();
    plane.dispose();
    materials.forEach((material) => material.dispose());
    return reflections;
  }, [gl]);
  return <primitive object={texture} attach="environment" />;
}

interface HeroSceneProps extends Omit<LettersProps, "lite"> {
  active: boolean;
  eventSource: RefObject<HTMLElement | null>;
  onReady: () => void;
}

export default function HeroScene({ active, eventSource, onReady, ...letters }: HeroSceneProps) {
  const [lite] = useState(() => window.innerWidth < 720);
  const [source] = useState(() => eventSource as RefObject<HTMLElement>);
  return (
    <SceneCanvas active={active} camera={{ position: [0, 0, 9], fov: 32 }} eventSource={source} onReady={onReady}>
      <ambientLight intensity={lite ? 1.15 : 0.75} />
      <directionalLight position={[-4, 6, 7]} intensity={1.7} />
      <directionalLight position={[6, -3, 3]} intensity={0.5} color="#ff8a00" />
      <Letters {...letters} lite={lite} />
      {!lite && <StudioReflections />}
    </SceneCanvas>
  );
}
