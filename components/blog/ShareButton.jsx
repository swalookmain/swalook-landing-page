'use client';

import { FiShare2 } from 'react-icons/fi';
import { toast } from '@/lib/toast';
import styles from './SaveButton.module.css';

/* Opens the phone's own share sheet, or copies the link on a computer. */
export default function ShareButton({ slug, title, wide = false }) {
  const share = async () => {
    const url = `${window.location.origin}/blog/${slug}`;
    const touch = window.matchMedia('(pointer: coarse)').matches;
    try {
      if (touch && window.navigator.share) {
        await window.navigator.share({ title, url });
        return;
      }
      await window.navigator.clipboard.writeText(url);
      toast('Link copied.');
    } catch (error) {
      // Closing the share sheet is not a failure.
      if (error?.name !== 'AbortError') toast('Your browser did not allow copying.');
    }
  };
  return (
    <button type="button" className={wide ? styles.wide : styles.round} onClick={share} aria-label={wide ? undefined : 'Share this article'} title={wide ? undefined : 'Share'}>
      <FiShare2 aria-hidden="true" />
      {wide && 'Share'}
    </button>
  );
}
