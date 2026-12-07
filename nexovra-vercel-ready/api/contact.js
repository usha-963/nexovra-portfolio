
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { name, email, business, message } = req.body || {};

  if (!name || !email || !message) {
    return res.status(400).json({
      error: "Please complete the required fields."
    });
  }

  if (!process.env.RESEND_API_KEY || !process.env.RESEND_FROM) {
    return res.status(500).json({
      error: "Email service is not configured yet. Please try again later."
    });
  }

  const safe = (value = "") =>
    String(value).slice(0, 4000);

  const escapeHtml = (value = "") =>
    safe(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");

  const cleanName = safe(name);
  const cleanEmail = safe(email);
  const cleanBusiness = safe(business || "Not provided");
  const cleanMessage = safe(message);

  const payload = {
    from: process.env.RESEND_FROM,
    to: ["contact.nexovra@gmail.com"],
    reply_to: cleanEmail,
    subject: `New NEXOVRA website enquiry from ${cleanName}`,

    text: `NEW NEXOVRA WEBSITE ENQUIRY

A new potential client has contacted you through your portfolio.

CONTACT DETAILS
Name: ${cleanName}
Email: ${cleanEmail}
Business: ${cleanBusiness}

MESSAGE
${cleanMessage}

---
Received through the NEXOVRA portfolio contact form.`,

    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; color: #222; line-height: 1.6;">
        <div style="background: #17132d; padding: 24px; border-radius: 12px 12px 0 0;">
          <h2 style="color: #ffffff; margin: 0;">NEXOVRA</h2>
          <p style="color: #c8b8ff; margin-bottom: 0;">New Website Enquiry</p>
        </div>

        <div style="padding: 24px; border: 1px solid #e5e5e5;">
          <p>A new potential client has contacted you through your portfolio.</p>

          <h3 style="color: #6541c8;">Contact Details</h3>
          <p><strong>Name:</strong> ${escapeHtml(cleanName)}</p>
          <p><strong>Email:</strong> <a href="mailto:${escapeHtml(cleanEmail)}">${escapeHtml(cleanEmail)}</a></p>
          <p><strong>Business:</strong> ${escapeHtml(cleanBusiness)}</p>

          <h3 style="color: #6541c8;">Message</h3>
          <div style="background: #f5f3fc; padding: 16px; border-radius: 8px; white-space: pre-wrap;">${escapeHtml(cleanMessage)}</div>

          <p style="margin-top: 24px; color: #777; font-size: 12px;">
            Received through the NEXOVRA portfolio contact form.
          </p>
        </div>
      </div>
    `
  };

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      const detail = await response.text();
      console.error("Resend error:", detail);

      return res.status(502).json({
        error: "Email could not be sent. Please try again or email contact.nexovra@gmail.com."
      });
    }

    return res.status(200).json({ ok: true });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error: "Unable to send your message right now."
    });
  }
}
