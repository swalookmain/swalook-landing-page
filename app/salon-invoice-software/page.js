import { StepScreens } from '@/components/aqua/Screens';
import { Shot } from '@/components/aqua/parts';
import { Receipt } from '@/components/aqua/scenes';
import { Crops, Cta, Faq, Head, Hero, Section } from '@/components/aqua/sections';
import aqua from '@/components/aqua/aqua.module.css';

const path = '/salon-invoice-software';
const title = 'Salon Billing Software & POS | Swalook';
const description = 'Salon billing software and POS to create bills, take payments and track sales. Connected to your CRM to see exactly what each customer buys.';

export const metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, siteName: 'Swalook', type: 'website', locale: 'en_IN', images: ['/swalook-share.jpg'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/swalook-share.jpg'] },
};

const FEATURES = [
  { title: 'GST Invoices', text: 'Auto-calculate CGST/SGST and generate compliant tax invoices in one click.', shot: 'invoice-totals', alt: 'Grand total, subtotal, GST and discount of an invoice', span: 4 },
  { title: 'Split Payments', text: 'Accept UPI, cards, cash, and wallet credits together on a single bill.', shot: 'pay-methods', alt: 'UPI, card and cash totals in Swalook' },
  { title: 'Packages & Memberships Redemption', text: 'Automatically deducts service credits and membership balances at checkout.', shot: 'offer-membership', alt: 'A membership offered on a bill' },
  { title: 'Discounts & Coupons', text: 'Apply percentage offers, festive promo codes, or staff-approved discounts.', shot: 'coupons', alt: 'Coupons in Swalook' },
  { title: 'WhatsApp Invoice Sharing', text: "Send branded digital bills and payment receipts directly to clients' WhatsApp.", shot: 'whatsapp-chat', alt: 'WhatsApp inbox in Swalook' },
];

const STEPS = [
  ['Select Services & Staff', 'Pull completed appointments or add walk-in services and retail products.'],
  ['Apply Packages or Offers', 'Auto-apply active memberships, loyalty points, or promo codes.'],
  ['Collect Split Payment', 'Settle via UPI, card, cash, or partial wallet balance.'],
  ['Send WhatsApp Receipt', "Instant GST invoice delivered to the client's phone."],
];

const SCREENS = [
  ['bill-2', 'Services and staff on a Swalook bill'],
  ['bill-3', 'Memberships and coupons on a Swalook bill'],
  ['bill-4', 'Payment summary of a Swalook bill'],
  ['invoices', 'Paid invoices in Swalook'],
];

const FAQS = [
  ['Does Swalook support GST-compliant invoicing for Indian salons?', "Yes. Swalook automatically calculates CGST and SGST based on your configured service and retail tax slabs, prints your salon's GSTIN on every bill, and generates monthly GST-ready sales reports."],
  ['Can clients pay using multiple payment modes on a single bill?', 'Absolutely. With split payments, your front desk can accept part of the bill via UPI, part via credit/debit card, and the rest in cash or salon wallet balance, all recorded cleanly on one invoice.'],
  ['How do membership and package redemptions work at checkout?', 'When you select a client at checkout, Swalook automatically displays their active memberships, prepaid packages, and loyalty points. You can redeem eligible service credits in one click without manual tracking.'],
  ['How does daily cash reconciliation work at closing time?', "At the end of the day, Swalook's Daily Cash Report gives you a mode-wise breakdown of total UPI, card, cash, and wallet collections, helping your manager reconcile the cash drawer in minutes."],
];

const RELATED = [
  ['/salon-crm-features', 'Salon CRM'],
  ['/salon-appointment-scheduling-software', 'Appointments'],
  ['/salon-inventory-management-software', 'Inventory'],
  ['/salon-analytics-software', 'Analytics'],
];

export default function BillingPage() {
  return (
    <>
      <Hero
        title="Fast, Accurate Billing for Every Visit"
        text="Generate GST-compliant invoices in seconds, accept split UPI and card payments, auto-redeem packages or memberships, and send instant WhatsApp receipts, built for busy Indian salons."
        tools={['brush', 'spray']}
      >
        <Shot name="invoices" alt="Invoices in Swalook" first />
        <div className={aqua.over}><Receipt /></div>
      </Hero>

      <Section>
        <StepScreens steps={STEPS} screens={SCREENS}>
          <h2>Bill in four steps.</h2>
          <p className={aqua.gapSmall}>A streamlined checkout workflow designed to keep your reception desk moving during peak weekend hours.</p>
        </StepScreens>
      </Section>

      <Section tone="w1" after="white">
        <Head title="Everything You Need at the Checkout Desk" text="Eliminate manual calculators, billing errors, and end-of-day register mismatches with a POS built for modern Indian salons." />
        <Crops items={FEATURES} />
        <p className={aqua.footnote}><b>Daily Cash Report.</b> End-of-day drawer reconciliation with mode-wise UPI, card, and cash totals.</p>
      </Section>

      <Faq after="w1" text="Common questions about Swalook's salon billing, GST invoicing, and POS workflows." items={FAQS} related={RELATED} />
      <Cta title="Ready to Speed Up Your Salon Checkout?" text="See how Swalook's POS, GST billing, and WhatsApp receipts help Indian salons close bills faster and delight every client." tool="razor" />
    </>
  );
}
