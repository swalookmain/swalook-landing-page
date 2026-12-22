import AdsPageTracking from './AdsPageTracking';
import AdsLeadModal from './AdsLeadModal';

export const metadata = {
  title: 'Salon Management Software for Indian Salons | Swalook',
  description:
    'Manage salon customers, appointments, billing, inventory and staff with Swalook. Use customer CRM and WhatsApp follow-ups to help bring customers back. Book a free demo.',
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
  alternates: {
    canonical: '/salon-software',
  },
};

export default function AdsLayout({ children }) {
  return (
    <>
      <AdsPageTracking />
      {children}
      <AdsLeadModal />
    </>
  );
}
