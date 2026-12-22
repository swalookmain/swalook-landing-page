// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { POST } from '@/app/api/ads-lead/route';

let ipCounter = 0;
let phoneCounter = 0;

/** Each request gets its own IP and phone so the in-memory rate/duplicate guards never interfere. */
function nextPhone() {
  phoneCounter += 1;
  return `98765${String(phoneCounter).padStart(5, '0')}`;
}

function makeRequest(body) {
  ipCounter += 1;
  return new Request('http://localhost/api/ads-lead', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-forwarded-for': `10.0.0.${ipCounter}` },
    body: JSON.stringify(body),
  });
}

describe('POST /api/ads-lead', () => {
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

  describe('popup form (mobile number only)', () => {
    it('accepts a lead with just a mobile number and emails info@swalook.in', async () => {
      const mobile = nextPhone();
      const res = await POST(makeRequest({ formId: 'popup', mobile }));

      expect(res.status).toBe(200);
      expect(fetchMock).toHaveBeenCalledTimes(1);
      const email = sentEmail();
      expect(email.to).toEqual(['info@swalook.in']);
      expect(email.subject).toBe(`New Ads lead (${mobile})`);
      expect(email.text).toContain(`Phone number: ${mobile}`);
      expect(email.text).toContain('Name: Not provided');
      expect(email.text).toContain('Salon name: Not provided');
      expect(email.text).toContain('Form: popup');
    });

    it('uses the name and salon in the subject when they are given', async () => {
      await POST(
        makeRequest({ formId: 'popup', mobile: nextPhone(), name: 'Riya', salonName: 'Glow Studio' }),
      );
      expect(sentEmail().subject).toBe('New Ads lead from Riya (Glow Studio)');
    });

    it('handles only a name or only a salon name', async () => {
      await POST(makeRequest({ formId: 'popup', mobile: nextPhone(), name: 'Riya' }));
      expect(sentEmail().subject).toBe('New Ads lead from Riya');

      fetchMock.mockClear();
      await POST(makeRequest({ formId: 'popup', mobile: nextPhone(), salonName: 'Glow Studio' }));
      expect(sentEmail().subject).toBe('New Ads lead from Glow Studio');
    });

    it('rejects a missing mobile number', async () => {
      const res = await POST(makeRequest({ formId: 'popup', name: 'Riya' }));
      expect(res.status).toBe(400);
      expect((await res.json()).error).toBe('Please enter your mobile number.');
      expect(fetchMock).not.toHaveBeenCalled();
    });

    it('still validates the mobile number and optional email when provided', async () => {
      const badMobile = await POST(makeRequest({ formId: 'popup', mobile: '12345' }));
      expect(badMobile.status).toBe(400);

      const badEmail = await POST(
        makeRequest({ formId: 'popup', mobile: nextPhone(), email: 'not-an-email' }),
      );
      expect(badEmail.status).toBe(400);
      expect(fetchMock).not.toHaveBeenCalled();
    });

    it('rejects a purely numeric name even though the name is optional', async () => {
      const res = await POST(makeRequest({ formId: 'popup', mobile: nextPhone(), name: '12345' }));
      expect(res.status).toBe(400);
    });
  });

  describe('existing hero and footer forms', () => {
    it('still requires name and salon name', async () => {
      const res = await POST(makeRequest({ formId: 'hero', mobile: nextPhone() }));
      expect(res.status).toBe(400);
      expect((await res.json()).error).toBe('Please complete all required fields.');
      expect(fetchMock).not.toHaveBeenCalled();
    });

    it('keeps the original subject format', async () => {
      const res = await POST(
        makeRequest({ formId: 'hero', mobile: nextPhone(), name: 'Riya', salonName: 'Glow Studio' }),
      );
      expect(res.status).toBe(200);
      expect(sentEmail().subject).toBe('New Ads lead from Riya (Glow Studio)');
    });
  });

  describe('request handling', () => {
    const rawRequest = (body, headers = {}) =>
      new Request('http://localhost/api/ads-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...headers },
        body,
      });

    it('answers 400 when the body is not valid JSON', async () => {
      const res = await POST(rawRequest('not json', { 'x-forwarded-for': '10.1.0.1' }));
      expect(res.status).toBe(400);
      expect((await res.json()).error).toBe('Unable to process your message right now.');
    });

    it('rejects a submission that arrives too quickly after the form loaded', async () => {
      const res = await POST(
        makeRequest({ formId: 'popup', mobile: nextPhone(), formLoadedAt: Date.now() }),
      );
      expect(res.status).toBe(429);
      expect(fetchMock).not.toHaveBeenCalled();
    });

    it('accepts a submission after the minimum time has passed', async () => {
      const res = await POST(
        makeRequest({ formId: 'popup', mobile: nextPhone(), formLoadedAt: Date.now() - 5000 }),
      );
      expect(res.status).toBe(200);
    });

    it('rate limits a single IP address', async () => {
      const send = () =>
        POST(
          rawRequest(JSON.stringify({ formId: 'popup', mobile: nextPhone() }), {
            'x-forwarded-for': '10.2.0.1, 10.2.0.2',
          }),
        );
      for (let i = 0; i < 8; i += 1) {
        expect((await send()).status).toBe(200);
      }
      const blocked = await send();
      expect(blocked.status).toBe(429);
    });

    it('falls back to x-real-ip, then to an unknown client', async () => {
      const body = () => JSON.stringify({ formId: 'popup', mobile: nextPhone() });
      expect((await POST(rawRequest(body(), { 'x-real-ip': '10.3.0.1' }))).status).toBe(200);
      expect((await POST(rawRequest(body()))).status).toBe(200);
    });

    it('records the landing page, form id and campaign attribution in the email', async () => {
      await POST(
        makeRequest({
          formId: 'popup',
          mobile: nextPhone(),
          landingPage: 'https://example.com/salon-software?gclid=abc',
          gclid: 'abc',
          utm_campaign: 'winter',
        }),
      );
      const email = sentEmail();
      expect(email.text).toContain('Landing page: https://example.com/salon-software?gclid=abc');
      expect(email.text).toContain('gclid: abc');
      expect(email.subject).toContain('· winter');
    });

    it('uses sensible defaults when the landing page and form id are missing', async () => {
      await POST(
        makeRequest({ mobile: nextPhone(), name: 'Riya', salonName: 'Glow Studio' }),
      );
      const email = sentEmail();
      expect(email.text).toContain('Landing page: /salon-software');
      expect(email.text).toContain('Form: ads');
    });

    it('forgets old rate-limit and duplicate-phone records after their window passes', async () => {
      const mobile = nextPhone();
      const ip = '10.4.0.1';
      const send = () =>
        POST(
          rawRequest(JSON.stringify({ formId: 'popup', mobile }), { 'x-forwarded-for': ip }),
        );

      vi.useFakeTimers({ toFake: ['Date'] });
      try {
        await send();
        vi.setSystemTime(Date.now() + 11 * 60 * 1000);
        fetchMock.mockClear();
        await send();
        // The earlier submission is out of the window, so this is not flagged as a duplicate.
        expect(sentEmail().subject).not.toContain('[DUPLICATE?]');
      } finally {
        vi.useRealTimers();
      }
    });

    it('rejects a purely numeric salon name on the full forms', async () => {
      const res = await POST(
        makeRequest({ formId: 'hero', mobile: nextPhone(), name: 'Riya', salonName: '12345' }),
      );
      expect(res.status).toBe(400);
    });
  });

  describe('shared protections', () => {
    it('silently drops honeypot submissions without sending an email', async () => {
      const res = await POST(
        makeRequest({ formId: 'popup', mobile: nextPhone(), company_website: 'spam.example' }),
      );
      expect(res.status).toBe(200);
      expect(fetchMock).not.toHaveBeenCalled();
    });

    it('flags a repeat submission from the same phone', async () => {
      const mobile = nextPhone();
      await POST(makeRequest({ formId: 'popup', mobile }));
      fetchMock.mockClear();
      await POST(makeRequest({ formId: 'popup', mobile }));
      expect(sentEmail().subject).toContain('[DUPLICATE?]');
    });

    it('returns 503 when the email service is not configured', async () => {
      vi.stubEnv('RESEND_API_KEY', '');
      const res = await POST(makeRequest({ formId: 'popup', mobile: nextPhone() }));
      expect(res.status).toBe(503);
      expect(fetchMock).not.toHaveBeenCalled();
    });

    it('returns 502 when the email provider rejects the message', async () => {
      fetchMock.mockResolvedValue({ ok: false, text: async () => 'provider error' });
      const res = await POST(makeRequest({ formId: 'popup', mobile: nextPhone() }));
      expect(res.status).toBe(502);
    });
  });
});
