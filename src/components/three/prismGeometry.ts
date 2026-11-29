import * as THREE from 'three';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

/**
 * Rounded triangular glass prism: a soft-cornered triangle extruded with a deep
 * multi-segment bevel, vertices merged for smooth optical normals.
 */
export function createPrismGeometry(): THREE.BufferGeometry {
  const radius = 1.5;
  const corner = 0.5;
  const points = [0, 1, 2].map((i) => {
    const angle = Math.PI / 2 + (i * Math.PI * 2) / 3;
    return new THREE.Vector2(Math.cos(angle) * radius, Math.sin(angle) * radius);
  });

  const shape = new THREE.Shape();
  points.forEach((current, i) => {
    const previous = points[(i + 2) % 3];
    const next = points[(i + 1) % 3];
    const entry = current.clone().add(previous.clone().sub(current).normalize().multiplyScalar(corner));
    const exit = current.clone().add(next.clone().sub(current).normalize().multiplyScalar(corner));
    if (i === 0) shape.moveTo(entry.x, entry.y);
    else shape.lineTo(entry.x, entry.y);
    shape.quadraticCurveTo(current.x, current.y, exit.x, exit.y);
  });
  shape.closePath();

  const extruded = new THREE.ExtrudeGeometry(shape, {
    depth: 1.35,
    steps: 1,
    curveSegments: 28,
    bevelEnabled: true,
    bevelThickness: 0.32,
    bevelSize: 0.26,
    bevelSegments: 12,
  });
  extruded.deleteAttribute('normal');
  extruded.deleteAttribute('uv');

  const smooth = mergeVertices(extruded, 1e-4);
  extruded.dispose();
  smooth.computeVertexNormals();
  smooth.center();
  return smooth;
}
