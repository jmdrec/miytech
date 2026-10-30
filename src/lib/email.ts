import nodemailer from 'nodemailer';

export type EnquiryPayload = {
  name: string;
  phone: string;
  email?: string;
  course: string;
  message?: string;
};

function getSmtpConfig() {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    return null;
  }

  const port = Number(process.env.SMTP_PORT ?? '465');
  const secure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE === 'true'
      : port === 465;

  return { host, port, secure, user, pass };
}

export function isEmailConfigured(): boolean {
  return getSmtpConfig() !== null;
}

export async function sendEnquiryEmail(payload: EnquiryPayload) {
  const smtp = getSmtpConfig();
  if (!smtp) {
    throw new Error('Email is not configured on the server.');
  }

  const to = process.env.CONTACT_TO ?? 'info@miytech.in';
  const from =
    process.env.CONTACT_FROM ?? `"miytech Website" <${smtp.user}>`;

  const transporter = nodemailer.createTransport({
    host: smtp.host,
    port: smtp.port,
    secure: smtp.secure,
    auth: {
      user: smtp.user,
      pass: smtp.pass,
    },
  });

  const lines = [
    'New program enquiry from miytech.in',
    '',
    `Name: ${payload.name}`,
    `Phone: ${payload.phone}`,
    `Email: ${payload.email || 'Not provided'}`,
    `Program: ${payload.course}`,
    '',
    'Message:',
    payload.message?.trim() || 'No message provided.',
    '',
    `Submitted at: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST`,
  ];

  await transporter.sendMail({
    from,
    to,
    replyTo: payload.email || undefined,
    subject: `New enquiry: ${payload.course} — ${payload.name}`,
    text: lines.join('\n'),
    html: `
      <h2>New program enquiry from miytech.in</h2>
      <p><strong>Name:</strong> ${escapeHtml(payload.name)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(payload.phone)}</p>
      <p><strong>Email:</strong> ${escapeHtml(payload.email || 'Not provided')}</p>
      <p><strong>Program:</strong> ${escapeHtml(payload.course)}</p>
      <p><strong>Message:</strong></p>
      <p>${escapeHtml(payload.message?.trim() || 'No message provided.').replace(/\n/g, '<br>')}</p>
      <hr>
      <p style="color:#666;font-size:12px;">Submitted at ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST</p>
    `,
  });
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
