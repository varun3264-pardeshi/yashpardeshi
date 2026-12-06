import { Canvas, useFrame } from '@react-three/fiber';
import { Component, useEffect, useMemo, useRef, type MutableRefObject, type ReactNode } from 'react';
import * as THREE from 'three';
import { NUMBER_BARS, TOOLKIT_CATEGORIES } from '../../data/universeData';
import { ParticleMorphPoints } from './ParticleMorphPoints';

class WebGLErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return <div className="uv-canvas-fallback" />;
    }
    return this.props.children;
  }
}

function createMistTexture(size = 512): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const clouds = size <= 256 ? 32 : 48;
  const scale = size / 512;
  ctx.clearRect(0, 0, size, size);
  for (let i = 0; i < clouds; i++) {
    const x = (i * 137) % size;
    const y = (i * 211) % size;
    const r = Math.max(8, Math.round((70 + (i % 5) * 26) * scale));
    // Wrap across all 9 toroidal offsets so repeat tiling has zero visible seams
    for (let ox = -size; ox <= size; ox += size) {
      for (let oy = -size; oy <= size; oy += size) {
        const cx = x + ox;
        const cy = y + oy;
        const grad = ctx.createRadialGradient(cx, cy, 4 * scale, cx, cy, r);
        grad.addColorStop(0, 'rgba(225, 219, 204, 0.16)');
        grad.addColorStop(0.55, 'rgba(155, 150, 140, 0.05)');
        grad.addColorStop(1, 'rgba(10, 10, 14, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 14);
  return tex;
}

function CosmicAtmosphere({
  scrollRef,
  mistTex,
  isMobileGpu,
}: {
  scrollRef: MutableRefObject<number>;
  mistTex: THREE.CanvasTexture | null;
  isMobileGpu: boolean;
}) {
  const mistA = useRef<THREE.Mesh>(null);
  const starsRef = useRef<THREE.Points>(null);

  const starsGeo = useMemo(() => {
    const count = isMobileGpu ? 450 : 950;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (((i * 73) % 1000) / 1000 - 0.5) * 44;
      pos[i * 3 + 1] = (((i * 191) % 1000) / 1000 - 0.2) * 18;
      pos[i * 3 + 2] = 12 - (((i * 313) % 1000) / 1000) * 124;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    return g;
  }, [isMobileGpu]);

  useEffect(() => {
    return () => {
      starsGeo.dispose();
    };
  }, [starsGeo]);

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();
    if (mistTex) {
      mistTex.offset.x = (t * 0.015) % 1;
    }
    if (mistA.current) {
      mistA.current.position.z = -46 + scrollRef.current * -10;
    }
    if (starsRef.current) {
      starsRef.current.rotation.z += delta * 0.008;
    }
  });

  return (
    <>
      <points ref={starsRef} geometry={starsGeo}>
        <pointsMaterial color="#F2EAD4" size={0.045} transparent opacity={0.75} depthWrite={false} />
      </points>

      <mesh ref={mistA} rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.65, -46]}>
        <planeGeometry args={[48, 160]} />
        <meshBasicMaterial color="#DED7C6" map={mistTex} transparent opacity={0.92} depthWrite={false} />
      </mesh>
    </>
  );
}

/** Distance-culls a 3D chapter subtree when far from the active camera plane. */
function CullableChapter({ z, range = 44, children }: { z: number; range?: number; children: ReactNode }) {
  const groupRef = useRef<THREE.Group>(null);
  useFrame(({ camera }) => {
    if (groupRef.current) {
      groupRef.current.visible = Math.abs(camera.position.z - z) < range;
    }
  });
  return <group ref={groupRef}>{children}</group>;
}

