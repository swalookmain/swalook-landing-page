import { afterEach, describe, expect, it, vi } from 'vitest';
import { submitForm, validateField, validateForm } from '@/lib/formHelpers';

describe('validateField', () => {
  it.each([
    ['name', 'Name is required'],
    ['fullName', 'Name is required'],
    ['salonName', 'Salon name is required'],
    ['businessName', 'Business name is required'],
  ])('requires %s', (field, message) => {
    expect(validateField(field, '')).toBe(message);
    expect(validateField(field, '   ')).toBe(message);
    expect(validateField(field, undefined)).toBe(message);
  });

  it('rejects names that are too short', () => {
    expect(validateField('name', 'A')).toBe('Must be at least 2 characters');
  });

  it.each([
    ['name', 'Please enter a valid name'],
    ['salonName', 'Please enter a valid salon name'],
    ['businessName', 'Please enter a valid business name'],
  ])('rejects a purely numeric %s', (field, message) => {
    expect(validateField(field, '12345')).toBe(message);
  });

  it('accepts a normal name', () => {
    expect(validateField('name', 'Riya Sharma')).toBe('');
  });

  it('treats city as optional but at least 2 characters when given', () => {
    expect(validateField('city', '')).toBe('');
    expect(validateField('city', 'A')).toBe('City must be at least 2 characters');
    expect(validateField('city', 'Noida')).toBe('');
  });

  it('validates email', () => {
    expect(validateField('email', '')).toBe('Email is required');
    expect(validateField('email', 'nope')).toBe('Please enter a valid email');
    expect(validateField('email', 'a@b.co')).toBe('');
  });

  it.each(['mobile', 'phone'])('validates an Indian mobile number for %s', (field) => {
    expect(validateField(field, '')).toBe('Phone number is required');
    expect(validateField(field, '9876543210')).toBe('');
    expect(validateField(field, '+91 98765-43210')).toBe('');
    expect(validateField(field, '919876543210')).toBe('');
    expect(validateField(field, 'abc')).toBe('Invalid phone number format');
    expect(validateField(field, '12345')).toBe('Please enter a valid 10-digit mobile number');
    expect(validateField(field, '5876543210')).toBe('Please enter a valid 10-digit mobile number');
  });

  it('limits message length', () => {
    expect(validateField('message', '')).toBe('');
    expect(validateField('message', 'hello')).toBe('');
    expect(validateField('message', 'a'.repeat(2001))).toBe('Message is too long (max 2000 chars)');
  });

  it('ignores unknown fields', () => {
    expect(validateField('somethingElse', 'x')).toBe('');
  });
});

describe('validateForm', () => {
  it('reports errors per field', () => {
    const result = validateForm(['name', 'mobile'], { name: '', mobile: '9876543210' });
    expect(result.isValid).toBe(false);
    expect(result.errors).toEqual({ name: 'Name is required' });
  });

  it('is valid when every field passes', () => {
    const result = validateForm(['name', 'mobile'], { name: 'Riya', mobile: '9876543210' });
    expect(result).toEqual({ errors: {}, isValid: true });
  });
});

describe('submitForm', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  const respond = (ok, body, status = ok ? 200 : 400) =>
    vi.fn().mockResolvedValue({
      ok,
      status,
      json: body === undefined ? () => Promise.reject(new Error('no json')) : async () => body,
    });

  it('posts JSON and returns the parsed response', async () => {
    const fetchMock = respond(true, { success: true });
    vi.stubGlobal('fetch', fetchMock);

    const result = await submitForm('/api/x', { a: 1 }, { timeoutMs: 5000 });

    expect(result).toEqual({ success: true });
    const [url, options] = fetchMock.mock.calls[0];
    expect(url).toBe('/api/x');
    expect(options.method).toBe('POST');
    expect(options.headers).toEqual({ 'Content-Type': 'application/json' });
    expect(JSON.parse(options.body)).toEqual({ a: 1 });
  });

  it('falls back to the default timeout when none is given', async () => {
    vi.stubGlobal('fetch', respond(true, { success: true }));
    await expect(submitForm('/api/x', {})).resolves.toEqual({ success: true });
    await expect(submitForm('/api/x', {}, { timeoutMs: 'soon' })).resolves.toEqual({ success: true });
  });

  it('throws the server error message for a failed response', async () => {
    vi.stubGlobal('fetch', respond(false, { error: 'Nope.' }));
    await expect(submitForm('/api/x', {})).rejects.toThrow('Nope.');
  });

  it('throws a generic message when the failed response has no usable body', async () => {
    vi.stubGlobal('fetch', respond(false, undefined, 500));
    await expect(submitForm('/api/x', {})).rejects.toThrow(
      'Failed to submit form. Please try again.',
    );
  });

  it('turns an aborted request into a timeout message', async () => {
    const abort = Object.assign(new Error('aborted'), { name: 'AbortError' });
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(abort));
    await expect(submitForm('/api/x', {})).rejects.toThrow(
      'Request timed out. Please try again or WhatsApp us.',
    );
  });

  it('aborts a request that takes longer than the timeout', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(
        (url, { signal }) =>
          new Promise((resolve, reject) => {
            signal.addEventListener('abort', () =>
              reject(Object.assign(new Error('aborted'), { name: 'AbortError' })),
            );
          }),
      ),
    );
    await expect(submitForm('/api/x', {}, { timeoutMs: 20 })).rejects.toThrow(
      'Request timed out. Please try again or WhatsApp us.',
    );
  });

  it('explains a request that never reached the server, and rethrows anything else', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')));
    await expect(submitForm('/api/x', {})).rejects.toThrow('We could not reach our server. Check your internet and try again.');

    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(undefined));
    await expect(submitForm('/api/x', {})).rejects.toBeUndefined();
  });
});
