'use client';

import { FiCopy } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa6';
import { gtagEvent } from '@/lib/analytics';
import { shareLink } from '@/lib/referral';
import { toast } from '@/lib/toast';
import styles from '../FormSection.module.css';

/* Shown after a request: a personal link to pass on. The link holds a random code, never a name. */
export default function ShareSwalook() {
  const link = shareLink();
  const message = `I am looking at Swalook for my salon. Have a look: ${link}`;

  const copy = async () => {
    gtagEvent('share', { method: 'copy_link', content_type: 'referral' });
    try {
      await window.navigator.clipboard.writeText(link);
      toast('Link copied.');
    } catch {
      toast(`Your link: ${link}`);
    }
  };

  return (
    <div className={styles.share}>
      <h3>Know another salon owner?</h3>
      <p>Send them your link. When they write to us, we will know you sent them.</p>
      <div className={styles.shareRow}>
        <a
          href={`https://wa.me/?text=${encodeURIComponent(message)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-outline"
          data-share=""
          onClick={() => gtagEvent('share', { method: 'whatsapp', content_type: 'referral' })}
        >
          <FaWhatsapp aria-hidden="true" /> Share on WhatsApp
        </a>
        <button type="button" className="btn btn-outline" onClick={copy}>
          <FiCopy aria-hidden="true" /> Copy link
        </button>
      </div>
    </div>
  );
}
