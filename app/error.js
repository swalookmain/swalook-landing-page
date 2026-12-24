'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import styles from '@/components/recover/Recover.module.css';
import aqua from '@/components/aqua/aqua.module.css';
import { WHATSAPP_LINK } from '@/lib/salon-copy';

/* Shown in place of a page that broke. The menu and the footer stay, and "Try again" loads only this page. */
export default function PageError({ error, retry }) {
  useEffect(() => { console.error(error); }, [error]);

  return (
    <section className={`${aqua.hero} ${aqua.plain}`} role="alert">
      <div className={aqua.in}>
        <div>
          <h1>This page did not load</h1>
          <p className={aqua.lead}>Something went wrong on our side. Trying again usually fixes it.</p>
          <div className={styles.actions}>
            <button type="button" className="btn btn-primary" onClick={() => retry()}>Try again</button>
            <Link href="/" className="btn btn-outline">Go to Home</Link>
          </div>
          <p className={styles.help}>
            Still not working? Tell us on <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">WhatsApp</a> or
            call <a href="tel:+919870103761">+91 98701 03761</a>.
          </p>
        </div>
      </div>
    </section>
  );
}
