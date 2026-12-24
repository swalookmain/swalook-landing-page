'use client';

/* Bottles with liquid in them. Pressing one uses some of it: the level drops, the liquid sloshes,
   and the low-stock message appears. Pressing an empty one fills it again.
   The movement of the liquid is from "Slosh Gauge" by React Bits (https://reactbits.dev), drawn here
   with a clip path instead of WebGL. Licence: ./LICENSE.md
   Names and levels are sample data. */
import { useEffect, useRef, useState } from 'react';
import { useCalm, useStill } from '@/components/aqua/AquaMotion';
import styles from '@/components/aqua/scenes.module.css';

// [name, full name, bottle height in px, level at first, level now, colour]
const SHELF = [
  ['Shampoo', 'Shampoo', 128, 97, 82, 'k1'],
  ['Colour', 'Colour 7.1', 96, 88, 18, 'k2'],
  ['Serum', 'Serum', 112, 71, 60, 'k3'],
  ['Wax', 'Wax', 80, 52, 38, 'k4'],
];
const LOW = 25;
const USE = 22;
const WIDTH = 42;
const STEP = 1 / 120;
const clamp = (value, least, most) => Math.min(most, Math.max(least, value));

const pourInto = (level) => ({ goal: level, level, speed: 0, lean: 0, leaning: 0, curl: 0, curling: 0, stir: 0, time: 0 });

/* One step of the liquid: a spring for the level, and two more for how the surface leans and curls. */
function flow(s, dt) {
  s.time += dt;
  s.stir *= Math.exp(-dt * 0.9);
  const steps = Math.ceil(dt / STEP);
  const h = dt / steps;
  for (let i = 0; i < steps; i += 1) {
    s.speed += (110 * (s.goal - s.level) - 13 * s.speed) * h;
    const force = Math.tanh(s.speed / 150) * 0.34;
    s.curling += (390 * (force * 0.5 - s.curl) - 11 * s.curling) * h;
    s.curl += s.curling * h;
    s.leaning += (192 * (force * 2.7 - s.lean) - 7 * s.leaning) * h;
    s.lean += s.leaning * h;
    s.level = clamp(s.level + s.speed * h, 0, 100);
  }
  const moving = Math.abs(s.goal - s.level) + Math.abs(s.speed) / 20 + Math.abs(s.leaning) + Math.abs(s.lean) * 4 + s.stir * 6;
  return moving > 0.08;
}

function paint(el, s, height) {
  const y = height * (1 - s.level / 100);
  const swell = s.stir * 0.07;
  const lean = clamp(s.lean * 0.16, -0.24, 0.24) + swell * Math.sin(s.time * 5.2);
  const curl = clamp(s.curl * 0.3, -0.12, 0.12) + swell * 0.6 * Math.sin(s.time * 7.4 + 1);
  const left = y - WIDTH * (lean + curl);
  const right = y + WIDTH * (lean - curl);
  const bend = 2.67 * WIDTH * curl;
  el.style.clipPath = `path("M0 ${left} C${WIDTH * 0.33} ${left + bend} ${WIDTH * 0.67} ${right + bend} ${WIDTH} ${right} V${height} H0 Z")`;
}

export default function StockBottles() {
  const box = useRef(null);
  const liquids = useRef([]);
  const state = useRef(null);
  const run = useRef(null);
  const [levels, setLevels] = useState(SHELF.map((bottle) => bottle[4]));
  const [note, setNote] = useState({ text: 'Colour 7.1 is running low', low: true });
  const calm = useCalm();
  const still = useStill();
  const quiet = calm || still;

  useEffect(() => {
    if (!state.current) state.current = SHELF.map((bottle) => pourInto(bottle[4]));
    let frame = 0;
    let last = 0;
    const draw = (now) => {
      const dt = clamp((now - last) / 1000, 0.001, 0.05);
      last = now;
      let busy = false;
      state.current.forEach((s, i) => {
        if (quiet) Object.assign(s, pourInto(s.goal));
        else if (flow(s, dt)) busy = true;
        else Object.assign(s, pourInto(s.goal));
        if (liquids.current[i]) paint(liquids.current[i], s, SHELF[i][2] - 4);
      });
      frame = busy ? window.requestAnimationFrame(draw) : 0;
    };
    run.current = () => {
      if (frame) return;
      last = window.performance.now();
      frame = window.requestAnimationFrame(draw);
    };

    // Further down the page the bottles start fuller, and drain when they come into view.
    const el = box.current;
    let watch;
    if (!quiet && !el.hasAttribute('data-poured') && 'IntersectionObserver' in window) {
      const below = el.getBoundingClientRect().top > window.innerHeight;
      if (below) {
        state.current = SHELF.map((bottle) => pourInto(bottle[3]));
        state.current.forEach((s, i) => paint(liquids.current[i], s, SHELF[i][2] - 4));
        el.setAttribute('data-full', '');
      }
      watch = new window.IntersectionObserver(([seen]) => {
        if (!seen.isIntersecting) return;
        watch.disconnect();
        el.setAttribute('data-poured', '');
        el.removeAttribute('data-full');
        state.current.forEach((s, i) => {
          s.goal = SHELF[i][4];
          s.stir = 1;
        });
        run.current();
      }, { threshold: 0.6 });
      watch.observe(el);
    }
    if (quiet) {
      el.removeAttribute('data-full');
      state.current.forEach((s, i) => { if (!el.hasAttribute('data-poured')) s.goal = SHELF[i][4]; });
      run.current();
    }
    return () => {
      watch?.disconnect();
      window.cancelAnimationFrame(frame);
    };
  }, [quiet]);

  const press = (i) => {
    const [, full] = SHELF[i];
    const refill = levels[i] <= 8;
    const next = refill ? 100 : Math.max(4, levels[i] - USE);
    const all = levels.map((level, n) => (n === i ? next : level));
    setLevels(all);
    if (refill) setNote({ text: `${full} is back in stock`, low: false });
    else if (next < LOW) setNote({ text: `${full} is running low`, low: true });
    state.current[i].goal = next;
    state.current[i].stir = 1;
    run.current();
  };

  // Brushing past a bottle stirs it.
  const stir = (i, e) => {
    if (e.pointerType !== 'mouse' || quiet) return;
    const s = state.current[i];
    s.leaning += clamp(e.movementX, -14, 14) * 0.22;
    s.stir = Math.max(s.stir, 0.6);
    run.current();
  };

  return (
    <div ref={box} className={styles.bot} role="group" aria-label="Stock levels you can try">
      <span className={`${styles.low} ${note.low ? '' : styles.inStock}`} role="status">{note.text}</span>
      <div className={styles.shelf}>
        {SHELF.map(([name, , height, , , tone], i) => (
          <button
            key={name}
            type="button"
            aria-label={levels[i] <= 8 ? `${name}, ${levels[i]}% left. Fill it again` : `${name}, ${levels[i]}% left. Use some`}
            onClick={() => press(i)}
            onPointerMove={(e) => stir(i, e)}
          >
            <em style={{ height }}>
              <i ref={(el) => { liquids.current[i] = el; }} className={styles[tone]} style={{ clipPath: `inset(${100 - SHELF[i][4]}% 0 0)` }} />
            </em>
            {name}
          </button>
        ))}
      </div>
      <p className={styles.tryIt}>Tap a bottle to use some</p>
    </div>
  );
}
