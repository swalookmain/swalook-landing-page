const title = 'Cancellation and Refund Policy | Swalook';
const description = 'How to cancel a Swalook salon software subscription, how refunds work, and what happens to your account and data after cancellation.';

export const metadata = {
  title,
  description,
  alternates: { canonical: '/cancellation-policy' },
  openGraph: { title, description, url: '/cancellation-policy', siteName: 'Swalook', type: 'website', locale: 'en_IN', images: ['/swalook-share.jpg'] },
};

export default function Layout({ children }) {
  return children;
}
