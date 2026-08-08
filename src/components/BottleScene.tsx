import { useEffect, useMemo, useRef, type RefObject } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer } from '@react-three/drei';
import { Vector2, type Group } from 'three';
import { createLabelTexture } from '../lib/bottleLabel';

const BODY_RADIUS = 0.5;
const BODY_HEIGHT = 1.6;
const CAP_HEIGHT = 0.56;
const TOTAL_HEIGHT = BODY_HEIGHT + CAP_HEIGHT;
/**
 * Where the base of the pack sits. The group and the contact shadow both hang
 * off this, so the shadow can never drift away from the object standing on it.
 */
const BASE_Y = -TOTAL_HEIGHT / 2 + 0.06;

/** Label arc, centred on the camera-facing side of the bottle. */
const LABEL_ARC = 2.2;

export interface BottleTargets {
  /** Desired Y rotation in radians. Written by scroll, drag and cursor. */
  rotationY: RefObject<number>;
  /** Desired X tilt in radians. Capped at 3 degrees by the caller. */
  tiltX: RefObject<number>;
}

interface SceneProps extends BottleTargets {
  /** Mineral sections get a brighter, softer key. */
  tone: 'dark' | 'light';
  quality: 'low' | 'high';
  dpr: [number, number];
}

/**
 * Rounded lathe profile for a capped cylinder.
 *
 * A straight cylinder reads as a prop. The small fillets at both ends are what
 * make it look like a moulded pack.
 */
function latheProfile(radius: number, height: number, fillet: number): Vector2[] {
  const points: Vector2[] = [new Vector2(0, 0)];
  const steps = 6;

  // Bottom fillet.
  for (let i = 0; i <= steps; i += 1) {
    const angle = (Math.PI / 2) * (i / steps);
    points.push(new Vector2(radius - fillet + fillet * Math.sin(angle), fillet - fillet * Math.cos(angle)));
  }

  // Top fillet.
  for (let i = 0; i <= steps; i += 1) {
    const angle = (Math.PI / 2) * (i / steps);
    points.push(
      new Vector2(radius - fillet + fillet * Math.cos(angle), height - fillet + fillet * Math.sin(angle)),
    );
  }

  points.push(new Vector2(0, height));
  return points;
}

function Bottle({ rotationY, tiltX, quality }: Omit<SceneProps, 'dpr' | 'tone'>) {
  const group = useRef<Group>(null);
  const label = useMemo(() => createLabelTexture(), []);

  const bodyProfile = useMemo(() => latheProfile(BODY_RADIUS, BODY_HEIGHT, 0.055), []);
  const capProfile = useMemo(() => latheProfile(BODY_RADIUS - 0.004, CAP_HEIGHT, 0.045), []);

  const segments = quality === 'high' ? 96 : 48;

  useEffect(() => () => label.dispose(), [label]);

  useFrame((_, delta) => {
    const mesh = group.current;
    if (!mesh) return;

    // Critically damped approach. Long deceleration, no overshoot, and frame
    // rate independent so a 120Hz display settles at the same speed as 60Hz.
    const k = 1 - Math.exp(-6 * delta);
    mesh.rotation.y += (rotationY.current - mesh.rotation.y) * k;
    mesh.rotation.x += (tiltX.current - mesh.rotation.x) * k;
  });

  return (
    <group ref={group} position={[0, BASE_Y, 0]}>
      {/* Body. Satin graphite: roughness inside the 0.48 to 0.62 brief. */}
      <mesh castShadow position={[0, 0, 0]}>
        <latheGeometry args={[bodyProfile, segments]} />
        <meshPhysicalMaterial
          color="#171b1f"
          roughness={0.54}
          metalness={0.22}
          clearcoat={0.28}
          clearcoatRoughness={0.5}
          reflectivity={0.35}
        />
      </mesh>

      {/* One brushed alloy datum line at the shoulder. The only bright metal. */}
      <mesh position={[0, BODY_HEIGHT + 0.011, 0]}>
        <cylinderGeometry args={[BODY_RADIUS + 0.006, BODY_RADIUS + 0.006, 0.022, segments]} />
        <meshPhysicalMaterial
          color="#a7afb7"
          roughness={0.29}
          metalness={0.96}
          anisotropy={0.7}
          anisotropyRotation={Math.PI / 2}
        />
      </mesh>

      {/* Flush cap over a low-profile airless pump. */}
      <mesh castShadow position={[0, BODY_HEIGHT + 0.024, 0]}>
        <latheGeometry args={[capProfile, segments]} />
        <meshPhysicalMaterial
          color="#1b2126"
          roughness={0.5}
          metalness={0.24}
          clearcoat={0.32}
          clearcoatRoughness={0.45}
        />
      </mesh>

      {/* Label, curved onto the pack rather than floating in front of it. */}
      <mesh position={[0, BODY_HEIGHT * 0.5, 0]} rotation={[0, 0, 0]}>
        <cylinderGeometry
          args={[
            BODY_RADIUS + 0.0025,
            BODY_RADIUS + 0.0025,
            0.95,
            Math.max(segments / 2, 24),
            1,
            true,
            -LABEL_ARC / 2,
            LABEL_ARC,
          ]}
        />
        <meshStandardMaterial
          map={label}
          transparent
          roughness={0.68}
          metalness={0}
          depthWrite={false}
          polygonOffset
          polygonOffsetFactor={-2}
        />
      </mesh>
    </group>
  );
}

