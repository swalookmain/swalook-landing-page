import Link from 'next/link';
import { Wave, cx } from './aqua/parts';
import Sea from './aqua/Sea';
import styles from './aqua/aqua.module.css';

/* Opening of the simpler pages: a title over the water. `crumb` adds a way back to Home. */
export default function PageHero({ title, highlight, description, crumb, tools = ['comb', 'spray'], next = 'var(--white)', children }) {
  return (
    <>
      <section className={cx(styles.hero, styles.plain)}>
        <div className={styles.in}>
          <div>
            {crumb && (
              <nav className={styles.crumb} aria-label="Breadcrumb">
                <Link href="/">Home</Link>
                <span aria-hidden="true">/</span>
                <span>{crumb}</span>
              </nav>
            )}
            <h1>
              {title}
              {highlight && ` ${highlight}`}
            </h1>
            {description && <p className={styles.lead}>{description}</p>}
            {children}
          </div>
        </div>
      </section>
      <Sea tools={[[tools[0], 0.68, 0.26], [tools[1], 0.86, 0.1]]} />
      <Wave front={next} back="var(--w1)" behind="var(--w2)" />
    </>
  );
}
