'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './Loading.module.css';

/* A picture that a grey shape stands in for until it has loaded. Without scripts it is a plain picture.
   `wrap` is the class of the box around it; `fallback` replaces one that cannot be loaded. */
export default function SoftImage({ alt = '', wrap = '', fallback = null, eager = false, ...rest }) {
  const img = useRef(null);
  const [state, setState] = useState(); // undefined | wait | in | failed

  // It can finish, or fail, before the page's scripts run.
  useEffect(() => {
    const { complete, naturalWidth } = img.current;
    if (!complete) setState('wait');
    else if (!naturalWidth) setState('failed');
  }, []);

  if (state === 'failed' && fallback) return fallback;
  return (
    <span className={`${styles.soft} ${wrap}`} data-state={state}>
      <img ref={img} alt={alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} onLoad={() => setState('in')} onError={() => setState('failed')} {...rest} />
      <span className={`skeleton ${styles.ghost}`} aria-hidden="true" />
    </span>
  );
}
