import FormHero from '@/components/FormHero';
import { Shot } from '@/components/aqua/parts';
import { Buoys, Faq, Head, Section } from '@/components/aqua/sections';
import aqua from '@/components/aqua/aqua.module.css';
import styles from '@/components/FormSection.module.css';
import TrialForm from './TrialForm';

const INCLUDED = [
  'Full access to GST Billing & POS',
  'Salon CRM & Appointment Scheduling',
  'Automated WhatsApp Reminders & Win-Backs',
  'Multi-branch & Staff Commission Tracking',
  'Dedicated Onboarding Support',
];

const STEPS = [
  ['Create Your Account', 'Set up your salon workspace with no payment required.'],
  ['Import Menu & Clients', 'Upload your service menu, staff list, and existing client data effortlessly.'],
  ['Launch & Grow', 'Start billing, booking appointments, and automating WhatsApp retention.'],
];

const FACTS = ['Built for Modern Salons', 'Official WhatsApp Business API', 'GST-Ready Invoicing'];

const FAQS = [
  ['How does the free trial work?', 'Your Swalook free trial gives you unrestricted access to GST Billing, Salon CRM, Appointment Scheduling, and WhatsApp Automation.'],
  ['Do I need to pay to start?', 'No payment is required during the free trial.'],
  ['Can I migrate my existing salon data during the trial?', 'Yes. Our onboarding team will help you bring in your customer list, service menu and staff details.'],
  ['What happens when my trial ends?', 'You can cancel any time before the trial ends. If you do not cancel, your account moves to a paid subscription.'],
];

export default function FreeTrialPage() {
  return (
    <>
      <FormHero
        title="Start Your Free Trial"
        text="Explore the platform with a free trial and see how Swalook fits your salon workflow."
        tools={['polish', 'comb']}
        form={<TrialForm />}
      >
        <h2 className={styles.included}>What&apos;s Included</h2>
        <ul className={aqua.points}>{INCLUDED.map((x) => <li key={x}>{x}</li>)}</ul>
      </FormHero>

      <Section>
        <Head title="Go Live in 3 Simple Steps" />
        <Buoys steps={STEPS} />
      </Section>

      <Section tone="deep" after="white">
        <ul className={styles.facts}>{FACTS.map((x) => <li key={x}>{x}</li>)}</ul>
        <Shot name="dashboard-full" alt="Owner Dashboard in Swalook, with today's revenue, chairs and agenda" />
      </Section>

      <Faq after="deep" items={FAQS} />
    </>
  );
}