/** Opening theatrical volumetric smoke burst that swells in the center, then parts left & right to reveal Hero. */
function SmokeRevealCurtain3D({
  smokeKey,
  plumeTex,
}: {
  smokeKey: number;
  plumeTex: THREE.CanvasTexture | null;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const leftRef = useRef<THREE.Mesh>(null);
  const rightRef = useRef<THREE.Mesh>(null);
  const centerRef = useRef<THREE.Mesh>(null);
  const startTimeRef = useRef<number | null>(null);

  useEffect(() => {
    startTimeRef.current = null;
    if (groupRef.current) {
      groupRef.current.visible = true;
    }
  }, [smokeKey]);

  useFrame(({ clock }) => {
    const now = clock.getElapsedTime();
    if (startTimeRef.current === null) startTimeRef.current = now;
    const elapsed = now - startTimeRef.current;

    if (elapsed >= 2.2) {
      if (groupRef.current) groupRef.current.visible = false;
      return;
    }

    // 0 -> 0.5s: billow dense smoke across center; 0.5s -> 1.85s: part left & right cleanly before face reveal
    const partProgress = THREE.MathUtils.clamp((elapsed - 0.5) / 1.35, 0, 1);
    const smoothPart = partProgress * partProgress * (3 - 2 * partProgress);
    const fadeOut = 1 - THREE.MathUtils.clamp((elapsed - 0.85) / 1.25, 0, 1);

    if (leftRef.current) {
      leftRef.current.position.x = -0.4 - smoothPart * 5.8;
      leftRef.current.rotation.z = elapsed * 0.14;
      (leftRef.current.material as THREE.MeshBasicMaterial).opacity = 0.86 * fadeOut;
    }
    if (rightRef.current) {
      rightRef.current.position.x = 0.4 + smoothPart * 5.8;
      rightRef.current.rotation.z = -elapsed * 0.13;
      (rightRef.current.material as THREE.MeshBasicMaterial).opacity = 0.86 * fadeOut;
    }
    if (centerRef.current) {
      const puffScale = 0.85 + Math.min(elapsed, 1.8) * 0.6;
      centerRef.current.scale.set(puffScale, puffScale, 1);
      (centerRef.current.material as THREE.MeshBasicMaterial).opacity =
        0.95 * (1 - THREE.MathUtils.clamp((elapsed - 0.45) / 1.15, 0, 1));
    }
  });

  return (
    <group ref={groupRef} position={[0, 0.25, 2.3]}>
      <mesh ref={centerRef} position={[0, -0.1, 0.2]}>
        <planeGeometry args={[7.2, 5.2]} />
        <meshBasicMaterial color="#DED6C2" map={plumeTex} transparent opacity={0.9} depthWrite={false} />
      </mesh>
      <mesh ref={leftRef} position={[-0.5, 0, 0]}>
        <planeGeometry args={[6.4, 5.4]} />
        <meshBasicMaterial color="#C8C0AD" map={plumeTex} transparent opacity={0.78} depthWrite={false} />
      </mesh>
      <mesh ref={rightRef} position={[0.5, 0, 0]}>
        <planeGeometry args={[6.4, 5.4]} />
        <meshBasicMaterial color="#C8C0AD" map={plumeTex} transparent opacity={0.78} depthWrite={false} />
      </mesh>
    </group>
  );
}

function HaloRingChapter() {
  const ringGroup = useRef<THREE.Group>(null);
  const sparksGeo = useMemo(() => {
    const count = 420;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      const r = 2.6 + (((i * 29) % 100) / 100 - 0.5) * 0.35;
      pos[i * 3] = Math.cos(a) * r;
      pos[i * 3 + 1] = Math.sin(a) * r;
      pos[i * 3 + 2] = (((i * 17) % 100) / 100 - 0.5) * 0.4;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    return g;
  }, []);

  useEffect(() => () => sparksGeo.dispose(), [sparksGeo]);

  useFrame(({ clock, camera }) => {
    if (Math.abs(camera.position.z - -15) >= 44) return;
    if (ringGroup.current) {
      ringGroup.current.rotation.z = clock.getElapsedTime() * 0.06;
    }
  });

  return (
    <group position={[0, 0.1, -15]}>
      <group ref={ringGroup}>
        <mesh>
          <torusGeometry args={[2.6, 0.022, 16, 128]} />
          <meshBasicMaterial color="#F5ECD4" />
        </mesh>
        <mesh>
          <torusGeometry args={[2.95, 0.008, 12, 96]} />
          <meshBasicMaterial color="#9F9478" transparent opacity={0.5} />
        </mesh>
        <points geometry={sparksGeo}>
          <pointsMaterial color="#FFF3D0" size={0.04} transparent opacity={0.85} depthWrite={false} />
        </points>
      </group>
      {/* Subtle vertical obelisk silhouette inside halo matching video */}
      <mesh position={[0, -0.35, -0.8]}>
        <coneGeometry args={[0.14, 1.9, 4]} />
        <meshStandardMaterial color="#181920" metalness={0.7} roughness={0.35} emissive="#423B2B" emissiveIntensity={0.45} />
      </mesh>
    </group>
  );
}

function SpotlightSlabsChapter() {
  return (
    <group position={[0, -0.2, -30]}>
      {/* Overhead diagonal light cones matching selected work video frames */}
      <mesh position={[-2.2, 1.8, -1]} rotation={[0, 0, -0.18]}>
        <coneGeometry args={[2.3, 6.4, 32, 1, true]} />
        <meshBasicMaterial color="#E6D9B5" transparent opacity={0.075} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      <mesh position={[2.2, 1.8, -6]} rotation={[0, 0, 0.16]}>
        <coneGeometry args={[2.4, 6.4, 32, 1, true]} />
        <meshBasicMaterial color="#E6D9B5" transparent opacity={0.07} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      <mesh position={[-1.9, 1.8, -11]} rotation={[0, 0, -0.14]}>
        <coneGeometry args={[2.2, 6.4, 32, 1, true]} />
        <meshBasicMaterial color="#E6D9B5" transparent opacity={0.065} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
    </group>
  );
}

function ToolkitPolyhedronChapter() {
  const icoRef = useRef<THREE.Group>(null);

  const constellationGeo = useMemo(() => {
    const pts: number[] = [];
    const nodeCount = 18;
    const coords: Array<[number, number, number]> = [];
    for (let i = 0; i < nodeCount; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / nodeCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 1.9 + (i % 3) * 0.45;
      coords.push([r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi) * 0.72, r * Math.sin(phi) * Math.sin(theta)]);
    }
    for (let i = 0; i < nodeCount; i++) {
      const a = coords[i];
      const b = coords[(i + 1) % nodeCount];
      const c = coords[(i + 4) % nodeCount];
      pts.push(...a, ...b, ...a, ...c);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    return { g, coords };
  }, []);

  useEffect(() => () => constellationGeo.g.dispose(), [constellationGeo]);

  useFrame(({ clock, camera }) => {
    if (Math.abs(camera.position.z - -47) >= 44) return;
    if (icoRef.current) {
      icoRef.current.rotation.y = clock.getElapsedTime() * 0.18;
      icoRef.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.12) * 0.12;
    }
  });

  return (
    <group ref={icoRef} position={[1.4, 0.15, -47]}>
      <mesh>
        <icosahedronGeometry args={[1.08, 1]} />
        <meshBasicMaterial color="#EAE1C8" wireframe transparent opacity={0.42} />
      </mesh>
      <lineSegments geometry={constellationGeo.g}>
        <lineBasicMaterial color="#B5AA8E" transparent opacity={0.34} />
      </lineSegments>
      {constellationGeo.coords.slice(0, TOOLKIT_CATEGORIES.length * 2).map((pos, idx) => (
        <mesh key={idx} position={pos}>
          <sphereGeometry args={[0.052, 10, 10]} />
          <meshBasicMaterial color="#FFF6DC" />
        </mesh>
      ))}
    </group>
  );
}

