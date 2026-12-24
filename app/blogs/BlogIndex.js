'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { ArticleOnTheWay } from '@/components/blog/ArticleSkeleton';
import { FiChevronDown, FiGrid, FiList, FiSearch, FiX } from 'react-icons/fi';
import DataTable from '@/components/DataTable';
import Glide from '@/components/aqua/Glide';
import Sea from '@/components/aqua/Sea';
import { Wave } from '@/components/aqua/parts';
import { Cta } from '@/components/aqua/sections';
import aqua from '@/components/aqua/aqua.module.css';
import BlogCover from '@/components/blog/BlogCover';
import { formatPublishedDate } from '@/components/blog/BlogMeta';
import BlogPostGrid from '@/components/blog/BlogPostGrid';
import useSaved from '@/components/blog/useSaved';
import { debounce } from '@/lib/timing';
import { toast } from '@/lib/toast';
import styles from './Blogs.module.css';

const ALL = 'All Posts';
const NO_FILTERS = { q: '', topic: ALL, length: '', sort: 'new', saved: false, view: 'cards' };

const LENGTHS = [
  { value: 'short', label: 'Up to 5 minutes', fits: (minutes) => minutes <= 5 },
  { value: 'medium', label: '6 to 10 minutes', fits: (minutes) => minutes > 5 && minutes <= 10 },
  { value: 'long', label: 'Over 10 minutes', fits: (minutes) => minutes > 10 },
];

// Topics and articles shown before "more" is asked for.
const FIRST_TOPICS = 8;
const PER_PAGE = 12;

const SORTS = {
  new: ['Newest first', (a, b) => b.time - a.time],
  old: ['Oldest first', (a, b) => a.time - b.time],
  short: ['Shortest first', (a, b) => a.minutes - b.minutes],
};

const COLUMNS = [
  { key: 'title', label: 'Article', sort: true, cell: (post) => <Link href={`/blog/${post.slug}`} className={styles.rowLink}>{post.title}<ArticleOnTheWay /></Link> },
  { key: 'category', label: 'Topic', sort: true },
  { key: 'minutes', label: 'Reading time', sort: true, cell: (post) => `${post.minutes} min` },
  { key: 'time', label: 'Published', sort: true, cell: (post) => formatPublishedDate(post.publishedAt) },
];

/* The chosen filters live in the address, so a filtered list can be shared and survives a reload. */
function fromAddress() {
  const params = new URLSearchParams(window.location.search);
  return {
    ...NO_FILTERS,
    q: params.get('q') || '',
    topic: params.get('topic') || ALL,
    length: LENGTHS.some(({ value }) => value === params.get('length')) ? params.get('length') : '',
    sort: SORTS[params.get('sort')] ? params.get('sort') : 'new',
    saved: params.get('saved') === '1',
    view: params.get('view') === 'list' ? 'list' : 'cards',
  };
}

function toAddress(filters) {
  const params = new URLSearchParams(window.location.search);
  for (const [name, value] of Object.entries(filters)) {
    if (value === NO_FILTERS[name]) params.delete(name);
    else params.set(name, value === true ? '1' : value);
  }
  const search = params.toString();
  window.history.replaceState(null, '', search ? `?${search}` : window.location.pathname);
}

