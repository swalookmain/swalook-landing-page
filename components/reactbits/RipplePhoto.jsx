'use client';

/* A photo with water on it: the mouse, or a tap, sends rings across it.
   After "Ripple Distortion" from React Bits (https://reactbits.dev), rewritten without its library.
   Licence: ./LICENSE.md */
import { useEffect, useRef } from 'react';
import { useCalm, useStill } from '@/components/aqua/AquaMotion';
import { Pic } from '@/components/aqua/parts';
import styles from './reactbits.module.css';

const RINGS = 8;
const LIFE = 2.6; // seconds until a ring has faded
const GAP = 46; // px the mouse moves between two rings

const VERTEX = `
attribute vec2 corner;
varying vec2 at;
void main() {
  at = vec2(corner.x, 1.0 - corner.y);
  gl_Position = vec4(corner * 2.0 - 1.0, 0.0, 1.0);
}`;

const FRAGMENT = `
precision highp float;
varying vec2 at;
uniform sampler2D photo;
uniform vec2 size; // px
uniform vec4 crop; // the part of the photo that shows
uniform vec4 rings[${RINGS}]; // x, y, age, strength
void main() {
  vec2 here = at * size;
  vec2 push = vec2(0.0);
  for (int i = 0; i < ${RINGS}; i++) {
    vec4 ring = rings[i];
    vec2 away = here - ring.xy;
    float far = length(away) + 0.001;
    float front = far - ring.z * 210.0;
    push += away / far * sin(front * 0.24) * exp(-front * front / 900.0) * exp(-ring.z * 1.7) * ring.w;
  }
  vec2 spot = clamp(crop.xy + (here + push * min(6.0, size.x * 0.011)) / size * crop.zw, 0.0, 1.0);
  vec3 color = texture2D(photo, spot).rgb;
  float lit = dot(push, vec2(-0.5, -0.86));
  color += vec3(0.62, 0.95, 1.0) * max(lit, 0.0) * 0.62;
  color = mix(color, color * vec3(0.55, 0.86, 0.95), clamp(-lit * 0.7, 0.0, 0.6));
  gl_FragColor = vec4(color, 1.0);
}`;

/* Starts the water over `img` and returns { drop, stop }, or null when the browser cannot draw it. */
function pour(canvas, img) {
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false, failIfMajorPerformanceCaveat: true });
  if (!gl) return null;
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
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, 'corner');
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  for (const [key, value] of [['MIN_FILTER', 'LINEAR'], ['MAG_FILTER', 'LINEAR'], ['WRAP_S', 'CLAMP_TO_EDGE'], ['WRAP_T', 'CLAMP_TO_EDGE']]) {
    gl.texParameteri(gl.TEXTURE_2D, gl[`TEXTURE_${key}`], gl[value]);
  }
  const uniform = (name) => gl.getUniformLocation(program, name);
  const [size, crop, all] = [uniform('size'), uniform('crop'), uniform('rings')];

  const rings = [];
  const data = new Float32Array(RINGS * 4);
  let frame = 0;
  let last = 0;
  let source = '';

  const fit = () => {
    const [w, h] = [canvas.offsetWidth, canvas.offsetHeight];
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    const [pw, ph] = [Math.round(w * ratio), Math.round(h * ratio)];
    if (canvas.width !== pw || canvas.height !== ph) {
      canvas.width = pw;
      canvas.height = ph;
      gl.viewport(0, 0, pw, ph);
    }
    if (source !== img.currentSrc) {
      source = img.currentSrc;
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
    }
    // The same crop as object-fit: cover with the photo's object-position.
    const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
    const [cw, ch] = [w / scale / img.naturalWidth, h / scale / img.naturalHeight];
    const [px, py] = window.getComputedStyle(img).objectPosition.split(' ').map((part) => parseFloat(part) / 100);
    gl.uniform4f(crop, (1 - cw) * px, (1 - ch) * py, cw, ch);
    gl.uniform2f(size, w, h);
  };

  const draw = (now) => {
    const passed = Math.min(0.05, (now - last) / 1000);
    last = now;
    rings.forEach((ring) => { ring.age += passed; });
    while (rings.length && rings[0].age > LIFE) rings.shift();
    data.fill(0);
    rings.forEach(({ x, y, age, strength }, i) => data.set([x, y, age, strength], i * 4));
    gl.uniform4fv(all, data);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    canvas.toggleAttribute('data-wet', rings.length > 0);
    frame = rings.length ? window.requestAnimationFrame(draw) : 0;
  };

  return {
    drop(x, y, strength) {
      if (!frame) fit();
      rings.push({ x, y, strength, age: 0 });
      if (rings.length > RINGS) rings.shift();
      if (frame) return;
      last = window.performance.now();
      frame = window.requestAnimationFrame(draw);
    },
    stop() {
      window.cancelAnimationFrame(frame);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    },
  };
}

/* `hint` lets one ring run across the photo by itself, once, for visitors with a mouse. */
export default function RipplePhoto({ className, hint = false, ...pic }) {
  const box = useRef(null);
  const water = useRef(undefined);
  const calm = useCalm();
  const still = useStill();
  const quiet = calm || still;

  useEffect(() => {
    const el = box.current;
    if (quiet || !el) return undefined;
    const [img, canvas] = [el.querySelector('img'), el.querySelector('canvas')];

    // Nothing is set up until the photo is touched.
    const drop = (x, y, strength) => {
      if (!img.complete || !img.naturalWidth) return;
      if (water.current === undefined) {
        try {
          water.current = pour(canvas, img);
        } catch {
          water.current = null;
        }
      }
      water.current?.drop(x, y, strength);
    };

    let was = null;
    const move = (e) => {
      if (e.pointerType !== 'mouse') return;
      const at = [e.offsetX, e.offsetY];
      if (was && Math.hypot(at[0] - was[0], at[1] - was[1]) < GAP) return;
      was = at;
      drop(...at, 0.6);
    };
    const press = (e) => drop(e.offsetX, e.offsetY, 1.3);
    el.addEventListener('pointermove', move, { passive: true });
    el.addEventListener('pointerdown', press, { passive: true });

    let first = 0;
    if (hint && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      first = window.setTimeout(() => drop(el.offsetWidth * 0.62, el.offsetHeight * 0.45, 1.2), 2600);
    }
    return () => {
      window.clearTimeout(first);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerdown', press);
    };
  }, [quiet, hint]);

  useEffect(() => () => {
    water.current?.stop();
    water.current = undefined;
  }, []);

  return (
    <span ref={box} className={`${styles.photo} ${className || ''}`}>
      <Pic {...pic} />
      <canvas aria-hidden="true" />
    </span>
  );
}
