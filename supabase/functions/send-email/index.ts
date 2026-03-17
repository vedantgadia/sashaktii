const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version',
};

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 255;
}

const VALID_INQUIRY_TYPES = [
  'General Inquiry',
  'Coaching',
  'Collaboration',
  'Media',
  'Other',
];

// Simple in-memory rate limiter (per-isolate; not shared across instances)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX = 5; // max 5 requests per IP per window

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  entry.count++;
  if (entry.count > RATE_LIMIT_MAX) {
    return true;
  }
  return false;
}

// Periodically clean up old entries to prevent memory leaks
function cleanupRateLimitMap() {
  const now = Date.now();
  for (const [key, val] of rateLimitMap) {
    if (now > val.resetAt) {
      rateLimitMap.delete(key);
    }
  }
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Rate limiting by IP
    const clientIp = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim()
      || req.headers.get('cf-connecting-ip')
      || 'unknown';

    if (isRateLimited(clientIp)) {
      return new Response(JSON.stringify({ error: 'Too many requests. Please try again later.' }), {
        status: 429,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Cleanup old rate limit entries occasionally
    if (rateLimitMap.size > 1000) {
      cleanupRateLimitMap();
    }

    const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY');
    if (!RESEND_API_KEY) {
      console.error('RESEND_API_KEY not configured');
      return new Response(JSON.stringify({ error: 'Service temporarily unavailable' }), {
        status: 503,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const body = await req.json();
    const { type, data } = body;

    if (!type || !data || typeof data !== 'object') {
      return new Response(JSON.stringify({ error: 'Invalid request' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const adminEmail = 'hello@sashaktii.com';
    const fromEmail = 'noreply@updates.sashaktii.com';

    let emails: { from: string; to: string[]; subject: string; html: string }[] = [];

    if (type === 'contact') {
      const { name, email, inquiry_type, message, phone } = data;

      // Validate required fields
      if (!name || !email || !message) {
        return new Response(JSON.stringify({ error: 'Missing required fields' }), {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      // Validate types and lengths
      if (typeof name !== 'string' || name.length > 200 ||
          typeof email !== 'string' || !isValidEmail(email) ||
          typeof message !== 'string' || message.length > 5000 ||
          (phone && (typeof phone !== 'string' || phone.length > 30)) ||
          (inquiry_type && !VALID_INQUIRY_TYPES.includes(inquiry_type))) {
        return new Response(JSON.stringify({ error: 'Invalid input' }), {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      const safeName = escapeHtml(name.trim());
      const safeEmail = escapeHtml(email.trim());
      const safePhone = phone ? escapeHtml(String(phone).trim()) : 'N/A';
      const safeInquiry = escapeHtml(inquiry_type || 'General Inquiry');
      const safeMessage = escapeHtml(message.trim());

      emails.push({
        from: fromEmail,
        to: [adminEmail],
        subject: `New Enquiry: ${safeInquiry} from ${safeName}`,
        html: `
          <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <div style="background-color: #4A6741; padding: 20px 24px; border-radius: 12px 12px 0 0;">
              <h2 style="color: #ffffff; margin: 0; font-size: 20px;">New Enquiry Received</h2>
              <p style="color: #d4e4d1; margin: 6px 0 0; font-size: 14px;">${safeInquiry}</p>
            </div>
            <div style="background-color: #f9faf8; padding: 24px; border: 1px solid #e2e8e0; border-top: none; border-radius: 0 0 12px 12px;">
              <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
                <tr><td style="padding: 8px 0; color: #6b7280; font-size: 13px; width: 100px;">Name</td><td style="padding: 8px 0; font-weight: 600; color: #1f2937;">${safeName}</td></tr>
                <tr><td style="padding: 8px 0; color: #6b7280; font-size: 13px;">Email</td><td style="padding: 8px 0; color: #1f2937;"><a href="mailto:${safeEmail}" style="color: #4A6741;">${safeEmail}</a></td></tr>
                <tr><td style="padding: 8px 0; color: #6b7280; font-size: 13px;">Phone</td><td style="padding: 8px 0; color: #1f2937;">${safePhone}</td></tr>
              </table>
              <div style="background-color: #ffffff; border-left: 3px solid #4A6741; padding: 16px; border-radius: 6px; margin-bottom: 20px;">
                <p style="margin: 0 0 4px; font-size: 12px; color: #6b7280; text-transform: uppercase; letter-spacing: 0.5px;">Message</p>
                <p style="margin: 0; color: #374151; line-height: 1.6;">${safeMessage}</p>
              </div>
              <div style="text-align: center; padding-top: 8px;">
                <a href="mailto:${safeEmail}" style="display: inline-block; background-color: #4A6741; color: #ffffff; padding: 10px 24px; border-radius: 8px; text-decoration: none; font-size: 14px; font-weight: 500; margin-right: 8px;">Reply via Email</a>
                <a href="https://sashaktii.lovable.app/compatibility-check" style="display: inline-block; background-color: #ffffff; color: #4A6741; padding: 10px 24px; border-radius: 8px; text-decoration: none; font-size: 14px; font-weight: 500; border: 1px solid #4A6741;">Send Compatibility Check</a>
              </div>
            </div>
          </div>
        `,
      });

      emails.push({
        from: fromEmail,
        to: [email.trim()],
        subject: `Thank you for reaching out, ${safeName} 🤍`,
        html: `
          <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #374151;">
            <p style="font-size: 16px; line-height: 1.7;">Hi ${safeName},</p>
            <p style="font-size: 16px; line-height: 1.7;">Thank you for reaching out to SaShaktii. It takes courage to take that first step, and we truly honour that.</p>
            <p style="font-size: 16px; line-height: 1.7;">We have received your message and will get back to you within 24 to 48 hours.</p>
            <p style="font-size: 16px; line-height: 1.7;">If you would like to speak with Archana directly, you can book a time that works for you below.</p>
            <div style="text-align: center; margin: 28px 0;">
              <a href="https://calendly.com/sashaktii/30min" style="display: inline-block; background-color: #4A6741; color: #ffffff; padding: 14px 32px; border-radius: 10px; text-decoration: none; font-size: 15px; font-weight: 600;">Book a Conversation</a>
            </div>
            <p style="font-size: 16px; line-height: 1.7;">Remember, you do not have to navigate this alone. We are here when you are ready.</p>
            <p style="font-size: 16px; line-height: 1.7;">With warmth,<br/>Team SaShaktii</p>
          </div>
        `,
      });
    } else if (type === 'toolkit') {
      const { first_name, email, phone } = data;

      if (!email) {
        return new Response(JSON.stringify({ error: 'Missing required fields' }), {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      if (typeof email !== 'string' || !isValidEmail(email) ||
          (first_name && (typeof first_name !== 'string' || first_name.length > 200)) ||
          (phone && (typeof phone !== 'string' || phone.length > 30))) {
        return new Response(JSON.stringify({ error: 'Invalid input' }), {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      const safeName = first_name ? escapeHtml(String(first_name).trim()) : '';
      const safeEmail = escapeHtml(email.trim());
      const safePhone = phone ? escapeHtml(String(phone).trim()) : 'N/A';

      emails.push({
        from: fromEmail,
        to: [adminEmail],
        subject: `New Toolkit Interest: ${safeName || 'Unknown'}`,
        html: `
          <h2>New Toolkit Interest Recorded</h2>
          <p>A new interest has been recorded for the <strong>Inner Calm Fertility Toolkit</strong>.</p>
          <p><strong>Name:</strong> ${safeName || 'N/A'}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Phone:</strong> ${safePhone}</p>
        `,
      });

      emails.push({
        from: fromEmail,
        to: [email.trim()],
        subject: safeName ? `Thank you for your interest in the Inner Calm Fertility Toolkit, ${safeName} 💛` : `Thank you for your interest in the Inner Calm Fertility Toolkit 💛`,
        html: `
          <p>Hi${safeName ? ` ${safeName}` : ''},</p>
          <p>Thank you so much for expressing your interest in the <strong>Inner Calm Fertility Toolkit</strong>. It means the world to us that you're here. 💛</p>
          <p>We're carefully crafting each resource with love, and you'll be among the first to know when it's ready.</p>
          <p>In the meantime, if you'd like to connect with Archana Khemka for a personal conversation, you can book a convenient time here:<br/>
          <a href="https://calendly.com/sashaktii/30min">Book a Meeting</a></p>
          <p>Remember — you are not alone on this journey.</p>
          <p>With love,<br/>Team SaShaktii</p>
        `,
      });
    } else if (type === 'compatibility') {
      const { name, email, phone, journey_stage, emotional_load, primary_pain, support_level, coping_style, healing_readiness, desired_outcome, buying_readiness, open_text } = data;

      if (!name || !email) {
        return new Response(JSON.stringify({ error: 'Missing required fields' }), {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      if (typeof name !== 'string' || name.length > 200 ||
          typeof email !== 'string' || !isValidEmail(email)) {
        return new Response(JSON.stringify({ error: 'Invalid input' }), {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      const safeName = escapeHtml(name.trim());
      const safeEmail = escapeHtml(email.trim());
      const safePhone = phone ? escapeHtml(String(phone).trim()) : 'N/A';

      const responses = [
        { label: 'Journey Stage', value: journey_stage },
        { label: 'Emotional Load', value: `${emotional_load}/10` },
        { label: 'Primary Pain', value: primary_pain },
        { label: 'Support Level', value: support_level },
        { label: 'Coping Style', value: coping_style },
        { label: 'Healing Readiness', value: healing_readiness },
        { label: 'Desired Outcome', value: desired_outcome },
        { label: 'Buying Readiness', value: `${buying_readiness}/10` },
        { label: 'Open Text', value: open_text || '(not provided)' },
      ];

      const responsesHtml = responses.map(r => `<p><strong>${escapeHtml(r.label)}:</strong> ${escapeHtml(String(r.value))}</p>`).join('\n');

      // Admin email with all responses
      emails.push({
        from: fromEmail,
        to: [adminEmail],
        subject: `New Compatibility Check Submission: ${safeName}`,
        html: `
          <h2>New Inner Bloom Compatibility Check Submission</h2>
          <p>A new Compatibility Check has been submitted. Use these insights to prepare for the meeting.</p>
          <hr/>
          <h3>Contact Details</h3>
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Phone:</strong> ${safePhone}</p>
          <hr/>
          <h3>Responses</h3>
          ${responsesHtml}
          <hr/>
          <p><em>📋 Use these insights to prepare for the clarity call.</em></p>
        `,
      });

      // User thank-you email
      emails.push({
        from: fromEmail,
        to: [email.trim()],
        subject: `Thank you for completing the Inner Bloom Compatibility Check, ${safeName} 🤍`,
        html: `
          <p>Hi ${safeName},</p>
          <p>Thank you so much for taking the time to complete the Inner Bloom Compatibility Check. It takes courage to reflect honestly on where you are — and we truly honour that. 🤍</p>
          <p>Your responses are being reviewed with care, and they'll help us understand how to best support you on your journey.</p>
          <p>If this feels aligned, we'd love to connect with you on a gentle clarity call. You can book a convenient time here:<br/>
          <a href="https://calendly.com/sashaktii/30min">Book Your Clarity Call</a></p>
          <p>Remember — you don't have to do this alone.</p>
          <p>With love,<br/>Team SaShaktii</p>
        `,
      });
    } else {
      return new Response(JSON.stringify({ error: 'Invalid request type' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const results = await Promise.all(
      emails.map((email) =>
        fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${RESEND_API_KEY}`,
          },
          body: JSON.stringify(email),
        })
      )
    );

    const failed = results.filter((r) => !r.ok);
    if (failed.length > 0) {
      const errorText = await failed[0].text();
      console.error('Resend error:', errorText);
      return new Response(JSON.stringify({ error: 'Failed to send emails' }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify({ success: true }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error:', error);
    return new Response(JSON.stringify({ error: 'An unexpected error occurred' }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
