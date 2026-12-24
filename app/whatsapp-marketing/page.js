import { Shot } from '@/components/aqua/parts';
import { Chat } from '@/components/aqua/scenes';
import { Buoys, Cta, Faq, Feat, Head, Hero, Pair, Rows, Section } from '@/components/aqua/sections';
import aqua from '@/components/aqua/aqua.module.css';

const path = '/whatsapp-marketing';
const title = 'WhatsApp Marketing for Salons | WhatsApp Automation | Swalook';
const description = 'WhatsApp marketing for salons that uses CRM data to find customers who are due, at risk or dormant. Easily review, confirm and send each follow-up.';

export const metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, siteName: 'Swalook', type: 'website', locale: 'en_IN', images: ['/swalook-share.jpg'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/swalook-share.jpg'] },
};

const TRIGGERS = [
  ['First-Time', 'A warm welcome message after their very first salon visit.'],
  ['Dormant, 30+ days', 'No visit for 30 days or more: a friendly reminder to book again.'],
  ['At-Risk, 60+ days', 'No visit for 60 days or more: a personal win-back offer.'],
  ['Lost, 90+ days', 'No visit for 90 days or more: a stronger offer to bring them back.'],
  ['Birthday', 'A birthday wish with a special offer.'],
];

const TEMPLATES = [
  ['Keratin & Spa Renewal', 'Hi {{Client name}}, your hair deserves a mid-season boost! Book your Keratin Refresh this week and enjoy a complimentary deep-conditioning ritual.'],
  ['Festive & Bridal Offer', 'Wedding season is here, {{Client name}}! Reserve your glow-up package with {{Stylist name}} and get 20% off pre-bridal & party makeup.'],
  ['Retail Replenishment', 'Running low on your Moroccanoil Serum, {{Client name}}? Reply YES to reserve a bottle at the front desk for your next visit.'],
  ['Membership Renewal', 'Your Gold Salon Membership expires in 7 days, {{Client name}}. Renew today to keep your 15% VIP discount and priority weekend slots.'],
  ['VIP Referral', 'Loved your new look, {{Client name}}? Share this link with a friend—they get ₹500 off their first visit, and you earn ₹500 in salon credits!'],
  ['Weekend Slot Filler', "Quick heads-up, {{Client name}}! We just had a 4:00 PM Saturday opening with {{Stylist name}}. Tap to claim it before it's gone."],
];

const INBOX = [
  'All chats in one place: every client conversation opens in Swalook, so nobody needs a personal phone at reception.',
  'Unread filter: see which clients are still waiting for a reply.',
  'Photos, files and templates: send images, files and approved templates right from the chat.',
];

const STEPS = [
  ['Review', "Swalook AI drafts a personalized offer using each client's CRM service history and preferred stylist."],
  ['Click', 'The client taps the 1-click booking link right inside WhatsApp, no app downloads or logins required.'],
  ['Confirm', 'The appointment syncs instantly to your Swalook salon calendar and sends an automated confirmation.'],
];

const FAQS = [
  ['Is Swalook compliant with the Official WhatsApp Business API?', 'Yes. Swalook uses the official WhatsApp Business API from Meta.'],
  ['How does 2-way reply handling work for my front desk?', 'When a client replies to any automated reminder or campaign, their message appears instantly in your Swalook Shared WhatsApp Inbox, where any receptionist can respond or confirm their slot.'],
  ["Can I customize the message templates with my salon's tone and offers?", 'Absolutely. You can start with our proven salon templates or customize the copy, discount percentages, and dynamic fields like client name and preferred stylist.'],
  ['How do I set up WhatsApp automation?', 'Our team helps you connect your WhatsApp Business number and switch on your first automations.'],
];

const RELATED = [
  ['/salon-crm-features', 'Salon CRM'],
  ['/customer-retention', 'Customer Retention'],
  ['/salon-marketing', 'Salon Marketing'],
  ['/salon-analytics-software', 'Analytics'],
];

/* {{Client name}} becomes a marked field, the way a template shows it. */
const withFields = (text) =>
  text.split(/{{(.*?)}}/).map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part));

export default function WhatsAppMarketingPage() {
  return (
    <>
      <Hero
        title={<>Automated <span className={aqua.whole}>2-Way</span> WhatsApp for Your Salon</>}
        sub="Official WhatsApp Business API"
        text="Turn your client visit history into automated, personalized 2-way WhatsApp conversations that confirm bookings, win back dormant clients, and drive predictable repeat revenue, without manual follow-ups."
        tools={['spray', 'mirror']}
      >
        <div className={aqua.chatHero}>
          <Chat
            wide
            name="Ananya"
            lines={[
              ['me', 'Hi Ananya! It has been 5 weeks since your Balayage. A toner refresh keeps the shade bright. Enjoy 15% off this week.'],
              ['', 'Oh nice, I was thinking about it! Do you have a slot on Saturday?'],
              ['me', 'Yes! Neha is free at 12 PM and 4 PM. Which one suits you?'],
              ['', 'Yes please, book me for 4 PM'],
              ['me', 'Done. Saturday, 4:00 PM with Neha.'],
            ]}
          />
          <Chat name="Meera" />
        </div>
      </Hero>

      <Section>
        <Rows
          title="Smart Lifecycle Automation Triggers"
          items={TRIGGERS}
          aside={
            <>
              <p className={aqua.asideText}>Swalook monitors every client&apos;s visit cadence and automatically sends the right message at the exact moment they are ready to rebook.</p>
              <div className={aqua.pool} data-rise="" data-tilt=""><Shot name="campaigns" alt="Campaigns and automation in Swalook" /></div>
            </>
          }
        />
      </Section>

      <Section tone="w2" after="white">
        <Head title="Ready-to-Send Salon Campaign Templates" text="Pre-approved WhatsApp Business templates crafted for Indian salons, automatically filled with client names, stylist preferences, and booking links." />
        <ul className={aqua.messages}>
          {TEMPLATES.map(([title, text]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{withFields(text)}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section after="w2">
        <Feat title="One Shared WhatsApp Inbox for Your Entire Front Desk" text="Stop juggling personal phones at reception. Every automated campaign reply flows into one unified, real-time salon inbox." points={INBOX}>
          <Shot name="whatsapp-chat" alt="The shared WhatsApp inbox in Swalook" />
        </Feat>
      </Section>

      <Section tone="deep" after="white">
        <Head title="From Automated Message to Confirmed Chair in 3 Steps" text="No back-and-forth phone tag. Your clients reply on WhatsApp and your front desk confirms the slot." />
        <Buoys steps={STEPS} />
        <div className={aqua.gapBig}><Pair big={['campaign-rows', 'Messages sent, read and replied to, and revenue for each campaign']} /></div>
      </Section>

      <Faq after="deep" items={FAQS} related={RELATED} />
      <Cta title="Ready to Turn WhatsApp Into Your Salon's #1 Revenue Channel?" text="Automate bookings, win back clients, and fill every chair with Swalook.">
        <Chat />
      </Cta>
    </>
  );
}
