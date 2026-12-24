'use client';

import { useSyncExternalStore } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FiSearch } from 'react-icons/fi';
import { openSearch } from '@/components/search/SiteSearch';
import { nearestPages } from '@/lib/site-nav';
import styles from './Recover.module.css';

const never = () => () => {};

/* On the page-not-found screen: what the visitor probably wanted, and a way to look for it. */
export default function NearestPages() {
  const pathname = usePathname() || '';
  // The page is built once for every wrong address, so the guesses wait for the browser.
  const inBrowser = useSyncExternalStore(never, () => true, () => false);
  const near = inBrowser ? nearestPages(pathname) : [];
  return (
    <>
      <div className={styles.actions}>
        <button type="button" className="btn btn-primary" onClick={() => openSearch()}>
          <FiSearch aria-hidden="true" /> Search Swalook
        </button>
        <Link href="/" className="btn btn-outline">Go to Home</Link>
      </div>
      {near.length > 0 && (
        <div className={styles.near}>
          <h2>Were you looking for this?</h2>
          <ul>
            {near.map(({ href, label }) => <li key={href}><Link href={href}>{label}</Link></li>)}
          </ul>
        </div>
      )}
    </>
  );
}
