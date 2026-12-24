import { Picker } from '@/components/aqua/Screens';
import { Shot } from '@/components/aqua/parts';
import { Chat } from '@/components/aqua/scenes';
import { Buoys, Cta, Faq, Head, Hero, Pair, Section } from '@/components/aqua/sections';

const path = '/salon-marketing';
const title = 'Salon Marketing Software | Marketing Automation for Salons';
const description = 'Salon marketing software that uses your customer information to run targeted WhatsApp, Google and Meta campaigns instead of one offer for everyone.';

export const metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, siteName: 'Swalook', type: 'website', locale: 'en_IN', images: ['/swalook-share.jpg'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/swalook-share.jpg'] },
};

const FEATURES = [
  { title: 'Audience by Lifecycle Status', text: 'Segment clients automatically into New, Active, Dormant, and At-Risk buckets before sending any offer.', shot: 'customers', alt: 'Customers by status in Swalook' },
  { title: 'WhatsApp Campaigns', text: "Send personalized, high-converting broadcast messages with 1-click booking links directly to clients' WhatsApp.", shot: 'campaigns', alt: 'WhatsApp campaigns in Swalook' },
  { title: 'Templates Library', text: 'Choose from ready-to-send salon templates for hair color reminders, keratin renewals, bridal packages, and retail restocks.', shot: 'whatsapp', alt: 'A message sent from the Swalook WhatsApp inbox' },
  { title: 'Festive Offers', text: 'Launch Diwali, wedding season, and weekend flash campaigns in seconds with auto-applied promo codes.', shot: 'loyalty', alt: 'Customers with a festive coupon in Swalook' },
  { title: 'Google and Meta Ads', text: 'Sync your highest-value customer segments to run targeted local Google Search and Instagram/Facebook ads.', shot: 'google-ad', alt: 'Creating a Google search ad in Swalook' },
  { title: 'Campaign Results', text: 'Track opens, replies, booked appointments, and exact revenue generated from every campaign in real time.', shot: 'campaign-rows', alt: 'Results of each campaign in Swalook' },
];

const STEPS = [
  ['Pick Lifecycle Audience', 'Select New, Active, Dormant, or At-Risk clients.'],
  ['Choose Template or Offer', 'Pick a proven WhatsApp, festive, or ad template.'],
  ['Launch Across Channels', 'Send via WhatsApp or publish to Google & Meta.'],
  ['Track Bookings & Revenue', 'Watch appointments and POS revenue roll in.'],
];

const FAQS = [
  ["Can I target only clients who haven't visited in 60 days?", 'Yes. Swalook automatically groups your CRM into New, Active, Dormant, and At-Risk (60+ days) segments so you can send win-back offers exclusively to lapsed clients without discounting for regulars.'],
  ['Are WhatsApp campaign templates pre-approved?', 'Yes. Our template library includes pre-approved WhatsApp Business templates for hair color reminders, keratin renewals, festive offers, and birthday treats, ready to personalize and send immediately.'],
  ['How do Google and Meta ads connect to my salon CRM?', 'Swalook syncs your high-value customer segments directly with Google Ads and Meta Ads Manager, allowing you to run local retargeting and lookalike campaigns without manual CSV uploads.'],
  ['Can I see exact revenue generated per campaign?', 'Yes. Every campaign tracks message opens, link clicks, booked appointments, and completed POS bills in real time so you know the exact return on every rupee spent.'],
];

const RELATED = [
  ['/customer-acquisition', 'Customer Acquisition'],
  ['/salon-crm-features', 'Salon CRM'],
  ['/whatsapp-marketing', 'WhatsApp Marketing'],
  ['/salon-analytics-software', 'Analytics'],
];

export default function SalonMarketingPage() {
  return (
    <>
      <Hero
        wide
        title="Campaigns Built on Your Customers, Not One Offer for Everyone"
        text="Target clients by lifecycle stage, launch pre-built WhatsApp & festive campaigns, and run smarter Google & Meta ads—all from your salon CRM."
        tools={['spray', 'brush']}
      >
        <Shot name="campaigns" alt="Campaigns in Swalook" first />
      </Hero>

      <Section>
        <Head title="Everything You Need to Run Smarter Salon Campaigns" text="Turn your salon's client history into targeted, automated campaigns that fill empty chairs without discounting your brand." />
        <Picker flip items={FEATURES} />
      </Section>

      <Section tone="deep" after="white">
        <Head title="Run Google & Meta Ads Directly From Your CRM" text="Create, manage, and track Facebook, Instagram, and Google ad campaigns without leaving Swalook." />
        <Pair big={['ads', 'Meta Ads results in Swalook']} />
      </Section>

      <Section tone="w2" after="deep">
        <Head title="From Audience Selection to Booked Chairs in 4 Steps" text="Plan, send and track your salon campaigns from one place." />
        <Buoys steps={STEPS} />
      </Section>

      <Faq after="w2" text="Everything salon owners ask before launching their first campaign." items={FAQS} related={RELATED} />
      <Cta title="Ready to Turn Every Campaign Into Booked Chairs?" text="See how salons use Swalook to automate WhatsApp retention, festive offers, and local ads from one unified CRM.">
        <Chat name="Priya" lines={[['me', 'Festive Glow Week is here, Priya! Your favourite Hydra Facial is waiting.'], ['', 'Book me for Sunday!'], ['me', 'Sunday 11 AM is yours.']]} />
      </Cta>
    </>
  );
}
