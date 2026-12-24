'use client';

import { useEffect, useRef } from 'react';

const CHOSEN = '[aria-pressed="true"], [aria-current="true"]';

/* The highlight behind the chosen one of some tabs: it slides over when another is chosen. Goes inside the
   element around the tabs, which has to be `position: relative; isolation: isolate`. Until scripts run, the
   chosen tab shows its own background. `row` highlights the whole list item, `bar` only marks its left edge. */
export default function Glide({ as: Tag = 'li', row = false, bar = false, className }) {
  const pill = useRef(null);
  const shown = useRef(false);

  const place = (slide) => {
    const el = pill.current;
    const box = el.parentElement;
    const chosen = box.querySelector(CHOSEN);
    const tab = row ? chosen?.closest('li') : chosen;
    el.hidden = !tab;
    if (!tab) {
      shown.current = false;
      return;
    }
    const from = el.getBoundingClientRect();
    let [left, top] = [0, 0];
    for (let at = tab; at && at !== box; at = at.offsetParent) {
      left += at.offsetLeft;
      top += at.offsetTop;
    }
    Object.assign(el.style, { left: `${left}px`, top: `${top}px`, width: bar ? '' : `${tab.offsetWidth}px`, height: `${tab.offsetHeight}px` });
    box.dataset.glides = '';

    const still = document.documentElement.hasAttribute('data-still') || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (slide && shown.current && !still) {
      el.getAnimations().forEach((animation) => animation.cancel());
      const to = el.getBoundingClientRect();
      const [x, y, w, h] = [from.left - to.left, from.top - to.top, from.width / to.width, from.height / to.height];
      if (Math.abs(x) + Math.abs(y) > 1) {
        const round = parseFloat(window.getComputedStyle(el).borderTopLeftRadius) || 0;
        el.animate(
          [
            // The corners keep their shape while the pill changes size.
            { transform: `translate(${x}px, ${y}px) scale(${w}, ${h})`, borderRadius: `${round / w}px / ${round / h}px` },
            { transform: 'none', borderRadius: `${round}px` },
          ],
          { duration: 460, easing: 'cubic-bezier(0.3, 1.3, 0.45, 1)' }
        );
      }
    }
    shown.current = true;
  };

  // The tabs around it have just been drawn again, perhaps with another one chosen.
  useEffect(() => place(true));

  useEffect(() => {
    const watch = new window.ResizeObserver(() => pill.current && place(false));
    watch.observe(pill.current.parentElement);
    return () => watch.disconnect();
  }, []);

  return <Tag ref={pill} data-glide="" className={className} hidden aria-hidden="true" />;
}
