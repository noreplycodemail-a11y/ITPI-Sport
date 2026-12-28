import transporter from "../config/mailer.js";

const ADMIN_LOGIN_URL = "https://admin-itpi.vercel.app/login";

const escapeHtml = (text = "") =>
  String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const sendBrandedMail = async ({ to, subject, text, bodyHtml }) => {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    throw new Error("EMAIL_USER or EMAIL_PASS missing in .env");
  }

  const ccEmail = process.env.EMAIL_CC?.trim();

  await transporter.sendMail({
    from: `"ITPI Sports Meet 2027" <${process.env.EMAIL_USER}>`,
    to,
    ...(ccEmail && ccEmail.toLowerCase() !== String(to).trim().toLowerCase()
      ? { cc: ccEmail }
      : {}),
    subject,
    text,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 10px; overflow: hidden;">
        <div style="background: #0c2251; color: #ffffff; padding: 18px 22px;">
          <h2 style="margin: 0; font-size: 18px;">2nd ITPI National Sports Meet 2027</h2>
          <p style="margin: 4px 0 0; font-size: 12px; color: #cbd5e1;">Organizing Secretariat • Lucknow</p>
        </div>
        <div style="padding: 20px 22px; color: #1e293b; font-size: 14px; line-height: 1.6;">
          ${bodyHtml}
          <p style="margin-bottom: 0; color: #475569; font-size: 13px;">Regards,<br/><strong>ITPI Sports Organizing Secretariat</strong></p>
        </div>
      </div>
    `,
  });
};

export const sendContactSuccessEmail = async ({ name, email, queryTopic, message }) => {
  const safeName = escapeHtml(name);
  const safeTopic = escapeHtml(queryTopic || "General Inquiry");
  const safeMessage = escapeHtml(message || "");
  console.log("Sending contact success email to:", email);

  await sendBrandedMail({
    to: email,
    subject: "Enquiry Received - 2nd ITPI National Sports Meet 2027",
    text: `Hello ${name},\n\nThank you for contacting the 2nd ITPI National Sports Meet 2027 Secretariat.\nYour enquiry (${queryTopic || "General Inquiry"}) has been submitted successfully. Our team will get back to you shortly.\n\nRegards,\nITPI National Sports Meet 2027`,
    bodyHtml: `
      <p style="margin-top: 0;">Hello <strong>${safeName}</strong>,</p>
      <p>Your contact enquiry has been <strong>submitted successfully</strong>. Our team will review your message and respond shortly.</p>
      <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 12px 14px; margin: 16px 0; font-size: 13px;">
        <p style="margin: 0 0 6px;"><strong>Topic:</strong> ${safeTopic}</p>
        ${safeMessage ? `<p style="margin: 0;"><strong>Message:</strong> ${safeMessage}</p>` : ""}
      </div>
    `,
  });
};

export const sendLeaderRegistrationEmail = async ({ name, email, gameName, regionName }) => {
  const safeName = escapeHtml(name);
  const safeGame = escapeHtml(gameName || "Not Specified");
  const safeRegion = escapeHtml(regionName || "Not Specified");

  await sendBrandedMail({
    to: email,
    subject: "Team Leader Registration Received - 2nd ITPI National Sports Meet 2027",
    text: `Hello ${name},\n\nThank you for registering as a Team Leader for the 2nd ITPI National Sports Meet 2027.\n\nSport / Game: ${gameName || "Not Specified"}\nRegion / Chapter: ${regionName || "Not Specified"}\n\nYour registration has been received successfully and is currently pending Admin verification. Once approved, you will receive another email with the Admin Panel login link.\n\nRegards,\nITPI Sports Organizing Secretariat`,
    bodyHtml: `
      <p style="margin-top: 0;">Hello <strong>${safeName}</strong>,</p>
      <p>Your <strong>Team Leader registration</strong> for the <strong>2nd ITPI National Sports Meet 2027</strong> has been submitted successfully.</p>
      <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 12px 14px; margin: 16px 0; font-size: 13px;">
        <p style="margin: 0 0 6px;"><strong>Tournament / Game:</strong> ${safeGame}</p>
        <p style="margin: 0;"><strong>Region / Chapter:</strong> ${safeRegion}</p>
      </div>
      <p>Your account is currently <strong>pending Admin verification</strong>. Once verified by the Organizing Secretariat, you will receive another email with your Admin Panel login link.</p>
    `,
  });
};

export const sendLeaderVerifiedEmail = async ({ name, email }) => {
  const safeName = escapeHtml(name);

  await sendBrandedMail({
    to: email,
    subject: "Account Verified - Login to ITPI Admin Panel",
    text: `Hello ${name},\n\nYour Team Leader account has been verified by the Admin. You are now eligible to login on the ITPI Sports Admin Panel.\n\nLogin Link: ${ADMIN_LOGIN_URL}\n\nRegards,\nITPI Sports Organizing Secretariat`,
    bodyHtml: `
      <p style="margin-top: 0;">Hello <strong>${safeName}</strong>,</p>
      <p>Your Team Leader account has been <strong>verified</strong>. You are now eligible to login on the Admin Panel and manage your team players.</p>
      <p style="margin: 18px 0;">
        <a href="${ADMIN_LOGIN_URL}" style="display: inline-block; background: #0f3d8c; color: #ffffff; text-decoration: none; font-weight: bold; padding: 10px 20px; border-radius: 8px; font-size: 13px;">
          Login to Admin Panel
        </a>
      </p>
      <p style="font-size: 12px; color: #475569; word-break: break-all;">
        Login URL: <a href="${ADMIN_LOGIN_URL}" style="color: #0f3d8c;">${ADMIN_LOGIN_URL}</a>
      </p>
    `,
  });
};
