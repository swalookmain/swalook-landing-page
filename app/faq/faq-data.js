/**
 * Central FAQ content for /faq and /frequently-asked-questions (GEO/AEO-friendly plain strings).
 * Optional [[label|/path]] markers become internal links in the UI;
 * JSON-LD uses stripFaqLinks() so schema stays plain text.
 */

/** /faq: three groups, in page order. */
export const faqGroups = [
  {
    id: 'operations',
    label: 'Daily operations',
    items: [
      { id: 'what-is-swalook', q: 'What is Swalook?', a: 'Swalook is [[salon CRM|/salon-crm-features]] and salon management software that helps you run daily operations, understand your customers, and take action to get more customers and bring them back.' },
      { id: 'what-can-manage', q: 'What can Swalook help my salon manage?', a: 'Appointments, billing, customers, staff, inventory, enquiries, loyalty, WhatsApp follow-ups, marketing, and analytics, connected to your CRM.' },
      { id: 'crm-customer-profile', q: 'What does the salon CRM show about each customer?', a: 'Last visit, total visits, services, total spend, average spend, appointment history, and customer status.' },
      { id: 'appointments-no-shows', q: 'Does Swalook help with appointments and no-shows?', a: 'Yes. Manage bookings, schedules, and visits from one place. Automated WhatsApp reminders and confirmations keep customers informed. Learn more about [[appointment scheduling|/salon-appointment-scheduling-software]].' },
      { id: 'daily-billing', q: 'How does Swalook handle daily billing and multiple payment methods?', a: 'Swalook generates [[GST-compliant invoices|/salon-invoice-software]] and supports multiple payment methods including UPI, cards, cash, and wallet or membership redemptions.' },
      { id: 'attendance-commissions', q: 'Can Swalook track staff attendance and calculate stylist commissions?', a: 'Yes. You can track daily [[staff attendance|/salon-staff-attendance-software]] and shifts, and automatically calculate stylist commissions on services and retail sales.' },
      { id: 'stock-alerts', q: 'Does inventory send alerts before products run out of stock?', a: 'Yes. Swalook tracks backbar and retail [[stock levels|/salon-inventory-management-software]] and sends low-stock alerts before products run out.' },
      { id: 'branch-performance', q: 'How do multi-branch owners monitor performance?', a: '[[Multi-branch owners|/multi-branch-salon-software]] can view consolidated performance, compare outlets side-by-side, and track revenue and repeat visits from one dashboard.' },
    ],
  },
  {
    id: 'growth',
    label: 'Customers and growth',
    items: [
      { id: 'bring-customers-back', q: 'How does Swalook help me bring customers back?', a: 'Swalook surfaces customers who are due, at risk, or inactive so you can follow up on WhatsApp at the right time instead of guessing who needs attention. See [[customer retention|/customer-retention]].' },
      { id: 'whatsapp-followups', q: 'How do WhatsApp follow-ups work?', a: 'Swalook finds customers who need a follow-up, prepares the message, and you review and confirm before send. Explore [[WhatsApp marketing|/whatsapp-marketing]].' },
      { id: 'get-new-customers', q: 'Can Swalook help me get new customers?', a: 'Yes. Swalook connects with Google and Meta ads and helps you turn happy clients into referrals through memberships and coupons. Learn about [[customer acquisition|/customer-acquisition]].' },
      { id: 'valuable-customers', q: 'Can I see which customers are most valuable?', a: "Yes. Your CRM highlights each customer's total visits, services, and total spend so you know who your most valuable clients are." },
      { id: 'salon-performance', q: 'Can I see how my salon is performing?', a: 'Yes. Swalook provides real-time [[analytics|/salon-analytics-software]] on revenue, bookings, staff performance, and customer retention.' },
    ],
  },
  {
    id: 'getting-started',
    label: 'Getting started',
    items: [
      { id: 'not-only-billing', q: 'Is Swalook only billing or booking software?', a: 'No. Swalook is built around your CRM: every bill and visit also helps you understand customers, bring them back, and find new ones.' },
      { id: 'tech-comfort', q: 'Do I need to be good with technology?', a: 'No. Swalook finds customers and opportunities that need attention; you review, then click and confirm.' },
      { id: 'who-for', q: 'Who is Swalook for?', a: 'Salons that want to grow: independent salons, growing salons, and multi-branch salons.' },
      { id: 'see-before-deciding', q: 'How can I see Swalook before deciding?', a: 'You can [[book a live demo|/book-demo]] with our team to see how Swalook works for your salon.' },
      { id: 'contact-swalook', q: 'How do I contact Swalook?', a: 'Email info@swalook.in, email sales@swalook.in for sales, or call +91 98701 03761. You can also use our [[contact page|/contact]].' },
      { id: 'read-more', q: 'Where can I read more about running a salon?', a: 'The [[Swalook blog|/blogs]] has articles on salon CRM, marketing, no-shows, and billing.' },
    ],
  },
];

