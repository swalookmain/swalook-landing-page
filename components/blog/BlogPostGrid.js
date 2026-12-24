'use client';

import { useEffect, useRef, useState } from 'react';
import BlogPostCard from './BlogPostCard';
import styles from './BlogPostGrid.module.css';

/* The articles after the first `step` stay in the page, so search engines find every one, but wait for the button. */
export default function BlogPostGrid({ posts, step = Infinity }) {
  const [count, setCount] = useState(step);
  const grid = useRef(null);
  const left = posts.length - count;

  // The keyboard goes on from the first article that was added.
  useEffect(() => {
    if (count > step) grid.current.children[count - step]?.querySelector('a').focus({ preventScroll: true });
  }, [count, step]);

  return (
    <>
      <div className={styles.grid} ref={grid}>
        {posts.map((post, index) => (
          <BlogPostCard key={post.slug} post={post} hidden={index >= count} style={{ '--n': Math.min(index % step, 6) }} />
        ))}
      </div>
      {left > 0 && (
        <button type="button" className={`btn btn-outline ${styles.more}`} onClick={() => setCount(count + step)}>
          Show {Math.min(left, step)} more {left === 1 ? 'article' : 'articles'}
        </button>
      )}
    </>
  );
}
