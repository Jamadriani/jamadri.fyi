// A model you can turn by dragging it, or with the arrow keys.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export function startViewer(root) {
  const canvas = root.querySelector('canvas');
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  } catch { return; }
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

  let angle = -1.15, spin = 0, frame = 0, drag = null;
  const draw = () => { if (!frame) frame = requestAnimationFrame(render); };
  function render() {
    frame = 0;
    if (!drag && Math.abs(spin) > 0.0005) { angle += spin; spin *= 0.94; draw(); }
    turntable.rotation.y = angle;
    renderer.render(scene, camera);
  }
  function resize() {
    const { width, height } = canvas.getBoundingClientRect();
    if (!width || !height) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    const distance = 6.1 * Math.max(1, 0.86 / camera.aspect);
    camera.position.set(0, 1.0 + distance * 0.26, distance);
    camera.lookAt(0, 0.98, 0);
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
    new ResizeObserver(resize).observe(canvas);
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
