import Link from 'next/link';
import { Buttons, Pic, Tool, Wave, cx } from './parts';
import Sea from './Sea';
import styles from './aqua.module.css';

const COLOR = { bg: 'var(--bg)', white: 'var(--white)', w1: 'var(--w1)', w2: 'var(--w2)', deep: 'var(--w6)' };
/* The half-hidden second layer of water between two colours. */
const BETWEEN = { deep: '#0b7896', w2: 'var(--w1)', w1: 'var(--bg)', bg: 'var(--w1)', white: 'var(--w1)' };

/* A band of the page. `after` is the colour above it and draws the water between the two. */
export function Section({ tone = 'white', after, id, className, tight = false, children }) {
  return (
    <>
      {after && <Wave front={COLOR[tone]} back={BETWEEN[after === 'deep' ? 'deep' : tone]} behind={COLOR[after] || after} />}
      <section id={id} className={cx(styles.band, styles[tone], tight && styles.tight, className)}>
        <div className={styles.in}>{children}</div>
      </section>
    </>
  );
}

/* Opening of a page. `wide` floats one large screen in the water; otherwise the picture sits beside the words. */
export function Hero({ title, sub, text, wide = false, tools = ['comb', 'spray'], second, terms = true, actions, children, water, next = 'white' }) {
  const words = (
    <>
      {sub && <p className={styles.sub}>{sub}</p>}
      <p className={styles.lead}>{text}</p>
      {actions || (
        <Buttons
          section="feature_hero"
          terms={terms}
          second={second === undefined ? <Link href="/free-trial" className={styles.b2}>Start a Free Trial*</Link> : second}
        />
      )}
    </>
  );
  return (
    <>
      <section className={cx(styles.hero, wide && styles.wideHero)}>
        <div className={styles.in}>
          {wide ? (
            <>
              <h1>{title}</h1>
              <div>{words}</div>
            </>
          ) : (
            <div>
              <h1>{title}</h1>
              {words}
            </div>
          )}
          <div className={styles.visual} data-tilt="scene">{children}</div>
        </div>
      </section>
      <Sea tools={[[tools[0], 0.06, 0.24], [tools[1], wide ? 0.86 : 0.48, 0.12]]}>
        {water && <div className={styles.body}><div className={styles.in}>{water}</div></div>}
      </Sea>
      {!water && next !== 'w2' && <Wave front={COLOR[next]} back={BETWEEN[next]} behind="var(--w2)" />}
    </>
  );
}

