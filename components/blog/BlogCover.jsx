import { Pic, Tool, cx } from '@/components/aqua/parts';
import SoftImage from '@/components/loading/SoftImage';
import { IMAGES } from '@/components/aqua/images';
import styles from './BlogCover.module.css';

/* The picture of an article: a real Swalook screen standing in coloured water, with one salon tool.
   [colour, screen in public/aqua, tool] */
const COVERS = {
  'salon-crm-vs-excel': ['sun', 'customers', 'comb'],
  'how-to-reduce-salon-no-shows-india': ['aqua', 'book-4', 'mirror'],
  'salon-billing-software-explained': ['lilac', 'bill-4', 'razor'],
  'salon-marketing-guide-india': ['coral', 'google-ad', 'lipstick'],
  '7-key-factors-for-choosing-salon-crm-software': ['deep', 'dashboard', 'scissors'],
  'why-salons-fall-behind-without-crm-software': ['aqua', 'customers-full', 'dryer'],
  'the-importance-of-integrated-marketing': ['sun', 'whatsapp-chat', 'brush'],
  'how-to-automate-your-salon-marketing-with-swalook': ['lilac', 'campaigns', 'spray'],
};
const OTHERS = [['aqua', 'dashboard', 'comb'], ['coral', 'analytics', 'brush'], ['sun', 'appointments', 'mirror'], ['lilac', 'loyalty', 'polish'], ['deep', 'customers', 'spray']];

const CREST = 'M0 30Q90 4 180 26T360 26T540 26T720 26V60H0Z';

/* Whether an article has a picture made here, so its own cover is not shown at the top. */
export const hasDrawnCover = (slug) => Boolean(COVERS[slug]);

/* `standing` leaves out the water: the page around it has its own. */
export default function BlogCover({ post, alt = '', standing = false, eager = false, sizes = '(max-width: 700px) 100vw, 700px', className }) {
  const at = [...post.slug].reduce((sum, letter) => sum + letter.charCodeAt(0), 0) % OTHERS.length;
  const [tone, shot, tool] = COVERS[post.slug] || OTHERS[at];
  const phone = IMAGES[shot][1] > IMAGES[shot][0] * 1.4;
  const drawn = (
    <div className={cx(styles.cover, styles[tone], className)} aria-hidden="true">
      <Tool name={tool} className={styles.tool} />
      <Pic name={shot} alt="" eager={eager} sizes={sizes} className={phone ? styles.phone : styles.screen} />
      {!standing && (
        <>
          <svg className={styles.back} viewBox="0 0 720 60" preserveAspectRatio="none"><path d={CREST} /></svg>
          <svg viewBox="0 0 720 60" preserveAspectRatio="none"><path d={CREST} /></svg>
        </>
      )}
    </div>
  );

  // An article from the CMS brings its own picture.
  const own = post.coverImage || post.ogImage;
  if (COVERS[post.slug] || !own) return drawn;
  return <SoftImage src={own} alt={alt} eager={eager} className={styles.own} wrap={cx(styles.cover, styles.aqua, className)} fallback={drawn} />;
}
