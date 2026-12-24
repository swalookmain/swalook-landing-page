import Link from 'next/link';
import NavIcon from './NavIcon';

/* One page in a menu: its picture sign, its name and what it is for. */
export default function NavPage({ page, on, onGo, className, ...rest }) {
  const inside = (
    <>
      <span data-icon=""><NavIcon href={page.href} /></span>
      <span>
        <b>{page.label}</b>
        <small>{page.note}</small>
      </span>
    </>
  );
  // Login is another site: an ordinary link.
  if (page.isExternal) return <a href={page.href} className={className} {...rest}>{inside}</a>;
  return (
    <Link href={page.href} onNavigate={() => onGo(page.href)} className={className} aria-current={on ? 'page' : undefined} {...rest}>
      {inside}
    </Link>
  );
}
