'use client';

import { useEffect, useState } from 'react';
import { FiX } from 'react-icons/fi';
import { toast } from '@/lib/toast';
import styles from './Toaster.module.css';

/* Short messages at the bottom of the screen. Also tells the visitor when the internet drops. */
export default function Toaster() {
  const [note, setNote] = useState(null);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    const show = ({ detail }) => setNote({ ...detail, key: Date.now() });
    const offline = () => toast('You are offline. You can keep reading and typing.');
    const online = () => toast('You are back online.');
    window.addEventListener('swalook:toast', show);
    window.addEventListener('offline', offline);
    window.addEventListener('online', online);
    return () => {
      window.removeEventListener('swalook:toast', show);
      window.removeEventListener('offline', offline);
      window.removeEventListener('online', online);
    };
  }, []);

  // It waits while the mouse or the keyboard is on it.
  useEffect(() => {
    if (!note || held) return undefined;
    const timer = setTimeout(() => setNote(null), note.action ? 9000 : 5000);
    return () => clearTimeout(timer);
  }, [note, held]);

  const close = () => {
    setNote(null);
    setHeld(false);
  };

  return (
    <div className={styles.place} role="status">
      {note && (
        <div
          key={note.key}
          className={styles.toast}
          onPointerEnter={() => setHeld(true)}
          onPointerLeave={() => setHeld(false)}
          onFocus={() => setHeld(true)}
          onBlur={() => setHeld(false)}
        >
          <p>{note.message}</p>
          {note.action && (
            <button type="button" className={styles.action} onClick={() => { note.onAction?.(); close(); }}>
              {note.action}
            </button>
          )}
          <button type="button" className={styles.close} onClick={close} aria-label="Close message">
            <FiX aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
