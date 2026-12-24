import { describe, expect, it } from 'vitest';
import { whatsappLink, whatsappLinkFrom } from '@/lib/whatsapp';

const message = (href) => new URL(href).searchParams.get('text');

describe('WhatsApp links', () => {
  it('opens a chat with Swalook with a message already written', () => {
    expect(whatsappLink()).toMatch(/^https:\/\/wa\.me\/919870103761\?text=/);
    expect(message(whatsappLink())).toBe('Hi Swalook, I would like to know more about your salon CRM.');
  });

  it('names the feature whose page the visitor is on', () => {
    expect(message(whatsappLinkFrom('/salon-invoice-software'))).toContain('Billing and POS');
    expect(message(whatsappLinkFrom('/about'))).toBe(message(whatsappLink()));
  });
});
