import { Pic, Shot } from '@/components/aqua/parts';
import { Buoys, Cta, Depth, Faq, Feat, Head, Hero, Section } from '@/components/aqua/sections';
import aqua from '@/components/aqua/aqua.module.css';

const path = '/customer-acquisition';
const title = 'Salon Customer Acquisition Software | Get More Salon Customers';
const description = 'Salon customer acquisition software connecting your CRM with Google and Meta. See where new customers come from and whether they return.';

export const metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, siteName: 'Swalook', type: 'website', locale: 'en_IN', images: ['/swalook-share.jpg'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/swalook-share.jpg'] },
};

const STEPS = [
  ['Connect', 'Link your Google Ads & Meta Ads accounts in one click.'],
  ['Create Campaign', 'Use CRM insights to target high-margin salon services.'],
  ['Leads Arrive in CRM', 'Inquiries sync automatically into Swalook CRM.'],
  ['Track Cost Per Customer', 'Measure true ROI from ad click to paid salon visit.'],
];

const GOOGLE = [
  'Target people near your salon',
  'Auto-generated keywords from your top-billed services',
  'Direct click-to-call and instant booking extensions',
];

const META = [
  'Reach people similar to your best customers',
  'Pre-filled Instagram & Facebook instant lead forms',
  'Click-to-WhatsApp ads for instant consultation',
];

const FUNNEL = [
  ['Ad Impressions', 'Local Reach', 'Your salon offer appears in local Google searches and Instagram feeds.'],
  ['Clicks & Inquiries', 'High Intent', 'Interested clients tap your ad, call your desk, or start a WhatsApp chat.'],
  ['CRM Lead Captured', 'Auto-Synced', 'Every inquiry lands in Swalook CRM with source attribution intact.'],
  ['Appointment Booked', 'Confirmed Visit', 'Front desk converts the lead into a confirmed chair booking.'],
  ['Repeat Customer', 'Long-Term LTV', 'Clients return through automated loyalty and WhatsApp follow-ups.'],
];

const FAQS = [
  ['Do I have full control over my daily ad budget?', 'Yes. You set your own daily or monthly ad spend directly in Swalook, and you can pause, adjust, or scale any Google or Meta campaign at any time with zero lock-in.'],
  ['Do I need a marketing agency to run these ads?', "Not at all. Swalook automatically recommends services, local radius targeting, and ad copy based on your salon's actual CRM performance, so you can launch without agency fees."],
  ['How do leads sync into Swalook CRM?', 'Every Google Lead Form, Meta Instant Form, and Click-to-WhatsApp inquiry syncs in real time into your Swalook CRM inbox, triggering an instant automated WhatsApp follow-up.'],
];

const RELATED = [
  ['/salon-crm-features', 'Salon CRM'],
  ['/salon-marketing', 'Salon Marketing'],
  ['/salon-analytics-software', 'Analytics'],
  ['/customer-retention', 'Customer Retention'],
];

export default function CustomerAcquisitionPage() {
  return (
    <>
      <Hero
        title="Bring New Customers to Your Salon With Google and Meta"
        text="Swalook uses your existing salon CRM data—top-performing services, client demographics, and lifetime value—to guide smarter Google Ads and Meta Ads acquisition that fills your chairs with high-value local clients."
        tools={['lipstick', 'dryer']}
      >
        <Shot name="ads" alt="Google and Meta Ads in Swalook" first />
      </Hero>

      <Section>
        <Head title="From Ad Setup to Paid Salon Visit in 4 Steps" text="No agency retainers or complex dashboards. Launch local campaigns directly from your salon CRM." />
        <Buoys steps={STEPS} />
      </Section>

      <Section tone="deep" after="white">
        <Head title="Meet Local Clients Where They Search and Scroll" />
        <div className={aqua.halves}>
          <div>
            <h3>Google Ads: Capture High-Intent Local Searches</h3>
            <p>Show up at the top when nearby clients search for &quot;salon near me&quot;, &quot;keratin treatment&quot;, or &quot;bridal makeup&quot; with automated local search campaigns.</p>
            <ul className={aqua.points}>{GOOGLE.map((x) => <li key={x}>{x}</li>)}</ul>
            <Pic name="google-ad" alt="Creating a Google search ad in Swalook" />
          </div>
          <div>
            <h3>Meta Ads: Reach Local Audiences on Instagram & Facebook</h3>
            <p>Inspire nearby beauty enthusiasts with visually rich service offers, transformation reels, and instant lead forms that sync straight to your front desk.</p>
            <ul className={aqua.points}>{META.map((x) => <li key={x}>{x}</li>)}</ul>
            <Pic name="ads" alt="Results of Meta Ads in Swalook" />
          </div>
        </div>
      </Section>
      <Depth
        up
        title="See Every Step From Ad Click to Repeat Client"
        items={FUNNEL}
      />

      <Section after="var(--w2)">
        <Feat
          title="Never Miss a Single Lead From Google, Meta, or WhatsApp"
          text="Every ad form, phone call, and WhatsApp message lands in one unified Swalook CRM inbox. Track lead status in real time and trigger automated WhatsApp follow-ups."
          points={['Instant automated WhatsApp greeting with service menu & booking link', 'Clear status pipeline: New, Contacted, and Booked']}
        >
          <Shot name="inquiries" alt="Leads and their status in Swalook" />
        </Feat>
      </Section>

      <Faq items={FAQS} related={RELATED} />
      <Cta title="Ready to Turn Ad Clicks Into Loyal Salon Clients?" text="See how Swalook connects Google Ads, Meta Ads, and your salon CRM into one predictable revenue engine." tool="lipstick" />
    </>
  );
}
