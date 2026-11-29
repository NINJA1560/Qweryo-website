import {
  Environment,
  Float,
  Lightformer,
  MeshTransmissionMaterial,
  PerformanceMonitor,
} from '@react-three/drei';
import { Canvas, useFrame } from '@react-three/fiber';
import type { MotionValue } from 'framer-motion';
import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { brand } from '@/config/brand';
import { Emblem3D } from './Emblem3D';
import { createPrismGeometry } from './prismGeometry';
import { usePointerTilt } from './usePointerTilt';

export interface HeroPrismSceneProps {
  /** 0 → 1 scroll progress through the hero. */
  progress: MotionValue<number>;
  /** Render loop runs only while the hero is on screen. */
  active: boolean;
  /** Phones / weak GPUs: fewer transmission samples, no backside pass. */
  lowPower: boolean;
  reducedMotion: boolean;
  onReady?: () => void;
}

const PEARL = new THREE.Color('#F8FAFC');

/** Interactive optical glass prism refracting the 3D QWERYO emblem. Lazy-loaded. */
export default function HeroPrismScene(props: HeroPrismSceneProps) {
  const { active, lowPower } = props;
  const maxDpr = lowPower ? 1.5 : 2;
  const [dpr, setDpr] = useState(maxDpr);

  return (
    <Canvas
      flat
      dpr={[1, dpr]}
      frameloop={active ? 'always' : 'never'}
      camera={{ position: [0, 0, 15], fov: 30, near: 0.1, far: 60 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      aria-hidden
    >
      <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(maxDpr)} />
      <Suspense fallback={null}>
        <Scene {...props} />
      </Suspense>
    </Canvas>
  );
}

function Scene({ progress, lowPower, reducedMotion, onReady }: HeroPrismSceneProps) {
  const prismRef = useRef<THREE.Mesh>(null);
  const emblemRef = useRef<THREE.Group>(null);
  const tilt = usePointerTilt();
  const geometry = useMemo(() => createPrismGeometry(), []);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useEffect(() => {
    const frame = requestAnimationFrame(() => onReady?.());
    return () => cancelAnimationFrame(frame);
  }, [onReady]);

  useFrame((state, delta) => {
    const p = progress.get();
    const t = reducedMotion ? 0 : state.clock.elapsedTime;
    const { x, y } = tilt.current;
    const step = Math.min(delta, 1 / 20);

    const prism = prismRef.current;
    if (prism) {
      prism.rotation.x = THREE.MathUtils.damp(prism.rotation.x, 0.28 + y * 0.32 + p * 0.9, 3.2, step);
      prism.rotation.y = THREE.MathUtils.damp(
        prism.rotation.y,
        -0.55 + t * 0.2 + x * 0.55 + p * Math.PI * 1.1,
        3.2,
        step,
      );
      prism.rotation.z = THREE.MathUtils.damp(prism.rotation.z, 0.1 + x * 0.12, 3.2, step);
    }

    const emblem = emblemRef.current;
    if (emblem) {
      emblem.rotation.z = THREE.MathUtils.damp(
        emblem.rotation.z,
        -p * 0.85 + Math.sin(t * 0.35) * 0.05,
        2.6,
        step,
      );
      emblem.rotation.x = THREE.MathUtils.damp(emblem.rotation.x, y * 0.14, 2.6, step);
      emblem.rotation.y = THREE.MathUtils.damp(emblem.rotation.y, x * 0.2, 2.6, step);
    }
  });

  const { blue, gold, green } = brand.colors;

  return (
    <>
      <Environment resolution={256} frames={1} environmentIntensity={0.85}>
        <color attach="background" args={['#F3F6FA']} />
        <group rotation={[-Math.PI / 3, 0, 1]}>
          <Lightformer form="circle" intensity={5} rotation-x={Math.PI / 2} position={[0, 5, -9]} scale={2.5} />
          <Lightformer form="circle" intensity={2.5} rotation-y={Math.PI / 2} position={[-5, 1, -1]} scale={2} />
          <Lightformer form="ring" color={blue} intensity={7} rotation-y={Math.PI / 2} position={[-5, -1.5, -1]} scale={3.5} />
          <Lightformer form="rect" color={gold} intensity={5} rotation-y={-Math.PI / 2} position={[8, 2, 0]} scale={[6, 2, 1]} />
          <Lightformer form="rect" color={green} intensity={5} rotation-x={-Math.PI / 2} position={[2, -6, 2]} scale={[5, 2, 1]} />
          <Lightformer form="rect" intensity={3} rotation-y={-Math.PI / 2} position={[10, -1, 0]} scale={[12, 1.2, 1]} />
        </group>
      </Environment>

      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 6, 8]} intensity={1.1} />

      <group ref={emblemRef} position={[0, 0, -2.2]} scale={0.6}>
        <Emblem3D />
      </group>

      <Float
        speed={reducedMotion ? 0 : 1.5}
        rotationIntensity={reducedMotion ? 0 : 0.28}
        floatIntensity={reducedMotion ? 0 : 0.55}
        floatingRange={[-0.14, 0.14]}
      >
        <mesh ref={prismRef} geometry={geometry} position={[0.15, 0.05, 1.6]} scale={0.98}>
          <MeshTransmissionMaterial
            background={PEARL}
            backside={!lowPower}
            backsideThickness={0.5}
            samples={lowPower ? 4 : 8}
            resolution={lowPower ? 384 : 768}
            transmission={1}
            thickness={1.2}
            roughness={0.08}
            ior={1.45}
            chromaticAberration={0.04}
            anisotropicBlur={0.1}
            distortion={0.16}
            distortionScale={0.35}
            temporalDistortion={reducedMotion ? 0 : 0.06}
            clearcoat={1}
            clearcoatRoughness={0.06}
            attenuationDistance={3}
            attenuationColor="#ffffff"
            color="#ffffff"
          />
        </mesh>
      </Float>
    </>
  );
}
