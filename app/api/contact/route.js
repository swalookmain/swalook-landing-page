import { NextResponse } from 'next/server';
import { clean, emailTeam, isBot, isConfigured, isEmail, referralRows, tooMany } from '@/lib/lead-email';

const refuse = (error, status = 400) => NextResponse.json({ error }, { status });

export async function POST(request) {
  try {
    const body = await request.json();
    if (isBot(body)) return NextResponse.json({ success: true });

    const name = clean(body.name, 120);
    const salonName = clean(body.salonName, 160);
    const mobile = clean(body.mobile, 40);
    const email = clean(body.email, 254);

    if (!name || !salonName || !mobile || !email) return refuse('Please complete all required fields.');
    if (!isEmail(email)) return refuse('Please enter a valid email address.');
    if (tooMany(request)) return refuse('Too many requests. Please try again in a few minutes, or call us on +91 98701 03761.', 429);

    if (!isConfigured()) {
      console.error('Contact form email configuration is missing.');
      return refuse('The contact service is temporarily unavailable. Please call us on +91 98701 03761.', 503);
    }

    const sent = await emailTeam({
      subject: `New demo request from ${name} (${salonName})`,
      heading: 'New demo request',
      rows: [
        ['Name', name],
        ['Salon name', salonName],
        ['Phone number', mobile],
        ['Email', email],
        ['City', clean(body.city, 80) || 'Not provided'],
        ['Number of branches', clean(body.branches, 20) || 'Not provided'],
        ['Current software', clean(body.currentSoftware, 160) || 'Not provided'],
        ['Message', clean(body.message, 2000) || 'Not provided'],
        ...referralRows(body),
      ],
      replyTo: email,
    });
    return sent ? NextResponse.json({ success: true }) : refuse('Unable to send your message right now.', 502);
  } catch (error) {
    console.error('Contact form request failed:', error);
    return refuse('Unable to process your message right now.');
  }
}
