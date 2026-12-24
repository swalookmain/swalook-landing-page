'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { FiChevronDown } from 'react-icons/fi';
import { Wave } from '@/components/aqua/parts';
import { LOGIN_URL, NAV_ITEMS } from '@/lib/site-nav';
import NavPage from './NavPage';
import styles from './MobileMenu.module.css';

const MENUS = NAV_ITEMS.filter((item) => item.dropdown);
const SINGLE = NAV_ITEMS.filter((item) => !item.dropdown);

/* The whole-screen menu of phones and tablets. One group is open at a time, starting with the
   group of the current page. `toggle` is the button in the bar that opens and closes it. */
export default function MobileMenu({ open, onClose, isActive, isCurrent, onGo, onDemo, toggle }) {
  const sheet = useRef(null);
  const close = useRef(onClose);
  useEffect(() => { close.current = onClose; });

  // While it is open the page behind stays put, and the keyboard stays in the menu.
  useEffect(() => {
    if (!open) return undefined;
    const behind = [...document.querySelectorAll('main, footer')];
    behind.forEach((el) => { el.inert = true; });
    document.body.style.overflow = 'hidden';
    // A tablet has room for every group at once.
    const roomy = window.matchMedia('(min-width: 700px)').matches;
    sheet.current.querySelectorAll('details').forEach((el) => {
      if (roomy) el.removeAttribute('name');
      else el.setAttribute('name', 'site-menu');
      el.open = roomy || el.hasAttribute('data-current');
    });
    const keys = (e) => {
      if (e.key === 'Escape') {
        close.current();
        toggle.current?.focus();
      }
      if (e.key !== 'Tab') return;
      const all = [...sheet.current.querySelectorAll('a, summary')].filter((el) => el.offsetParent);
      if (e.shiftKey && document.activeElement === toggle.current) all[all.length - 1].focus();
      else if (!e.shiftKey && document.activeElement === all[all.length - 1]) toggle.current?.focus();
      else return;
      e.preventDefault();
    };
    document.addEventListener('keydown', keys);
    // Turning a tablet can bring the computer's menu back.
    const wide = window.matchMedia('(min-width: 1280px)');
    const turned = () => { if (wide.matches) close.current(); };
    wide.addEventListener('change', turned);
    return () => {
      behind.forEach((el) => { el.inert = false; });
      document.body.style.overflow = '';
      document.removeEventListener('keydown', keys);
      wide.removeEventListener('change', turned);
    };
  }, [open, toggle]);

  return (
    <div id="mobile-navigation-menu" ref={sheet} className={styles.sheet} data-open={open ? '' : undefined} inert={!open}>
      <nav className={styles.list} aria-label="Main">
        {MENUS.map((menu, i) => (
          <details key={menu.label} name="site-menu" className={styles.group} data-current={isCurrent(menu) ? '' : undefined} style={{ '--n': i }}>
            <summary>
              <span>{menu.label}</span>
              <FiChevronDown aria-hidden="true" />
            </summary>
            <div className={styles.pages}>
              {menu.dropdown.map((page, n) => (
                <NavPage key={page.label} page={page} on={isActive(page.href)} onGo={onGo} className={styles.page} style={{ '--n': n }} />
              ))}
            </div>
          </details>
        ))}
        <div className={styles.single} style={{ '--n': MENUS.length }}>
          {SINGLE.map((item) => (
            <Link key={item.label} href={item.href} onNavigate={() => onGo(item.href)} aria-current={isActive(item.href) ? 'page' : undefined}>
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
      <div className={styles.foot}>
        <Wave front="var(--w2)" back="var(--w1)" h={44} />
        <div>
          <a href={LOGIN_URL} className={styles.login}>Login</a>
          <Link href="/book-demo" onNavigate={() => onGo('/book-demo')} onClick={onDemo} className={styles.demo}>Book a Demo</Link>
        </div>
      </div>
    </div>
  );
}
