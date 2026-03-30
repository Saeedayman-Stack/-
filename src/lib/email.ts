import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY || 're_placeholder');

export const sendInquiryNotification = async (inquiryData: {
  name: string;
  email: string;
  phone: string;
  message: string;
  propertyTitle: string;
}) => {
  if (!process.env.RESEND_API_KEY || process.env.RESEND_API_KEY === 're_placeholder') {
    console.log('RESEND_API_KEY not found or placeholder, skipping email notification.');
    return;
  }

  try {
    const { data, error } = await resend.emails.send({
      from: 'LuxeEstate <onboarding@resend.dev>', // In production, use your verified domain
      to: [process.env.ADMIN_NOTIFICATION_EMAIL || 'admin@example.com'],
      subject: `New Inquiry: ${inquiryData.propertyTitle}`,
      html: `
        <div style="font-family: serif; color: #121212; max-width: 600px; margin: 0 auto; border: 1px solid #2C2C2C; padding: 40px; background-color: #F5F5F5;">
          <h1 style="font-size: 24px; color: #D4AF37; margin-bottom: 24px;">New Property Inquiry</h1>
          <p style="font-size: 16px; margin-bottom: 8px;"><strong>Property:</strong> ${inquiryData.propertyTitle}</p>
          <hr style="border: 0; border-top: 1px solid #2C2C2C; margin: 24px 0;" />
          <p style="font-size: 16px; margin-bottom: 8px;"><strong>From:</strong> ${inquiryData.name}</p>
          <p style="font-size: 16px; margin-bottom: 8px;"><strong>Email:</strong> ${inquiryData.email}</p>
          <p style="font-size: 16px; margin-bottom: 8px;"><strong>Phone:</strong> ${inquiryData.phone}</p>
          <div style="background-color: #1E1E1E; color: #F5F5F5; padding: 20px; border-radius: 8px; margin-top: 24px;">
            <p style="font-size: 14px; line-height: 1.6;">${inquiryData.message}</p>
          </div>
          <p style="font-size: 12px; color: #996515; margin-top: 32px; text-align: center;">LUXE ESTATE | Premium Real Estate Platform</p>
        </div>
      `,
    });

    if (error) {
      console.error('Error sending email:', error);
    }
  } catch (err) {
    console.error('Error in sendInquiryNotification:', err);
  }
};
