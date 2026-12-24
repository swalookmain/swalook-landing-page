import { Tank } from '@/components/aqua/Screens';
import { Pic } from '@/components/aqua/parts';
import RipplePhoto from '@/components/reactbits/RipplePhoto';
import { Buoys, Columns, Cta, Head, Hero, Section, Statement } from '@/components/aqua/sections';
import aqua from '@/components/aqua/aqua.module.css';

const PAGE_TITLE = 'About Swalook | The CRM Built to Grow Your Salon';
const PAGE_DESCRIPTION =
  'Swalook is salon CRM and management software built for salon owners who want more customers, more repeat visits and a clear view of customer value.';

export const metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: '/about' },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: '/about',
    siteName: 'Swalook',
    type: 'website',
    locale: 'en_IN',
    images: ['/swalook-share.jpg'],
  },
  twitter: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
};

const WORK = [
  ['Customers', 'customers'],
  ['Staff', 'attendance'],
  ['Appointments', 'appointments'],
  ['Billing', 'invoices'],
  ['Inventory', 'inventory'],
];

const IDEAS = [
  ['Run Your Salon From One Place', 'Keep daily appointments, billing, staff, and inventory together in one simple system.'],
  ['Know Which Customers Matter', 'See who visits regularly, what they spend, and which clients need attention.'],
  ['Bring Customers Back', 'Follow up with past visitors at the right time so chairs stay booked.'],
  ['Get More Customers', 'Turn inquiries and walk-ins into repeat salon clients without manual chasing.'],
];

const STEPS = [
  ['Swalook finds what needs attention.', 'Quietly spots overdue clients, open slots, and follow-up opportunities.'],
  ['You review.', 'See the clear picture in seconds without digging through spreadsheets.'],
  ['You confirm.', 'Approve the next step and let Swalook handle the rest.'],
];

const SALONS = [
  ['salon-independent', 'A small independent salon', 'Independent salons', 'For owner-operators who want calm daily operations and steady repeat bookings.'],
  ['salon-branches', 'A busy salon floor with several chairs', 'Growing salons', 'For expanding teams that need clear customer insights, staff tracking, and retention.'],
  ['salon-franchise', 'A large, branded salon', 'Multi-branch salons', 'For salon groups managing multiple locations with unified customer data.'],
];

export default function AboutPage() {
  return (
    <>
      <Hero
        title="We Built Swalook for Salon Owners Who Want to Grow"
        text="The CRM built to grow your salon. Get more customers. Understand their value. Bring them back."
        tools={['mirror', 'brush']}
        second={null}
        terms={false}
      >
        <div className={aqua.photoHero}>
          <RipplePhoto name="salon-independent" alt="Inside a small salon" first hint className={aqua.heroPhoto} />
          <Pic name="status-active" alt="Active customers count in Swalook" eager />
        </div>
      </Hero>

      <Section>
        <Head title="Salon owners already have enough to manage." />
        <Tank items={WORK} tools={['comb', 'polish']} />
        <div className={aqua.gapBig}>
          <Statement lead="And then there is the question every owner keeps asking: how do I get more customers and get them to come back?">
            <p>
              That&rsquo;s why we built Swalook around the customer. Every appointment, bill and visit adds information.
              Swalook brings that information together and helps you use it.
            </p>
            <p><b>Manage your salon. Understand your customers. Grow your business.</b></p>
          </Statement>
        </div>
      </Section>

      <Section tone="w1" after="white">
        <Head title="Everything Starts With Your CRM" text="Your everyday salon activity creates useful customer information." />
        <Columns two items={IDEAS} />
      </Section>

      <Section tone="deep" after="w1">
        <Head title="You don't need more numbers. You need answers." />
        <Buoys steps={STEPS} />
      </Section>

      <Section after="deep">
        <Head title="Who Swalook is for" />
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

      <Section tone="bg" after="white">
        <div className={aqua.halves}>
          <div>
            <h3>Made for salon owners and teams</h3>
            <p>Built around real salon workflows so receptionists, stylists, and owners can use it effortlessly every day.</p>
          </div>
          <div>
            <h3>Customer data at the centre</h3>
            <p>Every appointment, bill, and follow-up connects back to the customer profile so nothing gets lost.</p>
          </div>
        </div>
      </Section>
      <Cta title="Ready to see how Swalook helps your salon grow?" tool="scissors" />
    </>
  );
}
