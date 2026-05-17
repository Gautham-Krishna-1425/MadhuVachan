import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";
import "./styles.css";

const hiveStates = {
  Healthy: {
    atmosphere: "Regenerative",
    honey: "#f7b733",
    brood: "#ffcf69",
    queen: "#fff0ad",
    worker: "#73c176",
    distress: "#ff6a3d",
    fog: "#050806",
    bg: "#020403",
    light: 3.4,
    speed: 0.75,
    chaos: 0.2,
    particleSpeed: 0.42,
    particleRadius: 6.2,
    glow: 0.75,
    pulse: 0.18
  },
  Queenless: {
    atmosphere: "Distress search",
    honey: "#7d4c25",
    brood: "#9e5b35",
    queen: "#f25548",
    worker: "#d36a54",
    distress: "#ff2d2d",
    fog: "#120404",
    bg: "#040101",
    light: 1.45,
    speed: 1.45,
    chaos: 1.15,
    particleSpeed: 1.1,
    particleRadius: 7.4,
    glow: 0.42,
    pulse: 1.2
  },
  Stress: {
    atmosphere: "Thermal instability",
    honey: "#ff8f2e",
    brood: "#ffb14a",
    queen: "#ffd36b",
    worker: "#f06f45",
    distress: "#ff4f1f",
    fog: "#130804",
    bg: "#050201",
    light: 2.45,
    speed: 1.85,
    chaos: 0.75,
    particleSpeed: 1.55,
    particleRadius: 7,
    glow: 0.58,
    pulse: 0.78
  },
  Swarming: {
    atmosphere: "Collective lift",
    honey: "#ffd66e",
    brood: "#f7b733",
    queen: "#ffffff",
    worker: "#7edbd5",
    distress: "#fff2a8",
    fog: "#06100c",
    bg: "#010504",
    light: 4.4,
    speed: 2.25,
    chaos: 0.55,
    particleSpeed: 1.9,
    particleRadius: 10.8,
    glow: 1,
    pulse: 0.38
  }
};

const stateKeys = Object.keys(hiveStates);

function ApiHiveTwinEngine() {
  const [activeState, setActiveState] = useState("Healthy");
  const palette = hiveStates[activeState];

  useEffect(() => {
    const colonyState = document.querySelector("#colonyState");
    if (colonyState) colonyState.textContent = palette.atmosphere;
  }, [palette.atmosphere]);

  return (
    <div className="engine-wrap" style={{ "--engine-accent": palette.honey, "--engine-alert": palette.distress }}>
      <div className="section-heading engine-heading">
        <p className="eyebrow">ApiHive Twin Engine</p>
        <h2>Procedural colony intelligence with a living cross-section of the hive.</h2>
      </div>
      <div className="engine-shell">
        <div className="engine-stage" aria-label="ApiHive Twin Engine procedural 3D hive">
          <Canvas
            camera={{ position: [0, 1.7, 10.4], fov: 43 }}
            dpr={[1, 1.75]}
            gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
          >
            <Suspense fallback={null}>
              <TwinScene palette={palette} stateName={activeState} />
            </Suspense>
          </Canvas>
          <div className="engine-vignette" aria-hidden="true"></div>
          <div className="engine-readouts">
            <div>
              <span>Queen chamber</span>
              <strong>{activeState === "Queenless" ? "Signal loss" : "Online"}</strong>
            </div>
            <div>
              <span>Worker activity</span>
              <strong>{activeState === "Swarming" ? "Surging" : activeState === "Stress" ? "Accelerated" : "Stable"}</strong>
            </div>
            <div>
              <span>Atmosphere</span>
              <strong>{palette.atmosphere}</strong>
            </div>
          </div>
        </div>
        <aside className="engine-panel">
          <div className="engine-panel-header">
            <span>Colony state</span>
            <strong>{activeState}</strong>
            <p>
              Switch the simulation layer to watch movement, light, fog, glow, and activity
              reorganize around the colony condition.
            </p>
          </div>
          <div className="engine-state-grid" role="tablist" aria-label="ApiHive hive state">
            {stateKeys.map((key) => (
              <button
                key={key}
                type="button"
                className={key === activeState ? "active" : ""}
                onClick={() => setActiveState(key)}
                role="tab"
                aria-selected={key === activeState}
              >
                <span>{key}</span>
              </button>
            ))}
          </div>
          <div className="engine-signal-stack">
            <Signal label="Hive glow" value={Math.round(palette.glow * 100)} />
            <Signal label="Bee velocity" value={Math.round(palette.speed * 38)} />
            <Signal label="Particle field" value={Math.round(palette.particleRadius * 8)} />
            <Signal label="Disorder index" value={Math.round(palette.chaos * 72)} />
          </div>
        </aside>
      </div>
    </div>
  );
}

