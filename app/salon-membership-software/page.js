import Link from 'next/link';
import { Pic, Shot } from '@/components/aqua/parts';
import { Buoys, Crops, Cta, Faq, Feat, Head, Hero, Loop, Rows, Section } from '@/components/aqua/sections';
import Tiers from '@/components/aqua/Tiers';
import GuestPass from '@/components/reactbits/GuestPass';
import DataTable from '@/components/DataTable';
import { TrackedAnchor } from './TrackedButton';
import DemoLink from '@/components/aqua/DemoLink';
import aqua from '@/components/aqua/aqua.module.css';

const path = '/salon-membership-software';
const title = 'Salon Membership Software for Plans and Renewals | Swalook';
const description = 'Create salon membership plans, manage benefits, track usage and renewals, and keep every membership connected to customer CRM and billing data.';

export const metadata = {
  title,
  description,
  alternates: { canonical: `https://swalook.in${path}` },
  openGraph: { title, description, url: `https://swalook.in${path}`, siteName: 'Swalook', type: 'website', locale: 'en_IN', images: ['/swalook-share.jpg'] },
  twitter: { card: 'summary_large_image', title, description },
};

const FEATURES = [
  { title: 'Flexible Plans', text: 'Create annual, quarterly, service-bundle, or prepaid wallet memberships tailored to your salon.', shot: 'offer-membership', alt: 'A Gold Club plan with its price and discount' },
  { title: 'First-Visit & Repeat Coupons', text: 'Launch targeted discount codes for new walk-ins, festive offers, and repeat visit incentives.', shot: 'coupons', alt: 'Two prepaid coupons with their price and balance' },
  { title: 'Transferable Memberships for Referrals', text: 'Let members share guest passes or transfer unused benefits to friends and family to drive organic referrals.', shot: 'loyalty-points', alt: 'Customers with their membership level' },
  { title: 'Benefit Tracking', text: 'Automatically track remaining services, wallet balances, and coupon redemptions across every client profile.', shot: 'customer-favourites', alt: "One customer's services, products and membership" },
  { title: 'Expiry Reminders', text: 'Send automated WhatsApp alerts before memberships or coupons expire to boost renewal and redemption rates.', shot: 'whatsapp-chat', alt: 'WhatsApp inbox in Swalook' },
  { title: 'Billing Redemption', text: 'Apply active memberships, package credits, and coupon codes in one click right at the POS checkout desk.', shot: 'invoice-totals', alt: 'Bill totals in Swalook after discounts' },
];

const LOOP = [
  ['Join & Save', 'Client purchases a flexible salon membership or receives a first-visit coupon.'],
  ['Share with Friends', 'Member shares a transferable guest pass or referral coupon via WhatsApp.'],
  ['Friend Visits', 'Referred friend redeems the pass at the salon and experiences your service.'],
  ['Both Earn Rewards', 'The friend becomes a regular and the original member earns bonus credits or renewal perks.'],
];

const PLANS = [
  ['Service membership', 'The member receives one or more specified services during each membership period. Example: One haircut or one grooming service each month.'],
  ['Discount membership', 'The member receives an agreed discount on eligible services or products. Example: Ten percent off selected services for twelve months.'],
  ['Prepaid value membership', 'The customer pays in advance and uses the stored membership value over time. Example: Pay ₹12,000 and use the value against eligible salon services.'],
  ['Visit or package membership', 'The plan includes a defined number of visits or services within a period. Example: Six hair spa sessions valid for six months.'],
  ['Tiered membership', 'Different levels provide different benefits, limits or service access. Example: Silver, Gold and Platinum plans.', <Tiers key="tiers" names={['Silver', 'Gold', 'Platinum']} />],
  ['Family or group membership', 'Approved benefits can be shared across linked customers where the salon permits it. Example: A family plan covering up to four named members.'],
];

const LIFECYCLE = [
  ['Create', 'Set the price, validity and benefits of the plan.'],
  ['Sell', 'Offer the plan at the billing desk.'],
  ['Apply', 'Use membership benefits or discounts during checkout.'],
  ['Track', 'See which services are redeemed and what remains.'],
  ['Renew', 'Know when a membership is due before the customer visits.'],
];

const COMPARE = [
  ['Commitment', 'Upfront payment or recurring fee', 'Free to join, rewards based on visits or spend'],
  ['Benefits', 'Guaranteed, immediate benefits or services', 'Earned over time (points or rewards)'],
  ['Revenue', 'Predictable, recurring revenue', 'Encourages repeat visits and higher spend'],
  ['Focus', 'Retention through structured plans', 'Retention through continuous engagement'],
];

const REPORTS = [
  'How many active memberships do we have?',
  'Which membership plans are the most popular?',
  'What is the revenue generated from memberships this month?',
  'How often are members using their benefits?',
  'Which memberships are due for renewal soon?',
];

