'use client';

import { useEffect, useRef, useState } from 'react';
import { FiChevronDown } from 'react-icons/fi';
import { throttle } from '@/lib/timing';
import styles from './OnThisPage.module.css';

const slug = (text) => text.toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);

/* The headings of a long page. Stays beside the text on a computer and folds away on a phone.
   A line of water runs down it to the part being read. It fits any height of screen: a long list
   moves by itself, so it needs no scrollbar.
   `within` is the id of the element that holds the text. */
export default function OnThisPage({ within }) {
  const [items, setItems] = useState([]);
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);
  const list = useRef(null);
  const water = useRef(null);
  const drop = useRef(null);

  useEffect(() => {
    const used = new Set();
    const headings = [...document.getElementById(within).querySelectorAll('h2')].filter((h) => h.textContent.trim());
    headings.forEach((h) => {
      let id = h.id || slug(h.textContent) || 'section';
      while (used.has(id)) id += '-2';
      used.add(id);
      h.id = id;
    });
    setItems(headings.map((h) => ({ id: h.id, label: h.textContent.trim() })));
    // A link to one section only works once that section has its name.
    const wanted = decodeURIComponent(window.location.hash.slice(1));
    if (wanted && used.has(wanted)) document.getElementById(wanted).scrollIntoView({ behavior: 'instant' });

    // The section being read is the last one whose heading has reached the top part of the screen.
    const follow = throttle(() => {
      const read = headings.filter((h) => h.getBoundingClientRect().top < 160).pop();
      setActive(read ? read.id : '');
    });
    follow();
    window.addEventListener('scroll', follow, { passive: true });
    return () => {
      follow.cancel();
      window.removeEventListener('scroll', follow);
    };
  }, [within]);

  // Lets the water run to the section being read and keeps that section in view.
  useEffect(() => {
    const place = () => {
      const box = list.current;
      const now = box.querySelector('[aria-current]')?.parentElement;
      const y = now ? now.offsetTop + now.offsetHeight / 2 : 0;
      water.current.style.transform = `translateY(calc(${y - 12}px - 100%))`;
      drop.current.style.transform = `translateY(${y}px)`;
      drop.current.toggleAttribute('data-on', Boolean(now));
      if (box.scrollHeight > box.clientHeight) box.scrollTo({ top: y - box.clientHeight / 2 });
    };
    place();
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [active, items, open]);

  return (
    <nav className={styles.nav} aria-label="On this page">
      <button type="button" className={styles.toggle} aria-expanded={open} onClick={() => setOpen(!open)}>
        On this page <FiChevronDown aria-hidden="true" />
      </button>
      <p className={styles.title}>On this page</p>
      <div ref={list} className={`${styles.list} ${open ? styles.open : ''}`}>
        <div className={styles.lines}>
          <span className={styles.track} aria-hidden="true"><i ref={water} /></span>
          <span ref={drop} className={styles.drop} aria-hidden="true" />
          <ol>
            {items.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? 'true' : undefined}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </a>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </nav>
  );
}
