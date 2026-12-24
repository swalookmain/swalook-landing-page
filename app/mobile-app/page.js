import { PhoneScreens } from '@/components/aqua/Screens';
import { Phone, Pool } from '@/components/aqua/parts';
import DepthPhones from '@/components/reactbits/DepthPhones';
import { Cta, Faq, Feat, Head, Hero, Rows, Section } from '@/components/aqua/sections';
import aqua from '@/components/aqua/aqua.module.css';

const path = '/mobile-app';
const title = 'Salon Management Mobile App | Swalook';
const description = 'Manage appointments, get reminders, and monitor your salon and customers from anywhere with the Swalook mobile app.';

export const metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, siteName: 'Swalook', type: 'website', locale: 'en_IN', images: ['/swalook-share.jpg'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/swalook-share.jpg'] },
};

const FEATURES = [
  ['Live Revenue Tracking', 'Monitor real-time POS sales, UPI/card/cash payment splits, and daily branch targets from anywhere.'],
  ['Instant Bookings & Floor View', 'Manage walk-ins, reschedule stylist slots, and check live chair availability without calling the front desk.'],
  ['Smart Customer Alerts', 'Get instant push notifications for VIP client arrivals, birthdays, membership renewals, and at-risk clients.'],
  ['Staff Attendance & Shifts', 'View live stylist check-ins, late arrivals, shift rosters, and daily commission earnings in real time.'],
  ['Approve WhatsApp Follow-Ups', 'Review and approve automated 30/60/90-day win-back and appointment reminder campaigns with a single tap, keeping your chairs full effortlessly.'],
];

const POCKET = [
  'Live appointment calendar: view daily, weekly, and monthly bookings at a glance with instant slot updates.',
  'Instant walk-in & slot management: assign walk-ins to open chairs and confirm pending requests in seconds.',
  'Real-time stylist schedule: track which stylists are in service, upcoming bookings, and finished appointments.',
];

const SCREENS = [
  { title: 'Live Revenue & P&L', text: 'Daily sales, payment modes, and branch comparisons synced directly from your front-desk POS.', shot: 'phone-dashboard', alt: 'Swalook owner dashboard on a phone' },
  { title: 'Smart Appointment Calendar', text: 'Stylist-wise slots with instant walk-in assignment and real-time chair status.', shot: 'phone-appointments', alt: 'Swalook appointments on a phone' },
  { title: 'Staff Check-In & Commissions', text: 'Track attendance, shift rosters, and real-time stylist earnings across branches.', shot: 'staff-today', alt: 'A stylist’s day in Swalook on a phone' },
  { title: 'WhatsApp Approval Queue', text: 'One-tap approval for automated client win-backs and appointment reminders.' },
];

const FAQS = [
  ["Does the app sync in real time with my salon's front-desk POS?", 'Yes, every bill generated, appointment booked, or staff check-in at your front desk syncs instantaneously to your mobile app over the cloud.'],
  ['Can I restrict what branch managers see on the mobile app?', "Absolutely. Swalook includes granular role-based access controls so owners can see multi-branch P&L while branch managers only view their assigned salon's schedule and attendance."],
  ['How does 1-tap WhatsApp follow-up approval work?', 'Swalook automatically identifies clients due for 30, 60, or 90-day visits and queues personalized WhatsApp messages. You simply review the batch in your app and tap "Approve" to send.'],
];

const RELATED = [
  ['/salon-dashboard-software', 'Dashboard'],
  ['/salon-appointment-scheduling-software', 'Appointments'],
  ['/salon-staff-attendance-software', 'Staff Management'],
  ['/salon-crm-features', 'Salon CRM'],
];

export default function MobileAppPage() {
  return (
    <>
      <Hero
        title="Run Your Salon From Your Pocket"
        text="Track live revenue, manage appointments, approve automated WhatsApp follow-ups, and monitor staff attendance from anywhere."
        tools={['polish', 'comb']}
      >
        <div className={aqua.float}>
          <Phone name="phone-appointments" alt="Swalook appointments on a phone" className={aqua.p2} eager />
          <Phone name="phone-dashboard" alt="Swalook owner dashboard on a phone" className={aqua.p1} eager />
        </div>
      </Hero>

      <Section>
        <Rows
          title="Everything You Need on the Go"
          items={FEATURES}
          aside={
            <>
              <p className={aqua.asideText}>Full operational visibility and one-tap growth controls, built specifically for busy Indian salon owners and studio managers.</p>
              <Pool center>
                <PhoneScreens
                  screens={[
                    ['staff-today', 'A stylist’s day: check-in, hours and sales'],
                    ['staff-month', 'A month of attendance on a phone'],
                    ['staff-sales', 'A month of sales on a phone'],
                    ['staff-pay', 'A month of pay on a phone'],
                  ]}
                  times={[3200, 3200, 3200, 3200]}
                />
              </Pool>
            </>
          }
        />
      </Section>

      <Section tone="deep" after="white">
        <Head title="Designed for Busy Salon Owners" text="Every screen is crafted for clarity, so you can check numbers, approve campaigns, and get back to your day in seconds." />
        <DepthPhones items={SCREENS} />
      </Section>

      <Section after="deep">
        <Feat
          flip
          title="Your salon in your pocket"
          text="Stay on top of your floor schedule, walk-ins, and stylist availability without being tied to the reception desk."
          points={POCKET}
        >
          <div className={aqua.center}><Phone name="phone-appointments" alt="The Swalook appointment calendar on a phone" /></div>
        </Feat>
      </Section>

      <Faq text="Quick answers about the Swalook Mobile App for salon owners and managers." items={FAQS} related={RELATED} />
      <Cta title="Ready to Run Your Salon From Anywhere?" text="Use Swalook to track live revenue, automate WhatsApp retention, and manage your floor from your phone." tool="scissors" />
    </>
  );
}