/** /frequently-asked-questions: document (35) feature FAQs, in source order. */
export const featureFaqs = [
  {
    id: 'billing-pos',
    q: 'How does Swalook Salon POS handle daily billing and multiple payment methods?',
    a: 'The [[Swalook billing and POS module|/salon-invoice-software]] generates instant digital invoices, calculates real-time taxes, and allows front desk staff to split or record multi-mode payments including cash, digital wallets, cards, and custom salon membership credits in a single checkout workflow.',
  },
  {
    id: 'staff-commissions',
    q: 'Can Swalook track staff attendance and calculate stylist commissions automatically?',
    a: 'Yes, Swalook features an integrated [[staff and attendance management module|/salon-staff-attendance-software]] that tracks daily shifts and performance metrics, automatically calculating individual stylist commissions based on services completed during the billing process to protect salon profit margins.',
  },
  {
    id: 'at-risk-dormant',
    q: 'How does the Swalook customer retention system identify at-risk or dormant clients?',
    a: 'Swalook uses historic CRM booking and spending data to continuously analyze client visit patterns, automatically bucketing clients into real-time segments such as first-time, due for a visit, at-risk, or dormant based on the time elapsed since their last appointment.',
  },
  {
    id: 'inventory-alerts',
    q: 'Does Swalook inventory management send alerts before retail products run out of stock?',
    a: 'Yes, the [[Swalook inventory management system|/salon-inventory-management-software]] actively monitors salon product consumption and retail stock levels, providing automated alerts before essential backbar products or retail items run out so owners can streamline procurement.',
  },
  {
    id: 'multi-branch',
    q: 'How does Swalook help multi-branch salon owners monitor cross-location performance?',
    a: 'Swalook provides a [[centralized multi-branch analytics dashboard|/multi-branch-salon-software]] that allows salon owners to manage multiple locations simultaneously, compare daily sales across different branches, and monitor cross-location staff performance from a single login.',
  },
  {
    id: 'marketing-vs-blast',
    q: 'What makes Swalook marketing campaigns different from generic blast text messaging?',
    a: 'Swalook salon marketing uses direct CRM data targeting to send personalized automated follow-ups and campaigns via [[WhatsApp|/whatsapp-marketing]] based on exact customer history, ensuring that special offers match a customer\'s specific past services instead of sending one blanket message to everyone.',
  },
  {
    id: 'inquiries-leads',
    q: 'Can a salon track walkthrough lead inquiries using Swalook management software?',
    a: 'Yes, Swalook includes a dedicated [[inquiries and leads tracking system|/salon-inquiry-management]] that allows salon receptionists to log incoming phone calls or walk-in inquiries, set up follow-up reminders, and measure lead-to-booking conversion rates accurately.',
  },
];

const LINK_RE = /\[\[([^\]|]+)\|([^\]]+)\]\]/g;

/** Plain text for schema / crawlers (strips [[label|/path]] to label only). */
export function stripFaqLinks(text) {
  return text.replace(LINK_RE, '$1');
}

export function parseFaqAnswer(text) {
  const parts = [];
  let lastIndex = 0;
  let match;
  const re = new RegExp(LINK_RE.source, 'g');
  while ((match = re.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push({ type: 'text', value: text.slice(lastIndex, match.index) });
    }
    parts.push({ type: 'link', label: match[1], href: match[2] });
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < text.length) {
    parts.push({ type: 'text', value: text.slice(lastIndex) });
  }
  return parts.length ? parts : [{ type: 'text', value: text }];
}

const schemaQuestion = (faq) => ({
  '@type': 'Question',
  name: faq.q,
  acceptedAnswer: { '@type': 'Answer', text: stripFaqLinks(faq.a) },
});

export const allFaqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqGroups.flatMap((group) => group.items).map(schemaQuestion),
};

export const featureFaqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: featureFaqs.map(schemaQuestion),
};
