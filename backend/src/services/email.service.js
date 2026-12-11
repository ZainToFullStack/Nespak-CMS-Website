const nodemailer = require('nodemailer');

// Create reusable transporter
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: parseInt(process.env.EMAIL_PORT, 10),
  secure: false, // true for port 465, false for other ports (587)
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Verify transporter on startup
transporter.verify((error, success) => {
  if (error) {
    console.error('❌ Email transporter error:', error.message);
    console.error('👉 Check EMAIL_USER and EMAIL_PASS in .env');
  } else {
    console.log('✅ Email service ready to send messages');
  }
});

/**
 * Send a thank-you email to the user who submitted the contact form
 */
const sendUserThankYouEmail = async ({ name, email, subject, department }) => {
  const mailOptions = {
    from: `"NESPAK" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: 'Thank You for Contacting NESPAK',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f8fafc; border-radius: 8px;">
        <div style="background-color: #dc2626; padding: 20px; border-radius: 8px 8px 0 0; text-align: center;">
          <h1 style="color: #ffffff; margin: 0; font-size: 24px;">NESPAK</h1>
          <p style="color: #fecaca; margin: 5px 0 0; font-size: 12px;">National Engineering Services Pakistan</p>
        </div>
        
        <div style="background-color: #ffffff; padding: 30px; border-radius: 0 0 8px 8px;">
          <h2 style="color: #0f172a; margin-top: 0;">Hello ${name},</h2>
          
          <p style="color: #475569; line-height: 1.6;">
            Thank you for reaching out to <strong>NESPAK</strong>. We have received your inquiry and our team is reviewing it.
          </p>

          <div style="background-color: #f1f5f9; padding: 15px; border-left: 4px solid #dc2626; border-radius: 4px; margin: 20px 0;">
            <p style="margin: 0 0 8px; color: #0f172a; font-size: 14px;"><strong>Your Inquiry Summary:</strong></p>
            <p style="margin: 0; color: #475569; font-size: 13px; line-height: 1.8;">
              <strong>Subject:</strong> ${subject}<br/>
              <strong>Department:</strong> ${department}
            </p>
          </div>

          <p style="color: #475569; line-height: 1.6;">
            Our engineering team will contact you <strong>within 24 business hours</strong> with a detailed response. We appreciate your interest in NESPAK.
          </p>

          <p style="color: #475569; line-height: 1.6; margin-top: 25px;">
            Best Regards,<br/>
            <strong style="color: #0f172a;">NESPAK Consultation Team</strong><br/>
            <span style="font-size: 12px; color: #94a3b8;">National Engineering Services Pakistan</span>
          </p>
        </div>

        <div style="text-align: center; padding: 15px; font-size: 11px; color: #94a3b8;">
          This is an automated message. Please do not reply directly to this email.<br/>
          For assistance, contact us at ${process.env.EMAIL_USER}
        </div>
      </div>
    `,
  };

  return transporter.sendMail(mailOptions);
};

/**
 * Send a notification email to the NESPAK admin about the new inquiry
 */
const sendAdminNotificationEmail = async ({ name, email, subject, department, message }) => {
  const mailOptions = {
    from: `"NESPAK Contact Form" <${process.env.EMAIL_USER}>`,
    to: process.env.ADMIN_EMAIL,
    replyTo: email,
    subject: `🔔 New Contact Inquiry: ${subject}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f8fafc;">
        <div style="background-color: #0f172a; padding: 20px; border-radius: 8px 8px 0 0;">
          <h2 style="color: #ffffff; margin: 0;">New Contact Form Submission</h2>
          <p style="color: #94a3b8; margin: 5px 0 0; font-size: 12px;">Received via NESPAK website</p>
        </div>
        
        <div style="background-color: #ffffff; padding: 25px; border-radius: 0 0 8px 8px;">
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; color: #64748b; font-size: 13px; width: 30%;"><strong>Name:</strong></td>
              <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; color: #0f172a; font-size: 13px;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; color: #64748b; font-size: 13px;"><strong>Email:</strong></td>
              <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; color: #dc2626; font-size: 13px;">${email}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; color: #64748b; font-size: 13px;"><strong>Department:</strong></td>
              <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; color: #0f172a; font-size: 13px;">${department}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; color: #64748b; font-size: 13px;"><strong>Subject:</strong></td>
              <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; color: #0f172a; font-size: 13px;">${subject}</td>
            </tr>
          </table>

          <div style="margin-top: 20px;">
            <p style="color: #64748b; font-size: 13px; margin-bottom: 8px;"><strong>Message:</strong></p>
            <div style="background-color: #f1f5f9; padding: 15px; border-radius: 4px; border-left: 4px solid #dc2626;">
              <p style="margin: 0; color: #0f172a; font-size: 13px; line-height: 1.7; white-space: pre-wrap;">${message}</p>
            </div>
          </div>

          <p style="margin-top: 25px; font-size: 12px; color: #94a3b8;">
            Reply directly to this email to respond to <strong>${email}</strong>.
          </p>
        </div>
      </div>
    `,
  };

  return transporter.sendMail(mailOptions);
};