/**
 * The AXON pack, built from geometry rather than a model file.
 *
 * There is no production CAD yet, so nothing here pretends to be the final
 * pack. It is a believable stand-in with the right silhouette, the right
 * material story and no invented detail. Replace with the real GLB when it
 * exists; see ASSET-REPLACEMENT.md.
 */
export default function BottleScene({ rotationY, tiltX, tone, quality, dpr }: SceneProps) {
  const light = tone === 'light' ? 1.15 : 0.85;

  return (
    <Canvas
      dpr={dpr}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      camera={{ fov: 26, position: [0, 0, 6.2], near: 0.1, far: 40 }}
      // Decorative. The story is told in the DOM, not in the canvas.
      aria-hidden="true"
      tabIndex={-1}
    >
      <ambientLight intensity={0.34 * light} />

      {/* Soft key from front left, fill from the right, one cool edge light. */}
      <directionalLight position={[-3.2, 4.4, 4.6]} intensity={1.5 * light} />
      <directionalLight position={[4.4, 1.2, 2.4]} intensity={0.42 * light} color="#dbe3ec" />
      <directionalLight position={[1.2, 2.2, -4.2]} intensity={1.05} color="#b7cdf5" />

      {/* Procedural studio. Built from light shapes so no HDR file is fetched. */}
      <Environment resolution={quality === 'high' ? 256 : 128} frames={1}>
        <color attach="background" args={['#0a0c0e']} />
        <Lightformer form="rect" intensity={2.4} position={[-2.6, 2.4, 3]} scale={[5, 8, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={0.7} position={[3.4, 0.6, 2]} scale={[3, 6, 1]} target={[0, 0, 0]} />
        <Lightformer
          form="rect"
          intensity={1.6}
          color="#cfe0ff"
          position={[0, 1.5, -4]}
          scale={[6, 4, 1]}
          target={[0, 0, 0]}
        />
      </Environment>

      <Bottle rotationY={rotationY} tiltX={tiltX} quality={quality} />

      {/* Contact shadow only. The pack sits on a surface, it does not float. */}
      <ContactShadows
        position={[0, BASE_Y - 0.008, 0]}
        opacity={tone === 'light' ? 0.42 : 0.62}
        scale={5.5}
        blur={2.8}
        far={2.2}
        resolution={quality === 'high' ? 512 : 256}
        color="#000000"
      />
    </Canvas>
  );
}
