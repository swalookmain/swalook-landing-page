import { BookingPhones } from '@/components/aqua/Screens';
import { Shot } from '@/components/aqua/parts';
import { Chat, DayPlan } from '@/components/aqua/scenes';
import { Columns, Cta, Faq, Feat, Head, Hero, Pair, Section } from '@/components/aqua/sections';
import aqua from '@/components/aqua/aqua.module.css';

const path = '/salon-appointment-scheduling-software';
const title = 'Salon Appointment Software | Booking & Scheduling | Swalook';
const description = 'Salon appointment software to manage bookings, schedules, staff availability and rescheduling, with every visit added to customer history in the CRM.';

export const metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, siteName: 'Swalook', type: 'website', locale: 'en_IN', images: ['/swalook-share.jpg'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/swalook-share.jpg'] },
};

const FEATURES = [
  ['Online Booking', '24/7 branded booking link for web, Instagram, and Google.'],
  ['Walk-In Tracking', 'Log walk-in guests and assign open chairs in seconds.'],
  ['Reminders', 'Automated WhatsApp reminders before every appointment.'],
  ['Confirm / Reschedule', 'Confirm a booking or move it to a new time in a few clicks.'],
  ['Busy Hours', 'See your busiest days and hours at a glance.'],
  ['Staff Calendar', 'Manage individual stylist shifts, breaks, and service durations.'],
];

const REMINDERS = [
  'Reminders before the visit: remind clients on WhatsApp about their upcoming booking.',
  'Easy rescheduling: clients reply if they need another time, and your team moves the booking in the calendar.',
  'Walk-ins and bookings together: seat walk-in guests in open slots without double-booking a stylist.',
];

const FAQS = [
  ['Can clients book a specific stylist online?', 'Yes. Your branded booking page lets clients choose their preferred stylist, view real-time chair availability, and book exact service durations.'],
  ['How do automated WhatsApp reminders work?', "Swalook prepares a WhatsApp reminder with the client's name, date and time, so your team can reduce avoidable no-shows."],
  ['Can we manage both walk-ins and pre-booked appointments together?', 'Absolutely. Walk-in guests are logged in seconds and color-coded on the same live floor calendar alongside pre-booked appointments so you never double-book a chair.'],
  ['Does the calendar sync with POS billing and CRM?', "Yes. When an appointment is completed, you can generate the GST invoice in one click, and the client's service history and loyalty points are automatically updated in your CRM."],
];

const RELATED = [
  ['/salon-crm-features', 'Salon CRM'],
  ['/salon-staff-attendance-software', 'Staff Management'],
  ['/salon-invoice-software', 'Billing & POS'],
  ['/whatsapp-marketing', 'WhatsApp Marketing'],
];

export default function AppointmentsPage() {
  return (
    <>
      <Hero
        title="Fill Every Chair. Cut No-Shows."
        text="Manage stylist calendars, walk-in guests, and automated WhatsApp confirmations from one unified floor view, built for busy Indian salons."
        tools={['scissors', 'mirror']}
      >
        <BookingPhones behind="phone-appointments" behindAlt="Appointments in Swalook on a phone" />
      </Hero>

      <Section>
        <Head title="Built for Busy Salon Floors" text="Every tool your front desk and stylists need to keep chairs full and clients happy." />
        <Columns items={FEATURES} />
      </Section>

      <Section tone="deep" after="white">
        <Head title="Your whole day on one screen" text="View every appointment, walk-in, and stylist schedule together in real time." />
        <Pair big={['appointments', 'The appointment calendar in Swalook']} side={['agenda', "Today's agenda in Swalook"]} />
      </Section>

      <Section after="deep">
        <Feat title="Cut No-Shows With Smart WhatsApp Confirmations" text="Stop chasing clients on the phone. Send clear WhatsApp reminders so guests remember their slot and tell you early if plans change." points={REMINDERS}>
          <Shot name="chairs" alt="Each chair, who is in it and who is next, in Swalook" className={aqua.fullShot} />
          <div className={aqua.under}>
            <Chat
              wide
              name="Your Salon"
              lines={[
                ['', 'Hi there! Reminder for your Keratin & Spa tomorrow at 4:00 PM with your stylist. Reply here if you need to reschedule.'],
                ['me', 'Can we make it 5:00 PM?'],
                ['', 'Done. 5:00 PM it is.'],
              ]}
            />
          </div>
        </Feat>
      </Section>

      <Faq text="Everything you need to know about Swalook's appointment scheduling." items={FAQS} related={RELATED} />
      <Cta title="Ready to Fill Every Chair?" text="Use Swalook to streamline daily operations, cut no-shows, and grow repeat revenue.">
        <DayPlan />
      </Cta>
    </>
  );
}