function Signal({ label, value }) {
  return (
    <article>
      <span>{label}</span>
      <strong>{value}%</strong>
      <i style={{ "--level": `${Math.min(value, 100)}%` }}></i>
    </article>
  );
}

function TwinScene({ palette, stateName }) {
  const { scene, camera } = useThree();
  const cameraRig = useRef();

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    scene.fog = new THREE.FogExp2(new THREE.Color(palette.fog), 0.055);
    scene.background = new THREE.Color(palette.bg);
    camera.position.x = Math.sin(t * 0.12) * 1.5;
    camera.position.y = 1.45 + Math.sin(t * 0.08) * 0.45;
    camera.position.z = 10 + Math.cos(t * 0.1) * 0.55;
    camera.lookAt(0, 0.1, 0);
    if (cameraRig.current) cameraRig.current.rotation.z = Math.sin(t * 0.06) * 0.025;
  });

  return (
    <group ref={cameraRig}>
      <ambientLight intensity={0.18 + palette.glow * 0.18} color={palette.honey} />
      <pointLight position={[3.8, 4.2, 4.8]} intensity={palette.light} color={palette.honey} distance={18} />
      <pointLight position={[-3.5, -2.2, 4]} intensity={1.4 + palette.glow} color={palette.worker} distance={16} />
      <spotLight position={[0, 5.2, 6]} angle={0.48} penumbra={0.78} intensity={2.2 + palette.light * 0.55} color={palette.queen} />
      <HiveBody palette={palette} stateName={stateName} />
      <BeeField palette={palette} stateName={stateName} />
      <EnvironmentalParticles palette={palette} stateName={stateName} />
      <AtmosphereRings palette={palette} />
    </group>
  );
}

function HiveBody({ palette, stateName }) {
  const group = useRef();
  const cellGeometry = useMemo(() => new THREE.CylinderGeometry(0.38, 0.38, 0.34, 6, 1, false), []);
  const queenGeometry = useMemo(() => new THREE.SphereGeometry(0.48, 32, 20), []);
  const cells = useMemo(() => {
    const result = [];
    for (let q = -6; q <= 6; q += 1) {
      for (let r = -6; r <= 6; r += 1) {
        if (Math.abs(q + r) > 6) continue;
        const x = (q + r / 2) * 0.72;
        const y = r * 0.63;
        const radius = Math.sqrt(x * x + y * y);
        const cutaway = x > 1.6 && y > -2.5 && y < 2.8;
        if (cutaway && radius > 1.2) continue;
        let region = "worker";
        if (radius < 1.05) region = "queen";
        else if (y < -1.2 && radius < 3.7) region = "brood";
        else if (y > 1.2 || x < -2.2) region = "honey";
        result.push({
          id: `${q}-${r}`,
          x,
          y,
          z: -0.18 + Math.sin((q - r) * 0.8) * 0.12,
          region,
          depth: region === "honey" ? 1.45 : region === "brood" ? 1.05 : region === "queen" ? 1.75 : 0.85,
          phase: (q * 13 + r * 7) * 0.13
        });
      }
    }
    return result;
  }, []);

  const materials = useMemo(() => makeHiveMaterials(palette), [palette]);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    group.current.rotation.y = Math.sin(t * 0.17) * 0.2 - 0.28;
    group.current.rotation.x = Math.sin(t * 0.11) * 0.06;
    group.current.rotation.z = t * 0.035;
    const flicker = stateName === "Stress" ? Math.sin(t * 18) * 0.22 : 0;
    materials.honey.emissiveIntensity = palette.glow + flicker + Math.sin(t * 1.4) * palette.pulse;
    materials.brood.emissiveIntensity = palette.glow * 0.62 + Math.sin(t * 1.8) * palette.pulse * 0.4;
    materials.queen.emissiveIntensity = stateName === "Queenless" ? 0.2 + Math.max(0, Math.sin(t * 4)) * 0.9 : 1.15 + palette.glow;
    materials.worker.emissiveIntensity = 0.32 + palette.glow * 0.32;
  });

  return (
    <Float speed={0.55} rotationIntensity={0.35} floatIntensity={0.22}>
      <group ref={group}>
        {cells.map((cell) => (
          <Cell key={cell.id} cell={cell} geometry={cellGeometry} material={materials[cell.region]} palette={palette} />
        ))}
        <mesh geometry={queenGeometry} material={materials.queen} position={[0, 0, 0.72]} scale={[1, 1, 0.78]} />
        <mesh position={[0, 0, 0.73]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.74, 0.018, 8, 80]} />
          <meshBasicMaterial color={palette.queen} transparent opacity={0.72} />
        </mesh>
        <BroodPearls palette={palette} />
        <CutawayRim palette={palette} />
      </group>
    </Float>
  );
}

