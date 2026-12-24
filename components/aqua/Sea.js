'use client';

import { useEffect, useRef } from 'react';
import { PauseButton, useCalm, useStill } from './AquaMotion';
import { Tool, Wave, cx } from './parts';
import styles from './aqua.module.css';

/* The water under every page opening, drawn as a real surface in perspective: a grid of points lifted by
   four waves, plus rings where the visitor touches it. The salon tools ride on the same waves.
   The flat drawing (Wave) takes over in browsers without WebGL and on devices too slow for it. */

// [height in px, along x, along z, speed, offset]
const WAVES = [
  [23, 1.5, 0.9, 0.85, 0],
  [15, -1.15, 2.3, 1.2, 1.3],
  [8, 3.1, 1.7, 1.6, 4.1],
  [4, -4.3, 3.6, 2.1, 2.2],
];
const RINGS = 5;
const FAR = 2.8; // how much further away the back edge is than the front edge
const COLUMNS = 180;
const ROWS = 28;

const glsl = (n) => (Number.isInteger(n) ? `${n}.0` : `${n}`);

const HEIGHT = `
uniform float time;
uniform vec3 rings[${RINGS}];
float height(vec2 p) {
  float h = 0.0;
  ${WAVES.map(([a, x, z, w, o]) => `h += ${glsl(a)} * sin(p.x * ${glsl(x)} + p.y * ${glsl(z)} + time * ${glsl(w)} + ${glsl(o)});`).join('\n  ')}
  for (int i = 0; i < ${RINGS}; i++) {
    float d = distance(p, rings[i].xy) - rings[i].z * 1.1;
    h += 20.0 * exp(-rings[i].z * 1.5) * exp(-d * d * 18.0) * cos(d * 14.0);
  }
  return h;
}`;

const VERTEX = `
attribute vec2 at;
uniform vec4 view; // width, height, top line, reach
uniform float lens; // px: a longer lens shows less water
varying vec2 spot;
varying float near;
varying float down;
${HEIGHT}
void main() {
  float inverse = mix(${glsl(1 / FAR)}, 1.0, at.y);
  float screenX = (at.x - 0.5) * view.x;
  spot = vec2(screenX / inverse / lens, 1.0 / inverse);
  float y = view.z + (view.w - height(spot)) * inverse;
  near = at.y;
  down = y / view.y;
  gl_Position = vec4(at.x * 2.0 - 1.0, 1.0 - y / view.y * 2.0, 0.5 - at.y * 0.5, 1.0);
}`;

const FRAGMENT = `
precision highp float;
varying vec2 spot;
varying float near;
varying float down;
${HEIGHT}
void main() {
  vec3 light = vec3(0.651, 0.925, 0.969);
  vec3 water = vec3(0.373, 0.839, 0.918);
  vec3 shade = vec3(0.176, 0.702, 0.808);
  float h = height(spot);
  vec2 slope = vec2(height(spot + vec2(0.02, 0.0)) - h, height(spot + vec2(0.0, 0.02)) - h) / 3.2;
  float lit = -(slope.x * 0.7 + slope.y * 0.85);
  vec3 color = mix(water, light, smoothstep(0.03, 0.2, lit) * 0.9);
  color = mix(color, shade, smoothstep(0.06, 0.32, -lit) * 0.6);
  float glint = sin(spot.x * 17.0 + sin(spot.y * 9.0 + time) * 2.0 + time * 0.8) * sin(spot.y * 26.0 - time * 1.3 + spot.x * 3.0);
  color = mix(color, vec3(1.0), smoothstep(0.8, 0.95, glint) * smoothstep(0.08, 0.24, lit));
  color = mix(vec3(0.93, 0.992, 1.0), color, smoothstep(0.0, 0.05, near));
  color = mix(color, water, smoothstep(0.58, 0.94, down));
  float alpha = mix(0.8, 1.0, smoothstep(0.02, 0.32, near));
  gl_FragColor = vec4(color * alpha, alpha);
}`;

