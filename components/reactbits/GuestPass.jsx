'use client';

/* A membership card with a guest pass that can be pulled off.
   The perforation, the paper fibres and the tear are from "Tear Ticket" by React Bits
   (https://reactbits.dev), cut down to this one card. Licence: ./LICENSE.md
   The plan shown is sample data. */
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { FaCrown } from 'react-icons/fa6';
import { useCalm } from '@/components/aqua/AquaMotion';
import styles from './reactbits.module.css';

const WIDTH = 360;
const HEIGHT = 190;
const PASS = 126; // width of the part that comes off
const CORNER = 18;
const HOLES = 9;
const HOLE = 6;
const NOTCH = 7;
const STRETCH = 26; // px a fibre stretches before it snaps
const LIMIT = (28 * Math.PI) / 180;
const GRAVITY = 2400;
const useLayout = typeof window === 'undefined' ? useEffect : useLayoutEffect;
const clamp = (value, least, most) => Math.min(most, Math.max(least, value));
const n = (value) => value.toFixed(2);

/* Outlines of the two parts, and the paper bridges between the holes that hold them together. */
const CARD = (() => {
  const x = WIDTH - PASS;
  const r = HOLE / 2;
  const bridge = (HEIGHT - 2 * NOTCH - HOLES * HOLE) / (HOLES + 1);
  const arc = (radius, sweep, toX, toY) => `A${n(radius)} ${n(radius)} 0 0 ${sweep} ${n(toX)} ${n(toY)}`;
  const bridges = Array.from({ length: HOLES + 1 }, (_, i) => {
    const top = NOTCH + i * (bridge + HOLE);
    return { top, end: top + bridge, x, y: top + bridge / 2 };
  });
  let body = `M${CORNER} 0L${x - NOTCH} 0${arc(NOTCH, 0, x, NOTCH)}`;
  bridges.forEach(({ end }, i) => {
    body += `L${x} ${n(end)}`;
    if (i < HOLES) body += arc(r, 0, x, end + HOLE);
  });
  body += `${arc(NOTCH, 0, x - NOTCH, HEIGHT)}L${CORNER} ${HEIGHT}${arc(CORNER, 1, 0, HEIGHT - CORNER)}L0 ${CORNER}${arc(CORNER, 1, CORNER, 0)}Z`;
  let pass = `M${x + NOTCH} 0L${WIDTH - CORNER} 0${arc(CORNER, 1, WIDTH, CORNER)}L${WIDTH} ${HEIGHT - CORNER}${arc(CORNER, 1, WIDTH - CORNER, HEIGHT)}L${x + NOTCH} ${HEIGHT}${arc(NOTCH, 0, x, HEIGHT - NOTCH)}`;
  for (let i = HOLES; i >= 0; i -= 1) {
    pass += `L${x} ${n(bridges[i].top)}`;
    if (i > 0) pass += arc(r, 0, x, bridges[i].top - HOLE);
  }
  pass += `${arc(NOTCH, 0, x + NOTCH, 0)}Z`;
  return { x, body, pass, bridges };
})();

const atRest = () => ({
  phase: 'idle', pointer: null, sign: 1, hingeY: NOTCH, grab: [0, 0], from: [0, 0], at: [0, 0], start: 0,
  turn: 0, turning: 0, x: 0, y: 0, vx: 0, vy: 0, spin: 0, seen: 0, fade: 1, age: 0, snapped: [], frame: 0, last: 0,
});

