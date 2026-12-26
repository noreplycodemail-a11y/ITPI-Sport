import transporter from "../config/mailer.js";

const escapeHtml = (text = "") =>
  String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export const sendContactSuccessEmail = async ({ name, email, queryTopic, message }) => {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    throw new Error("EMAIL_USER or EMAIL_PASS missing in .env");
  }

  const safeName = escapeHtml(name);
  const safeTopic = escapeHtml(queryTopic || "General Inquiry");
  const safeMessage = escapeHtml(message || "");

  await transporter.sendMail({
    from: `"ITPI Sports Meet 2027" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "Enquiry Received - 2nd ITPI National Sports Meet 2027",
    text: `Hello ${name},\n\nThank you for contacting the 2nd ITPI National Sports Meet 2027 Secretariat.\nYour enquiry (${queryTopic || "General Inquiry"}) has been submitted successfully. Our team will get back to you shortly.\n\nRegards,\nITPI National Sports Meet 2027`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 10px; overflow: hidden;">
        <div style="background: #0c2251; color: #ffffff; padding: 18px 22px;">
          <h2 style="margin: 0; font-size: 18px;">2nd ITPI National Sports Meet 2027</h2>
          <p style="margin: 4px 0 0; font-size: 12px; color: #cbd5e1;">Organizing Secretariat • Lucknow</p>
        </div>
        <div style="padding: 20px 22px; color: #1e293b; font-size: 14px; line-height: 1.6;">
          <p style="margin-top: 0;">Hello <strong>${safeName}</strong>,</p>
          <p>Your contact enquiry has been <strong>submitted successfully</strong>. Our team will review your message and respond shortly.</p>
          <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 12px 14px; margin: 16px 0; font-size: 13px;">
            <p style="margin: 0 0 6px;"><strong>Topic:</strong> ${safeTopic}</p>
            ${safeMessage ? `<p style="margin: 0;"><strong>Message:</strong> ${safeMessage}</p>` : ""}
          </div>
          <p style="margin-bottom: 0; color: #475569; font-size: 13px;">Regards,<br/><strong>ITPI Sports Organizing Secretariat</strong></p>
        </div>
      </div>
    `,
  });
};
