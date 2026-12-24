const title = 'Salon Business Blog: Marketing, CRM and Growth Tips | Swalook';
const description = 'Practical guides for salon owners on getting more customers, bringing them back, WhatsApp follow-ups, salon marketing and running a salon with a CRM.';

export const metadata = {
  title,
  description,
  alternates: { canonical: '/blogs', types: { 'application/rss+xml': [{ title: 'Swalook Blog', url: '/feed.xml' }] } },
  openGraph: { title, description, url: '/blogs', siteName: 'Swalook', type: 'website', locale: 'en_IN', images: ['/swalook-share.jpg'] },
};

export default function Layout({ children }) {
  return children;
}
