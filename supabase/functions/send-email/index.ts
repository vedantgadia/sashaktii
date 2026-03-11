const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version',
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY');
    if (!RESEND_API_KEY) {
      throw new Error('RESEND_API_KEY not configured');
    }

    const { type, data } = await req.json();

    const adminEmail = 'sashaktii9@gmail.com';
    const fromEmail = 'onboarding@resend.dev'; // Change to your verified domain email later

    let emails: { from: string; to: string[]; subject: string; html: string }[] = [];

    if (type === 'contact') {
      const { name, email, inquiry_type, message, phone } = data;

      // Email to admin
      emails.push({
        from: fromEmail,
        to: [adminEmail],
        subject: `New Contact Form: ${inquiry_type} from ${name}`,
        html: `
          <h2>New Contact Submission</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone || 'N/A'}</p>
          <p><strong>Inquiry Type:</strong> ${inquiry_type}</p>
          <p><strong>Message:</strong></p>
          <p>${message}</p>
        `,
      });

      // Email to user
      emails.push({
        from: fromEmail,
        to: [email],
        subject: `Thank you for reaching out to SaShaktii`,
        html: `
          <p>Hi,</p>
          <p>Thank you for reaching out to SaShaktii. We've received your message and will review it shortly.</p>
          <p>If you've already scheduled a meeting, wonderful — we look forward to speaking with you.</p>
          <p>If not, you can book a convenient time to connect with Archana Khemka using the link below:<br/>
          <a href="https://calendly.com/sashaktii9/30min">https://calendly.com/sashaktii9/30min</a></p>
          <p>Looking forward to speaking with you.</p>
          <p>Best regards,<br/>Team SaShaktii</p>
        `,
      });
    } else if (type === 'toolkit') {
      const { first_name, email, phone } = data;

      // Email to admin
      emails.push({
        from: fromEmail,
        to: [adminEmail],
        subject: `New Toolkit Download: ${first_name}`,
        html: `
          <h2>New Toolkit Download Request</h2>
          <p><strong>Name:</strong> ${first_name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone || 'N/A'}</p>
        `,
      });

      // Email to user
      emails.push({
        from: fromEmail,
        to: [email],
        subject: `Your Inner Calm Fertility Toolkit is here, ${first_name} 💛`,
        html: `
          <h2>Welcome, ${first_name}!</h2>
          <p>Thank you for downloading the Inner Calm Fertility Toolkit.</p>
          <p>We're preparing your toolkit and it will arrive in your inbox shortly.</p>
          <p>In the meantime, know that you are not alone on this journey. 💛</p>
          <p>With love,<br/>Team Sashaktii</p>
        `,
      });
    }

    // Send all emails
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
      return new Response(JSON.stringify({ error: 'Failed to send some emails', details: errorText }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify({ success: true }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error:', error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
