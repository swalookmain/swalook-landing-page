import { FiPhone } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa6';
import BrandLogo from '@/components/BrandLogo';
import Sea from '@/components/aqua/Sea';
import { Pic, Tool, Wave } from '@/components/aqua/parts';
import { Picker } from '@/components/aqua/Screens';
import { Buoys, Columns, Crops, FaqList, Head, Rows, Section } from '@/components/aqua/sections';
import aqua from '@/components/aqua/aqua.module.css';
import AdsHeader from './AdsHeader';
import AdsLeadForm from './AdsLeadForm';
import DemoAnchor from './DemoAnchor';
import {
  PHONE_DISPLAY,
  PHONE_TEL,
  CONTACT_EMAIL,
  buildWhatsAppHref,
  COVERS,
  CRM_GROUPS,
  SCREENS,
  PRODUCT_AREAS,
  PROBLEMS,
  MORE_FEATURES,
  HOW_STEPS,
  AUDIENCE,
  PROOF_CARDS,
  FAQS,
} from './adsConfig';
import styles from './Ads.module.css';

const waHref = buildWhatsAppHref();
const pairs = (items) => items.map(({ title, body }) => [title, body]);

export default function AdsLandingPage() {
  return (
    <div className={styles.page}>
      <AdsHeader />

      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.heroGrid}>
          <div>
            <h1 id="hero-title">Salon Management Software That Helps You Bring Customers Back</h1>
            <p className={styles.sub}>For salons that want to grow, not just stay busy</p>
            <p>
              Running a salon means handling customers, appointments, billing, staff and stock, often all at once — Swalook
              salon management software brings these everyday activities together with a customer CRM, so you can understand
              who visits, who has stopped coming and what needs your attention.
            </p>
            <div className={styles.heroActions}>
              <DemoAnchor className={aqua.b1}>Book a Free Demo</DemoAnchor>
            </div>
            <p className={styles.reassurance}>See how Swalook would work for your salon before you make a decision.</p>
          </div>

          <div id="demo" className={styles.heroForm}>
            <AdsLeadForm formId="hero" heading="Let’s Talk About Your Salon" />
            <div className={styles.formAltLinks}>
              <a href={PHONE_TEL}>
                <FiPhone aria-hidden="true" /> Call {PHONE_DISPLAY}
              </a>
              <a href={waHref} target="_blank" rel="noopener noreferrer">
                <FaWhatsapp aria-hidden="true" /> WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>
      <Sea tools={[['comb', 0.06, 0.24], ['spray', 0.48, 0.12]]}>
        <div className={aqua.body}>
          <div className={aqua.in}>
            <p className={styles.trustLine}>
              Built for Independent Salons, Growing Businesses and Multi-Branch Salon Teams
            </p>
            <ul className={styles.covers} aria-label="What Swalook covers">
              {COVERS.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </div>
      </Sea>

      <Section after="w2">
        <Head
          title="The Everyday Problems Salon Owners Know"
          text="A salon can be full of customers and still leave the owner wondering what is really happening behind the counter."
        />
        <Rows items={pairs(PROBLEMS)} />
      </Section>

      <Section tone="w1" after="white" id="walkthrough" className={styles.anchor}>
        <div className={styles.meet}>
          <h2>Your Salon Runs Better When the Information Comes Together</h2>
          <div>
            <p>
              Swalook salon management software connects the daily work of your salon with the customer information behind
              it. Manage appointments, billing, customer history, staff, inventory and business activity from one platform.
            </p>
            <p>
              The CRM helps you see who is visiting, what services they take, how much they spend and who may need a
              follow-up. Instead of treating every customer the same, you can decide what action makes sense for each
              group.
            </p>
          </div>
        </div>
        <Picker items={SCREENS} />
      </Section>

      <Section after="w1">
        {PRODUCT_AREAS.map(({ id, title, paragraphs, cta, shot, alt }, i) => (
          <div key={id} className={`${aqua.feat} ${i % 2 ? aqua.flip : ''}`}>
            <div>
              <h2>{title}</h2>
              {paragraphs.map((text) => <p key={text} className={aqua.gapSmall}>{text}</p>)}
              {id === 'crm' && (
                <div className={aqua.gapTop}>
                  <h3 className={styles.groupLabel}>Know who needs attention</h3>
                  <ul className={`${aqua.points} ${styles.groups}`}>{CRM_GROUPS.map((item) => <li key={item}>{item}</li>)}</ul>
                </div>
              )}
              <DemoAnchor className={`${aqua.b2} ${aqua.onWhite} ${aqua.gapTop}`}>{cta}</DemoAnchor>
            </div>
            <div className={aqua.pool} data-rise="" data-tilt="">
              <div className={aqua.shot}><Pic name={shot} alt={alt} /></div>
            </div>
          </div>
        ))}
      </Section>

      <Section tone="w1" after="white">
        <Head title="More of Your Salon, Connected" />
        <Crops
          items={MORE_FEATURES.map(({ title, body, shot, alt }, i) => ({ title, text: body, shot, alt, span: i < 2 ? 3 : undefined }))}
        />
        <DemoAnchor className={`${aqua.b1} ${styles.after}`}>Explore Swalook in a Free Demo</DemoAnchor>
      </Section>

      <Section after="w1" id="how" className={styles.anchor}>
        <Head title="How It Works" />
        <Buoys steps={pairs(HOW_STEPS)} />
      </Section>

      <Section tone="deep" after="white" id="who">
        <div className={styles.who}>
          <div>
            <h2>Who Is Swalook For?</h2>
            <p>
              Swalook is built for salon businesses that want to manage customers and daily operations with less manual
              chasing.
            </p>
            <p>
              Whether you are managing one location or several, book a demo and tell us how your salon works today.
            </p>
          </div>
          <ul>{AUDIENCE.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
      </Section>

      <Section after="deep">
        <Head
          title="A Better Way to Run the Salon"
          text="Instead of made-up customer quotes, this is what you can actually see in the product."
        />
        <Columns two items={pairs(PROOF_CARDS)} />
      </Section>

      <Section tone="bg" after="white" id="faq" className={styles.anchor}>
        <div className={aqua.faqGrid}>
          <div>
            <h2>Frequently Asked Questions</h2>
            <p className={aqua.note}>Quick answers before you book a demo.</p>
            <DemoAnchor className={`${aqua.b1} ${aqua.gapTop}`}>Book a Free Demo</DemoAnchor>
          </div>
          <FaqList items={FAQS.map(({ q, a }) => [q, a])} />
        </div>
      </Section>

      <Section tone="w2" after="bg" className={styles.final}>
        <div className={styles.finalGrid}>
          <div>
            <h2>Your Salon Is Busy. Now Get a Clearer Picture of the Business.</h2>
            <p>
              See how Swalook can help you manage customers, bring old customers back, organise daily work and understand
              what is happening across your salon.
            </p>
            <p className={styles.sub}>Book your salon management software demo today.</p>
            <ul className={styles.contacts}>
              <li>
                <a href={PHONE_TEL}><FiPhone aria-hidden="true" /> Call: {PHONE_DISPLAY}</a>
              </li>
              <li>
                <a href={waHref} target="_blank" rel="noopener noreferrer"><FaWhatsapp aria-hidden="true" /> WhatsApp</a>
              </li>
              <li>
                <a href={`mailto:${CONTACT_EMAIL}`}>General enquiries: {CONTACT_EMAIL}</a>
              </li>
            </ul>
          </div>
          <div id="demo-bottom">
            <AdsLeadForm formId="footer" heading="Let’s Talk About Your Salon" />
          </div>
        </div>
      </Section>

      <footer className={styles.foot}>
        <div className={styles.footIn}>
          <BrandLogo asLink={false} variant="onDark" />
          <p>Manage your salon. Understand your customers. Grow your business.</p>
          <nav aria-label="Legal">
            <a href="/privacy-policy">Privacy Policy</a>
            <a href="/terms-conditions">Terms and Conditions</a>
          </nav>
        </div>
      </footer>

      <div className={styles.stickyBar}>
        <a href={PHONE_TEL} className={styles.stickyCall}>
          <FiPhone aria-hidden="true" /> Call
        </a>
        <a href={waHref} className={styles.stickyWa} target="_blank" rel="noopener noreferrer">
          <FaWhatsapp aria-hidden="true" /> WhatsApp
        </a>
      </div>
    </div>
  );
}
