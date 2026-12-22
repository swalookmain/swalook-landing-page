import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

vi.mock('@/lib/analytics', () => ({
  AW_CONVERSIONS: { demoForm: 'AW-TEST/demo' },
  gtagAdsConversion: vi.fn(),
  gtagEvent: vi.fn(),
  gtagSetUserData: vi.fn(),
  toIndiaE164: vi.fn((value) => `+91${String(value).replace(/\D/g, '').slice(-10)}`),
}));

import { StrictMode } from 'react';
import AdsLeadModal from '@/app/salon-software/AdsLeadModal.jsx';
import { gtagAdsConversion, gtagEvent, gtagSetUserData, toIndiaE164 } from '@/lib/analytics';

/** happy-dom's <dialog> is not guaranteed to implement showModal/close, so use a minimal stand-in. */
function stubDialog() {
  const { HTMLDialogElement: Dialog, Event: DomEvent } = window;
  Dialog.prototype.showModal = function showModal() {
    this.setAttribute('open', '');
  };
  Dialog.prototype.close = function close() {
    this.removeAttribute('open');
    this.dispatchEvent(new DomEvent('close'));
  };
}

function mockFetch(response = { ok: true, status: 200, body: { success: true } }) {
  const fetchMock = vi.fn().mockResolvedValue({
    ok: response.ok,
    status: response.status,
    json: async () => response.body,
  });
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

async function openModal() {
  render(<AdsLeadModal />);
  return document.querySelector('dialog');
}

describe('AdsLeadModal', () => {
  beforeEach(() => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    stubDialog();
    window.matchMedia = vi.fn().mockReturnValue({ matches: true });
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.unstubAllGlobals();
    vi.clearAllMocks();
    document.body.style.overflow = '';
  });

  it('opens as soon as it mounts, with no delay, and locks page scroll', async () => {
    render(<AdsLeadModal />);
    const dialog = document.querySelector('dialog');

    // No timers advanced: it must already be open.
    expect(dialog.hasAttribute('open')).toBe(true);
    expect(document.body.style.overflow).toBe('hidden');
    expect(gtagEvent).toHaveBeenCalledWith('ads_modal_view', expect.any(Object));
  });

  it('opens again on every page load', async () => {
    const first = render(<AdsLeadModal />);
    expect(document.querySelector('dialog').hasAttribute('open')).toBe(true);
    first.unmount();

    // A refresh mounts the page again from scratch.
    render(<AdsLeadModal />);
    expect(document.querySelector('dialog').hasAttribute('open')).toBe(true);
  });

  it('has no X button and no "Maybe later" button', async () => {
    await openModal();
    expect(screen.queryByRole('button', { name: 'Close' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'Maybe later' })).toBeNull();
    expect(screen.getByRole('button', { name: 'Book a Free Demo' })).toBeTruthy();
  });

  it('marks only the mobile number as required', async () => {
    await openModal();
    expect(screen.getByLabelText('Mobile Number *')).toBeTruthy();
    expect(screen.getByLabelText('Your Name (optional)')).toBeTruthy();
    expect(screen.getByLabelText('Salon Name (optional)')).toBeTruthy();
    expect(screen.getByLabelText('Email (optional)')).toBeTruthy();
  });

  it('blocks submit without a mobile number and does not call the API', async () => {
    const fetchMock = mockFetch();
    await openModal();

    fireEvent.click(screen.getByRole('button', { name: 'Book a Free Demo' }));

    expect(await screen.findByText('Phone number is required')).toBeTruthy();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('does not flag an empty mobile number just because focus left the field', async () => {
    await openModal();
    const mobile = screen.getByLabelText('Mobile Number *');

    fireEvent.focus(mobile);
    fireEvent.blur(mobile);

    expect(screen.queryByText('Phone number is required')).toBeNull();
  });

  it('flags an invalid mobile number once focus leaves the field', async () => {
    await openModal();
    const mobile = screen.getByLabelText('Mobile Number *');

    fireEvent.change(mobile, { target: { value: '12345' } });
    fireEvent.blur(mobile);

    expect(await screen.findByText('Please enter a valid 10-digit mobile number')).toBeTruthy();
  });

  it('checks the optional name and salon name only when they are filled in', async () => {
    const fetchMock = mockFetch();
    await openModal();
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });

    await user.type(screen.getByLabelText('Mobile Number *'), '9876543210');
    await user.type(screen.getByLabelText('Your Name (optional)'), 'R');
    await user.type(screen.getByLabelText('Salon Name (optional)'), '12345');
    await user.click(screen.getByRole('button', { name: 'Book a Free Demo' }));

    expect(await screen.findByText('Must be at least 2 characters')).toBeTruthy();
    expect(screen.getByText('Please enter a valid salon name')).toBeTruthy();
    expect(screen.getByLabelText('Your Name (optional)').getAttribute('aria-invalid')).toBe('true');
    expect(screen.getByLabelText('Salon Name (optional)').getAttribute('aria-invalid')).toBe('true');
    expect(document.activeElement).toBe(screen.getByLabelText('Your Name (optional)'));
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('blocks submit for an invalid optional email', async () => {
    const fetchMock = mockFetch();
    await openModal();
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });

    await user.type(screen.getByLabelText('Mobile Number *'), '9876543210');
    await user.type(screen.getByLabelText('Email (optional)'), 'nope');
    await user.click(screen.getByRole('button', { name: 'Book a Free Demo' }));

    expect(await screen.findByText('Please enter a valid email')).toBeTruthy();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('submits with only a mobile number to /api/ads-lead as the popup form', async () => {
    const fetchMock = mockFetch();
    await openModal();
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });

    await user.type(screen.getByLabelText('Mobile Number *'), '98765 43210');
    await user.click(screen.getByRole('button', { name: 'Book a Free Demo' }));

    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
    const [url, options] = fetchMock.mock.calls[0];
    expect(url).toBe('/api/ads-lead');
    expect(JSON.parse(options.body)).toMatchObject({
      formId: 'popup',
      mobile: '98765 43210',
      name: '',
      salonName: '',
      email: '',
    });

    expect(await screen.findByText('Thank you!')).toBeTruthy();
    expect(gtagAdsConversion).toHaveBeenCalledWith(
      'AW-TEST/demo',
      expect.objectContaining({ transaction_id: 'popup-+919876543210' }),
    );
  });

  it('greets by first name and salon when they are filled in', async () => {
    mockFetch();
    await openModal();
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });

    await user.type(screen.getByLabelText('Mobile Number *'), '9876543210');
    await user.type(screen.getByLabelText('Your Name (optional)'), 'Riya Sharma');
    await user.type(screen.getByLabelText('Salon Name (optional)'), 'Glow Studio');
    await user.click(screen.getByRole('button', { name: 'Book a Free Demo' }));

    expect(await screen.findByText('Thank you, Riya!')).toBeTruthy();
    expect(screen.getByText('Glow Studio')).toBeTruthy();
  });

  it('shows the server error and a WhatsApp fallback when submit fails', async () => {
    mockFetch({ ok: false, status: 503, body: { error: 'The contact service is temporarily unavailable.' } });
    await openModal();
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });

    await user.type(screen.getByLabelText('Mobile Number *'), '9876543210');
    await user.click(screen.getByRole('button', { name: 'Book a Free Demo' }));

    expect(await screen.findByText('The contact service is temporarily unavailable.')).toBeTruthy();
    expect(screen.getByText('Message us on WhatsApp instead')).toBeTruthy();
    expect(gtagAdsConversion).not.toHaveBeenCalled();
  });

  it('lets the visitor continue to the page after submitting, and releases page scroll', async () => {
    mockFetch();
    const dialog = await openModal();
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });

    await user.type(screen.getByLabelText('Mobile Number *'), '9876543210');
    await user.click(screen.getByRole('button', { name: 'Book a Free Demo' }));
    await user.click(await screen.findByRole('button', { name: 'Continue exploring the page' }));

    expect(dialog.hasAttribute('open')).toBe(false);
    expect(document.body.style.overflow).toBe('');
    expect(gtagEvent).toHaveBeenCalledWith('ads_modal_close', expect.objectContaining({ method: 'done' }));
  });

  it('does not close when the backdrop (outside the card) is clicked', async () => {
    const dialog = await openModal();

    fireEvent.pointerDown(dialog);
    fireEvent.click(dialog);

    expect(dialog.hasAttribute('open')).toBe(true);
    expect(document.body.style.overflow).toBe('hidden');
    expect(gtagEvent).not.toHaveBeenCalledWith('ads_modal_close', expect.anything());
  });

  it('ignores the Esc key', async () => {
    const dialog = await openModal();

    const cancel = new window.Event('cancel', { cancelable: true });
    dialog.dispatchEvent(cancel);

    expect(cancel.defaultPrevented).toBe(true);
    expect(dialog.hasAttribute('open')).toBe(true);
  });

  it('reopens straight away if the browser closes it anyway (e.g. a second Esc press)', async () => {
    const dialog = await openModal();

    dialog.close();

    expect(dialog.hasAttribute('open')).toBe(true);
    expect(document.body.style.overflow).toBe('hidden');
    expect(gtagEvent).not.toHaveBeenCalledWith('ads_modal_close', expect.anything());
  });

  it('moves focus to the mobile field on desktop, and to the card on touch screens', async () => {
    await openModal();
    expect(document.activeElement).toBe(screen.getByLabelText('Mobile Number *'));
    cleanup();

    window.matchMedia = vi.fn().mockReturnValue({ matches: false });
    await openModal();
    expect(document.activeElement).not.toBe(screen.getByLabelText('Mobile Number *'));
    expect(document.activeElement.tagName).toBe('DIV');
  });

  it('opens once and keeps the page locked when React re-runs effects (StrictMode)', async () => {
    render(
      <StrictMode>
        <AdsLeadModal />
      </StrictMode>,
    );
    expect(document.querySelector('dialog').hasAttribute('open')).toBe(true);
    expect(document.body.style.overflow).toBe('hidden');
    expect(gtagEvent.mock.calls.filter(([name]) => name === 'ads_modal_view')).toHaveLength(1);
  });

  it('does not reopen a dialog that is somehow still open when a close event arrives', async () => {
    const dialog = await openModal();
    dialog.dispatchEvent(new window.Event('close'));
    expect(dialog.hasAttribute('open')).toBe(true);
  });

  it('keeps validating a field as it is edited after it was flagged', async () => {
    await openModal();
    fireEvent.click(screen.getByRole('button', { name: 'Book a Free Demo' }));
    expect(await screen.findByText('Phone number is required')).toBeTruthy();

    fireEvent.change(screen.getByLabelText('Mobile Number *'), { target: { value: '9876543210' } });

    await waitFor(() => expect(screen.queryByText('Phone number is required')).toBeNull());
  });

  it('keeps the hidden spam-trap field in sync with its value', async () => {
    const fetchMock = mockFetch();
    await openModal();
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });

    fireEvent.change(document.querySelector('input[name="company_website"]'), {
      target: { value: 'spam.example' },
    });
    await user.type(screen.getByLabelText('Mobile Number *'), '9876543210');
    await user.click(screen.getByRole('button', { name: 'Book a Free Demo' }));

    await waitFor(() => expect(fetchMock).toHaveBeenCalled());
    expect(JSON.parse(fetchMock.mock.calls[0][1].body).company_website).toBe('spam.example');
  });

  it('passes an email through to conversion tracking when one is given', async () => {
    mockFetch();
    await openModal();
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });

    await user.type(screen.getByLabelText('Mobile Number *'), '9876543210');
    await user.type(screen.getByLabelText('Email (optional)'), 'riya@example.com');
    await user.click(screen.getByRole('button', { name: 'Book a Free Demo' }));

    await screen.findByText('Thank you!');
    expect(gtagSetUserData).toHaveBeenCalledWith({
      phoneNumber: '+919876543210',
      email: 'riya@example.com',
    });
  });

  it('falls back to the typed number when it cannot be normalised for tracking', async () => {
    mockFetch();
    toIndiaE164.mockReturnValueOnce('');
    await openModal();
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });

    await user.type(screen.getByLabelText('Mobile Number *'), '9876543210');
    await user.click(screen.getByRole('button', { name: 'Book a Free Demo' }));

    await screen.findByText('Thank you!');
    expect(gtagAdsConversion).toHaveBeenCalledWith(
      'AW-TEST/demo',
      expect.objectContaining({ transaction_id: 'popup-9876543210' }),
    );
  });

  it('shows a generic message when the failure has no message of its own', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('')));
    await openModal();
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });

    await user.type(screen.getByLabelText('Mobile Number *'), '9876543210');
    await user.click(screen.getByRole('button', { name: 'Book a Free Demo' }));

    expect(await screen.findByText('Something went wrong. Please try again.')).toBeTruthy();
  });

  it('releases page scroll if it unmounts while open', async () => {
    const { unmount } = render(<AdsLeadModal />);
    expect(document.body.style.overflow).toBe('hidden');
    unmount();
    expect(document.body.style.overflow).toBe('');
  });
});
