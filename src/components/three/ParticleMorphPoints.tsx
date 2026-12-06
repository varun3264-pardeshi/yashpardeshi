import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, type MutableRefObject } from 'react';
import * as THREE from 'three';

const PARTICLE_COUNT = 1650;

/** Maps rasterized pixel coordinates into a fixed-size particle position buffer. */
function coordsToFloatArray(coords: Array<[number, number]>): Float32Array {
  const result = new Float32Array(PARTICLE_COUNT * 3);
  if (coords.length === 0) return result;

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const pt = coords[Math.floor((i * 97) % coords.length)];
    result[i * 3] = pt[0] + (((i * 31) % 100) / 100 - 0.5) * 0.04;
    result[i * 3 + 1] = pt[1] + (((i * 17) % 100) / 100 - 0.5) * 0.04;
    result[i * 3 + 2] = (((i * 53) % 100) / 100 - 0.5) * 0.28;
  }
  return result;
}

/** Samples single-line or stacked two-line serif typography into 3D particle coordinates. */
function rasterizeLines(lines: string[], width: number, height: number, scaleX: number, scaleY: number): Float32Array {
  if (typeof document === 'undefined') return new Float32Array(PARTICLE_COUNT * 3);

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return new Float32Array(PARTICLE_COUNT * 3);

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  if (lines.length === 1) {
    ctx.font = `900 ${Math.floor(height * 0.56)}px Georgia, "Times New Roman", serif`;
    ctx.fillText(lines[0], width / 2, height / 2);
  } else {
    ctx.font = `900 ${Math.floor(height * 0.34)}px Georgia, "Times New Roman", serif`;
    ctx.fillText(lines[0], width / 2, height * 0.31);
    ctx.fillText(lines[1], width / 2, height * 0.71);
  }

  const imgData = ctx.getImageData(0, 0, width, height).data;
  const coords: Array<[number, number]> = [];
  for (let y = 0; y < height; y += 2) {
    for (let x = 0; x < width; x += 2) {
      if (imgData[(y * width + x) * 4 + 3] > 110) {
        coords.push([(x / width - 0.5) * scaleX, (0.5 - y / height) * scaleY]);
      }
    }
  }

  return coordsToFloatArray(coords);
}

export function ParticleMorphPoints({
  phase,
  scrollRef,
}: {
  phase: 'portfolio' | 'name';
  scrollRef?: MutableRefObject<number>;
}) {
  const pointsRef = useRef<THREE.Points>(null);
  const matRef = useRef<THREE.PointsMaterial>(null);
  const size = useThree((s) => s.size);
  const isPortraitViewport = size.width / Math.max(1, size.height) < 0.85;

  const { initialPos, targetsDesktopA, targetsDesktopB, targetsMobileA, targetsMobileB } = useMemo(() => {
    const init = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const angle = i * 2.39996;
      const radius = 1.5 + (i % 19) * 0.35;
      init[i * 3] = Math.cos(angle) * radius;
      init[i * 3 + 1] = (((i * 13) % 100) / 100 - 0.5) * 2.8;
      init[i * 3 + 2] = (((i * 29) % 100) / 100 - 0.5) * 3.5;
    }
    return {
      initialPos: init,
      targetsDesktopA: rasterizeLines(['PORTFOLIO'], 680, 140, 8.6, 1.9),
      targetsDesktopB: rasterizeLines(['YASH PARDESHI'], 860, 140, 10.2, 1.85),
      targetsMobileA: rasterizeLines(['PORTFOLIO'], 620, 140, 4.1, 1.05),
      targetsMobileB: rasterizeLines(['YASH', 'PARDESHI'], 620, 220, 3.9, 1.95),
    };
  }, []);

  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(initialPos), 3));
    return g;
  }, [initialPos]);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame(({ clock, camera, size: frameSize }, delta) => {
    const pts = pointsRef.current;
    if (!pts) return;

    const progress = scrollRef?.current ?? 0;
    const scrollFade = 1 - THREE.MathUtils.clamp((progress - 0.012) / 0.048, 0, 1);
    if (matRef.current) {
      matRef.current.opacity = 0.92 * scrollFade;
    }
    pts.visible = scrollFade > 0.01;
    if (!pts.visible) return;

    const isPortrait = frameSize.width / Math.max(1, frameSize.height) < 0.85;

    if (isPortrait && camera instanceof THREE.PerspectiveCamera) {
      const heroDist = 10.3;
      const visH = 2 * heroDist * Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5));
      const visW = visH * (frameSize.width / Math.max(1, frameSize.height));
      const fitScale = Math.min(1, (visW * 0.86) / 3.9);
      pts.scale.setScalar(fitScale);
      pts.position.set(0, 2.05, -2.8);
    } else {
      pts.scale.setScalar(1);
      pts.position.set(0, 1.05, -2.8);
    }

    const posAttr = pts.geometry.getAttribute('position') as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;
    const target = isPortrait
      ? phase === 'portfolio'
        ? targetsMobileA
        : targetsMobileB
      : phase === 'portfolio'
        ? targetsDesktopA
        : targetsDesktopB;
    const t = clock.getElapsedTime();
    const dt = Math.min(delta, 0.05);
    const lerp = 1 - Math.exp(-5.4 * dt);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const ix = i * 3;
      const shimmerY = Math.sin(t * 1.4 + i * 0.13) * 0.018;
      const shimmerX = Math.cos(t * 1.1 + i * 0.07) * 0.012;
      arr[ix] += (target[ix] + shimmerX - arr[ix]) * lerp;
      arr[ix + 1] += (target[ix + 1] + shimmerY - arr[ix + 1]) * lerp;
      arr[ix + 2] += (target[ix + 2] - arr[ix + 2]) * lerp;
    }
    posAttr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef} geometry={geometry} position={[0, 1.05, -2.8]}>
      <pointsMaterial
        ref={matRef}
        color="#EFE6CF"
        size={isPortraitViewport ? 0.036 : 0.048}
        transparent
        opacity={0.92}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