/* ═══════════════════════════════════════════════════════════════
   🆕 NEW: Careers Application Emails
   ═══════════════════════════════════════════════════════════════ */

/**
 * Send a confirmation email to the applicant after they apply
 */
const sendApplicationThankYouEmail = async ({
  applicantName,
  applicantEmail,
  jobTitle,
  jobCategory,
  jobDivision,
  trackingId,
}) => {
  const mailOptions = {
    from: `"NESPAK Careers" <${process.env.EMAIL_USER}>`,
    to: applicantEmail,
    subject: `Application Received — ${jobTitle} (${trackingId})`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f8fafc; border-radius: 8px;">
        <div style="background-color: #dc2626; padding: 20px; border-radius: 8px 8px 0 0; text-align: center;">
          <h1 style="color: #ffffff; margin: 0; font-size: 24px;">NESPAK Careers</h1>
          <p style="color: #fecaca; margin: 5px 0 0; font-size: 12px;">National Engineering Services Pakistan</p>
        </div>
        
        <div style="background-color: #ffffff; padding: 30px; border-radius: 0 0 8px 8px;">
          <h2 style="color: #0f172a; margin-top: 0;">Dear ${applicantName},</h2>
          
          <p style="color: #475569; line-height: 1.6;">
            Thank you for applying for the position of <strong>${jobTitle}</strong> at NESPAK. We have successfully received your application.
          </p>

          <div style="background-color: #f1f5f9; padding: 15px; border-left: 4px solid #dc2626; border-radius: 4px; margin: 20px 0;">
            <p style="margin: 0 0 8px; color: #0f172a; font-size: 14px;"><strong>Application Summary:</strong></p>
            <p style="margin: 0; color: #475569; font-size: 13px; line-height: 1.8;">
              <strong>Position:</strong> ${jobTitle}<br/>
              <strong>Category:</strong> ${jobCategory}<br/>
              ${jobDivision ? `<strong>Division:</strong> ${jobDivision}<br/>` : ''}
              <strong>Tracking ID:</strong> <span style="color: #dc2626; font-family: monospace; font-weight: bold;">${trackingId}</span>
            </p>
          </div>

          <p style="color: #475569; line-height: 1.6;">
            Our HR team will review your application and contact you within <strong>2 weeks</strong> if you are shortlisted. Please keep your Tracking ID safe for future correspondence.
          </p>

          <p style="color: #475569; line-height: 1.6; margin-top: 25px;">
            Best Regards,<br/>
            <strong style="color: #0f172a;">NESPAK Human Resources</strong><br/>
            <span style="font-size: 12px; color: #94a3b8;">National Engineering Services Pakistan</span>
          </p>
        </div>

        <div style="text-align: center; padding: 15px; font-size: 11px; color: #94a3b8;">
          This is an automated message. Please do not reply directly to this email.<br/>
          For assistance, contact us at ${process.env.EMAIL_USER}
        </div>
      </div>
    `,
  };

  return transporter.sendMail(mailOptions);
};

/**
 * Send an admin notification when a new application is received
 */
const sendAdminApplicationNotification = async ({
  applicantName,
  applicantEmail,
  applicantPhone,
  jobTitle,
  jobCategory,
  jobDivision,
  applicantUniversity,
  applicantDiscipline,
  applicantGradYear,
  applicantCgpa,
  applicantPec,
  coverNote,
  trackingId,
  cvFile,
}) => {
  const mailOptions = {
    from: `"NESPAK Careers Portal" <${process.env.EMAIL_USER}>`,
    to: process.env.ADMIN_EMAIL,
    replyTo: applicantEmail,
    subject: `🔔 New Application: ${jobTitle} — ${applicantName}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f8fafc;">
        <div style="background-color: #0f172a; padding: 20px; border-radius: 8px 8px 0 0;">
          <h2 style="color: #ffffff; margin: 0;">New Job Application Received</h2>
          <p style="color: #94a3b8; margin: 5px 0 0; font-size: 12px;">Tracking ID: <span style="color: #dc2626; font-family: monospace;">${trackingId}</span></p>
        </div>
        
        <div style="background-color: #ffffff; padding: 25px; border-radius: 0 0 8px 8px;">
          <p style="color: #64748b; font-size: 13px; margin: 0 0 15px;"><strong style="color: #0f172a;">Position Applied:</strong> ${jobTitle} (${jobCategory})</p>
          <p style="color: #64748b; font-size: 13px; margin: 0 0 15px;"><strong style="color: #0f172a;">Division:</strong> ${jobDivision || 'N/A'}</p>

          <h3 style="color: #0f172a; font-size: 14px; border-bottom: 2px solid #dc2626; padding-bottom: 6px;">Applicant Details</h3>
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; color: #64748b; font-size: 13px; width: 35%;"><strong>Name:</strong></td>
              <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; color: #0f172a; font-size: 13px;">${applicantName}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; color: #64748b; font-size: 13px;"><strong>Email:</strong></td>
              <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; color: #dc2626; font-size: 13px;">${applicantEmail}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; color: #64748b; font-size: 13px;"><strong>Phone:</strong></td>
              <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; color: #0f172a; font-size: 13px;">${applicantPhone}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; color: #64748b; font-size: 13px;"><strong>University:</strong></td>
              <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; color: #0f172a; font-size: 13px;">${applicantUniversity}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; color: #64748b; font-size: 13px;"><strong>Discipline:</strong></td>
              <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; color: #0f172a; font-size: 13px;">${applicantDiscipline}</td>
            </tr>
            ${applicantGradYear ? `
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; color: #64748b; font-size: 13px;"><strong>Grad Year / CGPA:</strong></td>
              <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; color: #0f172a; font-size: 13px;">${applicantGradYear}${applicantCgpa ? ' / ' + applicantCgpa : ''}</td>
            </tr>` : ''}
            ${applicantPec ? `
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; color: #64748b; font-size: 13px;"><strong>PEC #:</strong></td>
              <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; color: #0f172a; font-size: 13px;">${applicantPec}</td>
            </tr>` : ''}
          </table>

          ${coverNote ? `
          <div style="margin-top: 20px;">
            <p style="color: #64748b; font-size: 13px; margin-bottom: 8px;"><strong>Cover Note:</strong></p>
            <div style="background-color: #f1f5f9; padding: 15px; border-radius: 4px; border-left: 4px solid #dc2626;">
              <p style="margin: 0; color: #0f172a; font-size: 13px; line-height: 1.7; white-space: pre-wrap;">${coverNote}</p>
            </div>
          </div>` : ''}

          ${cvFile ? `
          <div style="margin-top: 20px; padding: 15px; background-color: #fee2e2; border-radius: 4px;">
            <p style="margin: 0; color: #991b1b; font-size: 13px;">
              📎 <strong>CV Attached:</strong> ${cvFile.filename} (${(cvFile.size / 1024).toFixed(1)} KB)
            </p>
          </div>` : ''}

          <p style="margin-top: 25px; font-size: 12px; color: #94a3b8;">
            Reply directly to this email to respond to <strong>${applicantEmail}</strong>.
          </p>
        </div>
      </div>
    `,
  };

  return transporter.sendMail(mailOptions);
};

module.exports = {
  sendUserThankYouEmail,
  sendAdminNotificationEmail,
  sendApplicationThankYouEmail,       // 🆕
  sendAdminApplicationNotification,   // 🆕
};