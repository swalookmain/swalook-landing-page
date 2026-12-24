'use client';

import { useEffect, useRef, useState } from 'react';
import { useCalm, useStill } from './AquaMotion';
import Glide from './Glide';
import { Edge, Pic, Tool, Wave } from './parts';
import RipplePhoto from '@/components/reactbits/RipplePhoto';
import styles from './aqua.module.css';

/* Shows one screen after another while it is in view. Picking a screen by hand stops the timer. */
export function useScreens(count, times, tap = false) {
  const ref = useRef(null);
  const [at, setAt] = useState({ now: 0, was: -1 });
  const [inView, setInView] = useState(false);
  const [held, setHeld] = useState(false);
  const [tapping, setTapping] = useState(false);
  const paused = useStill();
  const calm = useCalm();
  const running = inView && !held && !paused && !calm;

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return undefined;
    const seen = new IntersectionObserver(([x]) => setInView(x.isIntersecting));
    seen.observe(el);
    return () => seen.disconnect();
  }, []);

  useEffect(() => {
    if (!running) return undefined;
    const wait = times[at.now] ?? times[0];
    const press = tap && at.now < count - 1 ? setTimeout(() => setTapping(true), wait - 480) : 0;
    const next = setTimeout(() => {
      setTapping(false);
      setAt((x) => ({ now: (x.now + 1) % count, was: x.now }));
    }, wait);
    return () => {
      clearTimeout(press);
      clearTimeout(next);
    };
  }, [running, at.now, count, times, tap]);

  const pick = (n) => {
    setHeld(true);
    setTapping(false);
    setAt((x) => (x.now === n ? x : { now: n, was: x.now }));
  };

  return { ref, at, pick, tapping: tapping && running };
}

const state = (at, i) => (i === at.now ? styles.cur : i === at.was ? styles.was : '');

function Stack({ screens, view, className = '', eager }) {
  return (
    <div ref={view.ref} className={`${styles.flow} ${view.tapping ? styles.tapping : ''} ${className}`}>
      {screens.map(([name, alt], i) => (
        <Pic
          key={name}
          name={name}
          alt={alt}
          eager={eager}
          className={`${styles.fs} ${state(view.at, i)}`}
          aria-hidden={i !== view.at.now}
        />
      ))}
      <i className={styles.tap} aria-hidden="true" />
    </div>
  );
}

/* Screens standing one behind another like cards. The front one tips away and the next steps forward. */
function Deck({ screens, view, className = '' }) {
  const { now, was } = view.at;
  return (
    <div ref={view.ref} className={`${styles.deck} ${className}`}>
      {screens.map(([name, alt], i) => (
        <Pic
          key={alt}
          name={name}
          alt={alt}
          className={`${styles.leaf} ${i === was ? styles.dealt : ''}`}
          style={{ '--d': (i - now + screens.length) % screens.length }}
          aria-hidden={i !== now}
        />
      ))}
    </div>
  );
}

const STAFF_TIMES = [3400];

/* A phone that moves through its own screens. */
export function PhoneScreens({ screens, className = '', times = STAFF_TIMES }) {
  const view = useScreens(screens.length, times);
  return (
    <div className={`${styles.ph} ${className}`}>
      <Edge />
      <Stack screens={screens} view={view} />
    </div>
  );
}

const BOOKING = [
  ['book-1', 'Customer adds a name and number to book'],
  ['book-2', 'Customer picks a service'],
  ['book-3', 'Customer picks a day and time'],
  ['book-4', 'Booking request sent'],
];
const BOOKING_TIMES = [2300, 2300, 2300, 5200];

/* A customer books on a phone, then the request lands at the salon. */
export function BookingPhones({ behind = 'phone-dashboard', behindAlt = 'Swalook owner dashboard on a phone' }) {
  const view = useScreens(BOOKING.length, BOOKING_TIMES, true);
  const calm = useCalm();
  const shown = calm ? { ...view, at: { now: 3, was: -1 } } : view;
  return (
    <div className={styles.float}>
      <div className={`${styles.ph} ${styles.p2}`}>
        <Edge />
        <Pic name={behind} alt={behindAlt} eager />
      </div>
      <div className={`${styles.ph} ${styles.p1}`}>
        <Edge />
        <Stack screens={BOOKING} view={shown} eager />
      </div>
      <Pic
        name="booking-request"
        alt="The booking request arrives in Swalook, with Approve, Edit and Decline"
        eager
        className={`${styles.req} ${shown.at.now === 3 ? styles.reqIn : ''}`}
      />
    </div>
  );
}

