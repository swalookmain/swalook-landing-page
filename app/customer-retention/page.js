import { Shot, Strip } from '@/components/aqua/parts';
import { Chat } from '@/components/aqua/scenes';
import { Buoys, Cta, Depth, Faq, Feat, Head, Hero, Section } from '@/components/aqua/sections';
import aqua from '@/components/aqua/aqua.module.css';

const path = '/customer-retention';
const title = 'Salon Customer Retention Software | Repeat Customers | Swalook';
const description = 'Salon customer retention software that shows customers due for a visit, at risk or dormant, so you can follow up on WhatsApp and bring them back.';

export const metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, siteName: 'Swalook', type: 'website', locale: 'en_IN', images: ['/swalook-share.jpg'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/swalook-share.jpg'] },
};

const JOURNEY = [
  ['First Visit', 'Capture client details and service preferences automatically at checkout.'],
  ['Next Visit', 'Trigger a timely follow-up before their service cycle ends.'],
  ['Regular Customer', 'Build consistent visit habits with personalized reminders.'],
  ['Loyal Customer', 'Reward repeat visits and turn regulars into brand advocates.'],
];

const STAGES = [
  ['New', '0–30 days', 'First visit within 30 days. Welcome journey triggered.', 'status-new', 'New customers count in Swalook'],
  ['Active', 'Within 30 days', 'Visiting regularly within 30 days. Engaged and retained.', 'status-active', 'Active customers count in Swalook'],
  ['Dormant', '30+ days', '30+ days since last visit. Gentle WhatsApp nudge sent.', 'status-dormant', 'Dormant customers count in Swalook'],
  ['At Risk', '60+ days', '60+ days since last visit. Personalized win-back offer triggered.', 'status-at-risk', 'At Risk customers count in Swalook'],
  ['Lost', '90+ days', '90+ days since last visit. Re-activation campaign queued.', 'status-lost', 'Lost customers count in Swalook'],
];

const FAQS = [
  ['How do the 30/60/90-day lifecycle rules work?', "Swalook automatically calculates the days elapsed since each client's last completed appointment. Clients are dynamically grouped into New, Active, Dormant (30+ days), At-Risk (60+ days), and Lost (90+ days) segments, updating in real time as they visit."],
  ['Are the WhatsApp follow-ups completely automated?', 'Yes. Once you enable your retention workflows, Swalook sends personalized WhatsApp nudges, win-back offers, and 1-click booking links automatically whenever a client enters a new lifecycle stage, with zero manual effort from your front desk.'],
  ['How fast do salons see retention results?', 'Salons can start sending automated win-back campaigns as soon as they import their client list and activate lifecycle rules.'],
];

const RELATED = [
  ['/salon-crm-features', 'Salon CRM'],
  ['/whatsapp-marketing', 'WhatsApp Marketing'],
  ['/salon-analytics-software', 'Customer Analytics'],
  ['/salon-loyalty-program-software', 'Customer Loyalty'],
  ['/salon-membership-software', 'Salon Memberships'],
];

export default function CustomerRetentionPage() {
  return (
    <>
      <Hero
        title="Turn First-Time Customers Into Repeat Customers"
        text="Stop losing walk-in clients after their first haircut or facial. Swalook tracks every client's service cycle and automatically brings them back at the exact right time using lifecycle intelligence."
        tools={['scissors', 'spray']}
        next="w2"
      >
        <Shot name="campaigns" alt="Automated campaigns in Swalook" first />
        <div className={aqua.over}><Chat /></div>
      </Hero>

      <Section tone="w2">
        <Head title="The Customer Retention Journey" text="Every visit is an opportunity to build a lifelong client. Swalook automates the follow-through at every stage." />
        <Buoys steps={JOURNEY} />
      </Section>

      <Section after="w2">
        <Feat
          title="Automated WhatsApp Follow-Ups That Feel Personal"
          text="When a client crosses into Dormant or At-Risk status, Swalook automatically sends a warm, personalized WhatsApp message with their favorite service and a 1-click booking link."
          points={[
            'Triggered automatically by 30, 60, and 90-day lifecycle rules',
            'Includes personalized win-back offers & 1-click slot booking',
            'Syncs confirmed appointments directly to your salon calendar',
          ]}
        >
          <Shot name="whatsapp-chat" alt="A win-back chat in the Swalook WhatsApp inbox" />
        </Feat>
      </Section>

      <Section tone="w2" after="white">
        <Head title="Automatic Lifecycle Segmentation" text="Swalook continuously monitors visit cycles and segments every client into actionable 30/60/90-day buckets, no manual spreadsheets required." />
      </Section>
      <Depth items={STAGES} />

      <Section tone="deep">
        <Head title="Recover over 70% of potentially lost revenue" text="Swalook spots customers who are drifting away and follows up on WhatsApp at 30, 60 and 90 days." />
        <Strip name="lifecycle" alt="Recoverable revenue and customers in each status in Swalook" />
      </Section>

      <Faq after="deep" text="Everything you need to know about Swalook's automated customer retention engine." items={FAQS} related={RELATED} />
      <Cta title="Ready to Turn Walk-Ins Into Lifelong Regulars?" text="See how Swalook's automated lifecycle intelligence can grow your salon's repeat revenue on autopilot." tool="mirror" />
    </>
  );
}
