'use client';

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { FaWhatsapp } from 'react-icons/fa6';
import { FiCalendar, FiFileText, FiHelpCircle, FiLogIn, FiPhone, FiPlay, FiSearch, FiX } from 'react-icons/fi';
import { TbKeyboard, TbLayoutGrid } from 'react-icons/tb';
import { iconOf } from '@/components/nav/NavIcon';
import Handoff from '@/components/loading/Handoff';
import { gtagEvent } from '@/lib/analytics';
import { WHATSAPP_LINK } from '@/lib/salon-copy';
import { findEntries } from '@/lib/search';
import { LOGIN_URL } from '@/lib/site-nav';
import { debounce } from '@/lib/timing';
import styles from './Search.module.css';

const ACTIONS = [
  { kind: 'action', title: 'Book a Demo', words: 'call meeting sales price pricing', href: '/book-demo', icon: FiCalendar },
  { kind: 'action', title: 'Start a Free Trial', words: 'try sign up account price pricing', href: '/free-trial', icon: FiPlay },
  { kind: 'action', title: 'Chat on WhatsApp', words: 'message support help contact', href: WHATSAPP_LINK, external: true, icon: FaWhatsapp },
  { kind: 'action', title: 'Call +91 98701 03761', words: 'phone support help contact number', href: 'tel:+919870103761', external: true, icon: FiPhone },
  { kind: 'action', title: 'Login', words: 'sign in crm app account', href: LOGIN_URL, external: true, icon: FiLogIn },
];

const GROUPS = [
  { kind: 'action', label: 'Do', most: 5 },
  { kind: 'page', label: 'Pages', most: 6, icon: TbLayoutGrid },
  { kind: 'question', label: 'Questions', most: 5, icon: FiHelpCircle },
  { kind: 'article', label: 'Articles', most: 5, icon: FiFileText },
];

const STARTERS = ['/salon-crm-features', '/salon-appointment-scheduling-software', '/salon-invoice-software', '/whatsapp-marketing', '/mobile-app'];

const KEYS = [
  ['Search', 'Ctrl', 'K'],
  ['Search', '/'],
  ['Go to Home', 'H'],
  ['Book a Demo', 'B'],
  ['Free Trial', 'T'],
  ['Show this list', '?'],
];

// The rows of the pages, while they are on their way.
const GREY = (
  <>
    <p className={styles.group}><span className="skeleton" style={{ width: 54, height: 16 }} /></p>
    {[70, 52, 64, 46].map((width) => (
      <div key={width} className={styles.option}>
        <span className="skeleton" style={{ width: 42, height: 42, borderRadius: 13 }} />
        <span className="skeleton" style={{ width: `${width}%`, height: 18 }} />
      </div>
    ))}
  </>
);

let loaded = null; // kept while the tab is open
const getEntries = async () => {
  if (loaded) return loaded;
  const response = await fetch('/api/search');
  if (!response.ok) throw new Error('Search is not available');
  loaded = await response.json();
  return loaded;
};

/* How the panel looks at the menu's search icon: only its own search icon shows, exactly over that one.
   Undefined when the icon is not on screen. */
function atIcon(panel) {
  const icon = [...document.querySelectorAll('[data-search]')].map((el) => el.getBoundingClientRect()).find((box) => box.width && box.bottom > 0);
  const mark = panel.querySelector('svg');
  if (!icon || !mark) return undefined;
  const box = panel.getBoundingClientRect();
  const own = mark.getBoundingClientRect();
  const [x, y] = [own.left + own.width / 2 - box.left, own.top + own.height / 2 - box.top];
  const half = icon.width / 2;
  return {
    transform: `translate(${icon.left + half - box.left - x}px, ${icon.top + half - box.top - y}px)`,
    clipPath: `inset(${y - half}px ${box.width - x - half}px ${box.height - y - half}px ${x - half}px round 14px)`,
  };
}

const calm = () => document.documentElement.hasAttribute('data-still') || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
// Past its edges, so the panel's shadow shows too.
const WHOLE = { transform: 'none', clipPath: 'inset(-90px -90px -140px round 28px)' };

