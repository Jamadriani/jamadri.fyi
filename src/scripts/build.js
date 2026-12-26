// The moka pot, made while you scroll: an outline, then grey parts, then color.
// The last step lifts the lid out, the way a part is picked in T3dstudio.
import * as THREE from 'three';
import { LineSegments2 } from 'three/examples/jsm/lines/LineSegments2.js';
import { LineSegmentsGeometry } from 'three/examples/jsm/lines/LineSegmentsGeometry.js';
import { LineMaterial } from 'three/examples/jsm/lines/LineMaterial.js';

const ORDER = ['boiler', 'safety_valve', 'collar', 'upper_chamber', 'spout', 'handle', 'hinge', 'lid', 'knob'];
const PICKED = ['lid', 'knob'];
const FACETED = ['boiler', 'upper_chamber', 'lid']; // soft edges, so they need a finer eye
const GREY = new THREE.Color('#98a2a8');
const { clamp, smoothstep } = THREE.MathUtils;
const part = (v, from, to) => clamp((v - from) / (to - from), 0, 1);

// Edge lines, ordered from the bottom up so they can be drawn in one go.
function outline(geometry, material, angle) {
  const p = new THREE.EdgesGeometry(geometry, angle).attributes.position;
  const lines = [];
  for (let i = 0; i < p.count; i += 2) {
    const line = [p.getX(i), p.getY(i), p.getZ(i), p.getX(i + 1), p.getY(i + 1), p.getZ(i + 1)];
    lines.push({ line, at: line[1] + line[4] + Math.atan2(line[0], line[2]) * 0.004 });
  }
  lines.sort((a, b) => a.at - b.at);
  const drawn = new LineSegments2(new LineSegmentsGeometry().setPositions(lines.flatMap((l) => l.line)), material);
  drawn.userData.count = lines.length;
  drawn.frustumCulled = false;
  return drawn;
}

export function createBuild(model, scale) {
  const paint = { value: 3 };
  const ink = new LineMaterial({ color: '#10181d', linewidth: 1, transparent: true });
  const yellow = new LineMaterial({ color: '#ffd60a', linewidth: 3, transparent: true });
  const meshes = [];
  model.traverse((o) => { if (o.isMesh) meshes.push(o); });
  const parts = meshes.map((mesh) => {
    mesh.geometry.computeBoundingBox();
    mesh.material = mesh.material.clone();
    mesh.material.onBeforeCompile = (shader) => {
      shader.uniforms.paint = paint;
      shader.uniforms.grey = { value: GREY };
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nvarying float vHigh;')
        .replace('#include <project_vertex>', '#include <project_vertex>\nvHigh = (modelMatrix * vec4(transformed, 1.0)).y;');
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying float vHigh;\nuniform float paint;\nuniform vec3 grey;')
        .replace('#include <color_fragment>', '#include <color_fragment>\nfloat painted = 1.0 - smoothstep(paint - 0.03, paint, vHigh);\ndiffuseColor.rgb = mix(grey, diffuseColor.rgb, painted);')
        .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor *= painted;')
        .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(0.95, roughnessFactor, painted);');
    };
    const angle = FACETED.includes(mesh.name) ? 12 : 32;
    const lines = outline(mesh.geometry, ink, angle);
    lines.position.copy(mesh.position);
    mesh.parent.add(lines);
    const picked = PICKED.includes(mesh.name);
    const glow = picked ? outline(mesh.geometry, yellow, angle) : null;
    if (glow) mesh.add(glow);
    return { mesh, lines, picked, rest: mesh.position.clone(), centre: mesh.geometry.boundingBox.getCenter(new THREE.Vector3()), i: Math.max(0, ORDER.indexOf(mesh.name)) / ORDER.length };
  });

  // near: how far the section has come into view. at: how far it has been scrolled through.
  // calm: for people who turned animations off. Parts appear in place instead of moving.
  return function update(near, at, calm) {
    const trace = near * 0.5 + part(at, 0, 0.2) * 0.5, solid = part(at, 0.24, 0.5);
    paint.value = -0.1 + part(at, 0.52, 0.66) * 3.2;
    ink.opacity = 1 - part(at, 0.52, 0.64);
    const pick = smoothstep(at, 0.7, 0.78) * (1 - smoothstep(at, 0.92, 0.99));
    yellow.opacity = pick;
    for (const { mesh, lines, picked, rest, centre, i } of parts) {
      lines.geometry.instanceCount = Math.round(lines.userData.count * part(trace, i * 0.5, i * 0.5 + 0.5));
      lines.visible = ink.opacity > 0 && lines.geometry.instanceCount > 0;
      const grown = part(solid, i * 0.6, i * 0.6 + 0.4), size = calm ? Number(grown > 0) : 1 - (1 - grown) ** 3;
      mesh.visible = size > 0.001;
      mesh.scale.setScalar(Math.max(size, 0.001));
      mesh.position.copy(rest).addScaledVector(centre, 1 - size);
      if (picked && !calm) mesh.position.y += (pick * 0.26) / scale;
    }
  };
}
