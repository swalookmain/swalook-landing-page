import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import DemoForm from '@/components/DemoForm';
import TrialForm from '@/app/free-trial/TrialForm';

const type = (label, value) => {
  const field = screen.getByLabelText(label);
  fireEvent.change(field, { target: { value } });
  fireEvent.blur(field);
};
const fillDemo = () => {
  type('Name *', 'Riya Sharma');
  type('Salon Name *', 'Glow Studio');
  type('Phone Number *', '9876500001');
  type('Email *', 'riya@example.com');
};

let fetchMock;
let answer;
beforeEach(() => {
  window.localStorage.clear();
  window.gtag = vi.fn();
  window.Element.prototype.scrollIntoView = vi.fn();
  fetchMock = vi.fn(() => new Promise((resolve, reject) => { answer = { resolve, reject }; }));
  vi.stubGlobal('fetch', fetchMock);
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});
const reply = (ok, body) => act(async () => { answer.resolve({ ok, json: async () => body }); });

describe('request forms', () => {
  it('thanks the visitor at once and counts the lead only after the reply', async () => {
    render(<DemoForm page="/book-demo" />);
    fillDemo();
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Book a Demo' })); });

    expect(screen.getByText('Thank you, Riya!')).toBeTruthy();
    expect(window.gtag).not.toHaveBeenCalled();
    const sent = JSON.parse(fetchMock.mock.calls[0][1].body);
    expect(sent).toMatchObject({ name: 'Riya Sharma', mobile: '+91 98765 00001', referredBy: '', company_website: '' });

    await reply(true, { success: true });
    expect(screen.getByText(/We have your/)).toBeTruthy();
    expect(window.gtag.mock.calls.some(([, name]) => name === 'generate_lead')).toBe(true);
    expect(window.localStorage.getItem('swalook:draft:demo')).toBeNull();
  });

  it('brings the form back with everything typed when it fails', async () => {
    render(<DemoForm page="/book-demo" />);
    fillDemo();
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Book a Demo' })); });
    await reply(false, { error: 'Could not send.' });

    expect(screen.getByRole('alert').textContent).toContain('Could not send.');
    expect(screen.getByLabelText('Name *').value).toBe('Riya Sharma');
    expect(screen.getByRole('button', { name: 'Try again' })).toBeTruthy();
    expect(window.gtag).not.toHaveBeenCalled();
  });

  it('sends by itself when the internet returns', async () => {
    vi.spyOn(window.navigator, 'onLine', 'get').mockReturnValue(false);
    render(<DemoForm page="/book-demo" />);
    fillDemo();
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Book a Demo' })); });
    await act(async () => { answer.reject(new TypeError('Failed to fetch')); });
    expect(screen.getByRole('alert').textContent).toContain('You are offline');

    await act(async () => { window.dispatchEvent(new window.Event('online')); });
    expect(fetchMock).toHaveBeenCalledTimes(2);
    await reply(true, { success: true });
    expect(screen.getByText(/We have your/)).toBeTruthy();
  });

  it('keeps a draft, brings it back, and can clear it', async () => {
    const first = render(<DemoForm page="/book-demo" />);
    type('Name *', 'Riya Sharma');
    await waitFor(() => expect(screen.getByText('Saved on this device as you type.')).toBeTruthy(), { timeout: 1500 });
    first.unmount();

    render(<DemoForm page="/book-demo" />);
    expect(screen.getByLabelText('Name *').value).toBe('Riya Sharma');
    fireEvent.click(screen.getByRole('button', { name: 'Clear form' }));
    expect(screen.getByLabelText('Name *').value).toBe('');
    expect(window.localStorage.getItem('swalook:draft:demo')).toBeNull();
  });

  it('offers the right spelling of an email address', () => {
    render(<DemoForm page="/book-demo" />);
    type('Email *', 'riya@gmial.com');
    fireEvent.click(screen.getByRole('button', { name: 'riya@gmail.com' }));
    expect(screen.getByLabelText('Email *').value).toBe('riya@gmail.com');
  });

  it('asks three optional questions after a trial request', async () => {
    render(<TrialForm />);
    type('Name *', 'Riya');
    type('Salon Name *', 'Glow Studio');
    type('Phone *', '9876500001');
    type('Email *', 'riya@example.com');
    type('City *', 'Pune');
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Start Free Trial' })); });
    await reply(true, { success: true });

    fireEvent.click(screen.getByLabelText('Excel'));
    fireEvent.click(screen.getByLabelText('Billing'));
    fireEvent.click(screen.getByLabelText('Inventory'));
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Send answers' })); });
    expect(screen.getByText(/We will set up your trial/)).toBeTruthy();
    expect(JSON.parse(fetchMock.mock.calls[1][1].body)).toMatchObject({
      step: 'setup', email: 'riya@example.com', currentSoftware: 'Excel', first: ['Billing', 'Inventory'],
    });
  });
});
