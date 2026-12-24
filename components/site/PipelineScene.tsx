"use client";

import { useLayoutEffect, useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { Color, Euler, MathUtils, Object3D, Quaternion, Vector3, type Group, type InstancedMesh, type MeshStandardMaterial } from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import SceneCanvas from "./SceneCanvas";

// Eight resumes move through the six HireLoop stages. Every object has one pose
// per stage and scroll position blends between neighbouring poses.

const { clamp, lerp, smoothstep, damp } = MathUtils;

const SHEETS = 8;
const LINES = 10;
const CRITERIA = 4;
const LAST_STAGE = 5;

// Final position of each resume; -1 means the critic sent it to a person.
const RANK = [3, 0, 5, 1, -1, 2, -1, 4];
const FLAGGED = RANK.map((rank) => rank < 0);
const PASSED = RANK.map((_, i) => i).filter((i) => !FLAGGED[i]);
const SCORES = RANK.map((rank, i) =>
  Array.from({ length: CRITERIA }, (_, c) =>
    rank < 0 ? 0.25 + ((i + c) % 3) * 0.16 : clamp(1.05 - rank * 0.11 + Math.sin(i * 3 + c * 2) * 0.12, 0.2, 1.2),
  ),
);

const PAPER = new Color("#F4F4F2");
const FLAG = new Color("#FF5A45");
const INK = new Color("#55555a");
const BLACK = new Color("#0b0b0c");
const TAXI = new Color("#FFB800");

type Pose = [x: number, y: number, z: number, rx: number, ry: number, rz: number, scale: number];

const lane = (i: number) => (i - (SHEETS - 1) / 2) * 0.92;

function sheetPose(stage: number, i: number): Pose {
  const queue = PASSED.indexOf(i);
  switch (stage) {
    case 0:
      return [((i % 4) - 1.5) * 1.62, i < 4 ? 1.1 : -1.15, Math.sin(i * 2.1) * 0.7, Math.sin(i) * 0.12, Math.cos(i * 1.7) * 0.35, Math.sin(i * 1.3) * 0.12, 1];
    case 1:
      return [lane(i) * 0.8, 2.35, -1.5, -0.25, 0, 0, 0.42];
    case 2:
      return [lane(i), 0.75, 0, 0, 0.18, 0, 0.58];
    case 3:
      return FLAGGED[i] ? [lane(i), 0.35, 1.5, -0.25, -0.25, 0.14, 0.62] : [lane(i), 0.95, -0.3, 0, 0.18, 0, 0.56];
    case 4:
      return FLAGGED[i]
        ? [3.3, -1.5 + (i > 4 ? 0.12 : 0), 0.4, -1.25, 0, i * 0.15, 0.6]
        : [-0.1 + queue * 0.5, -0.25 + queue * 0.16, 0.1 - queue * 1.0, 0, 0.32, 0, 0.95];
    default:
      return FLAGGED[i]
        ? [3.5, -1.75 + (i > 4 ? 0.1 : 0), 0.4, -1.35, 0, i * 0.15, 0.5]
        : [(RANK[i] - 2.5) * 1.12, 1.0 - RANK[i] * 0.36, 0, 0, 0.16, 0, 0.66 - RANK[i] * 0.02];
  }
}

const SHEET_POSES = Array.from({ length: LAST_STAGE + 1 }, (_, s) => Array.from({ length: SHEETS }, (_, i) => sheetPose(s, i)));

/** Weight of a stage: 1 while it is showing, easing to 0 on either side. */
const presence = (t: number, stage: number) => smoothstep(1 - Math.abs(t - stage), 0.3, 0.8);

// Reused every frame to avoid allocating while animating.
const dummy = new Object3D();
const color = new Color();
const from = new Quaternion();
const to = new Quaternion();
const euler = new Euler();
const point = new Vector3();

function Pipeline({ track }: { track: RefObject<HTMLElement | null> }) {
  const world = useRef<Group>(null);
  const sheets = useRef<(Group | null)[]>([]);
  const papers = useRef<(MeshStandardMaterial | null)[]>([]);
  const lines = useRef<InstancedMesh>(null);
  const bars = useRef<InstancedMesh>(null);
  const plinths = useRef<(Group | null)[]>([]);
  const gate = useRef<Group>(null);
  const arm = useRef<Group>(null);
  const scanner = useRef<Group>(null);
  const stage = useRef(0);
  const paper = useMemo(() => new RoundedBoxGeometry(1.32, 1.84, 0.04, 2, 0.018), []);

  // Where each text chunk floats while it is being searched: two clouds, one per search method.
  const cloud = useMemo(
    () =>
      Array.from({ length: SHEETS * LINES }, (_, n) => {
        const side = n % 2 ? 1 : -1;
        const angle = n * 2.399;
        const radius = 1.25 * Math.sqrt(((n * 7) % 40) / 40);
        return new Vector3(side * 1.75 + Math.cos(angle) * radius, -0.45 + Math.sin(angle) * radius, Math.sin(n * 1.7) * 0.9);
      }),
    [],
  );

  useLayoutEffect(() => {
    // Create the per-instance colour buffers before the first draw.
    lines.current?.setColorAt(0, INK);
    bars.current?.setColorAt(0, TAXI);
  }, []);

  useFrame(({ size, pointer }, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const rect = track.current?.getBoundingClientRect();
    if (!rect || !world.current || !lines.current || !bars.current) return;

    const progress = clamp(-rect.top / Math.max(rect.height - window.innerHeight, 1), 0, 1);
    stage.current = damp(stage.current, progress * LAST_STAGE, 8, delta);
    const s = stage.current;

    const narrow = size.width < 900;
    const fit = narrow ? Math.min(size.width / 960, 0.72) : Math.min(size.width / 1640, 1);
    world.current.scale.setScalar(fit);
    world.current.position.set(narrow ? 0 : 1.75, narrow ? 1.25 : 0, 0);
    world.current.rotation.y = damp(world.current.rotation.y, pointer.x * 0.12 - 0.1, 4, delta);
    world.current.rotation.x = damp(world.current.rotation.x, 0.06 - pointer.y * 0.06, 4, delta);

    const searching = presence(s, 1);
    const critique = smoothstep(s, 2.5, 3);

    for (let i = 0; i < SHEETS; i++) {
      const sheet = sheets.current[i];
      if (!sheet) continue;
      const base = Math.min(Math.floor(s), LAST_STAGE - 1);
      const offset = (i / SHEETS) * 0.22;
      const k = smoothstep(s - base, 0.25 + offset, 0.68 + offset);
      const a = SHEET_POSES[base][i];
      const b = SHEET_POSES[base + 1][i];
      const hop = Math.sin(k * Math.PI) * 0.35;
      sheet.position.set(lerp(a[0], b[0], k), lerp(a[1], b[1], k) + hop, lerp(a[2], b[2], k) + hop);
      from.setFromEuler(euler.set(a[3], a[4], a[5]));
      to.setFromEuler(euler.set(b[3], b[4], b[5]));
      sheet.quaternion.slerpQuaternions(from, to, k);
      sheet.scale.setScalar(lerp(a[6], b[6], k));
      papers.current[i]?.color.copy(PAPER).lerp(FLAG, FLAGGED[i] ? critique : 0);

      for (let l = 0; l < LINES; l++) {
        const n = i * LINES + l;
        const secret = l < 2;
        const redact = secret ? smoothstep(s, 0.02 + i * 0.03, 0.14 + i * 0.03) : 0;
        const evidence = (n * 7) % 10 < 3 && !secret;
        const width = [0.62, 0.8, 1, 0.9, 1, 0.7, 1, 0.94, 1, 0.55][l];
        point.set((width - 1) * 0.5, 0.68 - l * 0.15, 0.035).multiplyScalar(sheet.scale.x).applyQuaternion(sheet.quaternion).add(sheet.position);
        const away = secret ? 0 : clamp(searching * 1.25 - ((n * 13) % 10) * 0.025, 0, 1);
        dummy.position.copy(point).lerp(cloud[n], away);
        if (evidence) dummy.position.z += away * 1.1;
        dummy.quaternion.copy(sheet.quaternion);
        const lineScale = lerp(sheet.scale.x, 0.5, away);
        dummy.scale.set(width * lineScale * (secret ? 1 + redact * 0.12 : 1), lineScale * (1 + redact * 1.1) * (1 + away * 0.8), 1 + away * 3);
        dummy.updateMatrix();
        lines.current.setMatrixAt(n, dummy.matrix);
        color.copy(INK).lerp(BLACK, redact);
        if (evidence) color.lerp(TAXI, smoothstep(s, 0.75, 1));
        else color.lerp(PAPER, away * 0.55);
        lines.current.setColorAt(n, color);
      }

      const scored = smoothstep(s, 1.55 + offset, 1.95 + offset) * (1 - smoothstep(s, 3.3, 3.65));
      for (let c = 0; c < CRITERIA; c++) {
        const height = Math.max(SCORES[i][c] * 1.35 * scored * (FLAGGED[i] ? 1 - critique * 0.45 : 1), 0.0001);
        dummy.position.set(lane(i) + (c - 1.5) * 0.17, -1.95 + height / 2, 0);
        dummy.quaternion.identity();
        dummy.scale.set(scored > 0.01 ? 1 : 0.0001, height, 1);
        dummy.updateMatrix();
        bars.current.setMatrixAt(i * CRITERIA + c, dummy.matrix);
        bars.current.setColorAt(i * CRITERIA + c, color.copy(TAXI).lerp(FLAG, FLAGGED[i] ? critique : 0));
      }
    }
    lines.current.instanceMatrix.needsUpdate = true;
    bars.current.instanceMatrix.needsUpdate = true;
    if (lines.current.instanceColor) lines.current.instanceColor.needsUpdate = true;
    if (bars.current.instanceColor) bars.current.instanceColor.needsUpdate = true;

    plinths.current.forEach((plinth, rank) => {
      if (!plinth) return;
      const grow = smoothstep(s, 4.4 + rank * 0.05, 4.8 + rank * 0.03);
      plinth.scale.set(1, Math.max(grow, 0.0001), 1);
      plinth.visible = grow > 0.001;
    });

    if (gate.current && arm.current) {
      const shown = presence(s, 4);
      gate.current.visible = shown > 0.01;
      gate.current.position.y = (1 - shown) * -3;
      gate.current.scale.setScalar(Math.max(shown, 0.0001));
      arm.current.rotation.z = smoothstep(s, 4.02, 4.3) * 1.25;
    }
    if (scanner.current) {
      const shown = presence(s, 3);
      scanner.current.visible = shown > 0.01;
      scanner.current.scale.setScalar(Math.max(shown, 0.0001));
      scanner.current.position.x = lerp(-4.2, 4.2, smoothstep(s, 2.55, 3.4));
    }
  });

  return (
    <group ref={world}>
      {RANK.map((_, i) => (
        <group
          key={i}
          ref={(node) => {
            sheets.current[i] = node;
          }}
        >
          <mesh geometry={paper}>
            <meshStandardMaterial
              ref={(node) => {
                papers.current[i] = node;
              }}
              roughness={0.75}
            />
          </mesh>
        </group>
      ))}

      <instancedMesh ref={lines} args={[undefined, undefined, SHEETS * LINES]} frustumCulled={false}>
        <boxGeometry args={[1, 0.065, 0.03]} />
        <meshStandardMaterial roughness={0.6} />
      </instancedMesh>

      <instancedMesh ref={bars} args={[undefined, undefined, SHEETS * CRITERIA]} frustumCulled={false}>
        <boxGeometry args={[0.12, 1, 0.12]} />
        <meshStandardMaterial roughness={0.4} />
      </instancedMesh>

      {PASSED.map((_, rank) => {
        const height = 2.05 - rank * 0.36 + 0.28;
        return (
          <group
            key={rank}
            position={[(rank - 2.5) * 1.12, -2.3, 0]}
            ref={(node) => {
              plinths.current[rank] = node;
            }}
          >
            <mesh position={[0, height / 2, 0]}>
              <boxGeometry args={[0.98, height, 0.9]} />
              <meshStandardMaterial color={rank < 3 ? "#FFB800" : "#3a3a3f"} roughness={0.45} />
            </mesh>
          </group>
        );
      })}

      {/* The human approval gate: a taxi-stand barrier that lifts once approved. */}
      <group ref={gate}>
        <mesh position={[-1.35, -0.9, 1.1]}>
          <boxGeometry args={[0.34, 2.1, 0.34]} />
          <meshStandardMaterial color="#FFB800" roughness={0.4} />
        </mesh>
        <group ref={arm} position={[-1.35, -0.25, 1.32]}>
          {Array.from({ length: 8 }, (_, i) => (
            <mesh key={i} position={[0.24 + i * 0.44, 0, 0]}>
              <boxGeometry args={[0.44, 0.2, 0.1]} />
              <meshStandardMaterial color={i % 2 ? "#19191b" : "#FFB800"} roughness={0.4} />
            </mesh>
          ))}
        </group>
      </group>

      <group ref={scanner}>
        <mesh rotation-y={Math.PI / 2.4}>
          <torusGeometry args={[1.75, 0.035, 12, 80]} />
          <meshBasicMaterial color="#FF7A66" />
        </mesh>
      </group>
    </group>
  );
}

export default function PipelineScene({ track, active }: { track: RefObject<HTMLElement | null>; active: boolean }) {
  return (
    <SceneCanvas active={active} camera={{ position: [0, 0.35, 10.5], fov: 36 }}>
      <ambientLight intensity={0.9} />
      <directionalLight position={[-3, 6, 8]} intensity={1.9} />
      <directionalLight position={[5, 2, -4]} intensity={1.6} color="#FFB800" />
      <Pipeline track={track} />
    </SceneCanvas>
  );
}
