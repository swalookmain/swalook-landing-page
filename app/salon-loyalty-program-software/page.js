import { Picker } from '@/components/aqua/Screens';
import { Pic, Shot, Strip } from '@/components/aqua/parts';
import { Chat } from '@/components/aqua/scenes';
import { Cta, Depth, Faq, Head, Hero, Section } from '@/components/aqua/sections';
import aqua from '@/components/aqua/aqua.module.css';

const path = '/salon-loyalty-program-software';
const title = 'Salon Loyalty Program Software | Customer Loyalty | Swalook';
const description = 'Salon loyalty program software to reward repeat visits, track spending and send personalized offers that keep your regular customers coming back.';

export const metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, siteName: 'Swalook', type: 'website', locale: 'en_IN', images: ['/swalook-share.jpg'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/swalook-share.jpg'] },
};

const FEATURES = [
  { title: 'Points on Every Service', text: 'Automatically credit loyalty points on every hair, skin, spa, or retail bill at checkout.', shot: 'loyalty', alt: 'Loyalty points of every customer in Swalook' },
  { title: 'Redeem on Future Visits', text: 'Let clients redeem their earned points in one click right at the POS billing desk.', shot: 'bill-4', alt: 'Bill summary in Swalook' },
  { title: 'Membership Plans', text: 'Create Silver, Gold and Platinum membership plans, each with its own benefits.', shot: 'bill-3', alt: 'Membership plans offered while billing in Swalook' },
  { title: 'Combos and Special Offers', text: 'Launch service combos, seasonal packages and coupons for your regulars.', shot: 'bill-2', alt: 'A service combo on a Swalook bill' },
  { title: 'Birthday Rewards', text: 'Send automatic WhatsApp birthday wishes with a special offer.', shot: 'whatsapp', alt: 'WhatsApp inbox in Swalook' },
  { title: 'WhatsApp Offers', text: 'Send offers to new, active and dormant clients from the same place.', shot: 'campaigns', alt: 'Campaigns in Swalook' },
];

const STEPS = [
  ['Visit & Bill', '', 'Client completes a service; points are automatically calculated and credited at POS.'],
  ['Earn Points', '', 'Points add up across visits, ready to redeem on a future bill.'],
  ['WhatsApp Nudge', '', 'A WhatsApp birthday wish or win-back offer reminds clients to visit again.'],
  ['Redeem & Return', '', 'Clients book their next visit to redeem points, boosting repeat revenue.'],
];

const FAQS = [
  ['How do clients earn and redeem loyalty points?', 'Whenever a client checks out at your POS desk, Swalook automatically calculates and credits loyalty points based on their bill. On their next visit, your front-desk staff can view their available point balance and apply it as an instant discount in one click.'],
  ['Can I set my own loyalty rules and membership plans?', 'Yes. You decide how clients earn points on their spending and set up your own membership plans and coupons.'],
  ['How does WhatsApp help with loyalty?', 'You can schedule WhatsApp messages such as birthday and anniversary wishes, win-back offers and rebooking nudges. Swalook sends them to the right clients on the days you choose.'],
  ['Can loyalty points be redeemed across multiple salon branches?', 'Yes! If you operate multiple salon locations under Swalook, client loyalty profiles and point balances sync in real time across all branches, allowing clients to earn at one outlet and redeem at any other.'],
];

const RELATED = [
  ['/customer-retention', 'Customer Retention'],
  ['/salon-crm-features', 'Salon CRM'],
  ['/whatsapp-marketing', 'WhatsApp Marketing'],
  ['/salon-marketing', 'Salon Marketing'],
  ['/salon-membership-software', 'Salon Memberships'],
];

export default function LoyaltyPage() {
  return (
    <>
      <Hero
        title="Reward Customers Who Keep Coming Back"
        text="Turn every salon visit into lasting loyalty. Automatically award points on services and retail, offer membership plans, and send WhatsApp birthday and win-back offers that bring clients back."
        tools={['polish', 'lipstick']}
      >
        <Shot name="loyalty" alt="Customer loyalty in Swalook" first />
        <div className={aqua.over}><Pic name="offer-membership" alt="A Gold Club membership offered on a bill" eager /></div>
      </Hero>

      <Section>
        <Head title="Reward the customers who come back" text="Track loyalty points, active memberships, coupons, and upcoming birthdays in one unified view." />
        <Strip name="loyalty-stats" alt="New customers, memberships, coupons and birthdays this month in Swalook" />
      </Section>

      <Section tone="w1" after="white">
        <Head title="Everything You Need to Build Salon Loyalty" text="Designed for Indian salons to automate rewards, delight regulars, and increase repeat visit frequency without manual spreadsheets." />
        <Picker items={FEATURES} />
      </Section>

      <Section tone="deep" after="w1">
        <Head title="From First Visit to Lifelong Regular in 4 Steps" text="A seamless loyalty loop that runs automatically in the background of your daily salon operations." />
      </Section>
      <Depth up items={STEPS} />

      <Faq after="#25aeca" text="Everything you need to know about setting up and running your salon loyalty program on Swalook." items={FAQS} related={RELATED} />
      <Cta title="Ready to Turn Walk-Ins Into Loyal Regulars?" text="Use Swalook to automate loyalty rewards and grow repeat visits.">
        <Chat name="Priya" lines={[['me', 'Happy birthday, Priya! A birthday treat is waiting for you this week.'], ['', 'Thank you! Can I come on Friday?'], ['me', 'Friday 5 PM is yours.']]} />
      </Cta>
    </>
  );
}
