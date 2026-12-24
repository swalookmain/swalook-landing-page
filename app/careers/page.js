import PageHero from '@/components/PageHero';
import { Tool, Wave } from '@/components/aqua/parts';
import { Head, Rows, Section, Statement } from '@/components/aqua/sections';
import aqua from '@/components/aqua/aqua.module.css';
import styles from './Careers.module.css';

const REASONS = [
  ['Startup Culture, Big Vision', 'Move fast, own your work, and help shape the future of beauty tech.'],
  ['Purpose-Driven Work', 'Build tools that real salon owners rely on every day to grow their businesses.'],
  ['Hybrid & Remote-Friendly', 'Work from anywhere with flexible hours designed for deep focus and balance.'],
  ['Collaborative Team Culture', 'Partner closely with engineers, designers, and marketers in a tight-knit team.'],
  ['Growth Opportunities', 'Learn rapidly, take on new challenges, and grow alongside a fast-moving startup.'],
];

const TRAITS = [
  'Passionate about technology and beauty/wellness',
  'Curious, creative, and not afraid to experiment',
  'Focused on solving customer problems with empathy',
  'Great communicators and team collaborators',
];

const OPENINGS = [
  { role: 'Graphic Designer Intern', type: 'Internship', location: 'Remote' },
  { role: 'SEO Intern', type: 'Internship', location: 'Remote' },
];

const TEAM = [
  {
    quote: 'My internship at Swalook was an incredible learning experience. I worked on designing and integrating features in the CRM software, gaining hands-on skills in full-stack development and understanding complex CRM systems. The positive culture and continuous support from my supervisor helped me grow both technically and professionally.',
    name: 'Former Frontend Developer Intern',
  },
  {
    quote: 'During my time at Swalook, I learned a lot about front-end development for mobile apps. The team was incredibly helpful, skilled, and always ready to guide me. I feel lucky to have worked with such a talented group and truly valued the experience.',
    name: 'Former Mobile App Developer Intern',
  },
];

const HR = 'mailto:hr@swalook.in';

export default function CareersPage() {
  return (
    <>
      <PageHero
        title="Build the Future of Beauty Tech."
        highlight="Join the Swalook Team"
        description="Be part of the innovation that's redefining the salon industry."
        tools={['brush', 'dryer']}
      >
        <div className={aqua.btns}><a href="#openings" className={aqua.b1}>View Openings</a></div>
      </PageHero>

      <Section>
        <h2 className={styles.who}>Who Are We</h2>
        <Statement lead="We're Swalook, a fast-growing startup on a mission to modernize the salon and beauty industry through technology.">
          <p>
            Our tight-knit team of engineers, designers, and marketers builds tools that real salon owners use every day to
            run their businesses more efficiently. If you&apos;re looking for a place where your work has a direct, visible
            impact, you&apos;re in the right place.
          </p>
        </Statement>
      </Section>

      <Section tone="w1" after="white">
        <Head
          title="Why You'll Love Working Here"
          text="At Swalook, we're more than just a tech company. We're a team of thinkers, creators, doers, and dreamers working to solve real-world challenges."
        />
        <Rows items={REASONS} />
      </Section>

      <Section tone="deep" after="w1">
        <div className={styles.looking}>
          <h2>Who We&apos;re Looking For</h2>
          <div>
            <p>We&apos;re always on the lookout for people who are:</p>
            <ul className={aqua.points}>{TRAITS.map((x) => <li key={x}>{x}</li>)}</ul>
            <p className={aqua.gapTop}>
              If you love what we do and want to be part of an exciting team, send us your resume at{' '}
              <a href={HR} className={aqua.textLink}>hr@swalook.in</a>
            </p>
          </div>
        </div>
      </Section>

      <Section id="openings" after="deep">
        <Head title="Current Openings" text="Browse our current roles and internships" />
        <ul className={styles.openings}>
          {OPENINGS.map((o) => (
            <li key={o.role}>
              <h3>{o.role}</h3>
              <p>{o.type}, {o.location.toLowerCase()}</p>
              <a href={HR} className={aqua.b1} aria-label={`Apply for ${o.role}`}>Apply</a>
            </li>
          ))}
        </ul>
        <p className={aqua.gapTop}>
          Didn&apos;t see a role that fits? Drop us a line at{' '}
          <a href={HR} className={aqua.textLink}>hr@swalook.in</a>
        </p>
      </Section>

      <Section tone="bg" after="white">
        <Head title="What Our Team Says" />
        <div className={styles.quotes}>
          {TEAM.map((t) => (
            <figure key={t.name}>
              <blockquote>{t.quote}</blockquote>
              <figcaption>{t.name}</figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <section className={aqua.last}>
        <Wave front="var(--w2)" back="var(--w1)" behind="var(--bg)" h={84} />
        <div className={aqua.lastBody}>
          <div className={aqua.in}>
            <h2>Send us your resume</h2>
            <p>Be part of the innovation that&apos;s redefining the salon industry.</p>
            <div className={aqua.btns}>
              <a href={HR} className={aqua.b1}>hr@swalook.in</a>
              <a href="/linkedin" target="_blank" rel="noopener noreferrer" className={aqua.b2}>
                Follow on LinkedIn
              </a>
            </div>
            <div className={aqua.afloat} data-live=""><Tool name="dryer" className={aqua.bigTool} /></div>
          </div>
        </div>
      </section>
    </>
  );
}
