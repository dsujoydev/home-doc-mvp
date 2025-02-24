'use server';
import { Resend } from 'resend';

export async function sendEmail({
  to,
  subject,
  text,
}: {
  to: string;
  subject: string;
  text: string;
}) {
  if (!process.env.RESEND_API_KEY) {
    throw new Error('RESEND_API_KEY environment variable is not set');
  }
  if (!process.env.EMAIL_FROM) {
    throw new Error('EMAIL_FROM environment variable is not set');
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  //   sgMail.setApiKey(process.env.SENDGRID_API_KEY);

  const message = {
    to: to.toLowerCase().trim(),
    // from: process.env.EMAIL_FROM,
    from: 'onboarding@resend.dev',
    subject: subject.trim(),
    text: text.trim(),
  };

  try {
    const { data, error } = await resend.emails.send(message);

    if (error) {
      throw new Error(error.message);
    }

    return {
      success: true,
      messageId: data?.id,
    };
  } catch (error) {
    console.error('Error sending email:', error);
    return {
      success: false,
      message: 'Failed to send email. Please try again later.',
    };
  }
}
