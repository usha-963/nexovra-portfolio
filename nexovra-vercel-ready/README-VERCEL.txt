NEXOVRA — Vercel deployment

This version replaces Netlify Forms with a Vercel serverless API endpoint and Resend email delivery.

Deploy:
1. Import this folder into a GitHub repository (recommended), then import that repository in Vercel.
2. Framework preset: Other. Build command: leave blank. Output directory: leave blank (project root).
3. In Vercel Project Settings → Environment Variables, add:
   RESEND_API_KEY = your Resend API key
   RESEND_FROM = a sender address on a domain verified in Resend, e.g. NEXOVRA <hello@your-verified-domain.com>
4. Redeploy after adding the variables.
5. Test the contact form. Messages are sent to contact.nexovra@gmail.com.

Important:
- Do not publish without setting both environment variables. The form will show a configuration error until then.
- Resend requires a verified sending domain for production delivery. Verify a domain you control in https://resend.com/domains.
- Keep the API key private. Never put it in index.html or frontend JavaScript.
- Netlify Forms will no longer process this Vercel version.
