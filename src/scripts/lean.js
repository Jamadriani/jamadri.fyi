// The camera leans a little toward the mouse, with a soft delay.
const still = matchMedia('(prefers-reduced-motion: reduce)');

export function followMouse(wake) {
  let toX = 0, toY = 0;
  const lean = {
    x: 0, y: 0,
    ease(dt) {
      const k = 1 - Math.exp(-dt * 3.5);
      lean.x += (toX - lean.x) * k;
      lean.y += (toY - lean.y) * k;
      return Math.abs(toX - lean.x) + Math.abs(toY - lean.y) > 0.002;
    },
  };
  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || still.matches) return;
    toX = (e.clientX / innerWidth) * 2 - 1;
    toY = 1 - (e.clientY / innerHeight) * 2;
    wake();
  }, { passive: true });
  return lean;
}
