'use client';

import { useEffect, useRef, useState } from 'react';
import { throttle } from '@/lib/timing';
import SaveButton from './SaveButton';
import ShareButton from './ShareButton';
import styles from './ReadingBar.module.css';

/* Takes the place of the menu while an article is read (Navbar sets html[data-reading]).
   It fills with water as the reader gets further. `within` is the id of the text. */
export default function ReadingBar({ slug, title, minutes, within }) {
  const water = useRef(null);
  const [left, setLeft] = useState(minutes);

  useEffect(() => {
    const text = document.getElementById(within);
    const follow = throttle(() => {
      if (!water.current) return; // the reader is already leaving for another page
      const box = text.getBoundingClientRect();
      const read = Math.min(1, Math.max(0, (window.innerHeight * 0.7 - box.top) / box.height));
      water.current.style.transform = `translateX(${(read - 1) * 100}%)`;
      setLeft(Math.ceil(minutes * (1 - read)));
    });
    follow();
    window.addEventListener('scroll', follow, { passive: true });
    window.addEventListener('resize', follow);
    return () => {
      follow.cancel();
      window.removeEventListener('scroll', follow);
      window.removeEventListener('resize', follow);
    };
  }, [within, minutes]);

  return (
    <div className={styles.place}>
      <div className={styles.bar} role="region" aria-label="Reading">
        <div className={styles.water} ref={water} aria-hidden="true">
          <svg viewBox="0 0 12 64" preserveAspectRatio="none"><path d="M0 0H5Q12 8 5 16T5 32T5 48T5 64H0Z" /></svg>
        </div>
        <p className={styles.title}>{title}</p>
        <p className={styles.left}>{left ? `${left} min left` : 'Finished'}</p>
        <SaveButton slug={slug} title={title} />
        <ShareButton slug={slug} title={title} />
      </div>
    </div>
  );
}
