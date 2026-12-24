'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import { rememberReferral } from '@/lib/referral';
import { load, save } from '@/lib/store';

// Loaded when the pointer or the keyboard first reaches a search button, so it costs nothing on a normal visit
// and is ready by the time of the click.
const fetchDialog = () => import('./SearchDialog');
const SearchDialog = dynamic(fetchDialog, { ssr: false });

export const openSearch = (view = 'search') =>
  window.dispatchEvent(new window.CustomEvent('swalook:search', { detail: view }));

const GO = { h: '/', b: '/book-demo', t: '/free-trial' };

const isTyping = (el) => Boolean(el?.closest?.('input, textarea, select, [contenteditable="true"]'));

/* The search box and the keyboard shortcuts, on every page with the normal menu. */
export default function SiteSearch() {
  const [view, setView] = useState(null); // null | search | shortcuts
  const [lettersOn, setLettersOn] = useState(true);
  const router = useRouter();

  useEffect(() => {
    rememberReferral(window.location.search);
    setLettersOn(load('shortcuts') !== false);
    const open = ({ detail }) => setView(detail);
    window.addEventListener('swalook:search', open);
    return () => window.removeEventListener('swalook:search', open);
  }, []);

  useEffect(() => {
    const events = ['pointerover', 'pointerdown', 'focusin'];
    const stop = () => events.forEach((name) => document.removeEventListener(name, ready));
    const ready = (e) => {
      if (!e.target.closest?.('[data-search]')) return;
      fetchDialog().catch(() => {});
      stop();
    };
    events.forEach((name) => document.addEventListener(name, ready, { passive: true }));
    return stop;
  }, []);

  useEffect(() => {
    const press = (e) => {
      if (e.key.toLowerCase() === 'k' && (e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey) {
        e.preventDefault();
        // Pressed again it closes, the way Esc does.
        if (view === 'search') document.querySelector('dialog[open]')?.dispatchEvent(new window.Event('cancel', { cancelable: true }));
        else setView('search');
        return;
      }
      if (!lettersOn || view || e.ctrlKey || e.metaKey || e.altKey || e.repeat || isTyping(e.target)) return;
      if (e.key === '/') setView('search');
      else if (e.key === '?') setView('shortcuts');
      else if (GO[e.key]) router.push(GO[e.key]);
      else return;
      e.preventDefault();
    };
    window.addEventListener('keydown', press);
    return () => window.removeEventListener('keydown', press);
  }, [lettersOn, router, view]);

  if (!view) return null;
  return (
    <SearchDialog
      view={view}
      onView={setView}
      onClose={() => setView(null)}
      lettersOn={lettersOn}
      onLetters={(on) => {
        setLettersOn(on);
        save('shortcuts', on);
      }}
    />
  );
}
