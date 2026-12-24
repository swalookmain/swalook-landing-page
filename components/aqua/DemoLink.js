'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { gtagEvent } from '@/lib/analytics';

/* Every Book a Demo link reports the same event, with the place it was clicked. */
export default function DemoLink({ section, className, children = 'Book a Demo' }) {
  const pathname = usePathname();
  return (
    <Link
      href="/book-demo"
      className={className}
      onClick={() => gtagEvent('book_demo_click', { page_path: pathname, section, link_destination: '/book-demo' })}
    >
      {children}
    </Link>
  );
}
