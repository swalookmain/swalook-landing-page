import Link from 'next/link';
import { Picker } from '@/components/aqua/Screens';
import { Phone, Shot } from '@/components/aqua/parts';
import { Cta, Head, Hero, Section } from '@/components/aqua/sections';
import aqua from '@/components/aqua/aqua.module.css';

const path = '/salon-management-software';
const title = 'Salon Management Software in India | Swalook';
const description = 'Salon management software for appointments, billing, staff and inventory. Built-in CRM tools help your salon automatically keep and win customers.';

export const metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, siteName: 'Swalook', type: 'website', locale: 'en_IN', images: ['/swalook-share.jpg'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/swalook-share.jpg'] },
};

const FEATURES = [
  { title: 'Salon CRM', text: 'Manage customer profiles, history and activity.', shot: 'customers', alt: 'Customers in Swalook' },
  { title: 'Appointment Management', text: 'Manage bookings, schedules and customer visits.', shot: 'appointments', alt: 'Appointment calendar in Swalook' },
  { title: 'Salon Billing', text: 'Manage bills, payments, services and sales.', shot: 'invoices', alt: 'Invoices in Swalook' },
  { title: 'Inventory', text: 'Track products, stock and purchases.', shot: 'inventory', alt: 'Inventory in Swalook' },
  { title: 'Staff', text: 'Manage staff, attendance and performance.', shot: 'attendance', alt: 'Staff attendance in Swalook' },
  { title: 'Customer Loyalty', text: 'Keep customers engaged and encourage repeat visits.', shot: 'loyalty', alt: 'Customer loyalty in Swalook' },
  { title: 'Marketing', text: 'Send campaigns to the customers they suit, not the same offer to everyone.', shot: 'campaigns', alt: 'Campaigns in Swalook' },
  { title: 'WhatsApp', text: 'Follow up on WhatsApp with customers who are due, at risk or inactive.', shot: 'whatsapp', alt: 'WhatsApp inbox in Swalook' },
  { title: 'Analytics', text: 'See your sales, customers, services and business performance.', shot: 'analytics-top', alt: 'Analytics in Swalook' },
  { title: 'Multi-Branch', text: 'Manage multiple locations and compare performance.', shot: 'outlets-overview', alt: 'Every outlet in one view in Swalook' },
];

const RELATED = [
  ['/salon-crm-features', 'Salon CRM'],
  ['/salon-appointment-scheduling-software', 'Appointments'],
  ['/salon-invoice-software', 'Billing & POS'],
  ['/salon-staff-attendance-software', 'Staff Management'],
  ['/salon-inventory-management-software', 'Inventory'],
  ['/salon-analytics-software', 'Analytics'],
];

export default function SalonManagementSoftwarePage() {
  return (
    <>
      <Hero
        wide
        title="Salon Management Software for Your Everyday Business"
        text="Manage appointments, customers, billing, staff, inventory and salon operations from one platform."
        tools={['brush', 'lipstick']}
      >
        <Shot name="dashboard-dark" alt="The Swalook dashboard in dark mode" first />
      </Hero>

      <Section>
        <Head
          title="What You Can Do"
          text="And because everything is connected to your CRM, the information you collect while running your salon can also help you improve customer retention and acquisition."
        />
        <Picker items={FEATURES} />
      </Section>

      <Section tone="bg" after="white" tight>
        <h2 className={aqua.smallHead}>Keep exploring</h2>
        <nav aria-label="Related pages" className={`${aqua.related} ${aqua.gapSmall}`}>
          <ul>{RELATED.map(([href, label]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul>
        </nav>
      </Section>
      <Cta title="Ready to Know Your Salon Better?" text="See how Swalook can help you manage your salon, understand your customers, bring them back and find new ones.">
        <Phone name="phone-dashboard" alt="The Swalook dashboard on a phone" />
      </Cta>
    </>
  );
}
