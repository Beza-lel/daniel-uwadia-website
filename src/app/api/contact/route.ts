import { NextResponse } from 'next/server';

const RATE_LIMIT_WINDOW = 60_000;
const MAX_REQUESTS = 5;
const requestLog = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = requestLog.get(ip) || [];
  const recent = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW);
  requestLog.set(ip, recent);
  if (recent.length >= MAX_REQUESTS) return true;
  recent.push(now);
  return false;
}

export async function POST(request: Request) {
  try {
    const ip = request.headers.get('x-forwarded-for') || 'unknown';
    if (isRateLimited(ip)) {
      return NextResponse.json({ error: 'Too many requests. Please try again later.' }, { status: 429 });
    }

    const body = await request.json();
    const { name, email, subject, message, consent, source } = body;

    if (!name?.trim() || !email?.trim() || !subject?.trim() || !message?.trim()) {
      return NextResponse.json({ error: 'All fields are required.' }, { status: 400 });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Invalid email address.' }, { status: 400 });
    }

    if (!consent) {
      return NextResponse.json({ error: 'Consent is required.' }, { status: 400 });
    }

    if (name.length > 200 || email.length > 200 || subject.length > 500 || message.length > 5000) {
      return NextResponse.json({ error: 'Input too long.' }, { status: 400 });
    }

    // Email delivery integration point.
    // Configure an email service (e.g., Resend, SendGrid, Nodemailer)
    // and set the API key in .env.local as EMAIL_API_KEY.
    //
    // For now, log the submission:
    console.log('Contact form submission:', {
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      message: message.trim().slice(0, 100) + '...',
      source,
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json({ success: true, message: 'Message received. Thank you!' });
  } catch {
    return NextResponse.json({ error: 'Internal server error.' }, { status: 500 });
  }
}
