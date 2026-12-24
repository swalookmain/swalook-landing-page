'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FiSearch } from 'react-icons/fi';
import BrandLogo from './BrandLogo';
import DesktopMenu from './nav/DesktopMenu';
import MobileMenu from './nav/MobileMenu';
import { openSearch } from './search/SiteSearch';
import { gtagEvent } from '@/lib/analytics';
import { LOGIN_URL } from '@/lib/site-nav';
import { throttle } from '@/lib/timing';
import styles from './Navbar.module.css';

/* In an article the bar makes room while reading down and returns on the way up.
   The article's own reading bar takes its place (html[data-reading], see ReadingBar). */
function useAway(pathname) {
  const [away, setAway] = useState(false);
  useEffect(() => {
    if (!pathname.startsWith('/blog/')) return undefined;
    let last = window.scrollY;
    const follow = throttle(() => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 6) return;
      setAway(y > last && y > 420);
      last = y;
    });
    window.addEventListener('scroll', follow, { passive: true });
    return () => {
      follow.cancel();
      window.removeEventListener('scroll', follow);
      setAway(false);
    };
  }, [pathname]);
  useEffect(() => {
    document.documentElement.toggleAttribute('data-reading', away);
    return () => document.documentElement.removeAttribute('data-reading');
  }, [away]);
  return away;
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggle = useRef(null);
  const pathname = usePathname() || '/';
  const away = useAway(pathname);
  // The menu shows the new page as current the moment it is chosen, before that page has loaded.
  const [going, setGoing] = useState(null); // { from, to }
  const current = going?.from === pathname ? going.to : pathname;
  const go = (href) => {
    setGoing({ from: pathname, to: href });
    setMobileOpen(false);
  };
  const close = useCallback(() => setMobileOpen(false), []);
  useEffect(() => { setMobileOpen(false); }, [pathname]);

  // An article belongs to the blog.
  const isActive = (href) =>
    current === href || (href !== '/' && current.startsWith(`${href}/`)) || (href === '/blogs' && current.startsWith('/blog/'));
  // A menu is current on its own page and on every page inside it.
  const isCurrent = (item) => (item.dropdown ? item.dropdown.some((page) => isActive(page.href)) : isActive(item.href));

  const countDemo = (section) => () =>
    gtagEvent('book_demo_click', { page_path: pathname, section, link_destination: '/book-demo' });

  return (
    <>
      <header className={`${styles.header} ${away && !mobileOpen ? styles.away : ''}`}>
        <div className={styles.bar}>
          <BrandLogo />

          <div className={styles.wide}>
            <DesktopMenu isActive={isActive} isCurrent={isCurrent} onGo={go} />
          </div>
          <div className={`${styles.tools} ${styles.wide}`}>
            <button type="button" data-search="" className={styles.search} onClick={() => openSearch()} aria-label="Search" aria-keyshortcuts="Control+K" title="Search (Ctrl K)">
              <FiSearch aria-hidden="true" />
            </button>
            <a href={LOGIN_URL} className={styles.login}>Login</a>
            <Link href="/book-demo" onNavigate={() => go('/book-demo')} data-magnet="" className={styles.demo} onClick={countDemo('nav')}>
              Book a Demo
            </Link>
          </div>

          {/* Phones and tablets: Book a Demo stays visible next to the menu button */}
          <div className={`${styles.tools} ${styles.small}`}>
            <Link href="/book-demo" onNavigate={() => go('/book-demo')} data-magnet="" className={styles.demo} onClick={countDemo('nav_mobile_bar')}>
              Book a Demo
            </Link>
            <button type="button" data-search="" className={styles.search} onClick={() => { close(); openSearch(); }} aria-label="Search">
              <FiSearch aria-hidden="true" />
            </button>
            <button
              ref={toggle}
              type="button"
              className={styles.toggle}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-menu"
            >
              <svg viewBox="0 0 26 20" aria-hidden="true">
                <path d="M2 4q5.500-4 11 0t11 0" />
                <path d="M2 16q5.500-4 11 0t11 0" />
                <path d="M5 2 21 18" />
                <path d="M21 2 5 18" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        open={mobileOpen}
        onClose={close}
        isActive={isActive}
        isCurrent={isCurrent}
        onGo={go}
        onDemo={countDemo('nav_mobile_menu')}
        toggle={toggle}
      />
    </>
  );
}
