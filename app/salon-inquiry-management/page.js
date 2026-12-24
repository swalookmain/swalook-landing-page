import { Pic, Shot, Strip } from '@/components/aqua/parts';
import { Chat } from '@/components/aqua/scenes';
import { Buoys, Columns, Cta, Faq, Feat, Head, Hero, Pair, Section } from '@/components/aqua/sections';
import aqua from '@/components/aqua/aqua.module.css';

const path = '/salon-inquiry-management';
const title = 'Salon Inquiry Management Software | Salon Lead Management';
const description = 'Salon inquiry management software to track enquiries from first conversation to appointment. Set follow-ups and see which leads became customers.';

export const metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, siteName: 'Swalook', type: 'website', locale: 'en_IN', images: ['/swalook-share.jpg'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/swalook-share.jpg'] },
};

const FEATURES = [
  ['Capture from Calls', 'Calls and walk-ins can be added as an inquiry by your front desk so you never forget to follow up with a prospect.'],
  ['WhatsApp Inquiries', 'Save WhatsApp inquiries as leads with the service the client asked about.'],
  ['Google & Meta Ads', 'Keep leads from your Google, Instagram and Facebook ads in the same list as every other inquiry.'],
  ['Follow-Up Reminders', 'Set follow-up reminders so no bridal or treatment inquiry goes cold.'],
  ['Lead Status Stages', 'Visual pipeline stages from New Inquiry to Contacted, Follow-Up, and Booked give managers instant clarity.'],
  ['Convert to Appointment', 'One-click conversion from any lead card directly into your salon appointment calendar with stylist assignment.'],
];

const STEPS = [
  ['Capture Every Lead', 'Add inquiries from WhatsApp, ads, calls and walk-ins to one list.'],
  ['Assign & Stage', 'Organize leads into clear pipeline stages with source tags.'],
  ['Follow Up on Time', 'Set reminders and message the client on WhatsApp.'],
  ['Convert to Appointment', 'Book the client into an open stylist slot in one click.'],
];

const FAQS = [
  ['How does Swalook capture inquiries from WhatsApp, Google, and Meta ads?', "Every inquiry is kept in one list with the client's name, phone number and the service they want. Your team can add inquiries from calls, walk-ins, WhatsApp and ads, and note where each one came from."],
  ['Can my front-desk team set follow-up reminders for warm leads?', 'Yes. Receptionists can schedule follow-up reminders on any lead card, such as calling back a bridal inquiry in 2 days, and Swalook will alert the assigned staff member on their dashboard so no opportunity slips through the cracks.'],
  ['How do I convert a lead into a confirmed salon appointment?', 'Once a client is ready to visit, click "Convert to Appointment" on their lead card. Swalook pre-fills their contact details and service interest into your appointment calendar, allowing you to pick an open stylist slot and send an instant WhatsApp confirmation.'],
  ['Can I track which marketing source brings the most bookings?', 'Yes. Every lead is automatically tagged with its acquisition source (Meta Ads, Google Search, WhatsApp, or Call). Your dashboard shows conversion rates and total revenue generated per channel so you can invest your marketing budget wisely.'],
];

const RELATED = [
  ['/salon-crm-features', 'Salon CRM'],
  ['/customer-acquisition', 'Customer Acquisition'],
  ['/salon-appointment-scheduling-software', 'Appointments'],
  ['/whatsapp-marketing', 'WhatsApp Marketing'],
];

export default function InquiryManagementPage() {
  return (
    <>
      <Hero
        title="Never Lose a Lead Again"
        sub="All Leads in One List. 1-Click Calendar Booking."
        text="Capture every salon inquiry from calls, WhatsApp, Google, and Meta ads into one unified pipeline, so your front desk can follow up faster and convert more leads into booked appointments."
        tools={['brush', 'comb']}
      >
        <Shot name="inquiries" alt="Salon inquiries in Swalook" first />
        <div className={aqua.over}>
          <Chat name="Ira" lines={[['', 'Hi, I saw your reel. How much is bridal makeup?'], ['me', 'Hi Ira! Would you like a trial this week?'], ['', 'Yes, Saturday please.']]} />
        </div>
      </Hero>

      <Section>
        <Head title="Everything You Need to Capture & Convert Salon Leads" text="Stop juggling sticky notes, missed calls, and scattered WhatsApp chats. Centralize every inquiry in one calm, actionable workspace." />
        <Columns items={FEATURES} />
      </Section>

      <Section tone="deep" after="white">
        <Head title="No inquiry gets forgotten" text="Keep every prospect, service interest, and follow-up status organized in one clear view for your front desk." />
        <Strip name="inquiry-stages" alt="All leads, New, Contacted, Converted and Lost inquiries in Swalook" />
        <div className={aqua.gapTop}><Pair big={['inquiry-rows', 'Each lead with the service they asked for and its status']} /></div>
      </Section>

      <Section tone="w2" after="deep">
        <Head title="From First Inquiry to Confirmed Chair in 4 Steps" text="A repeatable workflow built for busy Indian salon reception desks." />
        <Buoys steps={STEPS} />
      </Section>

      <Section after="w2">
        <Feat title="Source Tracking" text="See exactly which channels—WhatsApp, Meta Ads, Google Search, or walk-ins—bring the highest-value clients and highest booking conversion rates." link={['/salon-analytics-software', 'Explore Analytics']}>
          <Shot name="ads" alt="Results of Meta Ads in Swalook" />
        </Feat>
      </Section>

      <Faq text="Everything you need to know about managing salon inquiries with Swalook." items={FAQS} related={RELATED} />
      <Cta title="Ready to Convert More Salon Inquiries?" text="See how Swalook turns calls, WhatsApp chats, and ad leads into confirmed salon appointments.">
        <div><Pic name="booking-request" alt="A booking request with Approve, Edit and Decline" className={aqua.afloatPic} /></div>
      </Cta>
    </>
  );
}
