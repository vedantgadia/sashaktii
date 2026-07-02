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
              <a href="https://sashaktii.lovable.app/emotional-mapping-call" style="display: inline-block; background-color: #4A6741; color: #ffffff; padding: 14px 32px; border-radius: 10px; text-decoration: none; font-size: 15px; font-weight: 600;">Book a Conversation</a>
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
          <a href="https://sashaktii.lovable.app/emotional-mapping-call">Book a Meeting</a></p>
          <p>Remember, you are not alone on this journey.</p>
          <p>With love,<br/>Team SaShaktii</p>
        `,
      });
    } else if (type === 'product_download') {
      const { first_name, email, phone, product } = data;

      if (!email || !product) {
        return new Response(JSON.stringify({ error: 'Missing required fields' }), {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      if (typeof email !== 'string' || !isValidEmail(email) ||
          typeof product !== 'string' || product.length > 200 ||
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
      const safeProduct = escapeHtml(product.trim());

      emails.push({
        from: fromEmail,
        to: [adminEmail],
        subject: `New Download: ${safeProduct} — ${safeName || safeEmail}`,
        html: `
          <h2>New Toolkit Download</h2>
          <p><strong>Product:</strong> ${safeProduct}</p>
          <p><strong>Name:</strong> ${safeName || 'N/A'}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Phone:</strong> ${safePhone}</p>
        `,
      });

      emails.push({
        from: fromEmail,
        to: [email.trim()],
        subject: `Your download is ready: ${safeProduct} 💛`,
        html: `
          <p>Hi${safeName ? ` ${safeName}` : ''},</p>
          <p>Thank you for downloading <strong>${safeProduct}</strong>. We hope it brings you a moment of calm and clarity. 💛</p>
          <p>If you'd like to speak with Archana directly, you can book a gentle Emotional Mapping Call here:<br/>
          <a href="https://sashaktii.lovable.app/emotional-mapping-call">Book a Meeting</a></p>
          <p>With love,<br/>Team SaShaktii</p>
        `,
      });
    } else if (type === 'compatibility') {
      const {
        name, email, phone,
        journey_stage, journey_duration, age_range, medical_context,
        emotional_load,
        primary_pain, primary_pain_other,
        support_level,
        coping_style, coping_style_other,
        healing_readiness,
        desired_outcome, desired_outcome_other,
        location, referral_source,
        open_text,
      } = data;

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

      const withOther = (val: string, other: string) =>
        val === 'Other' && other ? `Other: ${other}` : (val || '(not provided)');

      const medicalList = Array.isArray(medical_context) && medical_context.length > 0
        ? medical_context.join(' • ')
        : '(not provided)';

      const responses = [
        { q: 'Q1. Which best describes where you are right now?', a: journey_stage },
        { q: 'Q2. How long have you been on this journey?', a: journey_duration },
        { q: 'Q3. How old are you?', a: age_range },
        { q: 'Q4. What has your medical journey looked like so far?', a: medicalList },
        { q: 'Q5. How emotionally heavy does life feel right now? (1 to 10)', a: `${emotional_load}/10` },
        { q: 'Q6. What feels hardest at this moment?', a: withOther(primary_pain, primary_pain_other) },
        { q: 'Q7. How emotionally supported do you feel right now?', a: support_level },
        { q: "Q8. Which statement feels closest to how you're coping?", a: withOther(coping_style, coping_style_other) },
        { q: 'Q9. Are you open to emotional healing tools (breathing, EFT, reflection)?', a: healing_readiness },
        { q: 'Q10. If this journey felt emotionally lighter, what would you want most?', a: withOther(desired_outcome, desired_outcome_other) },
        { q: 'Q11. Where are you based?', a: location || '(not provided)' },
        { q: 'Q12. How did you find SaShaktii?', a: referral_source },
        { q: 'Q13. What would you love to feel different about, starting now?', a: open_text || '(not provided)' },
      ];

      const responsesHtml = responses.map(r => `
        <div style="margin: 14px 0; padding: 12px 14px; background: #faf7f3; border-left: 3px solid #C44779; border-radius: 4px;">
          <p style="margin: 0 0 6px 0; color: #6b7280; font-size: 12px; font-weight: 600;">${escapeHtml(r.q)}</p>
          <p style="margin: 0; color: #1f2937; font-size: 14px; white-space: pre-wrap;">${escapeHtml(String(r.a ?? '(not provided)'))}</p>
        </div>
      `).join('\n');

      // CONFIDENTIAL: send only to Archana's private inbox. Fall back to adminEmail if not configured.
      const archanaPrivate = Deno.env.get('ARCHANA_PRIVATE_EMAIL') || adminEmail;

      emails.push({
        from: fromEmail,
        to: [archanaPrivate],
        subject: `New Compatibility Check from ${safeName}`,
        html: `
          <h2 style="color:#1f2937;">New Compatibility Check Submission</h2>
          <p style="color:#6b7280;font-size:13px;">Confidential. For Archana only.</p>
          <hr/>
          <h3>Contact Details</h3>
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Email:</strong> <a href="mailto:${safeEmail}">${safeEmail}</a></p>
          <p><strong>Phone:</strong> ${safePhone}</p>
          <hr/>
          <h3>Her Answers</h3>
          ${responsesHtml}
        `,
      });

      emails.push({
        from: fromEmail,
        to: [email.trim()],
        subject: `Thank you for completing the Inner Bloom Compatibility Check, ${safeName} 🤍`,
        html: `
          <p>Hi ${safeName},</p>
          <p>Thank you so much for taking the time to complete the Inner Bloom Compatibility Check. It takes courage to reflect honestly on where you are, and we truly honour that. 🤍</p>
          <p>Your responses have gone directly and only to Archana. She will read them with care before your call so you never have to start from the beginning.</p>
          <p>If this feels aligned, you can book your gentle Emotional Mapping Call here:<br/>
          <a href="https://sashaktii.lovable.app/emotional-mapping-call">Book My Emotional Mapping Call →</a></p>
          <p>Remember, you don't have to do this alone.</p>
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