function makeHiveMaterials(palette) {
  return {
    honey: new THREE.MeshStandardMaterial({ color: palette.honey, emissive: palette.honey, emissiveIntensity: palette.glow, roughness: 0.34, metalness: 0.16, transparent: true, opacity: 0.92 }),
    brood: new THREE.MeshStandardMaterial({ color: palette.brood, emissive: palette.brood, emissiveIntensity: palette.glow * 0.62, roughness: 0.5, metalness: 0.08 }),
    queen: new THREE.MeshStandardMaterial({ color: palette.queen, emissive: palette.queen, emissiveIntensity: 1.4, roughness: 0.2, metalness: 0.2 }),
    worker: new THREE.MeshStandardMaterial({ color: palette.worker, emissive: palette.worker, emissiveIntensity: 0.38, roughness: 0.44, metalness: 0.12 })
  };
}

function Cell({ cell, geometry, material, palette }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    ref.current.scale.z = cell.depth + Math.sin(clock.elapsedTime * 1.4 + cell.phase) * 0.05 * palette.glow;
  });
  return <mesh ref={ref} geometry={geometry} material={material} position={[cell.x, cell.y, cell.z]} rotation={[Math.PI / 2, 0, Math.PI / 6]} scale={[1, 1, cell.depth]} />;
}

function BroodPearls({ palette }) {
  const pearls = useMemo(
    () => Array.from({ length: 32 }, (_, i) => ({ x: -1.8 + (i % 8) * 0.48 + Math.sin(i) * 0.04, y: -2.65 + Math.floor(i / 8) * 0.46, z: 0.74 + Math.cos(i) * 0.04, s: 0.07 + (i % 3) * 0.012 })),
    []
  );
  return (
    <group>
      {pearls.map((p, i) => (
        <mesh key={i} position={[p.x, p.y, p.z]} scale={p.s}>
          <sphereGeometry args={[1, 12, 8]} />
          <meshStandardMaterial color={palette.brood} emissive={palette.brood} emissiveIntensity={0.45} roughness={0.22} />
        </mesh>
      ))}
    </group>
  );
}

