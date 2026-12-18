 /**
 * Server-side Vercel Serverless Function for Visitor Contact Form
 * Sends notifications via Resend API using server-only environment variables.
 */

const ALLOWED_PURPOSES = new Set([
  'Freelance Project',
  'UI/UX Design',
  'Frontend Development',
  'Internship Opportunity',
  'Collaboration',
  'General Inquiry',
]);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Basic in-memory rate limiting per IP (best-effort across warm instances)
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const rateLimitStore = new Map();

function getClientIp(req) {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

function isRateLimited(ip) {
  const now = Date.now();
  const entry = rateLimitStore.get(ip);
  if (!entry || now - entry.windowStart > RATE_LIMIT_WINDOW_MS) {
    rateLimitStore.set(ip, { windowStart: now, count: 1 });
    return false;
  }
  if (entry.count >= RATE_LIMIT_MAX) {
    return true;
  }
  entry.count += 1;
  return false;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function stripLineBreaks(str) {
  return String(str).replace(/[\r\n]+/g, ' ').trim();
}

export default async function handler(req, res) {
  const allowedOrigin = process.env.ALLOWED_ORIGIN;
  if (allowedOrigin) {
    res.setHeader('Access-Control-Allow-Origin', allowedOrigin);
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  }

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const clientIp = getClientIp(req);
  if (isRateLimited(clientIp)) {
    return res.status(429).json({
      error: 'Too many requests. Please wait a few minutes before trying again.',
    });
  }

  let body = {};
  if (typeof req.body === 'string') {
    try {
      body = JSON.parse(req.body || '{}');
    } catch {
      return res.status(400).json({ error: 'Invalid request payload.' });
    }
  } else if (req.body && typeof req.body === 'object') {
    body = req.body;
  }

  // Honeypot spam check
  if (typeof body.company === 'string' && body.company.trim().length > 0) {
    return res.status(400).json({ error: 'Invalid submission.' });
  }

  const name = stripLineBreaks(body.name || '');
  const email = stripLineBreaks(body.email || '');
  const purpose = stripLineBreaks(body.purpose || '');
  const message = String(body.message || '').trim();

  if (name.length < 2 || name.length > 100) {
    return res.status(400).json({ error: 'Please provide a valid full name (2-100 characters).' });
  }

  if (!EMAIL_REGEX.test(email) || email.length > 254) {
    return res.status(400).json({ error: 'Please provide a valid email address.' });
  }

  if (!ALLOWED_PURPOSES.has(purpose)) {
    return res.status(400).json({ error: 'Please select a valid contact purpose.' });
  }

  if (message.length < 10 || message.length > 3000) {
    return res.status(400).json({ error: 'Message must be between 10 and 3000 characters.' });
  }

  const resendApiKey = (process.env.RESEND_API_KEY || '').trim();
  const receiverEmail = (process.env.CONTACT_RECEIVER_EMAIL || '').trim();
  const fromEmail =
    (process.env.CONTACT_FROM_EMAIL || '').trim() ||
    'Portfolio Contact <onboarding@resend.dev>';

  if (!resendApiKey || !receiverEmail) {
    return res.status(503).json({
      error: 'Email service is not configured yet. Please reach out directly via email.',
    });
  }

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safePurpose = escapeHtml(purpose);
  const safeMessage = escapeHtml(message).replace(/\n/g, '<br />');

  try {
    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [receiverEmail],
        reply_to: email,
        subject: `[Portfolio] ${purpose} — ${name}`,
        html: `
          <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #14141a;">
            <h2 style="margin-bottom: 12px;">New Portfolio Inquiry</h2>
            <p><strong>Name:</strong> ${safeName}</p>
            <p><strong>Email:</strong> ${safeEmail}</p>
            <p><strong>Purpose:</strong> ${safePurpose}</p>
            <hr style="border: 0; border-top: 1px solid #e2e2ea; margin: 16px 0;" />
            <p><strong>Message:</strong></p>
            <p>${safeMessage}</p>
          </div>
        `,
        text: `New Portfolio Inquiry\n\nName: ${name}\nEmail: ${email}\nPurpose: ${purpose}\n\nMessage:\n${message}`,
      }),
    });

    if (!resendResponse.ok) {
      return res.status(502).json({
        error: 'Failed to deliver email. Please try again later or email directly.',
      });
    }

    return res.status(200).json({
      message: 'Thank you! Your message has been sent successfully.',
    });
  } catch {
    return res.status(500).json({
      error: 'An unexpected error occurred while sending your message.',
    });
  }
}
