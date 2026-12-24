/* Things marked data-tilt turn towards the mouse while it is over them. data-tilt="scene" follows the
   mouse anywhere on the page. Only for a real mouse; `isStill` says when motion is paused. */
export default function watchMouse(isStill) {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;

  const turning = new Map();
  let over = null;
  let frame = 0;
  let last = 0;

  const draw = (now) => {
    // The same speed on every screen, whatever its refresh rate.
    const pull = 1 - Math.exp(-Math.min(now - last, 60) / 120);
    last = now;
    turning.forEach((turn, el) => {
      turn.x += (turn.toX - turn.x) * pull;
      turn.y += (turn.toY - turn.y) * pull;
      const settled = Math.hypot(turn.toX - turn.x, turn.toY - turn.y) < 0.02;
      const angle = Math.hypot(turn.x, turn.y);
      el.style.rotate = angle > 0.03 ? `${turn.x.toFixed(3)} ${turn.y.toFixed(3)} 0 ${angle.toFixed(3)}deg` : '';
      if (settled) turning.delete(el);
      if (settled && (turn.toX || turn.toY)) resting.set(el, turn);
    });
    frame = turning.size ? requestAnimationFrame(draw) : 0;
  };

  // Where each element came to rest, so the next move starts from there.
  const resting = new WeakMap();
  const aim = (el, toX, toY) => {
    const turn = turning.get(el) || resting.get(el) || { x: 0, y: 0 };
    resting.delete(el);
    turning.set(el, Object.assign(turn, { toX, toY }));
    if (!frame) {
      last = window.performance.now();
      frame = requestAnimationFrame(draw);
    }
  };

  // The side under the mouse is pressed away. Large pieces turn less than small ones.
  const lean = (el, x, y, width) => {
    const most = Math.min(10, Math.max(3, 3400 / width));
    aim(el, -y * most, x * most);
  };

  const scenes = [...document.querySelectorAll('[data-tilt="scene"]')];

  const move = (e) => {
    if (e.pointerType !== 'mouse') return;
    const hit = isStill() ? null : e.target.closest?.('[data-tilt=""]') || null;
    if (over && over !== hit) aim(over, 0, 0);
    over = hit;
    if (hit) {
      const box = hit.getBoundingClientRect();
      const part = (at, start, size) => Math.max(-1, Math.min(1, ((at - start) / size) * 2 - 1));
      lean(hit, part(e.clientX, box.left, box.width), part(e.clientY, box.top, box.height), box.width);
    }
    if (isStill() || window.scrollY > window.innerHeight) return;
    scenes.forEach((el) => {
      lean(el, (e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1, 560);
    });
  };
  const leave = () => {
    scenes.forEach((el) => aim(el, 0, 0));
    if (over) aim(over, 0, 0);
    over = null;
  };

  document.addEventListener('pointermove', move, { passive: true });
  document.documentElement.addEventListener('pointerleave', leave);
  return () => {
    document.removeEventListener('pointermove', move);
    document.documentElement.removeEventListener('pointerleave', leave);
    cancelAnimationFrame(frame);
    turning.forEach((turn, el) => el.style.removeProperty('rotate'));
  };
}
