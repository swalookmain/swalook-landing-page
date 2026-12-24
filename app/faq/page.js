'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { FiSearch } from 'react-icons/fi';
import PageHero from '@/components/PageHero';
import { Cta } from '@/components/aqua/sections';
import { Wave } from '@/components/aqua/parts';
import Glide from '@/components/aqua/Glide';
import aqua from '@/components/aqua/aqua.module.css';
import { debounce } from '@/lib/timing';
import { faqGroups, stripFaqLinks } from './faq-data';
import { FaqAnswer } from './FeatureFaqList';
import styles from './FAQ.module.css';

export default function FAQPage() {
  const [activeId, setActiveId] = useState(faqGroups[0].id);
  const [typed, setTyped] = useState('');
  const [search, setSearch] = useState('');
  const [allOpen, setAllOpen] = useState(false);
  const list = useRef(null);

  // The list follows shortly after the typing, not after every letter.
  const follow = useMemo(() => debounce(setSearch, 150), []);
  useEffect(() => follow.cancel, [follow]);
  const clear = () => {
    follow.cancel();
    setTyped('');
    setSearch('');
  };

  // A link to one question (from the site search) opens it.
  useEffect(() => {
    const show = () => {
      const question = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
      if (question?.tagName !== 'DETAILS') return;
      question.open = true;
      question.scrollIntoView({ block: 'center' });
    };
    show();
    window.addEventListener('hashchange', show);
    return () => window.removeEventListener('hashchange', show);
  }, []);

  const turnAll = () => {
    list.current.querySelectorAll('details').forEach((el) => { el.open = !allOpen; });
    setAllOpen(!allOpen);
  };

  const query = search.trim().toLowerCase();
  const groups = faqGroups
    .map((group) => ({
      ...group,
      items: group.items.filter((faq) => `${faq.q} ${stripFaqLinks(faq.a)}`.toLowerCase().includes(query)),
    }))
    .filter((group) => group.items.length);
  const shown = groups.map((group) => group.id).join(' ');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActiveId(visible.target.id);
      },
      { rootMargin: '-30% 0px -60% 0px' }
    );
    shown.split(' ').filter(Boolean).forEach((id) => observer.observe(document.getElementById(id)));
    return () => observer.disconnect();
  }, [shown]);

  return (
    <>
      <PageHero
        title="Frequently Asked"
        highlight="Questions"
        description="Everything you need to know about Swalook's salon CRM, daily operations, and customer growth."
      >
        <label className={styles.search}>
          <FiSearch aria-hidden="true" />
          <span className="sr-only">Search questions</span>
          <input
            type="search"
            value={typed}
            onChange={(e) => { setTyped(e.target.value); follow(e.target.value); }}
            placeholder="Search questions"
          />
        </label>
      </PageHero>

      <div className={styles.layout}>
        <nav className={styles.rail} aria-label="FAQ categories">
          <h2>Categories</h2>
          <ul>
            <Glide />
            {groups.map((group) => (
              <li key={group.id}>
                <a
                  href={`#${group.id}`}
                  className={activeId === group.id ? styles.railActive : undefined}
                  aria-current={activeId === group.id ? 'true' : undefined}
                >
                  {group.label}
                </a>
              </li>
            ))}
          </ul>
          {groups.length > 0 && (
            <button type="button" className={styles.openAll} onClick={turnAll}>{allOpen ? 'Close all answers' : 'Open all answers'}</button>
          )}
        </nav>

        <div ref={list}>
          {groups.map((group) => (
            <section key={group.id} id={group.id} className={styles.group} aria-labelledby={`${group.id}-heading`}>
              <h2 id={`${group.id}-heading`}>{group.label}</h2>
              <div className={aqua.faq}>
                {group.items.map((faq, i) => (
                  // A new key when a search starts or ends, so matches open and close again.
                  <details key={`${faq.id}-${Boolean(query)}`} id={faq.id} open={Boolean(query) || i === 0}>
                    <summary><h3>{faq.q}</h3></summary>
                    <FaqAnswer text={faq.a} />
                  </details>
                ))}
              </div>
            </section>
          ))}
          <div role="status">
            {!groups.length && (
              <div className={styles.empty}>
                <h2>No matching questions found</h2>
                <p>Try clearing your search to view all questions.</p>
                <button type="button" className={aqua.b1} onClick={clear}>Clear search</button>
              </div>
            )}
          </div>
        </div>
      </div>

      <Wave front="var(--bg)" back="var(--w1)" behind="var(--white)" />
      <Cta
        title="Still have a question?"
        text="Tell us about your salon and we will walk you through Swalook."
        section="faq_cta"
        second={<Link href="/frequently-asked-questions" className={aqua.b2}>Features FAQ</Link>}
        tool="mirror"
      />
    </>
  );
}
