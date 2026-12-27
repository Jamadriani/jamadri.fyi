// The GlassBar section, played by scrolling: the Windows taskbar turns clear, a window
// is maximized and the bar frosts over, then the window is restored.
const STARTS = [0, 0.3, 0.68, 1]; // where the little figure stands when each step begins
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const clamp = (v) => Math.min(1, Math.max(0, v));
const part = (v, from, to) => clamp((v - from) / (to - from));
const soft = (v, from, to) => { const t = part(v, from, to); return t * t * (3 - 2 * t); };

export function startDesktop(track) {
  const pin = track.querySelector('.pin'), desk = track.querySelector('.desk');
  const steps = [...track.querySelectorAll('.steps li')], figure = track.querySelector('.walk b');
  let at = null, frame = 0, last = 0, seen = false;

  const scrolled = () => clamp((64 - track.getBoundingClientRect().top) / Math.max(1, track.offsetHeight - pin.offsetHeight));
  function show() {
    const now = at < STARTS[1] ? 0 : at < STARTS[2] ? 1 : 2;
    // With animations turned off the window jumps between its two sizes instead of growing.
    const open = calm.matches ? Number(now === 1) : soft(at, 0.32, 0.48) * (1 - soft(at, 0.7, 0.84));
    const glass = calm.matches ? open : part(at, 0.44, 0.52) * (1 - part(at, 0.7, 0.78));
    const native = calm.matches ? Number(at < 0.1) : 1 - part(at, 0.05, 0.18);
    for (const [name, value] of Object.entries({ open, glass, native })) desk.style.setProperty(`--${name}`, value.toFixed(4));
    steps.forEach((el, i) => el.toggleAttribute('data-now', i === now));
    const along = (now + (at - STARTS[now]) / (STARTS[now + 1] - STARTS[now])) / 3;
    figure.style.transform = `translateX(${(along * 100).toFixed(2)}%)`;
  }
  function tick(time) {
    const to = scrolled(), dt = Math.min(0.05, Math.max(0, (time - last) / 1000));
    last = time;
    at = at === null ? to : at + (to - at) * (1 - Math.exp(-dt * 7));
    const moving = Math.abs(to - at) > 0.0004;
    if (!moving) at = to;
    show();
    frame = moving && seen ? requestAnimationFrame(tick) : 0;
  }
  const wake = () => { if (!frame && seen) { last = performance.now(); frame = requestAnimationFrame(tick); } };
  new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; wake(); }).observe(track);
  addEventListener('scroll', wake, { passive: true });
  addEventListener('resize', wake);
  calm.addEventListener('change', wake);
}