export default function SearchDialog({ view, onView, onClose, lettersOn, onLetters }) {
  const dialog = useRef(null);
  const panel = useRef(null);
  const leaving = useRef(false);
  const input = useRef(null);
  const list = useRef(null);
  const [typed, setTyped] = useState('');
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const [entries, setEntries] = useState(loaded);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useLayoutEffect(() => {
    const el = dialog.current;
    if (!el.open) el.showModal();
    if (!calm()) {
      const box = panel.current.getBoundingClientRect();
      const start = view === 'search' && atIcon(panel.current);
      // The icon grows into the search field, then the results come down from it.
      if (start) panel.current.animate([{ ...start, easing: 'cubic-bezier(0.3, 0.9, 0.3, 1)' }, { transform: 'none', clipPath: `inset(0 0 ${box.height - 74}px 0 round 28px)`, offset: 0.55, easing: 'cubic-bezier(0.2, 0.9, 0.3, 1)' }, WHOLE], 560);
      else panel.current.animate([{ transform: 'translateY(-20px) rotateX(-38deg)', opacity: 0 }, {}], { duration: 400, easing: 'cubic-bezier(0.2, 1, 0.3, 1)' });
    }
    document.documentElement.style.overflow = 'hidden';
    return () => { document.documentElement.style.overflow = ''; };
  }, []);

  // Closing folds everything back into the icon.
  const leave = async () => {
    if (leaving.current) return;
    leaving.current = true;
    const end = !calm() && panel.current.getAnimations && atIcon(panel.current);
    if (end) {
      dialog.current.toggleAttribute('data-leaving', true);
      const back = panel.current.animate([WHOLE, end], { duration: 260, easing: 'cubic-bezier(0.5, 0, 0.3, 1)', fill: 'forwards' });
      await back.finished.catch(() => {});
    }
    dialog.current?.close(); // calls onClose, and gives the focus back to the menu
  };

  useEffect(() => {
    if (view === 'search') input.current?.focus();
  }, [view]);

  useEffect(() => {
    let gone = false;
    setFailed(false);
    getEntries().then((all) => !gone && setEntries(all), () => !gone && setFailed(true));
    return () => { gone = true; };
  }, [attempt]);

  // The list follows shortly after the typing, not after every letter.
  const follow = useMemo(
    () =>
      debounce((value) => {
        setQuery(value);
        setActive(0);
        list.current?.scrollTo(0, 0);
      }, 120),
    []
  );
  useEffect(() => follow.cancel, [follow]);

  const found = useMemo(() => {
    if (query.trim()) return findEntries([...ACTIONS, ...(entries || [])], query, 40);
    const starters = STARTERS.map((href) => entries?.find((entry) => entry.kind === 'page' && entry.href === href));
    return [...ACTIONS, ...starters.filter(Boolean)];
  }, [entries, query]);

  const groups = useMemo(() => {
    let at = 0;
    return GROUPS.map((group) => ({
      ...group,
      items: found.filter((entry) => entry.kind === group.kind).slice(0, group.most).map((entry) => ({ entry, at: at++ })),
    })).filter((group) => group.items.length);
  }, [found]);
  const count = groups.reduce((sum, group) => sum + group.items.length, 0);

  const move = (to) => {
    const next = (to + count) % count;
    setActive(next);
    document.getElementById(`search-option-${next}`)?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  };

  const onKeyDown = (e) => {
    if (!count) return;
    if (e.key === 'ArrowDown') move(active + 1);
    else if (e.key === 'ArrowUp') move(active - 1);
    // A real click, so WhatsApp and call clicks are counted like everywhere else.
    else if (e.key === 'Enter') document.getElementById(`search-option-${active}`)?.click();
    else return;
    e.preventDefault();
  };

  const choose = (entry) => {
    gtagEvent('site_search_open', { search_term: query.trim(), result_kind: entry.kind, link_destination: entry.href });
    onClose();
  };

  const option = ({ entry, at }, Icon) => {
    const Mark = entry.icon || iconOf(entry.href) || Icon;
    const props = {
      key: `${entry.kind}-${entry.href}`,
      id: `search-option-${at}`,
      role: 'option',
      'aria-selected': at === active,
      tabIndex: -1,
      className: styles.option,
      onPointerMove: () => at !== active && setActive(at),
      onClick: () => choose(entry),
    };
    const body = (
      <>
        <span className={styles.mark}><Mark aria-hidden="true" /></span>
        <span className={styles.words}>
          <b>{entry.title}</b>
          {entry.text && <span>{entry.text}</span>}
        </span>
      </>
    );
    const { key, ...rest } = props;
    return entry.external ? (
      <a key={key} href={entry.href} {...(entry.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>{body}</a>
    ) : (
      <Link key={key} href={entry.href} prefetch={false} {...rest}>{body}</Link>
    );
  };

  const section = (group) => (
    <div key={group.kind} role="group" aria-label={group.label}>
      <p className={styles.group} aria-hidden="true">{group.label}</p>
      {group.items.map((item) => option(item, group.icon))}
    </div>
  );

  const waiting = !entries && !failed;

  return (
    <dialog
      ref={dialog}
      className={styles.dialog}
      aria-label={view === 'search' ? 'Search Swalook' : 'Keyboard shortcuts'}
      onClose={onClose}
      onCancel={(e) => { e.preventDefault(); leave(); }}
      onClick={(e) => e.target === dialog.current && leave()}
    >
      <div ref={panel} className={styles.panel}>
        {view === 'search' ? (
          <>
            <div className={styles.bar}>
              <FiSearch aria-hidden="true" />
              <input
                ref={input}
                type="text"
                role="combobox"
                aria-expanded="true"
                aria-controls="search-results"
                aria-activedescendant={count ? `search-option-${active}` : undefined}
                aria-label="Search Swalook"
                autoComplete="off"
                autoCapitalize="off"
                spellCheck="false"
                enterKeyHint="go"
                placeholder="Search pages, questions and articles"
                value={typed}
                onChange={(e) => { setTyped(e.target.value); follow(e.target.value); }}
                onKeyDown={onKeyDown}
              />
              <button type="button" className={styles.close} onClick={leave} aria-label="Close search"><FiX aria-hidden="true" /></button>
            </div>

            <div ref={list} id="search-results" role="listbox" aria-label="Results" aria-busy={waiting} className={styles.results}>
              {groups.filter(({ kind }) => kind === 'action').map(section)}
              <Handoff ready={!waiting} skeleton={GREY}>{groups.filter(({ kind }) => kind !== 'action').map(section)}</Handoff>
            </div>

            <div role="status">
              {!count && !waiting && !failed && (
                <div className={styles.none}>
                  <p><b>Nothing found for &ldquo;{query.trim()}&rdquo;.</b></p>
                  <p>Try a shorter word, or ask us on <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">WhatsApp</a>.</p>
                </div>
              )}
              {failed && (
                <div className={styles.none}>
                  <p><b>We could not load the pages and articles.</b></p>
                  <button type="button" className="btn btn-primary" onClick={() => setAttempt(attempt + 1)}>Try again</button>
                </div>
              )}
            </div>

            <div className={styles.foot}>
              <p><kbd>↑</kbd> <kbd>↓</kbd> to move, <kbd>Enter</kbd> to open, <kbd>Esc</kbd> to close</p>
              <button type="button" onClick={() => onView('shortcuts')}><TbKeyboard aria-hidden="true" /> Shortcuts</button>
            </div>
          </>
        ) : (
          <div className={styles.keys}>
            <div className={styles.keysTop}>
              <h2>Keyboard shortcuts</h2>
              <button type="button" className={styles.close} onClick={leave} aria-label="Close shortcuts"><FiX aria-hidden="true" /></button>
            </div>
            <dl>
              {KEYS.map(([label, ...keys]) => (
                <div key={keys.join()} className={!lettersOn && keys.length === 1 ? styles.off : undefined}>
                  <dt>{label}</dt>
                  <dd>{keys.map((key) => <kbd key={key}>{key}</kbd>)}</dd>
                </div>
              ))}
            </dl>
            <label className={styles.switch}>
              <input type="checkbox" role="switch" checked={lettersOn} onChange={(e) => onLetters(e.target.checked)} />
              <span>Single-key shortcuts</span>
            </label>
          </div>
        )}
      </div>
    </dialog>
  );
}
