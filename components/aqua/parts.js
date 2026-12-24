import Image from 'next/image';
import { IMAGES } from './images';
import DemoLink from './DemoLink';
import styles from './aqua.module.css';

export const cx = (...names) => names.filter(Boolean).join(' ');

/* A product image from public/aqua, with its real size so the page never jumps. */
export function Pic({ name, alt, eager = false, first = false, className, ...rest }) {
  const [width, height] = IMAGES[name];
  return (
    <Image
      src={`/aqua/${name}.webp`}
      alt={alt}
      width={width}
      height={height}
      loading={eager || first ? 'eager' : 'lazy'}
      fetchPriority={first ? 'high' : undefined}
      className={className}
      {...rest}
    />
  );
}

/* A wide strip of cards. Phones get the same cards stacked, so none is cut off. */
export function Strip({ name, alt, phoneAlt = alt, className }) {
  return (
    <>
      <Pic name={name} alt={alt} className={cx(styles.strip, styles.onWide, className)} data-rise="" />
      <Pic name={`${name}-phone`} alt={phoneAlt} className={cx(styles.strip, styles.onPhone, className)} data-rise="" />
    </>
  );
}

/* The side walls of a phone: thin slices behind the screen, so it has a real thickness when it turns. */
const SLICES = [1, 2, 3, 4, 5];
export const Edge = () =>
  SLICES.map((n) => <i key={n} className={styles.edge} style={{ '--n': n }} aria-hidden="true" />);

export function Phone({ name, alt, className, eager }) {
  return (
    <div className={cx(styles.ph, className)}>
      <Edge />
      <Pic name={name} alt={alt} eager={eager} />
    </div>
  );
}

export function Shot({ name, alt, className, eager, first, rise = false, tilt = false }) {
  return (
    <div className={cx(styles.shot, className)} data-rise={rise ? '' : undefined} data-tilt={tilt ? '' : undefined}>
      <Pic name={name} alt={alt} eager={eager} first={first} />
    </div>
  );
}

const WATER =
  'M0 46C180 6 330 6 520 40S850 84 1020 52S1310 75 1440 46C1620 6 1770 6 1960 40S2290 84 2460 52S2750 75 2880 46V90H0Z';

/* Two drifting layers of water. `front` is the colour of what comes next, `behind` what came before. */
export function Wave({ front, back, behind = 'transparent', h = 70, className }) {
  return (
    <div
      className={cx(styles.wave, className)}
      aria-hidden="true"
      data-live=""
      suppressHydrationWarning // AquaMotion may mark it before React gets here
      style={{ '--h': `${h}px`, background: `linear-gradient(${behind} 84%, ${front} 84%)` }}
    >
      <svg className={styles.back} viewBox="0 0 2880 90" preserveAspectRatio="none">
        <path fill={back} d={WATER} />
      </svg>
      <svg viewBox="0 0 2880 90" preserveAspectRatio="none">
        <path fill={front} d={WATER} />
      </svg>
    </div>
  );
}

/* Salon tools: the line drawings from the Swalook login page. */
const TOOLS = {
  scissors: ['M16.5 33 38 8', 'M31.5 33 10 8', 'M18 37a6 6 0 1 1-12 0 6 6 0 0 1 12 0Z', 'M42 37a6 6 0 1 1-12 0 6 6 0 0 1 12 0Z'],
  spray: ['M15 19h7a6 6 0 0 1 6 6v13a6 6 0 0 1-6 6h-7a6 6 0 0 1-6-6V25a6 6 0 0 1 6-6Z', 'M14 19v-6h9v6M11 13V7h17v6H11M14 13c0 4-3 6-6 6M14 30h9', '.M33 10h.1M38 6h.1M39 13h.1M44 3h.1M45 10h.1M44 17h.1'],
  comb: ['M6 15h36a3 3 0 0 1 3 3v3a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-3a3 3 0 0 1 3-3Z', 'M7 24v11M12 24v11M17 24v11M22 24v11M27 24v11M32 24v9M36 24v9M40 24v9'],
  dryer: ['M18 6h18v24H18a12 12 0 0 1 0-24ZM36 9h8v18h-8', 'M22.5 18a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0Z', 'm15 30 4 14h8l-4-14'],
  mirror: ['M38 17a14 14 0 1 1-28 0 14 14 0 0 1 28 0Z', 'M33 17a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z', 'M24 31a3 3 0 0 1 3 3v9a3 3 0 0 1-6 0v-9a3 3 0 0 1 3-3Z', 'M19 16a6 6 0 0 1 5-5'],
  polish: ['M19 23h10a7 7 0 0 1 7 7v7a7 7 0 0 1-7 7H19a7 7 0 0 1-7-7v-7a7 7 0 0 1 7-7Z', 'M19 23v-5h10v5M20 18V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v13M18 31v5'],
  brush: ['M24 3a12 12 0 0 1 12 12v3a12 12 0 0 1-24 0v-3A12 12 0 0 1 24 3Z', 'M21 30v13a3 3 0 0 0 6 0V30', '.M19 11h.1M24 11h.1M29 11h.1M19 17h.1M24 17h.1M29 17h.1M19 23h.1M24 23h.1M29 23h.1'],
  razor: ['M12 5h24a4 4 0 0 1 4 4v4a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4Z', 'M12 11h24M20 17l2 6M28 17l-2 6', 'M24 23a3.500 3.500 0 0 1 3.500 3.500v14a3.500 3.500 0 0 1-7 0v-14A3.500 3.500 0 0 1 24 23Z'],
  lipstick: ['M18 29h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H18a2 2 0 0 1-2-2V31a2 2 0 0 1 2-2Z', 'M18 29v-9h12v9M20 20v-9l8-6v15'],
};

export function Tool({ name, className, style }) {
  return (
    <span className={cx(styles.bob, className)} style={style} aria-hidden="true">
      <svg viewBox="0 0 48 48">
        {TOOLS[name].map((d) => (
          <path key={d} d={d.replace('.M', 'M')} className={d.startsWith('.M') ? styles.dots : undefined} />
        ))}
      </svg>
    </span>
  );
}

/* Book a Demo plus an optional second link. */
export function Buttons({ section = 'feature_cta', second, terms = false }) {
  return (
    <>
      <div className={styles.btns}>
        <DemoLink section={section} className={styles.b1} />
        {second}
      </div>
      {terms && <p className={styles.terms}>*Terms apply</p>}
    </>
  );
}

/* A pool of water behind a picture or a scene. */
export function Pool({ children, center = false }) {
  return (
    <div className={cx(styles.pool, center && styles.center)} data-rise="" data-tilt="">
      {children}
    </div>
  );
}