const heightAt = (x, z, time, rings) => {
  let h = 0;
  for (const [a, kx, kz, w, o] of WAVES) h += a * Math.sin(x * kx + z * kz + time * w + o);
  for (const [rx, rz, age] of rings) {
    const d = Math.hypot(x - rx, z - rz) - age * 1.1;
    h += 20 * Math.exp(-age * 1.5) * Math.exp(-d * d * 18) * Math.cos(d * 14);
  }
  return h;
};

function build(gl) {
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  const points = new Float32Array((COLUMNS + 1) * (ROWS + 1) * 2);
  const corners = new Uint16Array(COLUMNS * ROWS * 6);
  for (let r = 0, p = 0; r <= ROWS; r += 1) {
    for (let c = 0; c <= COLUMNS; c += 1) {
      points[p++] = c / COLUMNS;
      points[p++] = r / ROWS;
    }
  }
  for (let r = 0, i = 0; r < ROWS; r += 1) {
    for (let c = 0; c < COLUMNS; c += 1) {
      const a = r * (COLUMNS + 1) + c;
      const b = a + COLUMNS + 1;
      corners.set([a, b, a + 1, a + 1, b, b + 1], i);
      i += 6;
    }
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, points, gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, corners, gl.STATIC_DRAW);
  const at = gl.getAttribLocation(program, 'at');
  gl.enableVertexAttribArray(at);
  gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
  gl.enable(gl.DEPTH_TEST);

  const find = (name) => gl.getUniformLocation(program, name);
  return { count: corners.length, time: find('time'), rings: find('rings'), view: find('view'), lens: find('lens') };
}

