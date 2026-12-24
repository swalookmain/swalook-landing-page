// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { POST } from '@/app/api/free-trial/route';

const lead = {
  name: 'Riya',
  salonName: 'Glow Studio',
  phone: '98765 00001',
  email: 'riya@example.com',
  city: 'Pune',
};

const send = (body) =>
  POST(
    new Request('http://localhost/api/free-trial', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: typeof body === 'string' ? body : JSON.stringify(body),
    })
  );

describe('POST /api/free-trial', () => {
  let fetchMock;

  beforeEach(() => {
    vi.stubEnv('RESEND_API_KEY', 'test-key');
    vi.stubEnv('RESEND_FROM_EMAIL', 'Test <test@example.com>');
    fetchMock = vi.fn().mockResolvedValue({ ok: true, text: async () => '' });
    vi.stubGlobal('fetch', fetchMock);
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  const sentEmail = () => JSON.parse(fetchMock.mock.calls[0][1].body);

  it('emails the request to info@swalook.in with every detail', async () => {
    const res = await send(lead);

    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ success: true });
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock.mock.calls[0][0]).toBe('https://api.resend.com/emails');
    const email = sentEmail();
    expect(email.to).toEqual(['info@swalook.in']);
    expect(email.reply_to).toBe('riya@example.com');
    expect(email.subject).toBe('New free trial request from Riya (Glow Studio)');
    for (const value of Object.values(lead)) expect(email.text).toContain(value);
  });

  it('escapes what the visitor typed', async () => {
    await send({ ...lead, salonName: '<b>Glow</b>' });
    expect(sentEmail().html).toContain('&lt;b&gt;Glow&lt;/b&gt;');
  });

  it.each(['name', 'salonName', 'phone', 'email'])('needs %s', async (field) => {
    const res = await send({ ...lead, [field]: ' ' });
    expect(res.status).toBe(400);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('refuses a broken email address and a broken request', async () => {
    expect((await send({ ...lead, email: 'riya@' })).status).toBe(400);
    expect((await send('not json')).status).toBe(400);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('says so when email is not set up', async () => {
    vi.stubEnv('RESEND_API_KEY', '');
    expect((await send(lead)).status).toBe(503);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('says so when the email service refuses', async () => {
    fetchMock.mockResolvedValue({ ok: false, text: async () => 'nope' });
    expect((await send(lead)).status).toBe(502);
  });

  it('emails the setup answers separately', async () => {
    await send({ ...lead, step: 'setup', branches: '1 Branch', currentSoftware: 'Excel', first: ['Billing', 'Inventory'] });
    expect(sentEmail().subject).toBe('Trial setup details from Riya (Glow Studio)');
    expect(sentEmail().text).toContain('Wants to start with: Billing, Inventory');
  });

  it('writes "Not provided" for what the visitor skipped', async () => {
    await send({ ...lead, city: '' });
    expect(sentEmail().text).toContain('City: Not provided');
    fetchMock.mockClear();
    await send({ ...lead, step: 'setup', first: 'Billing' });
    for (const label of ['Number of branches', 'Uses today', 'Wants to start with']) expect(sentEmail().text).toContain(`${label}: Not provided`);
  });

  it('says who sent the visitor, and nothing when nobody did', async () => {
    await send({ ...lead, referredBy: 'K3M9XQ<b>', shareCode: 'ab12cd' });
    expect(sentEmail().text).toContain('Referred by code: k3m9xqb');
    fetchMock.mockClear();
    await send(lead);
    expect(sentEmail().text).not.toContain('Referred by');
  });

  it('drops requests from programs that fill in every field', async () => {
    const res = await send({ ...lead, company_website: 'http://spam.example' });
    expect(res.status).toBe(200);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('stops one visitor after eight requests in ten minutes', async () => {
    const again = () =>
      POST(new Request('http://localhost/api/free-trial', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-forwarded-for': '203.0.113.9' },
        body: JSON.stringify(lead),
      }));
    for (let i = 0; i < 8; i++) expect((await again()).status).toBe(200);
    expect((await again()).status).toBe(429);
  });
});
