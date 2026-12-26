import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { box, pawn, gear, flag, launchPad, gridMaterial, YELLOW } from './greybox.js';
import { createRouter } from './route.js';
import { followMouse } from './lean.js';
import { currentTheme, toggleTheme } from './theme.js';

const STEP = 0.4, GRAVITY = 24, JUMP = 8.1, SPEED = 5.4, HALF = 0.36, HEIGHT = 1.6, BALL = 0.85;
const DIAG = Math.SQRT1_2;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

// Where each project stands: [x, z] range, height of the ground there, label position.
const PLOTS = {
  t3dstudio: { x: [5, 9.5], z: [-1, 3.5], y: 1, label: [7.25, 4.75, 1.25] },
  'untitled-game': { x: [7, 11], z: [-6.5, -2.8], y: 2.4, label: [9.4, 5.5, -4.8] },
  'untitled-tool': { x: [0.5, 4.5], z: [-7, -3], y: 3.3, label: [2.3, 6.4, -5.2] },
  'untitled-jam': { x: [4, 8], z: [-11.5, -8.2], y: 5, label: [6, 8.4, -10] },
};
// Launch pads: where they lie, and where they throw you.
const PADS = [
  { from: [2.2, 0.5, 3.3], to: [5.7, 1, 0.6], r: 0.5 },     // start to T3dstudio
  { from: [5.2, 2.4, -5], to: [3.6, 3.3, -4.6], r: 0.5 },   // over the end of the bridge
  { from: [3.4, 3.3, -6.2], to: [5.2, 5, -8.7], r: 0.5 },       // up to the flag
];
const SWITCH = { x: 12, z: 3, r: 0.8 };