/* The salon, its dashboard, and a customer booking on a phone. The request lands on the dashboard. */
export function SalonScene() {
  const view = useScreens(BOOKING.length, BOOKING_TIMES, true);
  const calm = useCalm();
  const shown = calm ? { ...view, at: { now: 3, was: -1 } } : view;
  return (
    <>
      <div className={styles.backdrop}>
        <RipplePhoto name="hero-salon" alt="A salon owner shows a tablet to her stylist" eager hint className={styles.salon} />
      </div>
      <div className={styles.scene}>
        <div className={styles.stage} data-tilt="scene">
          <div className={styles.desk}>
            <Pic name="desk-base" alt="Owner Dashboard in Swalook, with today's revenue, chairs and agenda" first />
            <Pic name="desk-revenue" alt="" eager className={styles.lift} style={{ left: '59.4%', top: '20.4%', width: '18.55%', '--z': '58px' }} />
            <Pic name="desk-target" alt="" eager className={styles.lift} style={{ left: '79.2%', top: '20.4%', width: '18.5%', '--z': '96px', '--wait': '0.14s' }} />
            <Pic name="desk-chair" alt="" eager className={styles.lift} style={{ left: '39.94%', top: '64.1%', width: '17.8%', '--z': '74px', '--wait': '0.28s' }} />
          </div>
          <div className={`${styles.ph} ${styles.hand}`}>
            <Edge />
            <Stack screens={BOOKING} view={shown} eager />
          </div>
          <Pic
            name="booking-request"
            alt="The booking request arrives in Swalook, with Approve, Edit and Decline"
            eager
            className={`${styles.req} ${shown.at.now === 3 ? styles.reqIn : ''}`}
          />
        </div>
      </div>
    </>
  );
}

const STEP_TIMES = [3200];

/* Numbered steps on one side, the matching screen on the other. */
export function StepScreens({ children, steps, screens }) {
  const view = useScreens(steps.length, STEP_TIMES);
  return (
    <div className={styles.bill}>
      <div>
        {children}
        <ol className={styles.steps}>
          <Glide row />
          {steps.map(([title, text], i) => (
            <li key={title} className={i === view.at.now ? styles.sel : ''}>
              <button
                type="button"
                className={styles.hit}
                aria-pressed={i === view.at.now}
                aria-label={`Show step ${i + 1}: ${title}`}
                onClick={() => view.pick(i)}
              />
              <b>{i + 1}</b>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <div className={styles.pool} data-rise="" data-tilt="">
        <Deck screens={screens} view={view} />
      </div>
    </div>
  );
}

const TANK_TIMES = [4200];

/* Screens that sink into the water while the next one comes up. */
export function Tank({ items, tools = ['scissors', 'dryer'] }) {
  const view = useScreens(items.length, TANK_TIMES);
  return (
    <div className={styles.tankWrap} data-live="">
      <div ref={view.ref} className={styles.tank}>
        {items.map(([label, name], i) => (
          <Pic
            key={label}
            name={name}
            alt={`${label.replace('&', 'and')} in Swalook`}
            className={`${styles.fs} ${state(view.at, i)}`}
            aria-hidden={i !== view.at.now}
          />
        ))}
      </div>
      <div className={styles.pond}>
        <Tool name={tools[0]} className={styles.bobA} />
        <Tool name={tools[1]} className={styles.bobD} />
        <Wave front="var(--w2)" back="var(--w1)" h={66} />
        <ul style={items.length % 4 ? { '--cols': Math.min(items.length, 5) } : undefined}>
          <Glide />
          {items.map(([label], i) => (
            <li key={label}>
              <button type="button" aria-pressed={i === view.at.now} onClick={() => view.pick(i)}>
                {label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* A list of features; the chosen one opens its words and its screen. */
export function Picker({ items, flip }) {
  const view = useScreens(items.length, TANK_TIMES);
  return (
    <div className={`${styles.picker} ${flip ? styles.flip : ''}`}>
      <ul>
        <Glide row />
        {items.map(({ title, text }, i) => (
          <li key={title} className={i === view.at.now ? styles.sel : ''}>
            <button type="button" className={styles.hit} aria-pressed={i === view.at.now} aria-label={`Show ${title}`} onClick={() => view.pick(i)} />
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ul>
      <div className={styles.pool} data-rise="" data-tilt="">
        <Deck screens={items.map(({ shot, alt }) => [shot, alt])} view={view} className={styles.pickShots} />
      </div>
    </div>
  );
}
