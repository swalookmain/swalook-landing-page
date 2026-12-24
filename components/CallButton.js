'use client';

import { RECEIVER } from './WhatsAppButton';
import styles from './WhatsAppButton.module.css';

/* Calls Swalook with one tap. It is the WhatsApp button's twin: same size, same receiver, one step above it.
   The call conversion (call_click) is handled site-wide by AdsClickConversions. */
export default function CallButton() {
  return (
    <a href="tel:+919870103761" className={`${styles.button} ${styles.call}`} data-magnet="" aria-label="Call Swalook on +91 98701 03761">
      <span className={styles.label} aria-hidden="true">Call +91 98701 03761</span>
      <svg viewBox="0 0 448 512" className={styles.mark} aria-hidden="true">
        <circle className={styles.lip} cx="224" cy="254" r="214" />
        <g className={styles.top}>
          <circle fill="#fff" cx="224" cy="254" r="214" />
          <circle className={styles.disc} cx="224" cy="254" r="177" />
          <path className={styles.receiver} fill="#fff" d={RECEIVER} />
        </g>
      </svg>
    </a>
  );
}
