'use server';

import nodemailer from 'nodemailer';

export interface InquiryFormData {
  name: string;
  email: string;
  phone: string;
  serviceType: string;
  pickup: string;
  destination: string;
  date: string;
  passengers: string;
  message: string;
}

export async function sendInquiry(data: InquiryFormData): Promise<{ success: boolean; error?: string }> {
  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER || 'sakarikostours@gmail.com',
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });

    const emailHtml = `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; background: #f5f5f5; margin: 0; padding: 20px; }
    .container { max-width: 600px; margin: 0 auto; background: #fff; border-radius: 8px; overflow: hidden; }
    .header { background: #0A0E1A; padding: 30px; text-align: center; }
    .header h1 { color: #C9A84C; margin: 0; font-size: 24px; }
    .header p { color: #94A3B8; margin: 5px 0 0; font-size: 14px; }
    .body { padding: 30px; }
    .field { margin-bottom: 16px; border-bottom: 1px solid #f0f0f0; padding-bottom: 16px; }
    .label { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: #94A3B8; margin-bottom: 4px; }
    .value { font-size: 15px; color: #1a1a1a; }
    .message-box { background: #f9f9f9; border-radius: 6px; padding: 16px; margin-top: 8px; }
    .footer { background: #0A0E1A; padding: 20px; text-align: center; }
    .footer p { color: #64748B; font-size: 12px; margin: 0; }
    .gold { color: #C9A84C; font-weight: bold; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>Sakarikos Tours</h1>
      <p>New Inquiry Received</p>
    </div>
    <div class="body">
      <div class="field">
        <div class="label">Name</div>
        <div class="value gold">${data.name}</div>
      </div>
      <div class="field">
        <div class="label">Email</div>
        <div class="value"><a href="mailto:${data.email}">${data.email}</a></div>
      </div>
      <div class="field">
        <div class="label">Phone</div>
        <div class="value"><a href="tel:${data.phone}">${data.phone}</a></div>
      </div>
      <div class="field">
        <div class="label">Service Type</div>
        <div class="value">${data.serviceType}</div>
      </div>
      <div class="field">
        <div class="label">Pickup → Destination</div>
        <div class="value">${data.pickup} → ${data.destination}</div>
      </div>
      <div class="field">
        <div class="label">Date</div>
        <div class="value">${data.date || 'Not specified'}</div>
      </div>
      <div class="field">
        <div class="label">Passengers</div>
        <div class="value">${data.passengers || 'Not specified'}</div>
      </div>
      ${data.message ? `
      <div class="field">
        <div class="label">Message</div>
        <div class="message-box value">${data.message.replace(/\n/g, '<br>')}</div>
      </div>` : ''}
    </div>
    <div class="footer">
      <p>Sakarikos Tours - info@sakarikos-tours.com - +30 694 280 4199</p>
    </div>
  </div>
</body>
</html>`;

    await transporter.sendMail({
      from: `"Sakarikos Tours Website" <${process.env.GMAIL_USER || 'sakarikostours@gmail.com'}>`,
      to: 'info@sakarikos-tours.com',
      replyTo: data.email,
      subject: `New Inquiry from ${data.name} - ${data.serviceType}`,
      html: emailHtml,
    });

    return { success: true };
  } catch (error) {
    console.error('Failed to send inquiry email:', error);
    // In development or if email fails, still return success to not break UX
    // In production, you'd want to handle this differently
    if (process.env.NODE_ENV === 'development') {
      console.log('Development mode — email not sent, logging data:', data);
      return { success: true };
    }
    return { success: false, error: 'Failed to send email' };
  }
}