function NumbersPillarsChapter() {
  const heights = NUMBER_BARS.map((b) => 0.8 + b.heightFactor * 1.45);
  const xs = [-1.95, -0.65, 0.65, 1.95];

  return (
    <group position={[0, -0.95, -62]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.58, 0]}>
        <torusGeometry args={[2.8, 0.015, 12, 96]} />
        <meshBasicMaterial color="#C8BE9F" transparent opacity={0.65} />
      </mesh>

      {NUMBER_BARS.map((bar, i) => {
        const h = heights[i];
        return (
          <group key={bar.id} position={[xs[i], h / 2 - 0.58, 0]}>
            <mesh>
              <boxGeometry args={[0.52, h, 0.36]} />
              <meshStandardMaterial color="#12141B" metalness={0.85} roughness={0.22} />
            </mesh>
            {/* Glowing crown bar top */}
            <mesh position={[0, h / 2 + 0.015, 0]}>
              <boxGeometry args={[0.54, 0.038, 0.38]} />
              <meshBasicMaterial color="#FFF7DE" />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

function JourneyPortalsChapter() {
  const gateGeo = useMemo(() => {
    const w = 1.95;
    const h = 2.65;
    const pts = new Float32Array([
      -w, -1.5, 0, -w, h, 0,
      w, -1.5, 0, w, h, 0,
      -w, h, 0, w, h, 0,
    ]);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pts, 3));
    return g;
  }, []);

  useEffect(() => () => gateGeo.dispose(), [gateGeo]);

  const zOffsets = [-86, -90.5, -95, -99.5, -104, -108.5];

  return (
    <group>
      {zOffsets.map((zPos, i) => (
        <group key={zPos} position={[0, 0.1, zPos]}>
          <lineSegments geometry={gateGeo}>
            <lineBasicMaterial color="#F7EED6" transparent opacity={i % 2 === 0 ? 0.9 : 0.45} />
          </lineSegments>
        </group>
      ))}
    </group>
  );
}

function ExperienceOrbitChapter() {
  const ringRef = useRef<THREE.Mesh>(null);
  useFrame(({ clock, camera }) => {
    if (Math.abs(camera.position.z - -74) >= 44) return;
    if (ringRef.current) {
      ringRef.current.rotation.z = clock.getElapsedTime() * 0.14;
    }
  });
  return (
    <group position={[0, 0.1, -74]}>
      <mesh ref={ringRef} rotation={[Math.PI * 0.36, 0, 0]}>
        <torusGeometry args={[2.3, 0.016, 12, 96]} />
        <meshBasicMaterial color="#E6D9B5" transparent opacity={0.42} />
      </mesh>
    </group>
  );
}

function CredentialsSunChapter() {
  return (
    <group position={[0, 0.35, -120]}>
      <mesh position={[0, 0, -3]}>
        <sphereGeometry args={[1.45, 32, 32]} />
        <meshBasicMaterial color="#F7EBD0" transparent opacity={0.24} />
      </mesh>
      <mesh position={[0, -0.35, -1]} rotation={[0.12, 0, 0]}>
        <torusGeometry args={[3.9, 0.014, 12, 96, Math.PI * 0.7]} />
        <meshBasicMaterial color="#EFE5CA" transparent opacity={0.65} />
      </mesh>
    </group>
  );
}

function CameraFlightController({ scrollRef }: { scrollRef: MutableRefObject<number> }) {
  useFrame(({ camera, pointer, size, scene }, delta) => {
    const progress = scrollRef.current;
    const isPortrait = size.width / Math.max(1, size.height) < 0.85;
    if (camera instanceof THREE.PerspectiveCamera) {
      const targetFov = isPortrait ? 56 : 46;
      if (Math.abs(camera.fov - targetFov) > 0.05) {
        camera.fov = targetFov;
        camera.updateProjectionMatrix();
      }
    }
    if (scene.fog instanceof THREE.FogExp2) {
      const nextDensity = isPortrait ? 0.042 + THREE.MathUtils.clamp(progress * 4, 0, 1) * 0.024 : 0.042;
      if (Math.abs(scene.fog.density - nextDensity) > 0.0005) {
        scene.fog.density = nextDensity;
      }
    }
    // Camera journeys smoothly from z=7.5 (Hero) down to z=-120 (Credentials & Contact Horizon)
    const targetZ = 7.5 - progress * 128;
    const targetX = isPortrait ? 0 : pointer.x * 0.42;
    const targetY = isPortrait ? 0.25 : 0.25 + pointer.y * 0.22;
    const dt = Math.min(delta, 0.05);
    const dampZ = 1 - Math.exp(-(isPortrait ? 10.5 : 7.5) * dt);
    const dampXY = 1 - Math.exp(-5.5 * dt);

    camera.position.z += (targetZ - camera.position.z) * dampZ;
    camera.position.x += (targetX - camera.position.x) * dampXY;
    camera.position.y += (targetY - camera.position.y) * dampXY;
    camera.lookAt(camera.position.x * 0.35, 0.1, camera.position.z - 12);
  });
  return null;
}

function UniverseSceneContent({
  scrollRef,
  introPhase,
  smokeKey,
  isMobileGpu,
}: {
  scrollRef: MutableRefObject<number>;
  introPhase: 'portfolio' | 'name';
  smokeKey: number;
  isMobileGpu: boolean;
}) {
  const sharedMistTex = useMemo(() => createMistTexture(isMobileGpu ? 256 : 512), [isMobileGpu]);
  useEffect(() => () => sharedMistTex?.dispose(), [sharedMistTex]);

  return (
    <>
      <CameraFlightController scrollRef={scrollRef} />
      <CosmicAtmosphere scrollRef={scrollRef} mistTex={sharedMistTex} isMobileGpu={isMobileGpu} />
      <SmokeRevealCurtain3D smokeKey={smokeKey} plumeTex={sharedMistTex} />
      <ParticleMorphPoints phase={introPhase} scrollRef={scrollRef} isMobileGpu={isMobileGpu} />
      <CullableChapter z={-15}>
        <HaloRingChapter />
      </CullableChapter>
      <CullableChapter z={-35} range={48}>
        <SpotlightSlabsChapter />
      </CullableChapter>
      <CullableChapter z={-47}>
        <ToolkitPolyhedronChapter />
      </CullableChapter>
      <CullableChapter z={-62}>
        <NumbersPillarsChapter />
      </CullableChapter>
      <CullableChapter z={-74}>
        <ExperienceOrbitChapter />
      </CullableChapter>
      <CullableChapter z={-97} range={48}>
        <JourneyPortalsChapter />
      </CullableChapter>
      <CullableChapter z={-120}>
        <CredentialsSunChapter />
      </CullableChapter>
    </>
  );
}

export function UniverseSceneCanvas({
  scrollRef,
  introPhase,
  smokeKey = 0,
}: {
  scrollRef: MutableRefObject<number>;
  introPhase: 'portfolio' | 'name';
  smokeKey?: number;
}) {
  const isMobileGpu = useMemo(
    () =>
      typeof window !== 'undefined' &&
      (window.innerWidth <= 900 || window.matchMedia('(pointer: coarse)').matches),
    []
  );

  return (
    <div className="uv-canvas-layer" aria-hidden="true">
      <WebGLErrorBoundary>
        <Canvas
          camera={{ position: [0, 0.25, 7.5], fov: 46 }}
          dpr={isMobileGpu ? 1 : [1, 1.35]}
          resize={{ debounce: { scroll: 300, resize: 250 } }}
          gl={{ antialias: false, alpha: false, powerPreference: 'high-performance' }}
        >
          <color attach="background" args={['#08080C']} />
          <fogExp2 attach="fog" args={['#08080C', 0.042]} />
          <ambientLight intensity={0.45} />
          <pointLight position={[2, 4, 4]} intensity={2.2} color="#FFF0CB" />

          <UniverseSceneContent
            scrollRef={scrollRef}
            introPhase={introPhase}
            smokeKey={smokeKey}
            isMobileGpu={isMobileGpu}
          />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
