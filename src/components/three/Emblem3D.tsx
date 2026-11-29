import { MathUtils } from 'three';
import { brand } from '@/config/brand';

const deg = MathUtils.degToRad;

/*
 * The QWERYO Q rebuilt in 3D (same proportions as the SVG emblem):
 * cerulean torus arc with flat caps, solar torus + connector + node, emerald capsule.
 */
const ARC = { radius: 3.92, tube: 0.645, start: 60, sweep: 330 } as const;
const RING = { radius: 2.31, tube: 0.42 } as const;
const NODE = { distance: 4.42, radius: 0.845, angle: 45 } as const;
const TAIL = { x: 1.913, y: -2.295, z: 0.6, length: 4.467, radius: 0.626, angle: -137.97 } as const;

function Material({ color }: { color: string }) {
  return (
    <meshPhysicalMaterial
      color={color}
      roughness={0.32}
      metalness={0}
      clearcoat={1}
      clearcoatRoughness={0.18}
      envMapIntensity={0.9}
    />
  );
}

export function Emblem3D() {
  const { blue, gold, green } = brand.colors;
  const capAngles = [ARC.start, ARC.start + ARC.sweep];
  const connectorStart = RING.radius + RING.tube * 0.5;
  const connectorLength = NODE.distance - connectorStart;
  const connectorMid = connectorStart + connectorLength / 2;
  const nodeRad = deg(NODE.angle);

  return (
    <group>
      <mesh rotation-z={deg(ARC.start)}>
        <torusGeometry args={[ARC.radius, ARC.tube, 40, 220, deg(ARC.sweep)]} />
        <Material color={blue} />
      </mesh>
      {capAngles.map((angle) => (
        <mesh
          key={angle}
          position={[ARC.radius * Math.cos(deg(angle)), ARC.radius * Math.sin(deg(angle)), 0]}
          rotation-z={deg(angle)}
        >
          <cylinderGeometry args={[ARC.tube, ARC.tube, 0.02, 40]} />
          <Material color={blue} />
        </mesh>
      ))}

      <mesh>
        <torusGeometry args={[RING.radius, RING.tube, 40, 180]} />
        <Material color={gold} />
      </mesh>
      <mesh
        position={[connectorMid * Math.cos(nodeRad), connectorMid * Math.sin(nodeRad), 0]}
        rotation-z={nodeRad - Math.PI / 2}
      >
        <cylinderGeometry args={[0.3, 0.3, connectorLength, 28]} />
        <Material color={gold} />
      </mesh>
      <mesh position={[NODE.distance * Math.cos(nodeRad), NODE.distance * Math.sin(nodeRad), 0]}>
        <sphereGeometry args={[NODE.radius, 48, 48]} />
        <Material color={gold} />
      </mesh>

      <mesh position={[TAIL.x, TAIL.y, TAIL.z]} rotation-z={deg(TAIL.angle)}>
        <capsuleGeometry args={[TAIL.radius, TAIL.length, 16, 40]} />
        <Material color={green} />
      </mesh>
    </group>
  );
}
