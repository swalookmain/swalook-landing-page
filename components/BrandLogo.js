import Link from 'next/link';
import styles from './BrandLogo.module.css';

/* `variant="onDark"` has a white tagline. The ads page keeps visitors on it: `asLink={false}`. */
export default function BrandLogo({ variant = 'default', className = '', asLink = true }) {
  const classes = [styles.logo, className].filter(Boolean).join(' ');
  const picture = (
    <img
      src={variant === 'onDark' ? '/logo-light.svg' : '/logo.svg'}
      alt="Swalook, Revenue Generation Engine for Salons"
      width={1371}
      height={350}
    />
  );
  return asLink ? <Link href="/" className={classes}>{picture}</Link> : <div className={classes}>{picture}</div>;
}