export default function BlogIndex({ posts }) {
  const [filters, setFilters] = useState(NO_FILTERS);
  const [typed, setTyped] = useState('');
  const { saved, add, remove } = useSaved();

  useEffect(() => {
    const start = fromAddress();
    setFilters(start);
    setTyped(start.q);
  }, []);

  const newest = useRef(NO_FILTERS);
  useEffect(() => { newest.current = filters; }, [filters]);
  const set = (change) => {
    const next = { ...newest.current, ...change };
    newest.current = next;
    setFilters(next);
    toAddress(next);
  };

  // The list follows shortly after the typing, not after every letter.
  const follow = useMemo(
    () =>
      debounce((q) => {
        const next = { ...newest.current, q };
        newest.current = next;
        setFilters(next);
        toAddress(next);
      }, 200),
    []
  );
  useEffect(() => follow.cancel, [follow]);

  const shown = useMemo(() => {
    const words = filters.q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const length = LENGTHS.find(({ value }) => value === filters.length);
    return posts
      .filter((post) => {
        if (filters.topic !== ALL && !post.topics.includes(filters.topic)) return false;
        if (length && !length.fits(post.minutes)) return false;
        if (filters.saved && !saved.includes(post.slug)) return false;
        const text = [post.title, post.excerpt, post.words, ...post.topics].join(' ').toLowerCase();
        return words.every((word) => text.includes(word));
      })
      .sort(SORTS[filters.sort][1]);
  }, [filters, posts, saved]);

  // The topics with the most articles come first.
  const topics = useMemo(() => {
    const count = new Map();
    for (const topic of posts.flatMap((post) => post.topics)) count.set(topic, (count.get(topic) || 0) + 1);
    return [[ALL, posts.length], ...[...count].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))];
  }, [posts]);
  const [allTopics, setAllTopics] = useState(false);
  const folds = topics.length > FIRST_TOPICS + 3;
  const visible = ([topic], index) => allTopics || !folds || index <= FIRST_TOPICS || topic === filters.topic;

  // Only lengths that some article has.
  const lengths = LENGTHS.filter(({ fits }) => posts.some((post) => fits(post.minutes)));
  const filtered = Boolean(filters.q || filters.length || filters.saved || filters.topic !== ALL);

  const clear = () => {
    const before = newest.current;
    follow.cancel();
    setTyped('');
    set({ q: '', topic: ALL, length: '', saved: false });
    toast('Filters cleared.', { action: 'Undo', onAction: () => { setTyped(before.q); set(before); } });
  };

  const slugs = (picked) => picked.map((post) => post.slug);
  const copyLinks = async (picked) => {
    const text = picked.map((post) => `${post.title}\n${window.location.origin}/blog/${post.slug}`).join('\n\n');
    try {
      await window.navigator.clipboard.writeText(text);
      toast(picked.length > 1 ? `${picked.length} links copied.` : 'Link copied.');
    } catch {
      toast('Your browser did not allow copying.');
    }
  };

  const list = useRef(null);
  // A choice made far down the list starts the new list from its top.
  const choose = (change) => {
    set(change);
    if (list.current.getBoundingClientRect().top < 0) list.current.scrollIntoView({ behavior: 'instant' });
  };

  const newestPost = useMemo(() => [...posts].sort(SORTS.new[1])[0], [posts]);
  // The newest article is already at the top of the page.
  const leads = !filtered && filters.sort === 'new' && filters.view === 'cards' && posts.length > 1;
  const rows = leads ? shown.filter((post) => post !== newestPost) : shown;
  // A card names the topic it was found under.
  const cards = filters.topic === ALL ? rows : rows.map((post) => ({ ...post, category: filters.topic }));
  const heading = leads ? 'More articles' : filters.saved ? 'Saved articles' : filters.topic === ALL ? 'All articles' : filters.topic;

  return (
    <>
      <section className={`${aqua.hero} ${styles.hero}`}>
        <div className={aqua.in}>
          <div>
            <h1>Insights to Grow Your Salon Revenue</h1>
            <p className={aqua.lead}>Playbooks, WhatsApp automation guides, and operational benchmarks for modern Indian salons and beauty studios.</p>
          </div>
          {newestPost && (
            <div className={aqua.visual} data-tilt="scene">
              <Link href={`/blog/${newestPost.slug}`} className={styles.lead}>
                <ArticleOnTheWay />
                <div className={styles.leadText}>
                  <p><b>Featured</b><span>{newestPost.readTime}</span></p>
                  <h2>{newestPost.title}</h2>
                  <span className={styles.read}>Read Article</span>
                </div>
                <BlogCover post={newestPost} standing eager className={styles.leadCover} />
              </Link>
            </div>
          )}
        </div>
      </section>
      <Sea tools={[['scissors', 0.09, 0.26], ['lipstick', 0.36, 0.1]]} />
      <Wave front="var(--white)" back="var(--w1)" behind="var(--w2)" />

      <section className={styles.blogsSection} ref={list}>
        <div className={styles.blogsInner}>
          <aside className={styles.side} aria-label="Find an article">
            <label className={styles.searchBox}>
              <FiSearch aria-hidden="true" />
              <span className="sr-only">Search articles</span>
              <input
                type="search"
                value={typed}
                onChange={(event) => { setTyped(event.target.value); follow(event.target.value); }}
                placeholder="Search articles"
              />
            </label>

            <h2 id="topics">Topics</h2>
            <ul className={styles.topics} aria-labelledby="topics">
              <Glide />
              {topics.filter(visible).map(([label, count]) => (
                <li key={label}>
                  <button type="button" aria-pressed={filters.topic === label && !filters.saved} onClick={() => choose({ topic: label, saved: false })}>
                    {label} <span>{count}</span>
                  </button>
                </li>
              ))}
              {folds && (
                <li>
                  <button type="button" className={styles.more} aria-expanded={allTopics} onClick={() => setAllTopics(!allTopics)}>
                    {allTopics ? 'Fewer topics' : 'All topics'} <FiChevronDown aria-hidden="true" />
                  </button>
                </li>
              )}
              {(saved.length > 0 || filters.saved) && (
                <li>
                  <button type="button" aria-pressed={filters.saved} onClick={() => choose({ topic: ALL, saved: !filters.saved })}>
                    Saved <span>{saved.length}</span>
                  </button>
                </li>
              )}
            </ul>

            {lengths.length > 1 && (
              <div className={styles.lengths}>
                <h2 id="lengths">Reading time</h2>
                <ul className={styles.topics} aria-labelledby="lengths">
                  <Glide />
                  {lengths.map(({ value, label }) => (
                    <li key={value}>
                      <button type="button" aria-pressed={filters.length === value} onClick={() => choose({ length: filters.length === value ? '' : value })}>{label}</button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>

          <div>
            <div className={styles.listTop}>
              <h2>{heading}</h2>
              <p role="status">{rows.length === 1 ? '1 article' : `${rows.length} articles`}</p>
              {filtered && (
                <button type="button" className={styles.clear} onClick={clear}><FiX aria-hidden="true" /> Clear filters</button>
              )}
              <div className={styles.choices}>
                <select aria-label="Sort articles" value={filters.sort} onChange={(e) => set({ sort: e.target.value })}>
                  {Object.entries(SORTS).map(([value, [label]]) => <option key={value} value={value}>{label}</option>)}
                </select>
                <div className={styles.views} role="group" aria-label="Show articles as">
                  <Glide as="i" />
                  <button type="button" aria-pressed={filters.view === 'cards'} onClick={() => set({ view: 'cards' })} aria-label="Cards" title="Cards"><FiGrid aria-hidden="true" /></button>
                  <button type="button" aria-pressed={filters.view === 'list'} onClick={() => set({ view: 'list' })} aria-label="List" title="List"><FiList aria-hidden="true" /></button>
                </div>
              </div>
            </div>

            {!rows.length ? (
              <div className={styles.emptyState}>
                <h3>{filters.saved && !saved.length ? 'No saved articles yet' : 'No matching articles found'}</h3>
                <p>
                  {filters.saved && !saved.length
                    ? 'Use the bookmark on an article to keep it here for later.'
                    : 'Try adjusting your search or selecting a different category.'}
                </p>
                <button type="button" className="btn btn-primary" onClick={clear}>Show all articles</button>
              </div>
            ) : filters.view === 'list' ? (
              <DataTable
                label="Articles"
                columns={COLUMNS}
                rows={rows}
                bulk={[
                  filters.saved
                    ? { label: 'Remove from saved', run: (picked) => remove(slugs(picked)) }
                    : { label: 'Save for later', run: (picked) => add(slugs(picked)) },
                  { label: 'Copy links', run: copyLinks },
                ]}
              />
            ) : (
              <BlogPostGrid key={`${filters.topic}|${filters.length}|${filters.sort}|${filters.saved}|${filters.q}`} posts={cards} step={PER_PAGE} />
            )}
          </div>
        </div>
      </section>
      <Wave front="var(--bg)" back="var(--w1)" behind="var(--white)" />
      <Cta title="See how Swalook works for your salon" section="blog_index_cta" tool="mirror" />
    </>
  );
}