/* Starts the water inside `sea` and returns { play, stop }. */
function pour(sea, pool) {
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl', {
    antialias: true,
    premultipliedAlpha: true,
    powerPreference: 'low-power',
    failIfMajorPerformanceCaveat: true, // no graphics chip: keep the flat drawing
  });
  const parts = gl && build(gl);
  if (!parts) return null;
  pool.append(canvas);

  const tools = [...sea.querySelectorAll('[data-afloat]')].map((el) => ({ el, x: Number(el.dataset.afloat), row: Number(el.dataset.row) }));
  let rings = [];
  let width = 0;
  let height = 0;
  let top = 0;
  let reach = 0;
  let lens = 560;
  let time = 4;
  let last = 0;
  let frame = 0;
  let playing = false;
  let seen = true;
  let over = false;

  const draw = () => {
    const flat = new Float32Array(RINGS * 3).fill(99);
    rings.forEach((ring, i) => flat.set(ring, i * 3));
    gl.uniform1f(parts.time, time);
    gl.uniform3fv(parts.rings, flat);
    gl.uniform4f(parts.view, width, height, top, reach);
    gl.uniform1f(parts.lens, lens);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.drawElements(gl.TRIANGLES, parts.count, gl.UNSIGNED_SHORT, 0);

    tools.forEach(({ el, x, row }) => {
      const inverse = 1 / FAR + (1 - 1 / FAR) * row;
      const across = Math.max(44, Math.min(width - 44, x * width));
      const px = (across - width / 2) / inverse / lens;
      const pz = 1 / inverse;
      const h = heightAt(px, pz, time, rings);
      const lean = Math.atan2(heightAt(px + 0.12, pz, time, rings) - h, 0.12 * lens);
      el.style.transform = `translate3d(${across.toFixed(1)}px, ${(top + (reach - h) * inverse).toFixed(1)}px, 0) translate(-50%, -74%) rotate(${(-lean * 1.6).toFixed(3)}rad)`;
    });
  };

  // Half a second of frames that take too long means the device cannot keep up.
  let late = 0;
  const tick = (now) => {
    late = now - last > 50 ? late + 1 : Math.max(0, late - 0.5);
    if (late > 10) {
      giveUp();
      return;
    }
    const step = Math.min((now - last) / 1000, 0.05);
    last = now;
    time += step;
    rings = rings.map(([x, z, age]) => [x, z, age + step]).filter((ring) => ring[2] < 3.2);
    draw();
    frame = requestAnimationFrame(tick);
  };
  const update = () => {
    cancelAnimationFrame(frame);
    if (!playing || !seen || over) return;
    last = window.performance.now();
    frame = requestAnimationFrame(tick);
  };

  const fit = () => {
    width = pool.clientWidth;
    height = pool.clientHeight;
    if (!width || !height || over) return;
    lens = Math.max(240, Math.min(560, width * 0.6));
    const sharp = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * sharp);
    canvas.height = Math.round(height * sharp);
    gl.viewport(0, 0, canvas.width, canvas.height);
    // The back edge rests on `line`; the front edge is far enough below the strip never to show.
    const line = height * 0.25;
    reach = (height + 70 - line) / (1 - 1 / FAR);
    top = line - reach / FAR;
    draw();
  };
  const size = new window.ResizeObserver(fit);
  size.observe(pool);
  fit();

  const view = new IntersectionObserver(([x]) => {
    seen = x.isIntersecting;
    update();
  });
  view.observe(pool);

  let from = [0, 0];
  const touch = (e) => {
    if (!playing || (e.type === 'pointermove' && Math.hypot(e.clientX - from[0], e.clientY - from[1]) < 46)) return;
    const box = pool.getBoundingClientRect();
    const inverse = (e.clientY - box.top - top) / reach;
    if (inverse < 1 / FAR || inverse > 1) return;
    from = [e.clientX, e.clientY];
    rings = [...rings.slice(1 - RINGS), [(e.clientX - box.left - width / 2) / inverse / lens, 1 / inverse, 0]];
  };
  sea.addEventListener('pointermove', touch);
  sea.addEventListener('pointerdown', touch);

  // Back to the flat drawing, for the rest of this visit to the page.
  const giveUp = () => {
    over = true;
    cancelAnimationFrame(frame);
    canvas.remove();
    sea.removeAttribute('data-deep');
    tools.forEach(({ el }) => el.style.removeProperty('transform'));
  };
  canvas.addEventListener('webglcontextlost', giveUp);
  sea.setAttribute('data-deep', '');

  return {
    play(value) {
      playing = value;
      update();
    },
    stop() {
      giveUp();
      size.disconnect();
      view.disconnect();
      sea.removeEventListener('pointermove', touch);
      sea.removeEventListener('pointerdown', touch);
      canvas.removeEventListener('webglcontextlost', giveUp);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    },
  };
}

/* tools: [name, place across the page from 0 to 1, distance from 0 (back) to 1 (front)] */
export default function Sea({ tools, children, className }) {
  const sea = useRef(null);
  const pool = useRef(null);
  const water = useRef(null);
  const paused = useStill();
  const calm = useCalm();

  useEffect(() => {
    try {
      water.current = pour(sea.current, pool.current);
    } catch (error) {
      // The water is decoration: whatever goes wrong, the page itself must keep working.
      console.error('The 3D water could not start:', error);
      sea.current.removeAttribute('data-deep');
    }
    return () => {
      water.current?.stop();
      water.current = null;
    };
  }, []);

  useEffect(() => {
    water.current?.play(!paused && !calm);
  }, [paused, calm]);

  return (
    <div ref={sea} className={cx(styles.sea, className)}>
      <div className={styles.flatSea}><Wave front="var(--w2)" back="var(--w1)" h={110} /></div>
      <div ref={pool} className={styles.surface} aria-hidden="true" />
      <div data-live="" className={styles.riders}>
        {tools.map(([name, x, row = 0.2], i) => (
          <span key={name} data-afloat={x} data-row={row} className={styles.rider} style={{ left: `${x * 100}%` }}>
            <Tool name={name} style={{ '--turn': `${i % 2 ? 12 : -14}deg`, animationDelay: `-${i * 1.6}s` }} />
          </span>
        ))}
      </div>
      <PauseButton />
      {children}
    </div>
  );
}
