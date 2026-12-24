'use client';

import { useState } from 'react';
import styles from './Loading.module.css';

/* Shows `skeleton` until `ready`, then lets it fade away over the real thing. */
export default function Handoff({ ready, skeleton, children }) {
  const [waited, setWaited] = useState(!ready);
  return (
    <div className={styles.handoff}>
      {ready && <div className={waited ? styles.in : undefined}>{children}</div>}
      {waited && (
        <div className={`${styles.out} ${ready ? styles.leaving : ''}`} aria-hidden="true" onAnimationEnd={(e) => ready && e.target === e.currentTarget && setWaited(false)}>
          {skeleton}
        </div>
      )}
    </div>
  );
}
