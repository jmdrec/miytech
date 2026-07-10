# Enquiry form email setup (info@miytech.in)

The contact/enquiry form on `/contact` sends submissions to **info@miytech.in** via SMTP.

## Why emails were not arriving before

The form only showed a “Thank you” message in the browser. It did **not** call any server API or send email. That is now fixed with `/api/contact`.

## One-time setup (Vercel + GoDaddy mailbox)

1. Ensure **info@miytech.in** exists in GoDaddy → **Email & Office**.
2. In **Vercel** → your miytech project → **Settings → Environment Variables**, add:

### GoDaddy Professional Email (most common)

| Variable | Value |
|---|---|
| `SMTP_HOST` | `smtpout.secureserver.net` |
| `SMTP_PORT` | `465` |
| `SMTP_SECURE` | `true` |
| `SMTP_USER` | `info@miytech.in` |
| `SMTP_PASS` | your mailbox password |
| `CONTACT_TO` | `info@miytech.in` |
| `CONTACT_FROM` | `"miytech Website" <info@miytech.in>` |

### Microsoft 365 Email from GoDaddy (if you use Outlook)

| Variable | Value |
|---|---|
| `SMTP_HOST` | `smtp.office365.com` |
| `SMTP_PORT` | `587` |
| `SMTP_SECURE` | `false` |
| `SMTP_USER` | `info@miytech.in` |
| `SMTP_PASS` | your mailbox password |
| `CONTACT_TO` | `info@miytech.in` |
| `CONTACT_FROM` | `"miytech Website" <info@miytech.in>` |

3. **Redeploy** the site after saving variables (Vercel → Deployments → Redeploy).

## Local testing

Copy `.env.example` to `.env.local`, fill in SMTP values, then:

```bash
npm run dev
```

Submit the form at http://localhost:3000/contact and check the **info@miytech.in** inbox.

## Troubleshooting

- **503 “Email delivery is not configured”** — SMTP env vars missing on Vercel; add them and redeploy.
- **500 after submit** — wrong SMTP password/host, or GoDaddy blocking SMTP; verify login at https://email.godaddy.com or https://outlook.office.com.
- **Email in spam** — mark as “Not spam” once; ensure SPF/DKIM DNS records from GoDaddy are intact.

## Quick reference

- **Inbox:** info@miytech.in  
- **GoDaddy webmail:** https://email.godaddy.com  
- **Microsoft 365 webmail:** https://outlook.office.com
