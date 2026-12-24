/**
 * Shared form validation helpers for Swalook landing pages.
 * Uses native React state — no external form library needed.
 */

export function validateField(field, value) {
  const trimmed = (value || '').trim();

  switch (field) {
    case 'name':
    case 'fullName':
    case 'businessName':
    case 'salonName': {
      if (!trimmed) {
        const label = { salonName: 'Salon name', businessName: 'Business name' }[field] || 'Name';
        return `${label} is required`;
      }
      if (trimmed.length < 2) return 'Must be at least 2 characters';
      if (/^\d+$/.test(trimmed)) {
        const label = { salonName: 'Salon name', businessName: 'Business name' }[field] || 'Name';
        return `Please enter a valid ${label.toLowerCase()}`;
      }
      return '';
    }

    case 'city': {
      // Optional
      if (trimmed && trimmed.length < 2) return 'City must be at least 2 characters';
      return '';
    }

    case 'email': {
      if (!trimmed) return 'Email is required';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return 'Please enter a valid email';
      return '';
    }

    case 'phone':
    case 'mobile': {
      if (!trimmed) return 'Phone number is required';
      // Accept +91-prefixed, spaces, dashes; Indian mobile: 10 digits starting with 6-9
      const cleaned = trimmed.replace(/[\s\-+()]/g, '');
      if (/^(91)?[6-9]\d{9}$/.test(cleaned) || /^[6-9]\d{9}$/.test(cleaned)) return '';
      if (!/^\d+$/.test(cleaned)) return 'Invalid phone number format';
      return 'Please enter a valid 10-digit mobile number';
    }

    case 'message': {
      if (trimmed && trimmed.length > 2000) return 'Message is too long (max 2000 chars)';
      return '';
    }

    default:
      return '';
  }
}

/** 9876543210 becomes +91 98765 43210. Anything that is not a full Indian mobile number stays as typed. */
export function formatPhone(value) {
  const digits = (value || '').replace(/\D/g, '').replace(/^(?:0|91)(?=[6-9]\d{9}$)/, '');
  return /^[6-9]\d{9}$/.test(digits) ? `+91 ${digits.slice(0, 5)} ${digits.slice(5)}` : value;
}

const MAIL_TYPOS = {
  'gmail.com': /^(g(a|e|i)?m(a|e|i)*l?|gm(a|i)+l|gnail|gmaill|gmal|gmial|gamil|gmsil|gmqil)\.(com|co|con|cm|in|om|comm)$/,
  'yahoo.com': /^(yaho|yahooo|yhaoo|yaoo|yhoo|yahoo)\.(com|co|con|cm|om)$/,
  'hotmail.com': /^(hotmial|hotmal|hotmil|hotmaill|homail|hotmail)\.(com|co|con|cm|om)$/,
  'outlook.com': /^(outlok|outloo|outlool|outllok|outlook)\.(com|co|con|cm|om)$/,
};

/** "riya@gmial.com" gives "riya@gmail.com"; an empty string when nothing looks mistyped. */
export function suggestEmail(value) {
  const [name, domain, ...rest] = (value || '').trim().split('@');
  if (!name || !domain || rest.length) return '';
  const typed = domain.toLowerCase();
  const meant = Object.keys(MAIL_TYPOS).find((right) => typed !== right && MAIL_TYPOS[right].test(typed));
  return meant ? `${name}@${meant}` : '';
}

export function validateForm(fields, data) {
  const errors = {};
  let isValid = true;

  for (const field of fields) {
    const error = validateField(field, data[field]);
    if (error) {
      errors[field] = error;
      isValid = false;
    }
  }

  return { errors, isValid };
}

export async function submitForm(endpoint, data, options = {}) {
  const timeoutMs = Number.isFinite(options.timeoutMs) ? options.timeoutMs : 15000;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
      // The request still arrives if the visitor leaves the page while it is being sent.
      keepalive: true,
      signal: controller.signal,
    });

    const result = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(result.error || 'Failed to submit form. Please try again.');
    }

    return result;
  } catch (err) {
    if (err?.name === 'AbortError') {
      throw new Error('Request timed out. Please try again or WhatsApp us.');
    }
    // What browsers throw when the request never reached the server ("Failed to fetch").
    if (err instanceof TypeError) {
      throw new Error('We could not reach our server. Check your internet and try again.');
    }
    throw err;
  } finally {
    clearTimeout(timer);
  }
}
