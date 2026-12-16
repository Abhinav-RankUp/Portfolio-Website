import nodemailer from 'nodemailer';

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character]);
}

export async function sendContactNotification(contact) {
  const { EMAIL_USER, EMAIL_APP_PASSWORD, CONTACT_RECEIVER_EMAIL } = process.env;

  if (!EMAIL_USER || !EMAIL_APP_PASSWORD || !CONTACT_RECEIVER_EMAIL) {
    throw new Error('Email configuration is incomplete. Check the email variables in server/.env.');
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: EMAIL_USER,
      pass: EMAIL_APP_PASSWORD.replace(/\s/g, ''),
    },
  });

  const safeName = escapeHtml(contact.name);
  const safeEmail = escapeHtml(contact.email);
  const safeSubject = escapeHtml(contact.subject);
  const safeMessage = escapeHtml(contact.message).replace(/\r?\n/g, '<br>');

  await transporter.sendMail({
    from: `Portfolio Contact <${EMAIL_USER}>`,
    to: CONTACT_RECEIVER_EMAIL,
    replyTo: contact.email,
    subject: `Portfolio contact: ${contact.subject}`,
    text: [
      `Name: ${contact.name}`,
      `Email: ${contact.email}`,
      `Subject: ${contact.subject}`,
      '',
      contact.message,
    ].join('\n'),
    html: `
      <h2>New portfolio contact message</h2>
      <p><strong>Name:</strong> ${safeName}</p>
      <p><strong>Email:</strong> ${safeEmail}</p>
      <p><strong>Subject:</strong> ${safeSubject}</p>
      <p><strong>Message:</strong><br>${safeMessage}</p>
    `,
  });
}