export default function GuestPass() {
  const box = useRef(null);
  const pass = useRef(null);
  const fibres = useRef([]);
  const sim = useRef(null);
  const byKey = useRef(false); // keep the keyboard focus on the card when the pass comes and goes
  const [gone, setGone] = useState(false);
  const [fit, setFit] = useState(1);
  const calm = useCalm();
  if (!sim.current) sim.current = atRest();

  useLayout(() => {
    const el = box.current;
    const measure = () => setFit(Math.min(1, el.clientWidth / WIDTH) || 1);
    measure();
    if (!('ResizeObserver' in window)) return undefined;
    const watch = new window.ResizeObserver(measure);
    watch.observe(el);
    return () => watch.disconnect();
  }, []);
  useEffect(() => () => window.cancelAnimationFrame(sim.current.frame), []);
  useEffect(() => {
    if (byKey.current) box.current.querySelector('[data-next]')?.focus();
    byKey.current = false;
  }, [gone]);

  // Where a point of the pass is now.
  const place = (px, py) => {
    const s = sim.current;
    const [sin, cos] = [Math.sin(s.turn * s.sign), Math.cos(s.turn * s.sign)];
    const [dx, dy] = [px - CARD.x, py - s.hingeY];
    return [CARD.x + dx * cos - dy * sin + s.x, s.hingeY + dx * sin + dy * cos + s.y];
  };

  const paint = () => {
    const s = sim.current;
    const el = pass.current;
    el.style.transformOrigin = `${CARD.x}px ${s.hingeY}px`;
    el.style.transform = s.phase === 'idle' ? '' : `translate(${n(s.x)}px, ${n(s.y)}px) rotate(${((s.turn * s.sign * 180) / Math.PI).toFixed(2)}deg)`;
    el.style.opacity = s.fade;
    CARD.bridges.forEach(({ x, y }, i) => {
      const fibre = fibres.current[i];
      const [tx, ty] = place(x, y);
      const gap = Math.hypot(tx - x, ty - y);
      const shows = s.phase !== 'idle' && !s.snapped[i] && gap > 0.4;
      fibre.style.opacity = shows ? 1 : 0;
      if (!shows) return;
      const sag = gap * 0.18;
      fibre.setAttribute('d', `M${n(x)} ${n(y - 2)}Q${n((x + tx) / 2)} ${n((y + ty) / 2 + sag)} ${n(tx)} ${n(ty - 2)}M${n(x)} ${n(y + 2)}Q${n((x + tx) / 2)} ${n((y + ty) / 2 - sag)} ${n(tx)} ${n(ty + 2)}`);
      fibre.style.strokeWidth = n(2.2 - 1.5 * clamp(gap / STRETCH, 0, 1));
    });
  };

  const finish = () => {
    window.cancelAnimationFrame(sim.current.frame);
    sim.current = atRest();
    setGone(true);
  };

  const step = (now) => {
    const s = sim.current;
    const dt = clamp((now - s.last) / 1000, 0.001, 0.034);
    const near = (time) => 1 - Math.exp(-dt / time);
    s.last = now;
    if (s.phase === 'held') {
      const holding = 1 - s.snapped.filter(Boolean).length / CARD.bridges.length;
      const angle = Math.atan2(s.at[1] - s.hingeY, s.at[0] - CARD.x) - s.start;
      const want = clamp(Math.atan2(Math.sin(angle), Math.cos(angle)) * s.sign * (1 - 0.45 * holding), 0, LIMIT + 0.1);
      s.turn += (want - s.turn) * near(0.035);
      s.x += (clamp((s.at[0] - s.from[0]) * 0.07, -2, 7) - s.x) * near(0.05);
      s.y += (clamp((s.at[1] - s.from[1]) * 0.05, -3, 3) - s.y) * near(0.05);
      const pulled = s.at[0] - s.from[0] > 70; // pulled straight off
      CARD.bridges.forEach(({ y }, i) => {
        const stretch = 2 * Math.abs(y - s.hingeY) * Math.sin(s.turn / 2) + Math.hypot(s.x, s.y);
        if (pulled || stretch > STRETCH || s.turn >= LIMIT) s.snapped[i] = true;
      });
      if (CARD.bridges.every((_, i) => s.snapped[i])) s.phase = 'free';
    } else if (s.phase === 'free') {
      const [gx, gy] = place(...s.grab);
      s.x += (s.at[0] - gx) * near(0.045);
      s.y += (s.at[1] - gy) * near(0.045);
      s.turn += (LIMIT * 0.55 + clamp(s.vx * 0.0009 * s.sign, -0.3, 0.3) - s.turn) * near(0.12);
    } else if (s.phase === 'drop') {
      s.age += dt;
      s.vy += GRAVITY * dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.turn += s.spin * dt;
      s.fade = clamp(1 - (s.age - 0.16) / 0.42, 0, 1);
      if (!s.fade) {
        finish();
        return;
      }
    } else if (s.phase === 'back') {
      s.turning += (-300 * s.turn - 24 * s.turning) * dt;
      s.turn += s.turning * dt;
      s.x += -s.x * near(0.07);
      s.y += -s.y * near(0.07);
      if (Math.abs(s.turn) + Math.abs(s.turning) / 20 + Math.hypot(s.x, s.y) / 40 < 0.004) {
        sim.current = atRest();
        paint();
        return;
      }
    }
    paint();
    s.frame = window.requestAnimationFrame(step);
  };

  const run = () => {
    const s = sim.current;
    window.cancelAnimationFrame(s.frame);
    s.last = window.performance.now();
    s.frame = window.requestAnimationFrame(step);
  };

  const local = (e) => {
    const area = box.current.getBoundingClientRect();
    const scale = area.width / box.current.offsetWidth * fit || 1;
    return [(e.clientX - area.left) / scale, (e.clientY - area.top) / scale];
  };

  const down = (e) => {
    if (e.button !== 0 || sim.current.phase === 'drop') return;
    window.cancelAnimationFrame(sim.current.frame);
    const s = atRest();
    sim.current = s;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    s.pointer = e.pointerId;
    s.from = local(e);
    s.at = s.from;
    s.grab = s.from;
    // It tears from the end nearer to the hand, and turns around the other end.
    const top = s.from[1] < HEIGHT / 2;
    s.hingeY = top ? HEIGHT - NOTCH : NOTCH;
    s.sign = top ? 1 : -1;
    s.start = Math.atan2(s.from[1] - s.hingeY, s.from[0] - CARD.x);
    s.seen = window.performance.now();
    s.phase = 'held';
    if (!calm) run();
  };
  const move = (e) => {
    const s = sim.current;
    if (s.pointer !== e.pointerId) return;
    const at = local(e);
    const now = window.performance.now();
    const passed = Math.max(0.004, (now - s.seen) / 1000);
    s.vx += ((at[0] - s.at[0]) / passed - s.vx) * 0.35;
    s.vy += ((at[1] - s.at[1]) / passed - s.vy) * 0.35;
    s.seen = now;
    s.at = at;
  };
  const up = (e) => {
    const s = sim.current;
    if (s.pointer !== e.pointerId) return;
    s.pointer = null;
    if (calm) {
      if (e.type === 'pointerup' && Math.hypot(s.at[0] - s.from[0], s.at[1] - s.from[1]) > 28) finish();
      else sim.current = atRest();
      return;
    }
    if (s.phase === 'free' && e.type === 'pointerup') {
      const held = window.performance.now() - s.seen > 80;
      s.vx = held ? 0 : clamp(s.vx, -1600, 1600);
      s.vy = held ? 0 : clamp(s.vy, -1600, 1200);
      s.spin = clamp(s.vx * 0.004, -6, 6) + 1.2 * s.sign;
      s.phase = 'drop';
    } else {
      s.phase = 'back';
    }
    run();
  };
  const key = (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    e.preventDefault();
    if (e.repeat) return;
    byKey.current = true;
    finish();
  };

  return (
    <div className={styles.ticket}>
      <div ref={box} className={styles.ticketBox} style={{ height: HEIGHT * fit }}>
        <div className={styles.ticketStage} style={{ width: WIDTH, height: HEIGHT, transform: `scale(${fit})` }}>
          <div className={styles.member} style={{ clipPath: `path("${CARD.body}")`, paddingRight: PASS + 14 }}>
            <FaCrown aria-hidden="true" />
            <b>Gold Club</b>
            <span>10% off every visit</span>
          </div>
          <svg className={styles.fibres} viewBox={`0 0 ${WIDTH} ${HEIGHT}`} aria-hidden="true">
            {CARD.bridges.map(({ y }, i) => <path key={y} ref={(el) => { fibres.current[i] = el; }} />)}
          </svg>
          {gone ? (
            <button
              type="button"
              className={styles.again}
              style={{ left: CARD.x + 12 }}
              data-next=""
              onClick={(e) => {
                byKey.current = e.detail === 0;
                setGone(false);
              }}
            >
              Get a new pass
            </button>
          ) : (
            <div
              ref={pass}
              className={styles.pass}
              data-next=""
              role="button"
              tabIndex={0}
              aria-label="Tear off the guest pass"
              onPointerDown={down}
              onPointerMove={move}
              onPointerUp={up}
              onPointerCancel={up}
              onKeyDown={key}
            >
              <div style={{ clipPath: `path("${CARD.pass}")`, paddingLeft: CARD.x + 16 }}>
                <b>Guest pass</b>
                <span>For a friend</span>
              </div>
            </div>
          )}
        </div>
      </div>
      <p role="status">{gone ? 'Shared with a friend' : 'Pull the guest pass off'}</p>
    </div>
  );
}