const FAQS = [
  ['What types of salon memberships can I create in Swalook?', 'You can set up annual or quarterly discount memberships, service-bundle packages (such as 4 hair spas + 2 haircuts), or prepaid wallet plans where clients load balance upfront and redeem it across any service or retail product.'],
  ['How do transferable memberships help bring in new clients?', 'Members can share designated guest passes or transfer unused package benefits to friends and family via WhatsApp. When the friend visits your salon to redeem the pass, Swalook captures their profile automatically so you can convert them into a repeat customer.'],
  ['Can I track coupon redemptions and prevent misuse?', "Yes. Every coupon code can be configured with validity dates, minimum bill value, usage limits per client, and specific service eligibility. Swalook logs every redemption against the client's phone number in real time."],
  ['How does POS redemption work at the billing counter?', 'When your receptionist selects a client at checkout, Swalook automatically displays their active membership tier, remaining package services, wallet balance, and eligible coupons. Discounts or credits are applied in one click before generating the GST invoice.'],
  ['What is the difference between a membership and a loyalty program?', 'A membership requires a defined commitment (like an upfront payment or subscription) for guaranteed benefits, while a loyalty program rewards past behavior over time. Both can be used together effectively.'],
  ['Can I use membership data for customer communication?', 'Yes, because membership data is linked to the CRM, you can send targeted, timely communications for upcoming renewals, unused benefits, or special member-only offers.'],
];

const RELATED = [
  ['/salon-loyalty-program-software', 'Customer Loyalty'],
  ['/customer-retention', 'Customer Retention'],
  ['/salon-crm-features', 'Salon CRM'],
  ['/salon-invoice-software', 'Billing & POS'],
];

export default function SalonMembershipSoftwarePage() {
  return (
    <>
      <Hero
        title="Memberships and Coupons That Customers Love to Share"
        text="Launch flexible salon memberships, track service benefits automatically, send timely WhatsApp expiry reminders, and turn your happiest members into organic referrals with transferable plans and shareable coupons."
        tools={['lipstick', 'scissors']}
        actions={
          <>
          <div className={aqua.btns}>
            <DemoLink section="hero" className={aqua.b1} />
            <Link href="/free-trial" className={aqua.b2}>Start a Free Trial*</Link>
          </div>
          <p className={aqua.terms}>*Terms apply</p>
          <p className={aqua.gapSmall}>
            <TrackedAnchor href="#lifecycle" className={aqua.textLink} eventName="membership_how_it_works_click" eventParams={{ page_path: path, section: 'hero' }}>
              See How Membership Works
            </TrackedAnchor>
          </p>
          </>
        }
      >
        <Shot name="bill-3" alt="Offering a membership and coupons while billing in Swalook" first />
      </Hero>

      <Section>
        <Feat title="Every member in one place" text="View active memberships, coupon holders, loyalty points, and upcoming renewals from a single unified customer loyalty workspace.">
          <Shot name="loyalty" alt="Members, coupons and points in Swalook" />
        </Feat>
      </Section>

      <Section tone="w1" after="white">
        <Head title="Everything You Need to Run Salon Memberships & Coupons" text="Built for Indian salons to increase prepaid cashflow, automate benefit tracking, and turn every loyal member into a brand advocate." />
        <Crops items={FEATURES} />
      </Section>

      <Section after="w1">
        <Head title="How Transferable Memberships Drive Salon Referrals" text="Turn every membership into a self-sustaining referral engine in four simple steps." />
        <Loop nodes={LOOP} label="How a membership brings in friends">
          <GuestPass />
        </Loop>
      </Section>

      <Section id="lifecycle" tone="deep" after="white">
        <Head title="Manage the Full Membership Lifecycle" text="Swalook helps your team sell the plan, connect it to the customer and track it through its lifecycle." />
        <Buoys steps={LIFECYCLE} />
      </Section>

      <Section after="deep">
        <Head title="Create Memberships That Fit Your Salon" text="Choose the structure, price, validity period and benefits that suit your salon." />
        <Rows items={PLANS} />
      </Section>

      <Section tone="w2" after="white">
        <Head title="Membership and Loyalty Serve Different Purposes" text="Membership creates a defined commitment. Loyalty rewards behaviour over time. A salon can use either approach or combine them." />
        <DataTable
          label="Membership compared with loyalty"
          columns={[{ key: 'id', label: 'Aspect' }, { key: 'membership', label: 'Membership' }, { key: 'loyalty', label: 'Loyalty Program' }]}
          rows={COMPARE.map(([id, membership, loyalty]) => ({ id, membership, loyalty }))}
        />
        <p className={aqua.gapTop}>
          Used together, membership gives customers an immediate reason to stay connected while loyalty recognises their
          continued engagement. <Link href="/salon-loyalty-program-software" className={aqua.textLink}>Learn more about loyalty programs</Link>
        </p>
      </Section>

      <Section after="w2">
        <Feat flip title="See What Is Happening Across Your Memberships" points={REPORTS}>
          <Shot name="analytics-top" alt="Revenue by type, including memberships, in Swalook" />
        </Feat>
      </Section>

      <Faq text="Everything salon owners ask about managing memberships, coupons, and referrals in Swalook." items={FAQS} related={RELATED} />
      <Cta section="footer_cta" title="Ready to Boost Repeat Visits With Memberships?" text="See how Indian salons use Swalook to launch high-converting memberships, automate WhatsApp reminders, and grow referrals.">
        <div><Pic name="coupons" alt="Gold and Silver coupons in Swalook" className={aqua.afloatPic} /></div>
      </Cta>
    </>
  );
}
