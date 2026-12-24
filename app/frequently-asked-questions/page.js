import Link from 'next/link';
import PageHero from '@/components/PageHero';
import { Cta } from '@/components/aqua/sections';
import { Wave } from '@/components/aqua/parts';
import aqua from '@/components/aqua/aqua.module.css';
import FeatureFaqList from '../faq/FeatureFaqList';
import { featureFaqs } from '../faq/faq-data';
import styles from '../faq/FAQ.module.css';

export default function FrequentlyAskedQuestionsPage() {
  return (
    <>
      <PageHero
        title="Features FAQ"
        description="Answers about Swalook billing, staff, inventory, multi-branch performance, marketing, and inquiries."
      />

      <div className={styles.page}>
        <section id="features-faq" className={styles.faqSection} aria-labelledby="features-faq-heading">
          <header className={styles.sectionHeader}>
            <h2 id="features-faq-heading">Features FAQ</h2>
            <p>Each question is answered in full below.</p>
          </header>
          <FeatureFaqList items={featureFaqs} />
        </section>
      </div>
      <Wave front="var(--bg)" back="var(--w1)" behind="var(--white)" />
      <Cta
        title="More questions?"
        text="The full FAQ also covers getting started, no-shows, and booking a demo."
        section="features_faq_cta"
        second={<Link href="/faq" className={aqua.b2}>All FAQs</Link>}
        tool="comb"
      />
    </>
  );
}
