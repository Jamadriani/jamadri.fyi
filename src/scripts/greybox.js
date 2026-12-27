// Building blocks for the level: boxes with a one-unit grid, like the
// untextured blocks a level is planned with before the art goes in.
import * as THREE from 'three';

export const COLORS = {
  floor: ['#e6eaed', '#d3dade'],
  light: ['#eef1f3', '#cfd6da'],
  mid: ['#c5ccd1', '#e4e9ec'],
  dark: ['#8f999f', '#b4bdc3'],
  black: ['#3b4146', '#5d656b'],
  blue: ['#83c1f5', '#b1dafb'],
};
export const YELLOW = '#ffd60a';

const textures = new Map();
function gridTexture(name) {
  if (textures.has(name)) return textures.get(name);
  const [base, line] = COLORS[name];
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const g = canvas.getContext('2d');
  g.fillStyle = base;
  g.fillRect(0, 0, 128, 128);
  g.strokeStyle = line;
  g.lineWidth = 3;
  g.strokeRect(0, 0, 128, 128);
  g.globalAlpha = 0.5;
  g.lineWidth = 1;
  g.beginPath();
  g.moveTo(64, 0); g.lineTo(64, 128); g.moveTo(0, 64); g.lineTo(128, 64);
  g.stroke();
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  textures.set(name, texture);
  return texture;
}

const materials = new Map();
export function gridMaterial(name) {
  if (!materials.has(name)) materials.set(name, new THREE.MeshLambertMaterial({ map: gridTexture(name) }));
  return materials.get(name);
}

// Grid lines follow world units, so they run on from one block to the next.
export function worldUV(geometry, x, y, z) {
  const { position, normal, uv } = geometry.attributes;
  for (let i = 0; i < position.count; i++) {
    const px = position.getX(i) + x, py = position.getY(i) + y, pz = position.getZ(i) + z;
    if (Math.abs(normal.getX(i)) > 0.5) uv.setXY(i, pz, py);
    else if (Math.abs(normal.getY(i)) > 0.5) uv.setXY(i, px, pz);
    else uv.setXY(i, px, py);
  }
}

export function box([x0, y0, z0], [x1, y1, z1], color = 'mid') {
  const x = (x0 + x1) / 2, y = (y0 + y1) / 2, z = (z0 + z1) / 2;
  const geometry = new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0);
  worldUV(geometry, x, y, z);
  const mesh = new THREE.Mesh(geometry, gridMaterial(color));
  mesh.position.set(x, y, z);
  mesh.castShadow = mesh.receiveShadow = true;
  return mesh;
}

const plain = (color) => new THREE.MeshLambertMaterial({ color });
function part(geometry, color, x, y, z) {
  const mesh = new THREE.Mesh(geometry, plain(color));
  mesh.position.set(x, y, z);
  mesh.castShadow = mesh.receiveShadow = true;
  return mesh;
}

// A launch pad. The arrows point the way it throws you.
export function launchPad() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const g = canvas.getContext('2d');
  g.fillStyle = YELLOW;
  g.fillRect(0, 0, 128, 128);
  g.strokeStyle = '#1d2124';
  g.lineWidth = 15;
  for (const y of [46, 82]) { g.beginPath(); g.moveTo(30, y + 16); g.lineTo(64, y - 12); g.lineTo(98, y + 16); g.stroke(); }
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  map.flipY = false;
  const group = new THREE.Group();
  const base = part(new THREE.BoxGeometry(1.04, 0.06, 1.04), '#4a5157', 0, 0.03, 0);
  const side = plain(YELLOW), top = new THREE.MeshLambertMaterial({ map, emissive: '#ffffff', emissiveMap: map, emissiveIntensity: 0 });
  const plate = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.08, 0.92), [side, side, top, side, side, side]);
  plate.position.y = 0.1;
  plate.receiveShadow = true;
  group.add(base, plate);
  return { group, plate, glow: top };
}

