import { whatsappLink } from './whatsapp';

// Text used on more than one page. The order and day ranges come from the website changes document:
// Dormant after 30 days, At-Risk after 60, Lost after 90. The CRM itself uses the two middle names the
// other way round (swalook-node, customer-lifecycle.service.ts): At Risk 31-60 days, Dormant 61-90.
export const LIFECYCLE = [
  ['New Customers', '', 'Track new customers daily.', 'status-new', 'New customers count in Swalook'],
  ['Active Customers', '', 'Mark loyal customers who visit frequently.', 'status-active', 'Active customers count in Swalook'],
  ['Dormant Customers', '30+ days', "Find customers who haven't shown up for more than 30 days.", 'status-dormant', 'Dormant customers count in Swalook'],
  ['At-Risk Customers', '60+ days', "Analyze customers who haven't taken appointments for more than 60 days.", 'status-at-risk', 'At Risk customers count in Swalook'],
  ['Lost Customers', '90+ days', "Haven't returned to your salon for more than 90 days and have not responded to your calls and messages.", 'status-lost', 'Lost customers count in Swalook'],
];

export const BILL_STEPS = [
  ['Customer', 'Select walk-in or existing client profile'],
  ['Services & products', 'Add services, retail items & assign stylists'],
  ['Membership', 'Apply wallet balance, loyalty points or coupons'],
  ['Summary', 'Split payment & instant WhatsApp GST bill'],
];

export const BILL_SCREENS = [
  ['bill-1', 'Step 1: the customer on a Swalook bill'],
  ['bill-2', 'Step 2: services on the bill'],
  ['bill-3', 'Step 3: membership and coupons'],
  ['bill-4', 'Step 4: bill summary'],
];

export const STAFF_PHONE = [
  ['staff-month', 'A stylist sees the month’s attendance on a phone'],
  ['staff-pay', 'The same stylist sees the month’s pay'],
];

export const WHATSAPP_LINK = whatsappLink();
