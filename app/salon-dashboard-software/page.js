import Link from 'next/link';
import { Phone, Shot } from '@/components/aqua/parts';
import RipplePhoto from '@/components/reactbits/RipplePhoto';
import { Cta, Faq, Head, Hero, Pair, Section } from '@/components/aqua/sections';
import aqua from '@/components/aqua/aqua.module.css';

const path = '/salon-dashboard-software';
const title = 'Salon Dashboard Software | Swalook';
const description = 'Salon dashboard software showing bookings, sales and staff performance at a glance. See branch views and export data for your own custom reports.';

export const metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, siteName: 'Swalook', type: 'website', locale: 'en_IN', images: ['/swalook-share.jpg'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/swalook-share.jpg'] },
};

const MODULES = [
  ['/salon-inquiry-management', 'Salon Inquiry & Lead Management', 'Capture walk-in, phone, and Instagram inquiries before they slip away.'],
  ['/salon-appointment-scheduling-software', 'Salon Appointment Scheduling', 'Smart calendar for stylists, chairs, and instant online bookings.'],
  ['/salon-invoice-software', 'Salon Billing, Invoice & POS', 'Fast GST-compliant checkout with split payments and digital receipts.'],
  ['/salon-crm-features', 'Salon CRM', 'Unified client profiles with visit history, preferences, and spend.'],
  ['/customer-retention', 'Customer Retention', 'Memberships, loyalty points, and automated win-back campaigns.'],
  ['/customer-acquisition', 'Customer Acquisition', 'Bring new clients in with Google and Meta ads run from Swalook.'],
  ['/whatsapp-marketing', 'WhatsApp Marketing & Automation', 'Automated reminders, birthday wishes, and broadcast offers on WhatsApp.'],
  ['/salon-inventory-management-software', 'Salon Inventory Management', 'Track retail stock, back-bar consumption, and low-stock alerts.'],
  ['/salon-staff-attendance-software', 'Staff Management & Attendance', 'Shift rosters, attendance logs, and automated commission payouts.'],
  ['/salon-expense-management-software', 'Salon Expense & Purchase', 'Log vendor bills, daily expenses, and monthly salon overheads.'],
  ['/salon-analytics-software', 'Salon Analytics & AI Insights', 'Real-time revenue trends, top services, and AI growth prompts.'],
  ['/multi-branch-salon-software', 'Multi-Branch & Franchise', 'Centralized control across outlets with branch-wise comparisons.'],
];

const SALONS = [
  ['salon-independent', 'A small independent salon', 'Independent Salons', 'Run your single studio effortlessly from one unified dashboard: appointments, GST billing, staff, and WhatsApp follow-ups.'],
  ['salon-branches', 'A busy salon floor with several chairs', 'Salons with Multiple Branches', 'Monitor all outlets in one view, compare branch revenue in real time, and standardize operations.'],
  ['salon-franchise', 'A large, branded salon', 'Salons on a Franchise Model', 'Keep customer lifecycle, memberships and loyalty consistent across outlets, and see how each outlet performs.'],
];

const FAQS = [
  ['How does the Swalook Owner Dashboard sync data in real time?', 'Every bill generated at the front desk, every chair status update, and every new appointment booked online is instantly synced to the cloud. You can view live revenue, chair occupancy, and staff performance from any device.'],
  ['Can I manage both walk-ins and pre-booked appointments from the dashboard?', 'Yes. The Floor Heatmap and Appointment Calendar work together so your reception team can assign walk-in clients to free chairs in seconds while keeping pre-booked slots protected.'],
  ['Do I need separate software for GST billing, inventory, and WhatsApp?', 'No. Swalook includes all 12 modules, from GST invoicing and retail and back-bar inventory to staff commissions and automated WhatsApp marketing, in one unified platform.'],
  ['How quickly can my salon team get trained on Swalook?', 'Our onboarding specialists help import your service menu, client list, and train your front-desk staff with zero disruption to daily operations.'],
];

const RELATED = [
  ['/salon-analytics-software', 'Analytics'],
  ['/salon-crm-features', 'Salon CRM'],
  ['/multi-branch-salon-software', 'Multi-Branch'],
  ['/salon-staff-attendance-software', 'Staff Management'],
];

export default function DashboardPage() {
  return (
    <>
      <Hero
        wide
        title="One Dashboard for Your Entire Salon"
        text="Monitor daily revenue, live chair utilization, walk-in openings, and customer health from a single, unified command center built for modern Indian salons."
        tools={['comb', 'dryer']}
        next="deep"
      >
        <Shot name="dashboard" alt="The Swalook owner dashboard" first />
      </Hero>

      <Section tone="deep">
        <Head title="Know how your day is going" text="See every chair, upcoming booking, and live revenue figure at a glance, without chasing staff or opening spreadsheets." />
        <Pair big={['chairs', 'Who is in each chair and who is next, in Swalook']} side={['agenda', "Today's agenda in Swalook"]} />
      </Section>

      <Section tone="w1" after="deep">
        <Head title="12 Integrated Modules. Zero Spreadsheets." text="Everything your salon needs to manage bookings, billing, staff, inventory, and automated WhatsApp growth, connected in one place." />
        <ul className={aqua.links}>
          {MODULES.map(([href, name, text]) => (
            <li key={href}>
              <Link href={href}>
                <h3>{name}</h3>
                <p>{text}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section after="w1">
        <Head title="Built for Every Salon Ambition" />
        <ul className={aqua.photos}>
          {SALONS.map(([photo, alt, name, text]) => (
            <li key={name}>
              <RipplePhoto name={photo} alt={alt} />
              <h3>{name}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Faq items={FAQS} related={RELATED} />
      <Cta title="Ready to Run Your Salon From One Dashboard?" text="Streamline daily operations, monitor live chair utilization, and grow repeat revenue from one unified command center.">
        <Phone name="phone-dashboard" alt="The Swalook dashboard on a phone" />
      </Cta>
    </>
  );
}
