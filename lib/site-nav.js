/* The site's menu, used by the navbar, the search box and the page-not-found screen. */

// Sent on to the CRM web app by next.config.mjs (see lib/outside.mjs), so it needs a plain <a>, not a <Link>.
export const LOGIN_URL = '/login';

/* `note` says what a page is for and `shot` is the picture beside it (public/aqua). */
export const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  {
    label: 'CRM',
    href: '/salon-crm-features',
    dropdown: [
      { label: 'Salon CRM', href: '/salon-crm-features', note: 'Visits, spend and history', shot: 'customers', words: 'customers clients profile history at-risk dormant lost' },
      { label: 'Customer Retention', href: '/customer-retention', note: 'Win back who is slipping away', shot: 'whatsapp-chat', words: 'bring back lost dormant repeat visits' },
      { label: 'Membership', href: '/salon-membership-software', note: 'Plans, benefits and renewals', shot: 'offer-membership', words: 'plans packages silver gold platinum prepaid' },
      { label: 'Loyalty', href: '/salon-loyalty-program-software', note: 'Points that bring customers back', shot: 'loyalty', words: 'points rewards coupons birthday' },
      { label: 'Inquiry Management', href: '/salon-inquiry-management', note: 'Follow up calls and walk-ins', shot: 'inquiries', words: 'enquiry leads follow up walk-in' },
    ],
  },
  {
    label: 'Daily Operations',
    href: '/salon-appointment-scheduling-software',
    dropdown: [
      { label: 'Appointments', href: '/salon-appointment-scheduling-software', note: 'Calendar, reminders, bookings', shot: 'appointments', words: 'booking calendar schedule no-show reminder' },
      { label: 'Billing and POS', href: '/salon-invoice-software', note: 'GST invoices in four steps', shot: 'bill-4', words: 'invoice gst bill payment upi counter' },
      { label: 'Inventory', href: '/salon-inventory-management-software', note: 'Stock updates with every bill', shot: 'stock-list', words: 'stock products low stock backbar retail' },
      { label: 'Staff and Attendance', href: '/salon-staff-attendance-software', note: 'Check-ins, commission and payroll', shot: 'attendance', words: 'employees payroll salary commission shift roster' },
      { label: 'Expenses and Purchasing', href: '/salon-expense-management-software', note: 'Where the money goes', shot: 'expenses', words: 'purchase vendor cost profit' },
      { label: 'Analytics', href: '/salon-analytics-software', note: 'Sales, services and busy hours', shot: 'analytics', words: 'reports revenue sales alerts' },
      { label: 'Multi Branch', href: '/multi-branch-salon-software', note: 'Every outlet in one view', shot: 'outlets-overview', words: 'branches chain franchise locations' },
    ],
  },
  {
    label: 'Growth and Engagement',
    href: '/customer-acquisition',
    dropdown: [
      { label: 'Customer Acquisition', href: '/customer-acquisition', note: 'Google and Meta ads for new customers', shot: 'google-ad', words: 'new customers ads walk-ins' },
      { label: 'WhatsApp Marketing', href: '/whatsapp-marketing', note: 'Campaigns, reminders and replies', shot: 'campaigns', words: 'campaigns messages broadcast offers templates' },
      { label: 'Salon Marketing', href: '/salon-marketing', note: 'Offers and ready-made templates', shot: 'ads', words: 'templates posters offers promotion ads' },
    ],
  },
  {
    label: 'Product Access',
    href: '/mobile-app',
    dropdown: [
      { label: 'Mobile App', href: '/mobile-app', note: 'Run the salon from your phone', shot: 'phone-dashboard', words: 'android ios phone owner staff' },
      { label: 'Login', href: LOGIN_URL, isExternal: true, note: 'Open your Swalook account', shot: 'dashboard-dark', words: 'sign in account' },
      { label: 'Book a Demo', href: '/book-demo', note: 'See Swalook with one of our team', shot: 'hero-salon', words: 'call meeting contact sales price pricing cost' },
    ],
  },
  { label: 'Blogs', href: '/blogs' },
  { label: 'About Us', href: '/about' },
];

/** Pages that are not in the menu but that people look for. */
export const MORE_PAGES = [
  { label: 'Free Trial', href: '/free-trial', words: 'try start account sign up price pricing' },
  { label: 'Contact Us', href: '/contact', words: 'phone email address office support help' },
  { label: 'FAQ', href: '/faq', words: 'questions answers help' },
  { label: 'Features FAQ', href: '/frequently-asked-questions', words: 'questions answers help' },
  { label: 'Careers', href: '/careers', words: 'jobs hiring openings resume' },
  { label: 'Privacy Policy', href: '/privacy-policy', words: 'data' },
  { label: 'Terms and Conditions', href: '/terms-conditions', words: 'legal' },
  { label: 'Cancellation Policy', href: '/cancellation-policy', words: 'refund cancel' },
  { label: 'Shipping Policy', href: '/shipping-policy', words: 'delivery' },
];

export const PAGES = [
  ...NAV_ITEMS.flatMap(({ dropdown, ...item }) =>
    dropdown ? dropdown.map((page) => ({ ...page, group: item.label })) : [item]
  ),
  ...MORE_PAGES,
].filter((page) => !page.isExternal);

const tokens = (text) => text.toLowerCase().split(/[^a-z0-9]+/).filter((word) => word.length > 2);

/** The pages closest to an address that does not exist, best first. */
export function nearestPages(pathname, limit = 3) {
  const all = tokens(pathname);
  const wanted = all.filter((word) => !['salon', 'software', 'management'].includes(word));
  const alike = (known) => wanted.filter((word) => known.some((k) => k.slice(0, 5) === word.slice(0, 5))).length;
  return PAGES.map((page) => {
    // Its own address counts more than the words people use for it.
    const score = alike(tokens(page.href)) * 2 + alike(tokens(`${page.label} ${page.words || ''}`));
    // Between equals, the address with more of the same words wins.
    const same = tokens(page.href).filter((word) => all.includes(word)).length;
    return { page, score: score && score + same / 10 };
  })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ page }) => page);
}
