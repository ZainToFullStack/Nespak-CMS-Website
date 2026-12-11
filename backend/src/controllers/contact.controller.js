const Contact = require('../models/contact.model');
const {
  sendUserThankYouEmail,
  sendAdminNotificationEmail,
} = require('../services/email.service'); // ✅ Naya import

const submitContact = async (req, res) => {
  try {
    // Destructuring frontend fields (name instead of fullName)
    const { name, email, department, subject, message } = req.body;

    if (!name || !email || !department || !subject || !message) {
      return res.status(400).json({
        status: 'error',
        message: 'All fields are required',
      });
    }

    const newContact = await Contact.create({
      name,
      email,
      department,
      subject,
      message,
    });

    console.log(`📩 New contact inquiry from: ${email}`);

    // ✅ NEW: Send emails (non-blocking — if email fails, DB save still succeeds)
    try {
      await Promise.all([
        sendUserThankYouEmail({ name, email, subject, department }),
        sendAdminNotificationEmail({ name, email, subject, department, message }),
      ]);
      console.log(`✉️ Emails sent to user (${email}) and admin`);
    } catch (emailError) {
      console.error('⚠️ Email sending failed (but contact was saved):', emailError.message);
    }

    res.status(201).json({
      status: 'success',
      message: 'Your inquiry has been submitted successfully!',
      data: {
        id: newContact._id,
        name: newContact.name,
        email: newContact.email,
        department: newContact.department,
        createdAt: newContact.createdAt,
      },
    });
  } catch (error) {
    console.error('❌ Contact submission error:', error);

    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({
        status: 'error',
        message: 'Validation failed',
        errors,
      });
    }

    res.status(500).json({
      status: 'error',
      message: 'Something went wrong. Please try again later.',
    });
  }
};

module.exports = { submitContact };