'use client';

/* Phones standing one behind another. The list, the arrow keys or a swipe brings one to the front.
   The arrangement in depth is from "Depth Carousel" by React Bits (https://reactbits.dev), moved with
   a few lines of its own instead of GSAP. Licence: ./LICENSE.md */
import { useCallback, useEffect, useRef, useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { useCalm } from '@/components/aqua/AquaMotion';
import { Edge, Pic } from '@/components/aqua/parts';
import { Chat } from '@/components/aqua/scenes';
import aqua from '@/components/aqua/aqua.module.css';
import styles from './reactbits.module.css';
import Glide from '@/components/aqua/Glide';

const clamp = (value, least, most) => Math.min(most, Math.max(least, value));

export default function DepthPhones({ items }) {
  const count = items.length;
  const stage = useRef(null);
  const cards = useRef([]);
  const at = useRef(0); // where the row is
  const to = useRef(0); // where it is going
  const frame = useRef(0);
  const drag = useRef(null);
  const [front, setFront] = useState(0);
  const calm = useCalm();

  const layout = useCallback(() => {
    cards.current.forEach((el, i) => {
      if (!el) return;
      // How far behind the front this phone stands. Below 0 it has just left the front.
      let behind = (((i - at.current) % count) + count) % count;
      if (behind > count - 1) behind -= count;
      const size = Math.min(1, stage.current.clientWidth / 560) ** 1.5;
      el.style.transform = `translate(-50%, -50%) translate3d(${(behind * 128 * size).toFixed(1)}px, ${(behind * -6).toFixed(1)}px, ${(-behind * 190).toFixed(1)}px) rotateY(${(clamp(behind, -1, 1) * -24 - 8).toFixed(2)}deg)`;
      el.style.opacity = behind < 0 ? Math.max(0, 1 + behind * 1.6).toFixed(3) : 1;
      el.style.zIndex = Math.round(100 - behind * 10);
      el.style.setProperty('--shade', clamp(behind * 0.24, 0, 0.7).toFixed(3));
    });
  }, [count]);

  const go = useCallback((target) => {
    to.current = target;
    setFront(((Math.round(target) % count) + count) % count);
    if (calm) {
      at.current = target;
      layout();
      return;
    }
    if (frame.current) return;
    let last = window.performance.now();
    const move = (now) => {
      const passed = Math.min(50, now - last);
      last = now;
      if (!drag.current?.moved) at.current += (to.current - at.current) * (1 - Math.exp(-passed / 130));
      if (Math.abs(to.current - at.current) < 0.002 && !drag.current) {
        at.current = to.current;
        frame.current = 0;
      } else {
        frame.current = window.requestAnimationFrame(move);
      }
      layout();
    };
    frame.current = window.requestAnimationFrame(move);
  }, [calm, count, layout]);

  // The shorter way round to phone `i`.
  const pick = (i) => {
    let step = (((i - to.current) % count) + count) % count;
    if (step > count / 2) step -= count;
    go(Math.round(to.current) + step);
  };

  useEffect(() => {
    layout();
    window.addEventListener('resize', layout);
    return () => {
      window.removeEventListener('resize', layout);
      window.cancelAnimationFrame(frame.current);
      frame.current = 0;
    };
  }, [layout]);

  const down = (e) => {
    if (e.button === 0) drag.current = { id: e.pointerId, x: e.clientX, from: at.current, moved: false };
  };
  const move = (e) => {
    const held = drag.current;
    if (!held || held.id !== e.pointerId) return;
    const dx = e.clientX - held.x;
    if (!held.moved && Math.abs(dx) < 6) return;
    if (!held.moved) stage.current.setPointerCapture?.(e.pointerId);
    held.moved = true;
    at.current = held.from - dx / 170;
    layout();
  };
  const up = () => {
    const held = drag.current;
    drag.current = null;
    if (!held?.moved) return;
    const pulled = at.current - held.from;
    go(Math.round(held.from) + (Math.abs(pulled) > 0.18 ? Math.sign(pulled) * Math.max(1, Math.round(Math.abs(pulled))) : 0));
  };

  return (
    <div className={styles.depth}>
      <div className={styles.depthSide}>
        <div
          ref={stage}
          className={styles.depthStage}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
        >
          {items.map(({ title, shot, alt }, i) => (
            <div key={title} ref={(el) => { cards.current[i] = el; }} className={`${aqua.ph} ${styles.depthPhone}`} aria-hidden={front !== i}>
              <Edge />
              {shot ? <Pic name={shot} alt={alt} draggable={false} /> : <div className={styles.chatScreen}><Chat /></div>}
              <span className={styles.shade} />
            </div>
          ))}
        </div>
        <div className={styles.depthMove}>
          <button type="button" aria-label="Previous screen" onClick={() => go(Math.round(to.current) - 1)}><FiChevronLeft aria-hidden="true" /></button>
          <button type="button" aria-label="Next screen" onClick={() => go(Math.round(to.current) + 1)}><FiChevronRight aria-hidden="true" /></button>
        </div>
      </div>
      <ul className={styles.depthList}>
        <Glide row bar />
        {items.map(({ title, text }, i) => (
          <li key={title} className={front === i ? styles.now : undefined}>
            <h3><button type="button" aria-pressed={front === i} onClick={() => pick(i)}>{title}</button></h3>
            <p>{text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
