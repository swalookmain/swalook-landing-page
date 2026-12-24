import { allFaqJsonLd } from './faq-data';

const PAGE_TITLE = 'Salon CRM & Software FAQs | Swalook';
const PAGE_DESCRIPTION =
  'Answers about Swalook salon CRM software: appointments, billing, POS, inventory, multi-branch analytics, WhatsApp follow-ups, and booking a demo.';

export const metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: '/faq' },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: '/faq',
    siteName: 'Swalook',
    type: 'website',
    locale: 'en_IN',
    images: ['/swalook-share.jpg'],
  },
  twitter: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
};

export default function FAQLayout({ children }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(allFaqJsonLd) }}
      />
      {children}
    </>
  );
}