function CutawayRim({ palette }) {
  return (
    <group position={[2.15, 0.05, 0.25]} rotation={[0, 0, -0.08]}>
      <mesh scale={[0.06, 3.9, 0.06]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshBasicMaterial color={palette.distress} transparent opacity={0.56} />
      </mesh>
      <mesh position={[0.22, 1.92, 0]} rotation={[0, 0, Math.PI / 2]} scale={[0.05, 1.3, 0.05]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshBasicMaterial color={palette.honey} transparent opacity={0.34} />
      </mesh>
      <mesh position={[0.22, -1.92, 0]} rotation={[0, 0, Math.PI / 2]} scale={[0.05, 1.3, 0.05]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshBasicMaterial color={palette.honey} transparent opacity={0.34} />
      </mesh>
    </group>
  );
}

function BeeField({ palette, stateName }) {
  const group = useRef();
  const bees = useMemo(
    () => Array.from({ length: stateName === "Swarming" ? 72 : 48 }, () => ({ radius: 2.2 + Math.random() * (stateName === "Swarming" ? 4.4 : 3.1), height: -2.5 + Math.random() * 5, phase: Math.random() * Math.PI * 2, speed: 0.45 + Math.random() * 0.85 })),
    [stateName]
  );

  useFrame(({ clock }) => {
    group.current.children.forEach((bee, i) => {
      const data = bees[i];
      const t = clock.elapsedTime * data.speed * palette.speed + data.phase;
      const chaotic = palette.chaos * Math.sin(t * 3.1 + i);
      const swarmLift = stateName === "Swarming" ? Math.sin(t * 0.7 + i) * 1.25 : 0;
      bee.position.set(Math.cos(t + chaotic) * data.radius + Math.sin(t * 2.2) * palette.chaos, data.height + Math.sin(t * 1.6) * (0.35 + palette.chaos) + swarmLift, Math.sin(t * 0.9 + chaotic) * (1.7 + data.radius * 0.22) + 1.2);
      bee.rotation.set(Math.sin(t) * 0.55, t + Math.PI / 2, Math.cos(t * 0.7) * 0.4);
      bee.scale.setScalar(stateName === "Swarming" ? 1.08 : 1);
    });
  });

  return (
    <group ref={group}>
      {bees.map((_, i) => (
        <Bee key={i} palette={palette} />
      ))}
    </group>
  );
}

function Bee({ palette }) {
  return (
    <group>
      <mesh scale={[0.14, 0.09, 0.09]}>
        <sphereGeometry args={[1, 16, 10]} />
        <meshStandardMaterial color="#150d04" emissive={palette.honey} emissiveIntensity={0.18} roughness={0.35} />
      </mesh>
      <mesh position={[0.05, 0.078, 0]} rotation={[0.35, 0.1, 0.4]} scale={[0.105, 0.04, 0.018]}>
        <sphereGeometry args={[1, 12, 8]} />
        <meshBasicMaterial color="#dff9ff" transparent opacity={0.46} />
      </mesh>
      <mesh position={[-0.05, 0.078, 0]} rotation={[0.35, -0.1, -0.4]} scale={[0.105, 0.04, 0.018]}>
        <sphereGeometry args={[1, 12, 8]} />
        <meshBasicMaterial color="#dff9ff" transparent opacity={0.46} />
      </mesh>
      <mesh position={[0, 0, 0.085]} scale={[0.08, 0.018, 0.012]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshBasicMaterial color={palette.honey} />
      </mesh>
    </group>
  );
}

function EnvironmentalParticles({ palette, stateName }) {
  const points = useRef();
  const count = stateName === "Swarming" ? 420 : stateName === "Stress" ? 340 : 260;
  const positions = useMemo(() => {
    const array = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const r = Math.random() * palette.particleRadius;
      const a = Math.random() * Math.PI * 2;
      array[i * 3] = Math.cos(a) * r;
      array[i * 3 + 1] = (Math.random() - 0.5) * palette.particleRadius * 1.2;
      array[i * 3 + 2] = Math.sin(a) * r + (Math.random() - 0.3) * 2;
    }
    return array;
  }, [count, palette.particleRadius]);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    points.current.rotation.y = t * 0.025 * palette.particleSpeed;
    points.current.rotation.z = Math.sin(t * 0.18) * 0.08;
    points.current.material.opacity = 0.34 + Math.sin(t * (stateName === "Stress" ? 9 : 1.2)) * 0.08 + palette.glow * 0.18;
    points.current.material.size = stateName === "Swarming" ? 0.055 : 0.04;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color={palette.honey} size={0.04} transparent opacity={0.5} depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
}

function AtmosphereRings({ palette }) {
  const group = useRef();
  useFrame(({ clock }) => {
    group.current.rotation.z = clock.elapsedTime * 0.025;
    group.current.rotation.x = Math.sin(clock.elapsedTime * 0.1) * 0.12;
  });
  return (
    <group ref={group} position={[0, 0, -0.35]}>
      {[2.3, 3.2, 4.2, 5.4].map((radius, i) => (
        <mesh key={radius} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[radius, 0.006, 8, 128]} />
          <meshBasicMaterial color={i % 2 ? palette.worker : palette.honey} transparent opacity={0.18} blending={THREE.AdditiveBlending} />
        </mesh>
      ))}
    </group>
  );
}

function setupHeroField() {
  const canvas = document.querySelector("#heroField");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const particles = Array.from({ length: 96 }, (_, index) => ({ x: Math.random(), y: Math.random(), r: 0.8 + Math.random() * 2.8, speed: 0.08 + Math.random() * 0.24, phase: index * 0.37 }));

  function resize() {
    const ratio = window.devicePixelRatio || 1;
    canvas.width = Math.floor(canvas.clientWidth * ratio);
    canvas.height = Math.floor(canvas.clientHeight * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function draw(time) {
    const w = canvas.clientWidth;
    const ht = canvas.clientHeight;
    ctx.clearRect(0, 0, w, ht);
    const glow = ctx.createRadialGradient(w * 0.54, ht * 0.44, 40, w * 0.54, ht * 0.44, w * 0.56);
    glow.addColorStop(0, "rgba(247, 183, 51, 0.28)");
    glow.addColorStop(0.42, "rgba(115, 193, 118, 0.12)");
    glow.addColorStop(1, "rgba(3, 6, 4, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, ht);

    ctx.save();
    ctx.translate(w * 0.54, ht * 0.45);
    ctx.rotate(Math.sin(time * 0.0002) * 0.06);
    for (let ring = 0; ring < 7; ring += 1) {
      const cells = 6 + ring * 6;
      const radius = 54 + ring * 42;
      for (let i = 0; i < cells; i += 1) {
        const angle = (Math.PI * 2 * i) / cells + ring * 0.18;
        drawHex(ctx, Math.cos(angle) * radius, Math.sin(angle) * radius * 0.7, 18 + ring * 1.2, `rgba(247, 183, 51, ${0.16 - ring * 0.014})`);
      }
    }
    ctx.restore();

    for (const p of particles) {
      p.y -= p.speed / ht;
      p.x += Math.sin(time * 0.001 + p.phase) * 0.00025;
      if (p.y < -0.04) p.y = 1.04;
      ctx.beginPath();
      ctx.arc(p.x * w, p.y * ht, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, ${180 + Math.sin(time * 0.002 + p.phase) * 45}, 79, 0.55)`;
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener("resize", resize);
  requestAnimationFrame(draw);
}

function drawHex(ctx, x, y, size, stroke) {
  ctx.beginPath();
  for (let i = 0; i < 6; i += 1) {
    const angle = Math.PI / 6 + (Math.PI * 2 * i) / 6;
    const px = x + Math.cos(angle) * size;
    const py = y + Math.sin(angle) * size;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 1;
  ctx.stroke();
}

function setupForestMap() {
  const network = document.querySelector("#forestNetwork");
  const canvas = document.querySelector("#forestDataCanvas");
  if (!network || !canvas) return;

  const ctx = canvas.getContext("2d");
  const nodeNotes = {
    "Silent Valley Canopy": "Pollination influence is strongest through the western canopy corridor. ApiHive would treat this as a priority biodiversity mesh.",
    "Cardamom Hill Bloom": "Bloom density is surging through high-altitude spice forest. Hive coverage is expanding toward secondary nectar bands.",
    "Periyar Wet Forest": "Moisture memory is stabilizing foraging paths. Biodiversity signal is broad, layered, and resilient.",
    "Western Ghats Edge": "Fragmented canopy detected near the ecological edge. Restoration nodes would improve continuity and hive stability."
  };
  const streams = Array.from({ length: 34 }, (_, i) => ({
    x: Math.random(),
    y: Math.random(),
    length: 0.08 + Math.random() * 0.18,
    speed: 0.0015 + Math.random() * 0.0035,
    alpha: 0.26 + Math.random() * 0.42,
    hue: i % 3 === 0 ? "247, 183, 51" : i % 3 === 1 ? "126, 219, 213" : "115, 193, 118"
  }));
  const pulses = Array.from({ length: 22 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 8 + Math.random() * 22,
    speed: 0.18 + Math.random() * 0.48,
    phase: Math.random() * Math.PI * 2
  }));

  function resize() {
    const ratio = window.devicePixelRatio || 1;
    canvas.width = Math.floor(canvas.clientWidth * ratio);
    canvas.height = Math.floor(canvas.clientHeight * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function draw(time) {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    ctx.clearRect(0, 0, width, height);

    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    streams.forEach((stream) => {
      stream.x += stream.speed;
      stream.y += Math.sin(time * 0.0005 + stream.x * 8) * 0.0008;
      if (stream.x > 1.08) {
        stream.x = -0.12;
        stream.y = Math.random();
      }
      const x = stream.x * width;
      const y = stream.y * height;
      const endX = x - stream.length * width;
      const endY = y + Math.sin(stream.x * 10) * 34;
      const gradient = ctx.createLinearGradient(endX, endY, x, y);
      gradient.addColorStop(0, `rgba(${stream.hue}, 0)`);
      gradient.addColorStop(0.65, `rgba(${stream.hue}, ${stream.alpha})`);
      gradient.addColorStop(1, `rgba(255, 241, 182, ${stream.alpha})`);
      ctx.strokeStyle = gradient;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(endX, endY);
      ctx.lineTo(x, y);
      ctx.stroke();
    });

    pulses.forEach((pulse) => {
      const radius = pulse.r + Math.sin(time * 0.001 * pulse.speed + pulse.phase) * 10;
      ctx.beginPath();
      ctx.arc(pulse.x * width, pulse.y * height, radius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(247, 183, 51, ${0.08 + Math.sin(time * 0.001 + pulse.phase) * 0.04})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    });
    ctx.restore();
    requestAnimationFrame(draw);
  }

  function activateNode(node) {
    document.querySelectorAll(".eco-node").forEach((item) => item.classList.remove("active"));
    node.classList.add("active");

    const metrics = {
      health: node.dataset.health,
      density: node.dataset.density,
      stability: node.dataset.stability,
      biodiversity: node.dataset.biodiversity,
      activity: node.dataset.activity
    };
    const average = Math.round(Object.values(metrics).reduce((sum, value) => sum + Number(value), 0) / 5);
    document.querySelector("#activeForestNode").textContent = node.dataset.nodeName;
    document.querySelector("#coverageValue").textContent = `${average}%`;
    document.querySelector("#mapNote").textContent = nodeNotes[node.dataset.nodeName];
    Object.entries(metrics).forEach(([key, value]) => {
      const metric = document.querySelector(`[data-metric="${key}"]`);
      metric.querySelector("strong").textContent = `${value}%`;
      metric.querySelector("i").style.setProperty("--level", `${value}%`);
    });
  }

  document.querySelectorAll(".eco-node").forEach((node) => {
    node.setAttribute("tabindex", "0");
    node.addEventListener("pointerenter", () => activateNode(node));
    node.addEventListener("click", () => activateNode(node));
    node.addEventListener("focus", () => activateNode(node));
  });

  resize();
  window.addEventListener("resize", resize);
  requestAnimationFrame(draw);
}

function setupSparklines() {
  const telemetryCards = Array.from(document.querySelectorAll(".telemetry-card"));
  telemetryCards.forEach((card, index) => {
    const base = Number(card.dataset.base || 80);
    const variance = Number(card.dataset.variance || 6);
    const value = Math.round(base + Math.sin(index * 1.7) * variance * 0.35);
    setTelemetryCardValue(card, value);
  });

  function tickTelemetry() {
    telemetryCards.forEach((card, index) => {
      const base = Number(card.dataset.base || 80);
      const variance = Number(card.dataset.variance || 6);
      const drift = Math.sin(Date.now() * 0.0007 + index * 1.8) * variance;
      const jitter = Math.cos(Date.now() * 0.0011 + index) * variance * 0.28;
      const value = Math.max(28, Math.min(99, Math.round(base + drift + jitter)));
      setTelemetryCardValue(card, value);
    });
  }

  setInterval(tickTelemetry, 2400);

  document.querySelectorAll(".sparkline").forEach((canvas, index) => {
    const ctx = canvas.getContext("2d");
    const ratio = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = Math.floor(rect.width * ratio);
    canvas.height = Math.floor(rect.height * ratio);
    ctx.scale(ratio, ratio);
    const points = Array.from({ length: 42 }, (_, i) => ({
      phase: i * 0.42 + index * 0.74,
      noise: Math.random() * 9
    }));

    function draw(time) {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "source-over";
      ctx.strokeStyle = "rgba(255, 255, 255, 0.055)";
      ctx.lineWidth = 1;
      for (let y = 18; y < height; y += 24) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      const tone = canvas.closest(".telemetry-card")?.dataset.tone;
      const gradient = ctx.createLinearGradient(0, 0, width, 0);
      gradient.addColorStop(0, tone === "red" ? "#f7b733" : "#73c176");
      gradient.addColorStop(0.5, tone === "red" ? "#ff6a3d" : "#f7b733");
      gradient.addColorStop(1, tone === "red" ? "#f06f8c" : "#7edbd5");
      ctx.lineWidth = 3;
      ctx.strokeStyle = gradient;
      ctx.shadowColor = tone === "red" ? "rgba(255, 106, 61, 0.55)" : "rgba(247, 183, 51, 0.55)";
      ctx.shadowBlur = 12;
      ctx.beginPath();
      points.forEach((point, i) => {
        const x = (i / (points.length - 1)) * width;
        const wave = Math.sin(point.phase + time * 0.0013) * 18 + Math.cos(point.phase * 0.7 + time * 0.0009) * 9;
        const y = height * 0.52 - wave + point.noise - index * 1.3;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();
      ctx.shadowBlur = 0;

      ctx.lineTo(width, height);
      ctx.lineTo(0, height);
      ctx.closePath();
      const fill = ctx.createLinearGradient(0, 0, 0, height);
      fill.addColorStop(0, tone === "red" ? "rgba(255, 106, 61, 0.18)" : "rgba(247, 183, 51, 0.14)");
      fill.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = fill;
      ctx.fill();

      requestAnimationFrame(draw);
    }

    requestAnimationFrame(draw);
  });
}

function setTelemetryCardValue(card, value) {
  const valueLabel = card.querySelector(".telemetry-value");
  const ring = card.querySelector(".ring-value");
  const bar = card.querySelector(".telemetry-bar");
  if (valueLabel) valueLabel.textContent = `${value}%`;
  if (ring) ring.style.setProperty("--value", value);
  if (bar) bar.style.setProperty("--level", `${value}%`);
}

function setupVoice() {
  const voices = {
    Healthy: {
      line: "The hive breathes in harmony. Foragers move with purpose beneath the flowering canopy.",
      body: "A warm signal moves through the colony. Nectar routes are clear, brood temperature is steady, and the forest feels close enough to answer.",
      rhythm: "Harmonic",
      light: "Amber calm",
      motion: "Purposeful drift",
      preview: "The hive breathes in harmony beneath the flowering canopy."
    },
    Queenless: {
      line: "The center feels empty. Workers search for stability as the rhythm weakens.",
      body: "The colony listens for a signal that is no longer there. Movement fragments into searching loops, and the interface lowers its glow into a red warning hush.",
      rhythm: "Searching",
      light: "Dim red",
      motion: "Broken loops",
      preview: "The center feels empty. Workers search for stability."
    },
    Stress: {
      line: "The colony vibrates with unrest. External pressure disrupts the natural balance.",
      body: "Heat, scarcity, and disturbance ripple through the simulated hive. The story layer becomes sharper, faster, and more volatile as the ecosystem asks for relief.",
      rhythm: "Unstable",
      light: "Flicker orange",
      motion: "Rapid tremor",
      preview: "The colony vibrates with unrest as pressure builds."
    },
    Swarming: {
      line: "The hive prepares for transition. Movement intensifies as new paths emerge.",
      body: "Energy gathers at the edge of departure. The colony is not collapsing; it is choosing a future, splitting memory into a new route through the forest.",
      rhythm: "Ascending",
      light: "Bright cyan gold",
      motion: "Expanding spiral",
      preview: "The hive prepares for transition as new paths emerge."
    }
  };
  const order = Object.keys(voices);
  let index = 0;
  const button = document.querySelector("#nextVoice");
  const panel = document.querySelector(".voice-story-panel");
  const line = document.querySelector("#voiceLine");
  const body = document.querySelector("#voiceBody");
  const kicker = document.querySelector("#voiceKicker");
  if (!button || !panel || !line || !body) return;

  function applyVoice(stateName) {
    const voice = voices[stateName];
    index = order.indexOf(stateName);
    line.classList.add("changing");
    body.classList.add("changing");
    window.setTimeout(() => {
      panel.dataset.voiceState = stateName;
      line.textContent = `"${voice.line}"`;
      body.textContent = voice.body;
      kicker.textContent = `Colony state: ${stateName}`;
      document.querySelector("#voiceRhythm").textContent = voice.rhythm;
      document.querySelector("#voiceLight").textContent = voice.light;
      document.querySelector("#voiceMotion").textContent = voice.motion;
      document.querySelector("#voicePreview").textContent = voice.preview;
      document.querySelectorAll("[data-voice-state]").forEach((item) => {
        if (item.tagName !== "BUTTON") return;
        const active = item.dataset.voiceState === stateName;
        item.classList.toggle("active", active);
        item.setAttribute("aria-selected", active ? "true" : "false");
      });
      line.classList.remove("changing");
      body.classList.remove("changing");
    }, 180);
  }

  document.querySelectorAll(".voice-state-tabs [data-voice-state]").forEach((tab) => {
    tab.addEventListener("click", () => applyVoice(tab.dataset.voiceState));
  });

  button.addEventListener("click", () => {
    index = (index + 1) % order.length;
    applyVoice(order[index]);
  });
}

function setupTopbar() {
  const soundToggle = document.querySelector("#soundToggle");
  if (!soundToggle) return;
  let active = true;
  soundToggle.addEventListener("click", () => {
    active = !active;
    soundToggle.style.color = active ? "var(--honey)" : "var(--muted)";
  });
}

function setupLoadingTransition() {
  const veil = document.querySelector("#loadingVeil");
  if (!veil) return;
  window.setTimeout(() => veil.classList.add("loaded"), 650);
}

function setupReveals() {
  const revealTargets = [
    ...document.querySelectorAll("section:not(.hero), .hero-console, .telemetry-card, .engine-panel, .forest-telemetry-panel")
  ];
  revealTargets.forEach((item, index) => {
    item.classList.add("reveal");
    item.style.transitionDelay = `${Math.min(index * 35, 260)}ms`;
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.16, rootMargin: "0px 0px -8% 0px" }
  );
  revealTargets.forEach((item) => observer.observe(item));
}

function setupActiveNavigation() {
  const links = Array.from(document.querySelectorAll("nav a"));
  const sections = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);
  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      links.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === `#${visible.target.id}`));
    },
    { threshold: [0.35, 0.55], rootMargin: "-20% 0px -45% 0px" }
  );
  sections.forEach((section) => observer.observe(section));
}

function setupAmbientField() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const canvas = document.querySelector("#ambientField");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const particles = Array.from({ length: 58 }, (_, index) => ({
    x: Math.random(),
    y: Math.random(),
    size: 0.8 + Math.random() * 2.4,
    speed: 0.018 + Math.random() * 0.05,
    drift: 0.15 + Math.random() * 0.5,
    phase: index * 0.47,
    tone: index % 5 === 0 ? "126, 219, 213" : index % 7 === 0 ? "240, 111, 140" : "247, 183, 51"
  }));

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * ratio);
    canvas.height = Math.floor(window.innerHeight * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function draw(time) {
    const width = window.innerWidth;
    const height = window.innerHeight;
    ctx.clearRect(0, 0, width, height);
    ctx.globalCompositeOperation = "lighter";
    particles.forEach((particle) => {
      particle.y -= particle.speed / height;
      particle.x += Math.sin(time * 0.0005 + particle.phase) * particle.drift * 0.0008;
      if (particle.y < -0.04) {
        particle.y = 1.04;
        particle.x = Math.random();
      }
      if (particle.x < -0.04) particle.x = 1.04;
      if (particle.x > 1.04) particle.x = -0.04;

      const pulse = 0.42 + Math.sin(time * 0.0014 + particle.phase) * 0.22;
      ctx.beginPath();
      ctx.arc(particle.x * width, particle.y * height, particle.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${particle.tone}, ${pulse})`;
      ctx.shadowColor = `rgba(${particle.tone}, 0.5)`;
      ctx.shadowBlur = 18;
      ctx.fill();
      ctx.shadowBlur = 0;
    });
    requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener("resize", resize);
  requestAnimationFrame(draw);
}

createRoot(document.querySelector("#apiHiveTwinEngine")).render(<ApiHiveTwinEngine />);
setupLoadingTransition();
setupAmbientField();
setupHeroField();
setupTopbar();
setupReveals();
setupActiveNavigation();
setupForestMap();
setupSparklines();
setupVoice();
