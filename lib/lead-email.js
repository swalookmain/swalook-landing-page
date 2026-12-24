/* Shared by the contact and free trial routes: cleaning, spam guard and the email itself. */

const RECIPIENT = 'info@swalook.in';
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_VISITOR = 8;

/** Best effort, per server instance. */
const recent = new Map();

export function clean(value, maxLength) {
  return String(value || '').trim().slice(0, maxLength);
}

export const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

/** Only people leave this hidden field empty. */
export const isBot = (body) => Boolean(clean(body.company_website, 200));

export function tooMany(request, now = Date.now()) {
  const visitor = (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() || request.headers.get('x-real-ip');
  if (!visitor) return false;
  for (const [key, times] of recent) {
    if (now - times.at(-1) > WINDOW_MS) recent.delete(key);
  }
  const times = (recent.get(visitor) || []).filter((time) => now - time < WINDOW_MS);
  if (times.length >= MAX_PER_VISITOR) return true;
  recent.set(visitor, [...times, now]);
  return false;
}

/** Rows about who recommended Swalook; left out when nobody did. */
export function referralRows(body) {
  const code = (value) => clean(value, 40).toLowerCase().replace(/[^a-z0-9-]/g, '');
  return [
    ['Referred by code', code(body.referredBy)],
    ['Their own share code', code(body.shareCode)],
  ].filter(([, value]) => value);
}

export const isConfigured = () => Boolean(process.env.RESEND_API_KEY && process.env.RESEND_FROM_EMAIL);

function escapeHtml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/** Emails the team. Resolves to true once the provider has accepted it. */
export async function emailTeam({ subject, heading, rows, replyTo }) {
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: process.env.RESEND_FROM_EMAIL,
      to: [RECIPIENT],
      reply_to: replyTo,
      subject,
      text: rows.map(([label, value]) => `${label}: ${value}`).join('\n'),
      html: `<h2>${escapeHtml(heading)}</h2>${rows
        .map(([label, value]) => `<p><strong>${escapeHtml(label)}:</strong> ${escapeHtml(value)}</p>`)
        .join('')}`,
    }),
  });
  if (!response.ok) console.error('Resend email failed:', await response.text());
  return response.ok;
}
