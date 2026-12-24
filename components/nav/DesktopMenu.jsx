'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FiChevronDown } from 'react-icons/fi';
import { IMAGES } from '@/components/aqua/images';
import { NAV_ITEMS } from '@/lib/site-nav';
import NavPage from './NavPage';
import styles from './DesktopMenu.module.css';

const MENUS = NAV_ITEMS.filter((item) => item.dropdown);
const isPhone = (shot) => IMAGES[shot][1] > IMAGES[shot][0] * 1.4;
const isPhoto = (shot) => shot === 'hero-salon';

/* The menu bar of a computer. One panel serves every menu and glides from one to the next.
   It opens under the mouse, on a click or tap, and from the keyboard. */
export default function DesktopMenu({ isActive, isCurrent, onGo }) {
  const [open, setOpen] = useState(null); // label of the open menu
  const [pressed, setPressed] = useState(false); // opened by a click, so it stays
  const [seen, setSeen] = useState(false); // the pictures load with the first opening
  const [shots, setShots] = useState({}); // the page pointed at, per menu
  const [near, setNear] = useState(null); // the item under the mouse
  const root = useRef(null);
  const slide = useRef(null);
  const mark = useRef(null);
  const timer = useRef(0);

  const show = useCallback((label, byPress = false) => {
    window.clearTimeout(timer.current);
    const trigger = root.current.querySelector(`[data-menu="${label}"]`);
    const bar = root.current.offsetParent;
    const [area, at] = [bar.getBoundingClientRect(), trigger.getBoundingClientRect()];
    const width = slide.current.offsetWidth;
    const x = Math.min(area.width - width, Math.max(0, at.left + at.width / 2 - area.left - width / 2));
    slide.current.style.transform = `translateX(${Math.round(x)}px)`;
    setOpen(label);
    setPressed(byPress);
    setSeen(true);
  }, []);
  const hide = useCallback(() => {
    window.clearTimeout(timer.current);
    setOpen(null);
    setPressed(false);
  }, []);
  const soon = (run, wait) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(run, wait);
  };
  useEffect(() => () => window.clearTimeout(timer.current), []);

  // A click anywhere else closes it.
  useEffect(() => {
    if (!open) return undefined;
    const away = (e) => { if (!root.current.contains(e.target)) hide(); };
    document.addEventListener('pointerdown', away);
    return () => document.removeEventListener('pointerdown', away);
  }, [open, hide]);

  // The little wave rests under the current page and follows the mouse or the open menu.
  const now = NAV_ITEMS.find(isCurrent)?.label;
  const marked = open || near || now;
  useEffect(() => {
    const place = () => {
      const item = marked && root.current.querySelector(`[data-item="${marked}"]`);
      mark.current.toggleAttribute('data-on', Boolean(item));
      if (item) mark.current.style.transform = `translateX(${item.offsetLeft + item.offsetWidth / 2 - 15}px)`;
    };
    place();
    if (!('ResizeObserver' in window)) return undefined;
    const watch = new window.ResizeObserver(place);
    watch.observe(root.current.querySelector('ul'));
    return () => watch.disconnect();
  }, [marked]);

  const links = () => [...root.current.querySelectorAll('[data-on] a[data-page]')];
  const keys = (e) => {
    if (e.key === 'Escape' && open) {
      e.stopPropagation();
      root.current.querySelector(`[data-menu="${open}"]`).focus();
      hide();
      return;
    }
    const trigger = e.target.closest('[data-menu]');
    const all = open ? links() : [];
    const at = all.indexOf(e.target);
    let to = null;
    if (trigger && e.key === 'ArrowDown') {
      if (open !== trigger.dataset.menu) show(trigger.dataset.menu, true);
      window.requestAnimationFrame(() => links()[0]?.focus());
      e.preventDefault();
      return;
    }
    if (trigger && open === trigger.dataset.menu && e.key === 'Tab' && !e.shiftKey) [to] = all;
    else if (at >= 0 && e.key === 'ArrowDown') to = all[(at + 1) % all.length];
    else if (at >= 0 && e.key === 'ArrowUp') to = all[(at - 1 + all.length) % all.length];
    else if (at === 0 && e.key === 'Tab' && e.shiftKey) to = root.current.querySelector(`[data-menu="${open}"]`);
    else if (at >= 0 && at === all.length - 1 && e.key === 'Tab' && !e.shiftKey) {
      const tops = [...root.current.querySelectorAll('ul [data-top]')];
      to = tops[tops.findIndex((top) => top.dataset.menu === open) + 1];
    }
    if (!to) return;
    e.preventDefault();
    to.focus();
  };

  const mouse = (e) => e.pointerType === 'mouse';
  const order = MENUS.findIndex(({ label }) => label === open);
  const go = (href) => {
    onGo(href);
    hide();
    document.activeElement?.blur();
  };

  return (
    <nav
      ref={root}
      className={styles.menu}
      aria-label="Main"
      onKeyDown={keys}
      onPointerLeave={(e) => { if (mouse(e)) { setNear(null); if (!pressed) soon(hide, 220); } }}
      onPointerEnter={() => window.clearTimeout(timer.current)}
      onFocus={(e) => { if (open && 'top' in e.target.dataset && e.target.dataset.menu !== open) hide(); }}
      onBlur={(e) => { if (e.relatedTarget && !root.current.contains(e.relatedTarget)) hide(); }}
    >
      <ul>
        {NAV_ITEMS.map((item) => (
          <li
            key={item.label}
            data-item={item.label}
            onPointerEnter={(e) => {
              if (!mouse(e)) return;
              setNear(item.label);
              if (item.dropdown) soon(() => show(item.label, pressed), open ? 70 : 110);
              else if (open) soon(hide, 90);
            }}
          >
            {item.dropdown ? (
              <button
                type="button"
                data-menu={item.label}
                data-top=""
                className={`${styles.top} ${isCurrent(item) ? styles.now : ''}`}
                aria-expanded={open === item.label}
                aria-controls="site-menu"
                onClick={() => (open === item.label && pressed ? hide() : show(item.label, true))}
              >
                {item.label}
                <FiChevronDown aria-hidden="true" />
              </button>
            ) : (
              <Link
                href={item.href}
                data-top=""
                onNavigate={() => go(item.href)}
                className={`${styles.top} ${isCurrent(item) ? styles.now : ''}`}
                aria-current={isActive(item.href) ? 'page' : undefined}
              >
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
      <svg ref={mark} className={styles.mark} viewBox="0 0 30 8" aria-hidden="true"><path d="M1.500 5.500q4.500-5 9 0t9 0 9 0" /></svg>

      <i className={styles.shade} data-on={open ? '' : undefined} />
      <div ref={slide} className={styles.slide} data-moves={open ? '' : undefined}>
        <div id="site-menu" className={styles.panel} data-open={open ? '' : undefined}>
          {MENUS.map((menu, i) => {
            const chosen = shots[menu.label] || menu.dropdown.find((page) => isActive(page.href))?.shot || menu.dropdown[0].shot;
            return (
              <div
                key={menu.label}
                className={styles.group}
                role="group"
                aria-label={menu.label}
                data-on={open === menu.label ? '' : undefined}
                style={{ '--side': Math.sign(i - order) }}
              >
                <div className={menu.dropdown.length > 3 ? styles.two : styles.one}>
                  {menu.dropdown.map((page, n) => (
                    <NavPage
                      key={page.label}
                      page={page}
                      on={isActive(page.href)}
                      onGo={go}
                      className={styles.page}
                      data-page=""
                      style={{ '--n': n }}
                      onPointerEnter={() => setShots((all) => ({ ...all, [menu.label]: page.shot }))}
                      onFocus={() => setShots((all) => ({ ...all, [menu.label]: page.shot }))}
                    />
                  ))}
                </div>
                <div className={styles.pool} aria-hidden="true">
                  {seen && menu.dropdown.map(({ shot }) => (
                    <Image
                      key={shot}
                      src={`/aqua/${shot}.webp`}
                      alt=""
                      width={IMAGES[shot][0]}
                      height={IMAGES[shot][1]}
                      sizes="500px"
                      data-up={chosen === shot ? '' : undefined}
                      className={isPhoto(shot) ? styles.photo : isPhone(shot) ? styles.phone : styles.screen}
                    />
                  ))}
                  <svg viewBox="0 0 720 60" preserveAspectRatio="none"><path d="M0 30Q90 4 180 26T360 26T540 26T720 26V60H0Z" /></svg>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
