const Application = require('../models/application.model');
const {
  sendApplicationThankYouEmail,
  sendAdminApplicationNotification,
} = require('../services/email.service');
const fs = require('fs');
const path = require('path');

const submitApplication = async (req, res) => {
  let uploadedFilePath = null;

  try {
    const {
      jobId,
      jobTitle,
      jobCategory,
      jobDivision,
      applicantName,
      applicantEmail,
      applicantPhone,
      applicantPec,
      applicantUniversity,
      applicantDiscipline,
      applicantGradYear,
      applicantCgpa,
      coverNote,
    } = req.body;

    // Validate required fields
    if (
      !jobId || !jobTitle || !jobCategory ||
      !applicantName || !applicantEmail || !applicantPhone ||
      !applicantUniversity || !applicantDiscipline
    ) {
      return res.status(400).json({
        status: 'error',
        message: 'Missing required fields',
      });
    }

    // Validate category enum
    const validCategories = ['Graduate', 'Internship', 'Experienced', 'Fellowship', 'Mid-Level', 'High-Level'];
    if (!validCategories.includes(jobCategory)) {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid job category',
      });
    }

    // Generate tracking ID
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const trackingId = `NES-${jobId}-${randomNum}`;

    // Capture CV file metadata if uploaded
    let cvFile = undefined;
    if (req.file) {
      uploadedFilePath = req.file.path;
      cvFile = {
        filename: req.file.originalname,
        path: req.file.path,
        size: req.file.size,
        mimetype: req.file.mimetype,
      };
    }

    // Save to MongoDB
    const newApplication = await Application.create({
      jobId,
      jobTitle,
      jobCategory,
      jobDivision: jobDivision || '',
      applicantName,
      applicantEmail,
      applicantPhone,
      applicantPec: applicantPec || null,
      applicantUniversity,
      applicantDiscipline,
      applicantGradYear: applicantGradYear || '',
      applicantCgpa: applicantCgpa || '',
      coverNote: coverNote || '',
      cvFile,
      trackingId,
    });

    console.log(`📩 New job application: ${applicantName} (${applicantEmail}) for ${jobTitle} — ${trackingId}`);

    // Send emails (non-blocking)
    try {
      await Promise.all([
        sendApplicationThankYouEmail({
          applicantName,
          applicantEmail,
          jobTitle,
          jobCategory,
          jobDivision: jobDivision || '',
          trackingId,
        }),
        sendAdminApplicationNotification({
          applicantName,
          applicantEmail,
          applicantPhone,
          jobTitle,
          jobCategory,
          jobDivision: jobDivision || '',
          applicantUniversity,
          applicantDiscipline,
          applicantGradYear,
          applicantCgpa,
          applicantPec,
          coverNote,
          trackingId,
          cvFile,
        }),
      ]);
      console.log(`✉️ Application emails sent for ${trackingId}`);
    } catch (emailError) {
      console.error('⚠️ Application email failed (but DB saved):', emailError.message);
    }

    res.status(201).json({
      status: 'success',
      message: 'Your application has been submitted successfully!',
      data: {
        id: newApplication._id,
        trackingId: newApplication.trackingId,
        applicantName: newApplication.applicantName,
        applicantEmail: newApplication.applicantEmail,
        jobTitle: newApplication.jobTitle,
        createdAt: newApplication.createdAt,
      },
    });
  } catch (error) {
    console.error('❌ Application submission error:', error);

    // Clean up uploaded file if DB save failed
    if (uploadedFilePath && fs.existsSync(uploadedFilePath)) {
      try {
        fs.unlinkSync(uploadedFilePath);
        console.log('🗑️ Cleaned up uploaded file after error');
      } catch (cleanupErr) {
        console.error('⚠️ Failed to clean up file:', cleanupErr.message);
      }
    }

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

module.exports = { submitApplication };