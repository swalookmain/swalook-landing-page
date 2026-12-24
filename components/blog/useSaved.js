'use client';

import { useCallback, useSyncExternalStore } from 'react';
import { load, save } from '@/lib/store';
import { toast } from '@/lib/toast';

/* Articles kept for later, in this browser only. Every part of the page sees the same list. */
const NONE = [];
let list = null;
const watchers = new Set();

const read = () => (list ??= load('saved-articles') || NONE);
const write = (next) => {
  list = next;
  save('saved-articles', next);
  watchers.forEach((tell) => tell());
};
const watch = (tell) => {
  watchers.add(tell);
  return () => watchers.delete(tell);
};

export default function useSaved() {
  const saved = useSyncExternalStore(watch, read, () => NONE);

  const add = useCallback((slugs) => {
    write([...new Set([...read(), ...slugs])]);
    toast(slugs.length > 1 ? `${slugs.length} articles saved for later.` : 'Saved for later.');
  }, []);

  const remove = useCallback((slugs) => {
    const before = read();
    write(before.filter((slug) => !slugs.includes(slug)));
    toast(slugs.length > 1 ? `${slugs.length} articles removed from saved.` : 'Removed from saved.', {
      action: 'Undo',
      onAction: () => write(before),
    });
  }, []);

  return { saved, add, remove };
}