export function startLevel(root) {
  const canvas = root.querySelector('canvas');
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  } catch {
    root.classList.add('no-webgl');
    return;
  }
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color();
  scene.fog = new THREE.Fog('#fff', 44, 78);
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 160);
  const sky = new THREE.HemisphereLight('#ffffff', '#b9c1c7', 1);
  const sun = new THREE.DirectionalLight('#ffffff', 1);
  sun.position.set(-2, 24, 17);
  sun.target.position.set(6, 0, -2);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.radius = 3;
  sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -17, right: 17, top: 17, bottom: -17, near: 1, far: 60 });
  scene.add(sky, sun, sun.target);

  /* The level */
  const solids = [];
  const targets = [];
  const add = (from, to, color) => {
    const mesh = box(from, to, color);
    scene.add(mesh);
    targets.push(mesh);
    mesh.userData = { a: from, b: to };
    solids.push(mesh.userData);
    return mesh;
  };
  const block = (from, to) => solids.push({ a: from, b: to });

  const floorGeometry = new THREE.PlaneGeometry(200, 200);
  floorGeometry.rotateX(-Math.PI / 2);
  for (let i = 0; i < 4; i++) floorGeometry.attributes.uv.setXY(i, floorGeometry.attributes.position.getX(i), floorGeometry.attributes.position.getZ(i));
  const floor = new THREE.Mesh(floorGeometry, gridMaterial('floor'));
  floor.receiveShadow = true;
  scene.add(floor);
  targets.push(floor);

  add([0, 0, 2.5], [3, 0.5, 5.5], 'light');                    // start
  add([3.5, 0, 1.4], [4.6, 0.5, 2.6], 'dark');
  add([5, 0, -1], [9.5, 1, 3.5], 'blue');                      // T3dstudio
  for (let i = 0; i < 4; i++) add([7.4, 0, -1.45 - i * 0.45], [9.2, 1.35 + i * 0.35, -1 - i * 0.45], 'dark');
  add([7, 0, -6.5], [11, 2.4, -2.8], 'mid');                   // game
  add([4.5, 2.1, -5.6], [7, 2.4, -4.4], 'black');
  add([5.5, 0, -5.4], [6, 2.1, -4.6], 'dark');
  add([0.5, 0, -7], [4.5, 3.3, -3], 'light');                  // tool
  add([2.4, 0, -9.7], [4, 4.2, -8.1], 'dark');
  add([4, 0, -11.5], [8, 5, -8.2], 'mid');                     // jam
  add([8, 0, -10.4], [9.4, 3.6, -9], 'dark');
  add([11.4, 0, -4.6], [12.4, 1, -3.6], 'light');
  add([12.2, 0, -5.8], [12.9, 0.7, -5.1], 'dark');
  add([-0.7, 0, -4.4], [0.5, 1.2, -3.2], 'mid');

  // The stand-ins. A small plinth lifts each one off its platform.
  const place = (object, x, y, z, half = 0.8) => {
    add([x - half, y, z - half], [x + half, y + 0.25, z + half], 'light');
    object.position.set(x, y + 0.25, z);
    scene.add(object);
    block([x - 0.55, y + 0.25, z - 0.55], [x + 0.55, y + 2.4, z + 0.55]);
  };
  if (root.querySelector('[data-plot="untitled-game"]')) place(pawn(), 9.4, 2.4, -4.8);
  if (root.querySelector('[data-plot="untitled-tool"]')) place(gear(), 2.3, 3.3, -5.2);
  place(flag(), 6, 5, -10); // always there, so the climb has a finish
  const potStand = new THREE.Group();
  place(potStand, 7.25, 1, 1.25, 1);
  new GLTFLoader().load('/models/moka-pot.glb', ({ scene: pot }) => {
    const bounds = new THREE.Box3().setFromObject(pot);
    const size = bounds.getSize(new THREE.Vector3()), centre = bounds.getCenter(new THREE.Vector3());
    const scale = 2.9 / size.y;
    pot.scale.multiplyScalar(scale);
    pot.position.set(-centre.x * scale, -bounds.min.y * scale, -centre.z * scale);
    pot.traverse((o) => {
      if (!o.isMesh) return;
      o.castShadow = o.receiveShadow = true;
      // The rest of the level is matte, and metal would need a room to reflect.
      o.material = new THREE.MeshLambertMaterial({ color: o.material.color, map: o.material.map, vertexColors: o.material.vertexColors });
    });
    potStand.rotation.y = -0.5;
    potStand.add(pot);
    invalidate();
  });

  // Lamp and the floor switch that turns it on.
  const metal = new THREE.MeshLambertMaterial({ color: '#4a5157' });
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, 4.4, 16), metal);
  post.position.set(13.2, 2.2, 0.9);
  const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.7, 0.6, 32), metal);
  shade.position.set(13.2, 4.5, 0.9);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.36, 24, 16), new THREE.MeshBasicMaterial({ color: '#fff' }));
  bulb.position.set(13.2, 4.14, 0.9);
  post.castShadow = shade.castShadow = true;
  const lamp = new THREE.PointLight('#ffd9a0', 0, 30, 0.9);
  lamp.position.set(13.2, 3.9, 0.9);
  block([12.95, 0, 0.65], [13.45, 4.4, 1.15]);
  const plate = new THREE.Mesh(new THREE.CylinderGeometry(SWITCH.r + 0.18, SWITCH.r + 0.18, 0.08, 40), metal);
  plate.position.set(SWITCH.x, 0.04, SWITCH.z);
  const button = new THREE.Mesh(new THREE.CylinderGeometry(SWITCH.r, SWITCH.r, 0.16, 40), new THREE.MeshLambertMaterial({ color: YELLOW }));
  button.position.set(SWITCH.x, 0.12, SWITCH.z);
  button.receiveShadow = plate.receiveShadow = true;
  scene.add(post, shade, bulb, lamp, plate, button);

  const pads = PADS.map((spec) => {
    const pad = { ...spec, ...launchPad(), kick: 0 };
    pad.group.position.set(...spec.from);
    pad.group.rotation.y = Math.atan2(spec.to[0] - spec.from[0], spec.to[2] - spec.from[2]);
    scene.add(pad.group);
    return pad;
  });

  /* The player */
  const player = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.46, 0.72, 10, 32), new THREE.MeshLambertMaterial({ color: YELLOW, emissive: YELLOW, emissiveIntensity: 0 }));
  body.position.y = 0.82;
  const visor = new THREE.Mesh(new THREE.CapsuleGeometry(0.15, 0.34, 8, 20), new THREE.MeshLambertMaterial({ color: '#1d2124' }));
  visor.rotation.z = Math.PI / 2;
  visor.position.set(0, 1.18, 0.36);
  body.castShadow = true;
  player.add(body, visor);
  scene.add(player);
  const pos = new THREE.Vector3(1.6, 0.5, 4), vel = new THREE.Vector3();
  let grounded = true, facing = 0.9, wantFacing = 0.9, squash = 0;

  // The exercise ball, for the other half of my week.
  const ballCanvas = document.createElement('canvas');
  ballCanvas.width = 64; ballCanvas.height = 256;
  const bg = ballCanvas.getContext('2d');
  bg.fillStyle = '#ee6f57'; bg.fillRect(0, 0, 64, 256);
  bg.fillStyle = '#d95a43';
  for (let y = 28; y < 236; y += 20) bg.fillRect(0, y, 64, 5);
  const ballMap = new THREE.CanvasTexture(ballCanvas);
  ballMap.colorSpace = THREE.SRGBColorSpace;
  const ball = new THREE.Mesh(new THREE.SphereGeometry(BALL, 40, 28), new THREE.MeshLambertMaterial({ map: ballMap }));
  ball.position.set(4.9, BALL, 7.3);
  ball.rotation.set(0.5, 0, 0.7);
  ball.castShadow = true;
  scene.add(ball);
  const ballVel = new THREE.Vector2();

  const marker = new THREE.Mesh(new THREE.RingGeometry(0.24, 0.34, 32), new THREE.MeshBasicMaterial({ color: '#1d2124' }));
  marker.rotation.x = -Math.PI / 2;
  marker.visible = false;
  scene.add(marker);

  /* Light and dark */
  const day = { sky: 2.0, sun: 2.1, lamp: 0, bg: new THREE.Color('#f2f5f7'), bulb: new THREE.Color('#ffffff'), floor: new THREE.Color('#ffffff') };
  const night = { sky: 0.34, sun: 0.3, lamp: 11, bg: new THREE.Color('#141618'), bulb: new THREE.Color('#ffe2a3'), floor: new THREE.Color('#5d6368') };
  let light = currentTheme() === 'dark' ? 1 : 0;
  function applyLight() {
    const mix = (a, b) => a + (b - a) * light;
    sky.intensity = mix(day.sky, night.sky);
    sun.intensity = mix(day.sun, night.sun);
    lamp.intensity = mix(day.lamp, night.lamp);
    scene.background.lerpColors(day.bg, night.bg, light);
    scene.fog.color.copy(scene.background);
    body.material.emissiveIntensity = light * 0.5;
    for (const { glow } of pads) glow.emissiveIntensity = light * 0.5;
    floor.material.color.lerpColors(day.floor, night.floor, light);
    bulb.material.color.lerpColors(day.bulb, night.bulb, light);
    marker.material.color.set(light > 0.5 ? '#eceef0' : '#1d2124');
  }
  applyLight();
  addEventListener('themechange', () => {
    if (reduced.matches) { light = currentTheme() === 'dark' ? 1 : 0; applyLight(); }
    invalidate();
  });

  /* Camera. Beside the headline the level hugs the right edge. Under it, on a
     phone, the whole level is centred and scaled to the width of the screen. */
  const view = { w: 1, h: 1, half: 8.6, u: 0, v: 0 };
  function resize() {
    const { width, height } = canvas.getBoundingClientRect();
    if (!width || !height) return;
    view.w = width; view.h = height;
    const stacked = matchMedia('(max-width: 900px)').matches;
    const aspect = width / height;
    view.half = Math.max(stacked ? 9.9 : 8.7, (stacked ? 9.5 : 14.6) / aspect);
    view.u = stacked ? 5 : 14.6 - view.half * aspect;
    view.v = stacked ? 0.4 : 0.7;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(width, height, false);
    Object.assign(camera, { left: -view.half * aspect, right: view.half * aspect, top: view.half, bottom: -view.half });
    camera.updateProjectionMatrix();
    placeCamera();
    invalidate();
  }
  const right = new THREE.Vector3(DIAG, 0, -DIAG);
  const forward = new THREE.Vector3(24, 21, 24).normalize();
  const up = new THREE.Vector3().crossVectors(forward, right).normalize();
  const eye = new THREE.Vector3();
  const lean = followMouse(() => invalidate());
  function placeCamera() {
    const turn = Math.PI / 4 + lean.x * 0.07;
    forward.set(Math.sin(turn) * 33.94, 21 + lean.y * 1.6, Math.cos(turn) * 33.94).normalize();
    right.set(Math.cos(turn), 0, -Math.sin(turn));
    up.crossVectors(forward, right).normalize();
    eye.copy(forward).multiplyScalar(60).addScaledVector(right, view.u).addScaledVector(up, view.v);
    camera.position.copy(eye);
    camera.lookAt(eye.sub(forward));
  }

  /* Input */
  const keys = new Set();
  const goal = { on: false, x: 0, z: 0, stuck: 0, to: null, path: [] };
  let flight = null; // sideways speed while a launch pad has you
  let playing = false, visible = true;
  const MOVES = { KeyW: [0, 1], KeyS: [0, -1], KeyA: [-1, 0], KeyD: [1, 0] };
  const typing = (e) => e.target.closest?.('input, textarea, [contenteditable]') || e.ctrlKey || e.metaKey || e.altKey;
  addEventListener('keydown', (e) => {
    if (!visible || typing(e)) return;
    if (MOVES[e.code]) {
      playing = true; goal.on = false; marker.visible = false;
      keys.add(e.code);
      invalidate();
    } else if (e.code === 'Space' && playing && !e.target.closest?.('a, button')) {
      // Space scrolls the page until someone starts walking.
      e.preventDefault();
      if (!e.repeat) jump();
    } else if (e.code === 'KeyE' && playing && standing) {
      location.href = standing.href;
    } else if (e.code === 'Escape') {
      playing = false;
    }
  });
  addEventListener('keyup', (e) => keys.delete(e.code));
  addEventListener('blur', () => keys.clear());
  function jump(power = JUMP) {
    if (!grounded) return;
    vel.y = power; grounded = false;
    invalidate();
  }
  const ray = new THREE.Raycaster(), pointer = new THREE.Vector2();
  const aim = (e) => {
    const r = canvas.getBoundingClientRect();
    pointer.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(pointer, camera);
  };
  canvas.addEventListener('click', (e) => {
    aim(e);
    const hit = ray.intersectObjects(targets, false)[0];
    if (!hit) return;
    const to = hit.point;
    if (hit.face.normal.y < 0.5) {
      // The side of a block means the top of it.
      const { a, b } = hit.object.userData;
      const inset = (v, i) => (b[i] - a[i] > 1 ? THREE.MathUtils.clamp(v, a[i] + 0.5, b[i] - 0.5) : (a[i] + b[i]) / 2);
      to.set(inset(to.x, 0), b[1], inset(to.z, 2));
    }
    // The way there is worked out on the next step with both feet on the ground.
    Object.assign(goal, { on: true, stuck: 0, to, path: [] });
    marker.visible = false;
    playing = true;
    invalidate();
  });
  const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), look = new THREE.Vector3();
  root.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || keys.size || goal.on) return;
    aim(e);
    plane.constant = -pos.y - 1;
    if (ray.ray.intersectPlane(plane, look)) {
      wantFacing = Math.atan2(look.x - pos.x, look.z - pos.z);
      invalidate();
    }
  });

  /* Movement */
  const hits = (x, y, z) => solids.find(({ a, b }) =>
    x + HALF > a[0] && x - HALF < b[0] && z + HALF > a[2] && z - HALF < b[2] && y + HEIGHT > a[1] && y < b[1] - 1e-4);
  const route = createRouter({ solids, pads: PADS, hits, half: HALF, step: STEP });
  const inside = (x, z) => {
    const p = { x, z };
    return !keepInside(p, 0);
  };
  function nextPoint() {
    const next = goal.path.shift();
    if (!next) { goal.on = false; marker.visible = false; return; }
    goal.x = next.x; goal.z = next.z; goal.stuck = 0;
  }
  function plan() {
    goal.path = route(pos, goal.to, inside);
    goal.to = null;
    const end = goal.path.at(-1);
    marker.position.set(end.x, end.y + 0.03, end.z);
    marker.visible = !PADS.some((p) => p.from[0] === end.x && p.from[2] === end.z);
    nextPoint();
  }
  function launch(pad) {
    // High enough to clear the edge, and just fast enough to land on the spot.
    const [x, y, z] = pad.to, top = Math.max(pos.y, y) + 1.3;
    vel.y = Math.sqrt(2 * GRAVITY * (top - pos.y));
    const time = vel.y / GRAVITY + Math.sqrt((2 * (top - y)) / GRAVITY);
    flight = { x: (x - pos.x) / time, z: (z - pos.z) / time };
    grounded = false; pad.kick = 1;
    if (goal.on && !goal.to) nextPoint();
  }
  function slide(dx, dz) {
    const x = pos.x + dx, z = pos.z + dz;
    const wall = hits(x, pos.y, z);
    if (!wall) { pos.x = x; pos.z = z; return true; }
    const rise = wall.b[1] - pos.y;
    if (grounded && rise <= STEP && !hits(x, wall.b[1], z)) { pos.set(x, wall.b[1], z); return true; }
    return false;
  }
  function keepInside(p, margin) {
    // The edges of the screen are the edges of the level.
    const reach = [view.u - view.half * (view.w / view.h) + 0.8, 14.2];
    let u = (p.x - p.z) * DIAG, v = (p.x + p.z) * DIAG;
    const cu = THREE.MathUtils.clamp(u, reach[0] + margin, reach[1] - margin);
    const cv = THREE.MathUtils.clamp(v, -8, 12.4 - margin);
    const moved = cu !== u || cv !== v;
    if (moved) { p.x = (cu + cv) * DIAG; p.z = (cv - cu) * DIAG; }
    return moved;
  }

  function step(dt) {
    if (grounded && !flight) {
      const pad = pads.find(({ from, r }) => Math.abs(pos.y - from[1]) < 0.05 && Math.hypot(pos.x - from[0], pos.z - from[2]) < r);
      if (pad) launch(pad);
      else if (goal.to) plan();
    }
    let mx = 0, my = 0;
    for (const k of keys) { mx += MOVES[k][0]; my += MOVES[k][1]; }
    let dx = (mx - my) * DIAG, dz = (-mx - my) * DIAG;
    if (goal.on) {
      dx = goal.x - pos.x; dz = goal.z - pos.z;
      if (goal.to) dx = dz = 0;
      else if (!flight && Math.hypot(dx, dz) < 0.12) { nextPoint(); dx = dz = 0; }
    }
    const length = Math.hypot(dx, dz);
    if (flight) {
      wantFacing = Math.atan2(flight.x, flight.z);
      slide(flight.x * dt, 0); slide(0, flight.z * dt);
    } else if (length) {
      const s = (SPEED * dt) / length;
      wantFacing = Math.atan2(dx, dz);
      const movedX = slide(dx * s, 0), movedZ = slide(0, dz * s);
      if (goal.on && !(movedX && movedZ)) {
        jump();
        goal.stuck += dt;
        if (goal.stuck > 1.6) { goal.on = false; marker.visible = false; }
      }
    }
    keepInside(pos, 0);

    vel.y -= GRAVITY * dt;
    const fall = vel.y;
    const y = pos.y + vel.y * dt;
    const under = hits(pos.x, y, pos.z);
    if (y <= 0 || under) {
      if (vel.y <= 0) {
        pos.y = under && y > 0 ? under.b[1] : Math.max(0, under ? under.b[1] : 0);
        if (!grounded && fall < -4) squash = reduced.matches ? 0 : 0.16;
        grounded = true; flight = null;
      }
      vel.y = 0;
    } else {
      pos.y = y;
      if (vel.y < -1) grounded = false;
    }

    // Ball: push it from the side, bounce on it from above.
    const bx = ball.position.x - pos.x, bz = ball.position.z - pos.z, gap = Math.hypot(bx, bz);
    if (pos.y > BALL && pos.y < BALL * 2 + 0.05 && gap < BALL && fall < 0) {
      pos.y = BALL * 2 + 0.06; grounded = true; flight = null; jump(11.4); note();
    } else if (gap < BALL + HALF && pos.y < BALL) {
      const nx = bx / (gap || 1), nz = bz / (gap || 1), push = (length ? SPEED : 1) * 1.25;
      ballVel.set(nx * push, nz * push);
      ball.position.x = pos.x + nx * (BALL + HALF);
      ball.position.z = pos.z + nz * (BALL + HALF);
      note();
    }
    if (ballVel.lengthSq() > 0) {
      ballVel.multiplyScalar(Math.exp(-1.1 * dt));
      if (ballVel.length() < 0.06) ballVel.set(0, 0);
      const ox = ball.position.x, oz = ball.position.z;
      ball.position.x += ballVel.x * dt;
      ball.position.z += ballVel.y * dt;
      for (const { a, b } of solids) {
        if (a[1] > BALL) continue;
        const cx = THREE.MathUtils.clamp(ball.position.x, a[0], b[0]), cz = THREE.MathUtils.clamp(ball.position.z, a[2], b[2]);
        const ex = ball.position.x - cx, ez = ball.position.z - cz, d = Math.hypot(ex, ez);
        if (d >= BALL || d === 0) continue;
        const nx = ex / d, nz = ez / d, into = ballVel.x * nx + ballVel.y * nz;
        ball.position.x = cx + nx * BALL; ball.position.z = cz + nz * BALL;
        if (into < 0) { ballVel.x -= 1.7 * into * nx; ballVel.y -= 1.7 * into * nz; }
      }
      if (keepInside(ball.position, BALL)) ballVel.multiplyScalar(-0.6);
      const rx = ball.position.x - ox, rz = ball.position.z - oz, dist = Math.hypot(rx, rz);
      if (dist > 1e-6) ball.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(rz / dist, 0, -rx / dist), dist / BALL));
    }
  }

  /* Labels are real links that follow their platform. */
  root.querySelectorAll('[data-plot]').forEach((el) => { if (!PLOTS[el.dataset.plot]) el.remove(); });
  const labels = [...root.querySelectorAll('[data-plot]')].map((el) => ({ el, plot: PLOTS[el.dataset.plot], href: el.href }));
  const lights = root.querySelector('[data-lights]');
  const ballNote = root.querySelector('[data-ball]');
  let standing = null, onSwitch = false, noteTimer;
  function note() {
    if (!ballNote) return;
    ballNote.classList.add('on');
    clearTimeout(noteTimer);
    noteTimer = setTimeout(() => ballNote.classList.remove('on'), 5000);
  }
  const spot = new THREE.Vector3();
  function pin(el, x, y, z) {
    spot.set(x, y, z).project(camera);
    const half = el.offsetWidth / 2 + 8; // keep the whole label on screen
    const left = THREE.MathUtils.clamp(((spot.x + 1) / 2) * view.w, half, view.w - half);
    el.style.transform = `translate(${left.toFixed(1)}px, ${(((1 - spot.y) / 2) * view.h).toFixed(1)}px) translate(-50%, -100%)`;
  }
  function updateLabels() {
    const now = labels.find(({ plot }) => pos.x > plot.x[0] && pos.x < plot.x[1] && pos.z > plot.z[0] && pos.z < plot.z[1] && pos.y >= plot.y - 0.1) ?? null;
    if (now !== standing) {
      standing?.el.classList.remove('on');
      now?.el.classList.add('on');
      standing = now;
    }
    for (const { el, plot } of labels) pin(el, ...plot.label);
    if (lights) pin(lights, SWITCH.x - 1, 0.3, SWITCH.z - 1);
    if (ballNote) pin(ballNote, ball.position.x, BALL * 2 + 0.3, ball.position.z);
    const pressed = Math.hypot(pos.x - SWITCH.x, pos.z - SWITCH.z) < SWITCH.r + 0.2 && pos.y < 0.3;
    if (pressed && !onSwitch) toggleTheme();
    onSwitch = pressed;
    button.position.y = pressed ? 0.05 : 0.12;
  }
  lights?.addEventListener('click', toggleTheme);

  /* Draw only while something moves. */
  let frame = 0, last = 0, bank = 0;
  function invalidate() {
    if (!frame && visible) { last = performance.now(); frame = requestAnimationFrame(tick); }
  }
  function tick(time) {
    // A frame can carry a timestamp from before invalidate() ran, so never go backwards.
    const dt = THREE.MathUtils.clamp((time - last) / 1000, 0, 0.05);
    last = time; bank += dt;
    while (bank >= 1 / 120) { step(1 / 120); bank -= 1 / 120; }

    let turn = ((wantFacing - facing + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
    facing += turn * Math.min(1, dt * 14);
    squash = Math.max(0, squash - dt * 0.9);
    for (const pad of pads) {
      pad.kick = Math.max(0, pad.kick - dt * 3);
      pad.plate.position.y = 0.1 + pad.kick * 0.28;
    }
    player.position.copy(pos);
    player.rotation.y = facing;
    player.scale.set(1 + squash * 0.5, 1 - squash, 1 + squash * 0.5);

    const wantLight = currentTheme() === 'dark' ? 1 : 0;
    if (light !== wantLight) {
      light = THREE.MathUtils.clamp(light + Math.sign(wantLight - light) * dt * 3.2, 0, 1);
      applyLight();
    }
    const leaning = lean.ease(dt);
    if (leaning) placeCamera();
    updateLabels();
    renderer.render(scene, camera);
    root.classList.add('ready');

    const busy = leaning || keys.size || goal.on || !grounded || Math.abs(turn) > 0.01 || squash > 0 || pads.some((p) => p.kick > 0) || ballVel.lengthSq() > 0 || light !== wantLight;
    frame = busy && visible ? requestAnimationFrame(tick) : 0;
  }
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) invalidate(); else { keys.clear(); playing = false; }
  }).observe(root);
  new ResizeObserver(resize).observe(canvas);
  resize();
}
