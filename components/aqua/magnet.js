/* Main buttons lean towards a mouse that comes near, and spring back when it leaves.
   Only for a real mouse; `isStill` says when motion is paused. */
import aqua from './aqua.module.css';

const REACH = 60; // px around the button where it starts to feel the mouse
const MOST = 11; // px it moves at most

const BUTTONS = `.btn:not(:disabled), .${aqua.b1}, .${aqua.b2}, [data-magnet]`;

export default function watchMagnets(isStill) {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;

  const moving = new Map();
  let mouse = null;
  let frame = 0;
  let last = 0;

  const aim = () => {
    let nearest = null;
    let least = REACH;
    if (mouse && !isStill()) {
      document.querySelectorAll(BUTTONS).forEach((el) => {
        const box = el.getBoundingClientRect();
        const at = moving.get(el) || { x: 0, y: 0 };
        const x = mouse.x - (box.left - at.x + box.width / 2);
        const y = mouse.y - (box.top - at.y + box.height / 2);
        const away = Math.hypot(Math.max(Math.abs(x) - box.width / 2, 0), Math.max(Math.abs(y) - box.height / 2, 0));
        if (box.width && away < least) {
          least = away;
          nearest = { el, x, y };
        }
      });
    }
    moving.forEach((at) => { at.toX = 0; at.toY = 0; });
    if (!nearest) return;
    const pull = (1 - least / REACH) * 0.3;
    const within = (value) => Math.max(-MOST, Math.min(MOST, value * pull));
    const at = moving.get(nearest.el) || { x: 0, y: 0, vx: 0, vy: 0 };
    moving.set(nearest.el, Object.assign(at, { toX: within(nearest.x), toY: within(nearest.y) }));
  };

  const draw = (now) => {
    const time = Math.min(now - last, 32) / 1000;
    last = now;
    aim();
    let busy = false;
    moving.forEach((at, el) => {
      at.vx += ((at.toX - at.x) * 320 - at.vx * 22) * time;
      at.vy += ((at.toY - at.y) * 320 - at.vy * 22) * time;
      at.x += at.vx * time;
      at.y += at.vy * time;
      const rests = Math.hypot(at.toX - at.x, at.toY - at.y) < 0.05 && Math.hypot(at.vx, at.vy) < 1;
      if (rests && !at.toX && !at.toY) {
        el.style.translate = '';
        moving.delete(el);
        return;
      }
      el.style.translate = `${at.x.toFixed(2)}px ${at.y.toFixed(2)}px`;
      if (!rests) busy = true;
    });
    frame = busy ? requestAnimationFrame(draw) : 0;
  };

  const wake = () => {
    if (frame) return;
    last = window.performance.now();
    frame = requestAnimationFrame(draw);
  };
  const move = (e) => {
    if (e.pointerType !== 'mouse') return;
    mouse = { x: e.clientX, y: e.clientY };
    wake();
  };
  const leave = () => {
    mouse = null;
    wake();
  };

  document.addEventListener('pointermove', move, { passive: true });
  document.documentElement.addEventListener('pointerleave', leave);
  return () => {
    document.removeEventListener('pointermove', move);
    document.documentElement.removeEventListener('pointerleave', leave);
    cancelAnimationFrame(frame);
    moving.forEach((at, el) => { el.style.translate = ''; });
  };
}
