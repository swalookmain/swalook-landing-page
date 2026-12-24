/* Links that open a chat with Swalook on WhatsApp, with the first message already written. */
import { NAV_ITEMS } from './site-nav';

// Same number as the footer and the contact page, in the digits-only form wa.me needs.
const NUMBER = '919870103761';
const HELLO = 'Hi Swalook, I would like to know more about your salon CRM.';

export const whatsappLink = (message = HELLO) => `https://wa.me/${NUMBER}?text=${encodeURIComponent(message)}`;

/* On the page of one feature the message names it, so the team knows what the visitor was looking at. */
export function whatsappLinkFrom(pathname) {
  const feature = NAV_ITEMS.flatMap((item) => item.dropdown || []).find((page) => page.href === pathname);
  return whatsappLink(feature && `Hi Swalook, I was reading about ${feature.label} on your website and would like to know more.`);
}
