// A model you can turn by dragging it, or with the arrow keys. Inside a .build
// section it is also put together as you scroll.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { followMouse } from './lean.js';
import { createBuild } from './build.js';

// Where the little figure stands on the line when each step begins.
const STARTS = [0, 0.24, 0.68, 1];

export function startViewer(root) {
  const canvas = root.querySelector('canvas');
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  } catch {
    root.closest('.build')?.classList.add('still');
    return;
  }
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  const scene = new THREE.Scene();
  const room = new THREE.PMREMGenerator(renderer);
  scene.environment = room.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 1.15;
  const sun = new THREE.DirectionalLight('#fff', 2.4);
  sun.position.set(-2.5, 4.5, 3);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.radius = 6;
  sun.shadow.normalBias = 0.01;
  Object.assign(sun.shadow.camera, { left: -2, right: 2, top: 2, bottom: -2, far: 12 });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), new THREE.ShadowMaterial({ opacity: 0.2 }));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(sun, ground);
  const camera = new THREE.PerspectiveCamera(24, 1, 0.1, 30);
  const turntable = new THREE.Group();
  scene.add(turntable);

  let angle = -1.15, spin = 0, frame = 0, drag = null, last = 0, distance = 6;
  let seen = true;
  const draw = () => { if (!frame && seen) { last = performance.now(); frame = requestAnimationFrame(render); } };

  // Scrolling sets where the build should be, and the build eases after it.
  const track = root.closest('.build'), pin = track?.querySelector('.pin');
  const steps = track ? [...track.querySelectorAll('.steps li')] : [], figure = track?.querySelector('.walk b');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  let update = null, near = null, at = 1;
  function scrolled() {
    const top = track.getBoundingClientRect().top, bar = 64, travel = track.offsetHeight - pin.offsetHeight;
    if (travel < 10) return [1, 1];
    return [(innerHeight - top) / (innerHeight - bar), (bar - top) / travel].map((v) => THREE.MathUtils.clamp(v, 0, 1));
  }
  function follow(dt) {
    const [toNear, toAt] = scrolled(), ease = near === null ? 1 : 1 - Math.exp(-dt * 7);
    near = near === null ? toNear : near + (toNear - near) * ease;
    at += (toAt - at) * ease;
    const moving = Math.abs(toNear - near) + Math.abs(toAt - at) > 0.0004;
    if (!moving) { near = toNear; at = toAt; }
    update(near, at, calm.matches);
    const now = at < STARTS[1] ? 0 : at < STARTS[2] ? 1 : 2;
    steps.forEach((el, i) => el.toggleAttribute('data-now', i === now));
    const along = (now + (at - STARTS[now]) / (STARTS[now + 1] - STARTS[now])) / 3;
    figure.style.transform = `translateX(${(along * 100).toFixed(2)}%)`;
    return moving;
  }
  const lean = followMouse(draw);

  function render(time) {
    frame = 0;
    const dt = THREE.MathUtils.clamp((time - last) / 1000, 0, 0.05);
    let more = lean.ease(dt);
    if (update && follow(dt)) more = true;
    if (!drag && Math.abs(spin) > 0.0005) { angle += spin; spin *= 0.94; more = true; }
    turntable.rotation.y = angle - (update && !calm.matches ? (1 - at) * 2.6 : 0);
    const turn = lean.x * 0.16;
    camera.position.set(Math.sin(turn) * distance, 1.0 + distance * (0.26 + lean.y * 0.05), Math.cos(turn) * distance);
    camera.lookAt(0, update ? 1.08 : 0.98, 0);
    renderer.render(scene, camera);
    if (more && seen) { last = time; frame = requestAnimationFrame(render); }
  }
  function resize() {
    const { width, height } = canvas.getBoundingClientRect();
    if (!width || !height) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    distance = (track ? 6.9 : 6.1) * Math.max(1, 0.86 / camera.aspect);
    camera.updateProjectionMatrix();
    draw();
  }
  new GLTFLoader().load(root.dataset.model, ({ scene: model }) => {
    const box = new THREE.Box3().setFromObject(model), size = box.getSize(new THREE.Vector3()), centre = box.getCenter(new THREE.Vector3());
    const scale = 2 / size.y;
    model.scale.multiplyScalar(scale);
    model.position.set(-centre.x * scale, -box.min.y * scale, -centre.z * scale);
    model.traverse((o) => { if (o.isMesh) o.castShadow = o.receiveShadow = true; });
    turntable.add(model);
    if (track) {
      update = createBuild(model, scale);
      addEventListener('scroll', draw, { passive: true });
    }
    new ResizeObserver(resize).observe(canvas);
    new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; draw(); }).observe(canvas);
    resize();
    root.classList.add('ready');
  });
  canvas.addEventListener('pointerdown', (e) => { drag = e.clientX; spin = 0; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', (e) => {
    if (drag === null) return;
    spin = (e.clientX - drag) * 0.008;
    angle += spin; drag = e.clientX;
    draw();
  });
  const release = () => { drag = null; if (matchMedia('(prefers-reduced-motion: reduce)').matches) spin = 0; draw(); };
  canvas.addEventListener('pointerup', release);
  canvas.addEventListener('pointercancel', release);
  canvas.addEventListener('keydown', (e) => {
    const by = { ArrowLeft: -0.2, ArrowRight: 0.2 }[e.key];
    if (by) { e.preventDefault(); angle += by; draw(); }
  });
}
