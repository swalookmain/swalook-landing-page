import Link from 'next/link';
import { ArticleOnTheWay } from '@/components/blog/ArticleSkeleton';
import BlogCover from './BlogCover';
import { formatPublishedDate } from './BlogMeta';
import SaveButton from './SaveButton';
import styles from './BlogPostCard.module.css';

/* One article in a list. The whole card is its link; the bookmark works on its own.
   `small` is for the articles suggested under another one. */
export default function BlogPostCard({ post, small = false, ...rest }) {
  return (
    <article className={`${styles.card} ${small ? styles.small : ''}`} {...rest}>
      <BlogCover post={post} />
      <div className={styles.content}>
        <p className={styles.meta}>
          <b>{post.category}</b>
          <span>{post.readTime}</span>
          {!small && post.publishedAt && <time dateTime={post.publishedAt}>{formatPublishedDate(post.publishedAt)}</time>}
        </p>
        <h3><Link href={`/blog/${post.slug}`}>{post.title}<ArticleOnTheWay /></Link></h3>
        {!small && <p className={styles.excerpt}>{post.excerpt}</p>}
        <div className={styles.save}><SaveButton slug={post.slug} title={post.title} /></div>
      </div>
    </article>
  );
}