export function Head({ title, text, className }) {
  return (
    <div className={cx(styles.head, className)}>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

/* Plain list: name on the left, words on the right. */
export function Rows({ title, items, aside, flip = false }) {
  const list = (
    <ul className={styles.rows}>
      {items.map(([title, text, extra]) => (
        <li key={title}>
          <h3>{title}</h3>
          <div>
            <p>{text}</p>
            {extra}
          </div>
        </li>
      ))}
    </ul>
  );
  if (!aside) return list;
  return (
    <div className={cx(styles.withAside, flip && styles.flip)}>
      <div>
        {title && <h2>{title}</h2>}
        {list}
      </div>
      <div className={styles.aside}>{aside}</div>
    </div>
  );
}

/* Three columns of short facts under a line. */
export function Columns({ items, two = false }) {
  return (
    <ul className={cx(styles.columns, two && styles.two)}>
      {items.map(([title, text]) => (
        <li key={title}>
          <h3>{title}</h3>
          <p>{text}</p>
        </li>
      ))}
    </ul>
  );
}

/* Features, each with its own close-up of the product. items: { title, text, shot, alt, span } */
export function Crops({ items }) {
  return (
    <ul className={styles.crops}>
      {items.map(({ title, text, shot, alt, span }) => (
        <li key={title} className={span ? styles[`span${span}`] : undefined} data-tilt="">
          <div>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
          <span className={styles.cropPool}><Pic name={shot} alt={alt} /></span>
        </li>
      ))}
    </ul>
  );
}

/* Words beside a picture in a pool of water. */
export function Feat({ title, text, points, link, children, flip = false, as: Tag = 'h2' }) {
  return (
    <div className={cx(styles.feat, flip && styles.flip)}>
      <div>
        <Tag>{title}</Tag>
        {text && <p>{text}</p>}
        {link && <Link href={link[0]} className={cx(styles.b2, styles.onWhite, styles.gapTop)}>{link[1]}</Link>}
        {points && <ul className={styles.points}>{points.map((x) => <li key={x}>{x}</li>)}</ul>}
      </div>
      <div className={styles.pool} data-rise="" data-tilt="">{children}</div>
    </div>
  );
}

/* A large screen with a smaller one laid over its corner. */
export function Pair({ big, side }) {
  return (
    <div className={cx(styles.pair, !side && styles.single)}>
      <Pic name={big[0]} alt={big[1]} className={styles.big} data-rise="" />
      {side && <Pic name={side[0]} alt={side[1]} className={styles.side} data-rise="" style={{ '--w': '.35s' }} />}
    </div>
  );
}

/* A large opening line with the detail beside it. */
export function Statement({ lead, children }) {
  return (
    <div className={styles.statement}>
      <p>{lead}</p>
      <div>{children}</div>
    </div>
  );
}

/* Steps as buoys on the water line. */
export function Buoys({ steps }) {
  return (
    <ol className={cx(styles.buoys, steps.length === 3 && styles.three, steps.length === 5 && styles.five)} data-live="">
      {steps.map(([title, text], i) => (
        <li key={title}>
          <b style={{ animationDelay: `-${i * 1.3}s` }}>{i + 1}</b>
          <h3>{title}</h3>
          <p>{text}</p>
        </li>
      ))}
    </ol>
  );
}

const BUBBLES = [[5, 18, 0], [16, 30, 4], [29, 12, 8], [43, 22, 2], [56, 38, 10], [68, 14, 6], [80, 26, 1], [92, 18, 9]];

function Bubbles() {
  return (
    <div className={styles.bubbles} aria-hidden="true" data-live="">
      {BUBBLES.map(([left, size, delay]) => (
        <i key={left} style={{ left: `${left}%`, width: size, height: size, animationDelay: `-${delay}s` }} />
      ))}
    </div>
  );
}

/* Bands of water. They get deeper for customers who drift away, and lighter for customers who come back.
   items: [title, small line, text, image name, image alt] */
export function Depth({ items, title, up = false }) {
  return (
    <div className={cx(styles.depth, up && styles.up)}>
      <Bubbles />
      {title && <div className={up ? styles.l4 : styles.l0}><div className={cx(styles.in, styles.depthHead)}><h2>{title}</h2></div></div>}
      {items.map(([title, when, text, image, alt], i) => {
        const level = up ? items.length - 1 - i + (5 - items.length) : i;
        return (
          <div key={title} className={styles[`l${level}`]}>
            <div className={styles.in} style={{ '--level': i }}>
              <div className={cx(styles.lv, !image && styles.noCard)}>
                <h3>{title}</h3>
                <div>
                  {when && <p className={styles.when}>{when}</p>}
                  <p>{text}</p>
                </div>
                {image && (
                  <Pic name={image} alt={alt} className={styles.card} data-rise="dip" style={{ '--r': `${[0, -3, 5, -8, 14][i]}deg` }} />
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* A loop of steps around a picture. nodes: [title, text] or { image, alt }. More than eight need the wide loop. */
export function Loop({ nodes, children, label }) {
  const wide = nodes.length > 8;
  const reach = wide ? 41 : 37;
  return (
    <div className={cx(styles.loop, wide && styles.loopWide)} data-live="">
      {wide ? (
        <svg viewBox="0 0 1180 790" aria-hidden="true">
          <ellipse cx="590" cy="395" rx="484" ry="324" />
          <ellipse cx="590" cy="395" rx="484" ry="324" className={styles.drift} />
        </svg>
      ) : (
        <svg viewBox="0 0 600 600" aria-hidden="true">
          <circle cx="300" cy="300" r="222" />
          <circle cx="300" cy="300" r="222" className={styles.current} />
        </svg>
      )}
      <div className={styles.hub}>{children}</div>
      <ol aria-label={label}>
        {nodes.map((node, i) => {
          const angle = (i / nodes.length) * 2 * Math.PI - Math.PI / 2;
          // The ring lies in space: the lower half is nearer, so those cards are larger.
          const place = {
            left: `${(50 + reach * Math.cos(angle)).toFixed(2)}%`,
            top: `${(50 + reach * Math.sin(angle)).toFixed(2)}%`,
            '--near': (1 + 0.09 * Math.sin(angle)).toFixed(3),
          };
          return (
            <li key={node.alt || node[0]} style={place} className={node.image ? styles.nodeCard : undefined}>
              {node.image ? <Pic name={node.image} alt={node.alt} /> : <><h3>{node[0]}</h3><p>{node[1]}</p></>}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export function FaqSchema({ items }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}

export function FaqList({ items }) {
  return (
    <div className={styles.faq}>
      {items.map(([q, a]) => (
        <details key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}

/* Questions, with links to the pages people read next. */
export function Faq({ items, title = 'Frequently Asked Questions', text, related, after = 'white' }) {
  return (
    <Section tone="bg" after={after} className={styles.faqs}>
      <FaqSchema items={items} />
      <div className={styles.faqGrid}>
        <div>
          <h2>{title}</h2>
          {text && <p className={styles.note}>{text}</p>}
          {related && (
            <nav aria-label="Related pages" className={styles.related}>
              <h3>Keep exploring</h3>
              <ul>{related.map(([href, label]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul>
            </nav>
          )}
        </div>
        <FaqList items={items} />
      </div>
    </Section>
  );
}

/* Last call before the footer. A phone or a scene floats beside it. */
export function Cta({ title, text, second, section = 'feature_cta', children, tool = 'scissors' }) {
  return (
    <section className={styles.last}>
      <Wave front="var(--w2)" back="var(--w1)" behind="var(--bg)" h={84} />
      <div className={styles.lastBody}>
        <div className={styles.in}>
          <h2>{title}</h2>
          {text && <p>{text}</p>}
          <Buttons section={section} second={second} />
          <div className={styles.afloat} data-live="">{children || <Tool name={tool} className={styles.bigTool} />}</div>
        </div>
      </div>
    </section>
  );
}
