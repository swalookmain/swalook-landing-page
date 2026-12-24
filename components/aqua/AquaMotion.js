'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { usePathname } from 'next/navigation';
import watchMagnets from './magnet';
import watchMouse from './tilt';
import styles from './aqua.module.css';

const CALM = '(prefers-reduced-motion: reduce)';

/* One pause switch for the whole site. */
let still = false;
const listeners = new Set();
const watchStill = (fn) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};
const setStill = (value) => {
  still = value;
  document.documentElement.toggleAttribute('data-still', value);
  listeners.forEach((fn) => fn());
};

const watchCalm = (fn) => {
  const query = window.matchMedia(CALM);
  query.addEventListener('change', fn);
  return () => query.removeEventListener('change', fn);
};

export const useStill = () => useSyncExternalStore(watchStill, () => still, () => false);
export const useCalm = () => useSyncExternalStore(watchCalm, () => window.matchMedia(CALM).matches, () => false);

export function PauseButton() {
  const paused = useStill();
  return (
    <button
      type="button"
      className={styles.pause}
      aria-pressed={paused}
      aria-label={paused ? 'Play animation' : 'Pause animation'}
      onClick={() => setStill(!paused)}
    >
      <svg viewBox="0 0 18 18" aria-hidden="true">
        <path d={paused ? 'M5 2l10 7-10 7z' : 'M4 2h3.5v14H4zM10.5 2H14v14h-3.5z'} />
      </svg>
    </button>
  );
}

/* Runs [data-live] animations only while they are on screen, and brings [data-rise] pieces up once.
   Pieces already on screen are left alone, so nothing that has been seen disappears. */
export default function AquaMotion() {
  const pathname = usePathname();

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const calm = window.matchMedia(CALM).matches;

    const live = new IntersectionObserver((entries) => {
      entries.forEach((x) => x.target.toggleAttribute('data-on', x.isIntersecting));
    });
    document.querySelectorAll('[data-live]').forEach((el) => live.observe(el));

    const once = new IntersectionObserver(
      (entries) => {
        entries.forEach((x) => {
          if (!x.isIntersecting) return;
          x.target.removeAttribute('data-wait');
          x.target.setAttribute('data-shown', '');
          once.unobserve(x.target);
        });
      },
      // The tall top margin counts pieces that were scrolled past as seen, so a jump down never leaves gaps.
      { rootMargin: '100000px 0px -8% 0px' }
    );
    if (!calm) {
      document.querySelectorAll('[data-rise]:not([data-shown])').forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight) return;
        el.setAttribute('data-wait', '');
        once.observe(el);
      });
    }

    const stopMouse = calm ? undefined : watchMouse(() => still);
    const stopMagnets = calm ? undefined : watchMagnets(() => still);

    return () => {
      live.disconnect();
      once.disconnect();
      stopMouse?.();
      stopMagnets?.();
    };
  }, [pathname]);

  return null;
}
