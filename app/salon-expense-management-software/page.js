import { Pic, Shot, Strip } from '@/components/aqua/parts';
import { Buoys, Columns, Cta, Faq, Head, Hero, Pair, Section } from '@/components/aqua/sections';
import aqua from '@/components/aqua/aqua.module.css';

const path = '/salon-expense-management-software';
const title = 'Salon Expense Management Software | Swalook';
const description = 'Salon expense management software to log expenses, manage purchases from vendors, track payments and see where your salon\'s money goes each month.';

export const metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, siteName: 'Swalook', type: 'website', locale: 'en_IN', images: ['/swalook-share.jpg'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/swalook-share.jpg'] },
};

const FEATURES = [
  ['Expense Categories', 'Organize rent, utilities, salaries, backbar, marketing, and maintenance.'],
  ['Vendor Purchases', 'Log supplier invoices, track purchase orders, and manage distributor dues.'],
  ['Paid or On Credit', 'Mark an expense as paid now, or on credit to pay the vendor later.'],
  ['Profit and Margin View', 'Real-time P&L comparing POS billing revenue against total salon costs.'],
  ['Per-Branch Costs', 'Compare overhead and expense-to-revenue ratios across every salon outlet.'],
  ['Spending by Category', 'See which categories take the most money: rent, supplies, utilities, marketing and more.'],
];

const STEPS = [
  ['Log Expenses & Bills', 'Record daily spends and vendor bills in seconds.'],
  ['Mark How It Was Paid', 'Choose the payment mode, or mark it on credit.'],
  ['Categorize by Branch', 'Assign costs to specific outlets and categories for accurate cost tracking.'],
  ['View Net Profit & Margins', 'See real-time salon profitability alongside your daily POS sales.'],
];

const FAQS = [
  ['Can I track both small daily expenses and large vendor purchases?', 'Yes. Swalook lets your front-desk team log small daily spends, like tea, cleaning supplies, or courier fees, right alongside large distributor invoices for backbar and retail stock, keeping all salon outflows in one place.'],
  ['How does Swalook calculate net profit and margins?', 'Swalook automatically pulls your daily service and retail billing revenue from the POS and subtracts logged expenses, vendor purchases, and recurring overheads to display your real-time net profit and margin percentage.'],
];

const RELATED = [
  ['/salon-inventory-management-software', 'Inventory'],
  ['/salon-invoice-software', 'Billing & POS'],
  ['/salon-analytics-software', 'Analytics'],
  ['/salon-management-software', 'Salon Management Software'],
];

export default function ExpensePage() {
  return (
    <>
      <Hero
        title="Track Every Rupee That Leaves Your Salon"
        text="Stop guessing where your salon profits go. Track daily expenses, vendor purchases, monthly bills, and real-time net profit margins in one unified dashboard built for Indian salons."
        tools={['razor', 'polish']}
      >
        <Shot name="top-expenses" alt="Top salon expenses by category in Swalook" first />
        <div className={aqua.over}><Pic name="money-went" alt="Where the money went, in Swalook" eager /></div>
      </Hero>

      <Section>
        <Head title="Everything You Need to Control Salon Costs" text="Built for salon owners and managers to eliminate leakage, track vendor dues, and protect margins." />
        <Columns items={FEATURES} />
      </Section>

      <Section tone="w2" after="white">
        <Head title="From Receipt to Profit Clarity in 4 Steps" text="A simple, audit-ready workflow designed for busy salon teams." />
        <Buoys steps={STEPS} />
      </Section>

      <Section tone="deep" after="w2">
        <Head title="See where the money goes" text="Every rupee categorized, every vendor bill tracked, and every branch accounted for in one clean view." />
        <Pair big={['expenses', 'Expenses in Swalook']} />
        <Strip name="profit-flow" alt="From revenue to net profit, in Swalook" className={aqua.gapTop} />
      </Section>

      <Faq after="deep" text="Everything you need to know about managing salon expenses with Swalook." items={FAQS} related={RELATED} />
      <Cta title="Ready to Control Your Salon's Costs?" text="Track every rupee, stop expense leakage and see where your salon's money goes.">
        <div><Pic name="pay-methods" alt="Payment methods in Swalook" className={aqua.afloatPic} /></div>
      </Cta>
    </>
  );
}
