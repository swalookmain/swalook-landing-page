import DemoForm from '@/components/DemoForm';
import FormHero from '@/components/FormHero';
import { Shot } from '@/components/aqua/parts';
import { Buoys, Faq, Head, Section } from '@/components/aqua/sections';
import aqua from '@/components/aqua/aqua.module.css';

const path = '/book-demo';
const title = 'Book a Live Demo of Swalook | Salon CRM, POS and WhatsApp';
const description = 'See Swalook work for your salon. Book a live walkthrough of billing, appointments, salon CRM and WhatsApp follow-ups, tailored to how your salon runs.';

export const metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, siteName: 'Swalook', type: 'website', locale: 'en_IN', images: ['/swalook-share.jpg'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/swalook-share.jpg'] },
};

const POINTS = ['Get more customers', 'Bring customers back', 'Know which customers matter', 'Run daily work'];

const STEPS = [
  ['Understand Your Salon', 'We review your current billing, appointment flow, and client retention goals.'],
  ['Live Platform Walkthrough', 'See how Swalook handles GST POS, staff commissions, inventory, and automated WhatsApp follow-ups.'],
  ['Custom Rollout Plan', 'Get transparent pricing and an onboarding schedule tailored for your team.'],
];

const FAQS = [
  ['What will be covered in the Swalook demo?', "Our live walkthroughs are tailored to your salon's workflow. We cover customer acquisition, retention campaigns, daily billing and appointments, and multi-branch management."],
  ['Can my salon manager or front-desk team join the call?', 'Yes, absolutely. We encourage your salon manager or front-desk lead to join so they can see how GST billing, appointment check-ins, and client profile lookups work in real time.'],
  ['Is Swalook suitable for multi-branch salons?', 'Yes. Swalook supports both single-branch salons and multi-branch chains with centralized reporting, staff permissions, and branch-level analytics.'],
  ['Do you help migrate our existing customer data and service menu?', 'Yes. Our onboarding team helps migrate your client database, service menu, pricing, and active packages from spreadsheets or your previous software.'],
];

export default function BookDemoPage() {
  return (
    <>
      <FormHero
        title="See Swalook Work for Your Salon"
        text="Discover how salon owners turn everyday billing and appointments into repeat revenue with POS, CRM, and automated WhatsApp retention."
        tools={['scissors', 'mirror']}
        form={
          <DemoForm
            page={path}
            title="Schedule Your Live Demo"
            text="Fill in your salon details to schedule a personalized walkthrough."
          />
        }
      >
        <ul className={aqua.points}>{POINTS.map((x) => <li key={x}>{x}</li>)}</ul>
      </FormHero>

      <Section>
        <Head title="See your salon on one screen" text="Manage appointments, chairs, billing, and customer retention from a single unified dashboard." />
        <div className={aqua.pool} data-rise="" data-tilt="">
          <Shot name="dashboard-full" alt="Owner Dashboard in Swalook, with today's revenue, chairs and agenda" />
        </div>
      </Section>

      <Section tone="deep" after="white">
        <Head title="What to Expect in Your Demo" text="A structured session built around your salon's daily operations and growth goals." />
        <Buoys steps={STEPS} />
      </Section>

      <Faq after="deep" text="Everything you need to know before your live walkthrough." items={FAQS} />
    </>
  );
}
