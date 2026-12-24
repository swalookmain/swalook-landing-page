/* eslint no-unused-vars: ["warn", { "varsIgnorePattern": "^[A-Z]" }] -- this linter does not see that JSX uses a component */
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import DemoForm from '@/components/DemoForm';
import TrialForm from '@/app/free-trial/TrialForm';
import TrialSetup from '@/app/free-trial/TrialSetup';
import ShareSwalook from '@/components/lead/ShareSwalook';

const type = (label, value) => {
  const field = screen.getByLabelText(label);
  fireEvent.change(field, { target: { value } });
  fireEvent.blur(field);
};
const press = (name) => act(async () => { fireEvent.click(screen.getByRole('button', { name })); });
const body = (call = 0) => JSON.parse(fetchMock.mock.calls[call][1].body);

let fetchMock;
let toasts;
const hear = (e) => toasts.push(e.detail);
beforeEach(() => {
  window.localStorage.clear();
  window.gtag = vi.fn();
  window.Element.prototype.scrollIntoView = vi.fn();
  fetchMock = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ success: true }) });
  vi.stubGlobal('fetch', fetchMock);
  toasts = [];
  window.addEventListener('swalook:toast', hear);
});
afterEach(() => {
  cleanup();
  window.removeEventListener('swalook:toast', hear);
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});
const fillDemo = () => {
  type('Name *', 'Riya Sharma');
  type('Salon Name *', 'Glow Studio');
  type('Phone Number *', '9876500001');
  type('Email *', 'riya@example.com');
};

describe('the demo form', () => {
  it('shows what is wrong, goes to the first mistake and clears it as it is corrected', async () => {
    render(<DemoForm page="/contact" title="Talk to us" text="We call you back." />);
    expect(screen.getByRole('heading', { name: 'Talk to us' })).toBeTruthy();
    expect(screen.getByText('We call you back.')).toBeTruthy();

    await press('Book a Demo');
    expect(fetchMock).not.toHaveBeenCalled();
    const name = screen.getByLabelText('Name *');
    expect(document.activeElement).toBe(name);
    expect(name.getAttribute('aria-describedby')).toBe('demo-name-error');
    expect(screen.getByText('Name is required')).toBeTruthy();

    fireEvent.change(name, { target: { value: 'Riya' } });
    expect(screen.queryByText('Name is required')).toBeNull();
  });

  it('does not scold for passing through an empty field, but keeps an error that was there', async () => {
    render(<DemoForm page="/contact" />);
    fireEvent.blur(screen.getByLabelText('Email *'));
    expect(screen.queryByText('Email is required')).toBeNull();
    await press('Book a Demo');
    fireEvent.blur(screen.getByLabelText('Email *'));
    expect(screen.getByText('Email is required')).toBeTruthy();
  });

  it('brings a cleared form back with Undo', async () => {
    vi.useFakeTimers();
    render(<DemoForm page="/contact" />);
    type('Name *', 'Riya');
    act(() => { vi.advanceTimersByTime(600); });
    type('City', 'Pune');
    act(() => { vi.advanceTimersByTime(600); });
    expect(screen.getByText('Saved on this device as you type.')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Clear form' }));
    expect(screen.getByLabelText('Name *').value).toBe('');
    expect(toasts[0]).toMatchObject({ message: 'Form cleared.', action: 'Undo' });
    act(() => toasts[0].onAction());
    expect(screen.getByLabelText('Name *').value).toBe('Riya');
    fireEvent.change(screen.getByLabelText('Name *'), { target: { value: '' } });
    fireEvent.change(screen.getByLabelText('City'), { target: { value: '' } });
  });

  it('says nothing about a draft the browser refused to keep', () => {
    vi.useFakeTimers();
    vi.stubGlobal('localStorage', { getItem: () => null, setItem: () => { throw new Error('full'); }, removeItem: () => {} });
    render(<DemoForm page="/contact" />);
    type('Name *', 'Riya');
    act(() => { vi.advanceTimersByTime(600); });
    expect(screen.queryByText('Saved on this device as you type.')).toBeNull();
  });

  it('passes on what a program typed into the hidden field', async () => {
    const { container } = render(<DemoForm page="/contact" />);
    fillDemo();
    fireEvent.change(container.querySelector('[name="company_website"]'), { target: { value: 'http://spam.example' } });
    await press('Book a Demo');
    expect(body().company_website).toBe('http://spam.example');
  });

  it('gives a plain reason when the error has none', async () => {
    fetchMock.mockRejectedValue(new Error(''));
    render(<DemoForm page="/contact" />);
    fillDemo();
    await press('Book a Demo');
    expect(screen.getByRole('alert').textContent).toContain('Something went wrong. Please try again.');
  });
});

describe('the trial form', () => {
  it('needs a city', async () => {
    render(<TrialForm />);
    await press('Start Free Trial');
    expect(screen.getByText('City is required')).toBeTruthy();
  });

  it('keeps the setup answers when they could not be sent', async () => {
    fetchMock.mockResolvedValueOnce({ ok: false, json: async () => ({}) });
    render(<TrialSetup ready person={{ name: 'Riya', salonName: 'Glow', phone: '1', email: 'r@e.in' }} />);
    fireEvent.click(screen.getByLabelText('Billing'));
    fireEvent.click(screen.getByLabelText('Inventory'));
    fireEvent.click(screen.getByLabelText('Billing'));
    await press('Send answers');
    expect(screen.getByRole('alert').textContent).toContain('please try again');
    expect(body().first).toEqual(['Inventory']);
    await press('Send answers');
    await waitFor(() => expect(screen.getByText(/We will set up your trial/)).toBeTruthy());
  });
});

describe('the share box', () => {
  it('copies the link, or shows it when copying is not allowed', async () => {
    const writeText = vi.fn().mockResolvedValueOnce().mockRejectedValueOnce(new Error('no'));
    Object.defineProperty(window.navigator, 'clipboard', { configurable: true, value: { writeText } });
    render(<ShareSwalook />);
    await press('Copy link');
    const link = writeText.mock.calls[0][0];
    expect(link).toMatch(/^https:\/\/swalook\.in\/\?ref=[a-z0-9]{6}$/);
    await press('Copy link');
    expect(toasts.map(({ message }) => message)).toEqual(['Link copied.', `Your link: ${link}`]);
  });

  it('counts a share on WhatsApp', () => {
    render(<ShareSwalook />);
    const share = screen.getByRole('link', { name: /Share on WhatsApp/ });
    share.addEventListener('click', (e) => e.preventDefault());
    fireEvent.click(share);
    expect(window.gtag).toHaveBeenCalledWith('event', 'share', { method: 'whatsapp', content_type: 'referral' });
  });
});