// GlassBar on a monitor. The bar is clear until show(true) maximizes a window.
export function monitor(changed) {
  const W = 768, H = 480, BAR = 46;
  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  const g = canvas.getContext('2d');
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  const sea = new Image();
  let open = false;
  function draw() {
    g.fillStyle = '#0a78e0';
    g.fillRect(0, 0, W, H);
    if (sea.complete && sea.naturalWidth) g.drawImage(sea, 0, 0, W, H);
    if (open) {
      g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H - BAR);
      g.fillStyle = '#e3e8ec'; g.fillRect(0, 0, W, 40);
      g.fillStyle = '#8b969d';
      [250, 190, 230, 290, 200].forEach((w, i) => g.fillRect(36, 84 + i * 44, w, 16));
      g.fillStyle = 'rgb(19 42 80 / 0.8)'; g.fillRect(0, H - BAR, W, BAR);
    }
    g.fillStyle = '#ffffff';
    for (const [x, y] of [[20, 12], [33, 12], [20, 25], [33, 25]]) g.fillRect(x, H - BAR + y, 11, 11);
    g.fillRect(W - 92, H - BAR + 13, 72, 7); g.fillRect(W - 86, H - BAR + 26, 60, 7);
    g.fillStyle = '#ffdb70'; g.fillRect(70, H - BAR + 11, 28, 24);
    g.fillStyle = '#56bcff'; g.fillRect(118, H - BAR + 11, 28, 24);
    map.needsUpdate = true;
  }
  draw();
  sea.onload = () => { draw(); changed(); };
  sea.src = '/images/coast-small.webp';
  const group = new THREE.Group();
  group.add(part(new THREE.BoxGeometry(1.1, 0.08, 0.7), '#3b4146', 0, 0.04, 0));
  group.add(part(new THREE.BoxGeometry(0.24, 0.7, 0.12), '#3b4146', 0, 0.4, -0.08));
  group.add(part(new THREE.BoxGeometry(2.96, 1.92, 0.16), '#2a2f33', 0, 1.56, 0));
  const glow = new THREE.MeshLambertMaterial({ map, emissive: '#ffffff', emissiveMap: map, emissiveIntensity: 0 });
  const face = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 1.75), glow);
  face.position.set(0, 1.56, 0.085);
  group.add(face);
  return { group, glow, show(on) { if (on !== open) { open = on; draw(); changed(); } } };
}

// Stand-ins for the projects that are not finished yet.
export function pawn() {
  const group = new THREE.Group();
  const profile = [[0, 0], [0.72, 0], [0.72, 0.22], [0.5, 0.36], [0.3, 0.8], [0.24, 1.3], [0.46, 1.42], [0.46, 1.54], [0, 1.54]];
  group.add(part(new THREE.LatheGeometry(profile.map(([x, y]) => new THREE.Vector2(x, y)), 32), '#aab3b9', 0, 0, 0));
  group.add(part(new THREE.SphereGeometry(0.44, 32, 20), '#aab3b9', 0, 1.92, 0));
  return group;
}

export function gear() {
  const shape = new THREE.Shape();
  const teeth = 9;
  for (let i = 0; i < teeth; i++) {
    const a = (i / teeth) * Math.PI * 2, s = (Math.PI * 2) / teeth;
    for (const [t, r] of [[0, 0.84], [0.2, 1.14], [0.48, 1.14], [0.68, 0.84]]) {
      const x = Math.cos(a + s * t) * r, y = Math.sin(a + s * t) * r;
      if (i === 0 && t === 0) shape.moveTo(x, y); else shape.lineTo(x, y);
    }
  }
  shape.closePath();
  shape.holes.push(new THREE.Path().absarc(0, 0, 0.38, 0, Math.PI * 2, true));
  const geometry = new THREE.ExtrudeGeometry(shape, { depth: 0.42, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 2, curveSegments: 24 });
  geometry.translate(0, 0, -0.21);
  const group = new THREE.Group();
  const mesh = part(geometry, '#aab3b9', 0, 1.18, 0);
  mesh.rotation.y = Math.PI / 4;
  group.add(mesh);
  return group;
}

export function flag() {
  const group = new THREE.Group();
  group.add(part(new THREE.CylinderGeometry(0.4, 0.46, 0.2, 24), '#8f999f', 0, 0.1, 0));
  group.add(part(new THREE.CylinderGeometry(0.06, 0.06, 2.6, 12), '#8f999f', 0, 1.4, 0));
  const cloth = new THREE.Shape([[0, 0], [1.3, -0.42], [0, -0.84]].map(([x, y]) => new THREE.Vector2(x, y)));
  const mesh = part(new THREE.ExtrudeGeometry(cloth, { depth: 0.06, bevelEnabled: false }), '#c5ccd1', 0.05, 2.66, 0);
  mesh.rotation.y = Math.PI / 4;
  group.add(mesh);
  return group;
}
