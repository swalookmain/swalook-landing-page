'use client';

import { useEffect, useState } from 'react';
import { FiPhone } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa6';
import BrandLogo from '@/components/BrandLogo';
import Glide from '@/components/aqua/Glide';
import { PHONE_DISPLAY, PHONE_TEL, buildWhatsAppHref } from './adsConfig';
import styles from './Ads.module.css';

const LINKS = [
  { id: 'walkthrough', label: 'See it' },
  { id: 'how', label: 'How it works' },
  { id: 'faq', label: 'FAQ' },
];

/* Marks the section the reader has reached. */
function useReached() {
  const [active, setActive] = useState('');
  useEffect(() => {
    const onScroll = () => {
      let current = '';
      for (const { id } of LINKS) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= 140) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return active;
}

export default function AdsHeader() {
  const active = useReached();
  return (
    <header className={styles.topBar}>
      <div className={styles.topIn}>
        <BrandLogo asLink={false} />
        <nav className={styles.topNav} aria-label="On this page">
          <Glide as="i" />
          {LINKS.map(({ id, label }) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined}>
              {label}
            </a>
          ))}
        </nav>
        <div className={styles.topActions}>
          <a href={PHONE_TEL} className={styles.topLink} aria-label={`Call ${PHONE_DISPLAY}`}>
            <FiPhone aria-hidden="true" />
            {PHONE_DISPLAY}
          </a>
          <a
            href={buildWhatsAppHref()}
            className={`${styles.topLink} ${styles.topChat}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
          >
            <FaWhatsapp aria-hidden="true" />
            WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}
