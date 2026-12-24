'use client';

import { FaBookmark, FaRegBookmark } from 'react-icons/fa6';
import useSaved from './useSaved';
import styles from './SaveButton.module.css';

export default function SaveButton({ slug, title, wide = false }) {
  const { saved, add, remove } = useSaved();
  const on = saved.includes(slug);
  const Icon = on ? FaBookmark : FaRegBookmark;
  return (
    <button
      type="button"
      className={wide ? styles.wide : styles.round}
      aria-pressed={on}
      aria-label={wide ? undefined : `Save for later: ${title}`}
      title={wide ? undefined : on ? 'Saved' : 'Save for later'}
      onClick={() => (on ? remove([slug]) : add([slug]))}
    >
      <Icon key={String(on)} aria-hidden="true" />
      {wide && (on ? 'Saved' : 'Save for later')}
    </button>
  );
}
