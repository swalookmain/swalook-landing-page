import { NextResponse } from 'next/server';
import { clean, emailTeam, isBot, isConfigured, isEmail, referralRows, tooMany } from '@/lib/lead-email';

const refuse = (error, status = 400) => NextResponse.json({ error }, { status });

/**
 * Two kinds of request, both emailed to the team:
 * the trial request itself, and (`step: 'setup'`) the optional answers given on the thank-you screen.
 */
export async function POST(request) {
  try {
    const body = await request.json();
    if (isBot(body)) return NextResponse.json({ success: true });

    const isSetup = body.step === 'setup';
    const name = clean(body.name, 120);
    const salonName = clean(body.salonName, 160);
    const phone = clean(body.phone, 40);
    const email = clean(body.email, 254);

    if (!name || !salonName || !phone || !email) return refuse('Please complete all required fields.');
    if (!isEmail(email)) return refuse('Please enter a valid email address.');
    if (tooMany(request)) return refuse('Too many requests. Please try again in a few minutes, or call us on +91 98701 03761.', 429);

    if (!isConfigured()) {
      console.error('Free trial email configuration is missing.');
      return refuse('Free trial sign-up is temporarily unavailable. Please call us on +91 98701 03761.', 503);
    }

    const rows = [
      ['Name', name],
      ['Salon name', salonName],
      ['Phone number', phone],
      ['Email', email],
    ];
    if (isSetup) {
      const first = (Array.isArray(body.first) ? body.first : []).slice(0, 8).map((item) => clean(item, 60)).filter(Boolean);
      rows.push(
        ['Number of branches', clean(body.branches, 20) || 'Not provided'],
        ['Uses today', clean(body.currentSoftware, 60) || 'Not provided'],
        ['Wants to start with', first.join(', ') || 'Not provided'],
      );
    } else {
      rows.push(['City', clean(body.city, 80) || 'Not provided'], ...referralRows(body));
    }

    const sent = await emailTeam({
      subject: `${isSetup ? 'Trial setup details' : 'New free trial request'} from ${name} (${salonName})`,
      heading: isSetup ? 'Trial setup details' : 'New free trial request',
      rows,
      replyTo: email,
    });
    return sent ? NextResponse.json({ success: true }) : refuse('Unable to send your request right now.', 502);
  } catch (error) {
    console.error('Free trial request failed:', error);
    return refuse('Unable to process your request right now.');
  }
}
