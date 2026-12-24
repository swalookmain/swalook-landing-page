import DemoForm from '@/components/DemoForm';
import PageHero from '@/components/PageHero';
import { Faq } from '@/components/aqua/sections';
import aqua from '@/components/aqua/aqua.module.css';
import formStyles from '@/components/FormSection.module.css';
import ContactCards from './ContactCards';

const FAQS = [
  ['Who is Swalook for?', 'Salons that want to grow: independent salons, growing salons, and multi-branch salons.'],
  ['Do I need to be good with technology?', 'No. Swalook finds customers and opportunities that need attention; you review, then click and confirm.'],
  ['Is Swalook only billing or booking software?', 'No. It is built around your CRM, so every bill and visit also helps you understand customers and bring them back.'],
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="See Swalook"
        highlight="in Action"
        description="Tell us about your salon and we'll show you how Swalook can help you manage your customers, simplify daily work and grow your business."
      />

      <section className={formStyles.formSection}>
        <div className={formStyles.formGrid}>
          <div className={formStyles.formInfo}>
            <h2>Tell Us About Your Salon</h2>
            <p>Fill in a few details. Our team will get in touch to set up your demo.</p>
            <ul className={aqua.points}>
              <li>Get more customers: see how Google and Meta work with your CRM.</li>
              <li>Bring customers back: follow up on WhatsApp with customers who are due, at risk or dormant.</li>
              <li>Know which customers matter: see visits, services and spending for each customer.</li>
              <li>Run daily work: appointments, billing, staff and inventory in one place.</li>
            </ul>
          </div>
          <DemoForm page="/contact" />
        </div>
      </section>

      <ContactCards />
      <Faq items={FAQS} text="Quick answers before you reach out." />
    </>
  );
}
