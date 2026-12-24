'use client';

import { startTransition, useCallback, useEffect, useMemo, useOptimistic, useRef, useState } from 'react';
import { formatPhone, submitForm, validateField } from '@/lib/formHelpers';
import { referralFields } from '@/lib/referral';
import { forget, load, save } from '@/lib/store';
import { debounce } from '@/lib/timing';
import { toast } from '@/lib/toast';

const KEEP_DRAFT_MS = 7 * 24 * 60 * 60 * 1000;
const PHONES = ['mobile', 'phone'];

/**
 * Everything a request form does, whatever its fields are:
 * checks fields as they are left, keeps a draft on this device, answers at once while the request
 * is on its way, and puts the form back with a reason if it could not be sent.
 *
 * `checked` lists the fields with a rule, in page order. `onSent` runs only after a real success.
 */
export default function useLeadForm({ id, empty, checked, check = validateField, endpoint, onSent }) {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [left, setLeft] = useState({}); // fields the visitor has been in and left
  const [draft, setDraft] = useState('none'); // none | saved | restored
  const [status, setStatus] = useState('idle'); // idle | success | error | offline
  const [reason, setReason] = useState('');
  // The thank-you view shows at once ('sending') while the request goes out. If it fails, React puts
  // the form back with everything the visitor typed.
  const [view, showNow] = useOptimistic(status);
  const done = view === 'sending' || view === 'success';
  const failed = view === 'error' || view === 'offline';
  const draftKey = `draft:${id}`;
  const newest = useRef(empty);
  const trap = useRef(null);
  const fieldId = (name) => `${id}-${name}`;

  // Bring back what was typed on an earlier visit.
  useEffect(() => {
    const kept = load(draftKey, KEEP_DRAFT_MS);
    if (!kept) return;
    newest.current = { ...empty, ...kept };
    setForm(newest.current);
    setDraft('restored');
  }, [draftKey, empty]);

  // Saved shortly after the typing stops, and at once when the page is left.
  const keepSoon = useMemo(
    () =>
      debounce(() => {
        if (save(draftKey, newest.current)) setDraft((was) => (was === 'none' ? 'saved' : was));
      }, 500),
    [draftKey]
  );
  const unsaved = useRef(false);
  useEffect(() => {
    const leave = () => unsaved.current && save(draftKey, newest.current);
    window.addEventListener('pagehide', leave);
    return () => {
      leave();
      keepSoon.cancel();
      window.removeEventListener('pagehide', leave);
    };
  }, [draftKey, keepSoon]);

  const put = (next) => {
    newest.current = next;
    setForm(next);
    unsaved.current = Object.values(next).some((value) => value.trim());
    if (unsaved.current) keepSoon();
  };

  const change = (name, value) => {
    put({ ...form, [name]: value });
    // A field that already shows an error is checked again as it is corrected.
    if (errors[name]) setErrors({ ...errors, [name]: check(name, value) });
  };

  const leave = (name) => {
    const value = PHONES.includes(name) ? formatPhone(form[name]) : form[name];
    if (value !== form[name]) put({ ...form, [name]: value });
    setLeft((was) => ({ ...was, [name]: true }));
    // Passing through an empty field is not a mistake yet.
    if (value.trim() || errors[name]) setErrors({ ...errors, [name]: check(name, value) });
  };

  const dropDraft = () => {
    keepSoon.cancel();
    unsaved.current = false;
    forget(draftKey);
    setDraft('none');
  };

  const clear = () => {
    const before = form;
    dropDraft();
    newest.current = empty;
    setForm(empty);
    setErrors({});
    setLeft({});
    setStatus('idle');
    toast('Form cleared.', {
      action: 'Undo',
      onAction: () => {
        put(before);
        setDraft('saved');
      },
    });
  };

  const send = useCallback(() => {
    startTransition(async () => {
      showNow('sending');
      const data = newest.current;
      try {
        await submitForm(endpoint, { ...data, ...referralFields(), company_website: trap.current || '' });
        keepSoon.cancel();
        unsaved.current = false;
        forget(draftKey);
        onSent(data);
        startTransition(() => setStatus('success'));
      } catch (err) {
        const offline = window.navigator.onLine === false;
        startTransition(() => {
          setReason(
            offline
              ? 'You are offline. Everything you typed is saved, and we will send it as soon as you are back online.'
              : err.message || 'Something went wrong. Please try again.'
          );
          setStatus(offline ? 'offline' : 'error');
        });
      }
    });
  }, [draftKey, endpoint, keepSoon, onSent, showNow]);

  // A request that failed because the internet was gone goes out by itself when it returns.
  useEffect(() => {
    if (status !== 'offline') return undefined;
    window.addEventListener('online', send);
    return () => window.removeEventListener('online', send);
  }, [status, send]);

  const submit = (e) => {
    e.preventDefault();
    const found = Object.fromEntries(checked.map((name) => [name, check(name, form[name])]));
    setErrors(found);
    const firstBad = checked.find((name) => found[name]);
    if (firstBad) document.getElementById(fieldId(firstBad))?.focus();
    else send();
  };

  // The thank-you view is much shorter than the form, which leaves the visitor looking at the
  // footer. Bring the confirmation itself onto the screen, and after a failure the reason.
  const doneRef = useRef(null);
  const failRef = useRef(null);
  useEffect(() => {
    if (done) doneRef.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
    else if (failed) failRef.current?.scrollIntoView({ block: 'center', behavior: 'instant' });
  }, [done, failed]);

  return {
    form, errors, left, draft, reason, trap, doneRef, failRef,
    sending: view === 'sending',
    sent: view === 'success',
    done,
    failed,
    fieldId, change, leave, clear, submit,
    isChecked: (name) => checked.includes(name),
  };
}
