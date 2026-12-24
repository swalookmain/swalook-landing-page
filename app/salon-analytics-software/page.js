import { Pic, Shot, Strip } from '@/components/aqua/parts';
import { Crops, Cta, Faq, Head, Hero, Pair, Section } from '@/components/aqua/sections';
import aqua from '@/components/aqua/aqua.module.css';

const path = '/salon-analytics-software';
const title = 'Salon Analytics Software | Salon Business Analytics | Swalook';
const description = 'Salon analytics software to see customers, revenue, services, staff and marketing performance in one place, for one salon or every branch.';

export const metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, siteName: 'Swalook', type: 'website', locale: 'en_IN', images: ['/swalook-share.jpg'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/swalook-share.jpg'] },
};

const MODULES = [
  { title: 'Revenue Analytics', text: 'Track daily, weekly, and monthly sales across services, retail products, and memberships with instant GST-ready breakdowns.', shot: 'monthly-target', alt: 'Monthly target and sales in Swalook' },
  { title: 'Customer Behavior', text: 'Spot visit frequency, average ticket size, and retention cohorts to identify your highest-LTV clients and churn risks early.', shot: 'new-returning', alt: 'New and returning customers in Swalook' },
  { title: 'Service History Insights', text: 'Identify top-performing treatments, repeat booking rates, and natural upsell pairs to optimize your salon service menu.', shot: 'service-sales', alt: 'Sales of one service in Swalook' },
  { title: 'Inventory and Expense Insights', text: 'Monitor backbar consumption, supplier costs, and overhead ratios so product wastage never eats into your treatment margins.', shot: 'top-expenses', alt: 'Top salon expenses in Swalook', span: 3 },
  { title: 'Staff Performance', text: 'Compare stylist revenue, client rebooking rates, and chair utilization side-by-side to reward top performers fairly.', shot: 'top-services', alt: 'Top services and staff performance in Swalook', span: 3 },
];

const INSIGHTS = [
  ['At-Risk Revenue Alert', 'Repeat Clients Overdue for Hair Color', "These clients usually visit on a regular cycle but haven't booked recently. Sending a targeted WhatsApp reminder helps bring them back promptly.", 'Automated Win-Back'],
  ['High-Margin Service Opportunity', 'Bundle Keratin Treatment with Home-Care Serum', 'Clients who purchase post-treatment serum spend more per visit and return faster for their next smoothing session.', 'Front-Desk Upsell Prompt'],
  ['Peak Hour Utilization', 'Mid-Week Chair Utilization Opportunity', 'While weekends run near full capacity, mid-week mornings often have open chairs. A targeted off-peak offer can fill those quiet slots.', 'Off-Peak Flash Offer'],
  ['Smart Reorder Prediction', 'Color Developer Running Low', 'Based on upcoming weekend color appointments, current stock will deplete soon. Reorder ahead of time to avoid service delays.', '1-Click PO to Supplier'],
];

const FAQS = [
  ['How does Swalook generate AI insights without extra manual data entry?', 'Swalook automatically pulls data from your daily POS billing, appointment calendar, WhatsApp bookings, and inventory consumption. There is zero extra spreadsheet work: your analytics update in real time with every bill closed.'],
  ['Can I view consolidated analytics across multiple salon branches?', 'Yes. Multi-branch owners can switch between individual studio dashboards or view a unified chain-wide P&L, staff leaderboard, and client retention report from a single login.'],
  ["How secure is my salon's financial and customer data?", "Your salon's financial and customer data is protected with enterprise-grade cloud security. Role-based access controls ensure receptionists and stylists only see what they need, while sensitive profit and client phone numbers stay protected."],
  ['Can I export reports for my CA or accountant?', 'Absolutely. Every revenue, GST, commission, and expense report can be exported to Excel, CSV, or PDF in one click, making monthly tax filing and audits effortless.'],
];

const RELATED = [
  ['/salon-crm-features', 'Salon CRM'],
  ['/customer-retention', 'Customer Retention'],
  ['/customer-acquisition', 'Customer Acquisition'],
  ['/multi-branch-salon-software', 'Multi-Branch'],
  ['/salon-dashboard-software', 'Dashboard'],
];

export default function AnalyticsPage() {
  return (
    <>
      <Hero
        wide
        title="Don't Just Collect Business Data. Turn Data Into Intelligence."
        text="Transform daily salon billing, appointments, and client visits into real-time revenue, retention, and profitability intelligence, built specifically for modern Indian salons."
        tools={['mirror', 'comb']}
      >
        <Shot name="analytics" alt="Salon analytics in Swalook" first />
      </Hero>

      <Section>
        <Head title="Everything You Need to Understand Your Salon" text="Six core intelligence modules that connect your front desk, stylists, inventory, and finances into one clear view." />
        <Crops items={MODULES} />
      </Section>

      <Section tone="deep" after="white">
        <Head title="Profitability View" text="Get a real-time net margin P&L combining POS revenue with fixed expenses, product costs, and staff commissions." />
        <Strip name="profit-flow" alt="Net profit and where the period's money went, in Swalook" />
      </Section>

      <Section tone="w2" after="deep">
        <Head title="Actionable AI Insights, Delivered Daily" text="Swalook AI continuously scans your salon data to surface high-impact opportunities and next-best actions." />
        <ul className={aqua.insights}>
          {INSIGHTS.map(([kind, title, text, next]) => (
            <li key={title}>
              <p className={aqua.kind}>{kind}</p>
              <h3>{title}</h3>
              <p>{text}</p>
              <p><b>Recommended: {next}</b></p>
            </li>
          ))}
        </ul>
      </Section>

      <Section after="w2">
        <Head title="Turn data into intelligence" text="See top-performing services, staff leaderboards, payment breakdowns, busiest hours, and returning client trends in one clear view." />
        <Pair big={['analytics-more', 'Top services, staff, payment methods and busiest hours in Swalook']} />
      </Section>

      <Faq text="Everything you need to know about Swalook Analytics & AI Insights." items={FAQS} related={RELATED} />
      <Cta title="Ready to Turn Salon Data Into Profitable Decisions?" text="Built for growth-focused Indian salons using Swalook Intelligence to boost repeat visits, optimize staff utilization, and maximize net margins.">
        <div><Pic name="busy-hours" alt="Busiest hours in Swalook" className={aqua.afloatPic} /></div>
      </Cta>
    </>
  );
}
