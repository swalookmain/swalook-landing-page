import { Wave, cx } from './aqua/parts';
import Sea from './aqua/Sea';
import aqua from './aqua/aqua.module.css';
import styles from './FormSection.module.css';

/* Opening of a page that starts with its form: words on the left, the form on the right. */
export default function FormHero({ title, text, children, form, tools = ['comb', 'spray'], next = 'var(--white)' }) {
  return (
    <>
      <section className={cx(aqua.hero, styles.formHero)}>
        <div className={aqua.in}>
          <div>
            <h1>{title}</h1>
            <p className={aqua.lead}>{text}</p>
            {children}
          </div>
          <div>{form}</div>
        </div>
      </section>
      <Sea tools={[[tools[0], 0.06, 0.24], [tools[1], 0.42, 0.1]]} />
      <Wave front={next} back="var(--w1)" behind="var(--w2)" />
    </>
  );
}
