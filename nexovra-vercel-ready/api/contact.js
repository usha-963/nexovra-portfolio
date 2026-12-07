export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { name, email, business, message } = req.body || {};
  if (!name || !email || !message) {
    return res.status(400).json({ error: "Please complete the required fields." });
  }
  if (!process.env.RESEND_API_KEY || !process.env.RESEND_FROM) {
    return res.status(500).json({ error: "Email service is not configured yet. Please try again later." });
  }

  const safe = (value = "") => String(value).replace(/[<>]/g, "").slice(0, 4000);
  const payload = {
    from: process.env.RESEND_FROM,
    to: ["contact.nexovra@gmail.com"],
    reply_to: safe(email),
    subject: "New NEXOVRA website enquiry",
    text: `New enquiry from your NEXOVRA portfolio\\n\\nName: ${safe(name)}\\nEmail: ${safe(email)}\\nBusiness: ${safe(business || "Not provided")}\\n\\nMessage:\\n${safe(message)}`
  };

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });
    if (!response.ok) {
      const detail = await response.text();
      console.error("Resend error:", detail);
      return res.status(502).json({ error: "Email could not be sent. Please try again or email contact.nexovra@gmail.com." });
    }
    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Unable to send your message right now." });
  }
}
