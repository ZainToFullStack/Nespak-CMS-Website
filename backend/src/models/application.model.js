const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema(
  {
    // Job reference
    jobId: {
      type: String,
      required: [true, 'Job ID is required'],
      trim: true,
    },
    jobTitle: {
      type: String,
      required: [true, 'Job title is required'],
      trim: true,
    },
    jobCategory: {
      type: String,
      required: [true, 'Job category is required'],
      enum: ['Graduate', 'Internship', 'Experienced', 'Fellowship', 'Mid-Level', 'High-Level'],
    },
    jobDivision: {
      type: String,
      trim: true,
    },

    // Applicant info
    applicantName: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
      maxlength: [100, 'Name cannot exceed 100 characters'],
    },
    applicantEmail: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true,
      match: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
        'Please provide a valid email address',
      ],
    },
    applicantPhone: {
      type: String,
      required: [true, 'Phone is required'],
      trim: true,
    },
    applicantPec: {
      type: String,
      trim: true,
      default: null,
    },
    applicantUniversity: {
      type: String,
      required: [true, 'University is required'],
      trim: true,
    },
    applicantDiscipline: {
      type: String,
      required: [true, 'Discipline is required'],
      trim: true,
    },
    applicantGradYear: {
      type: String,
      trim: true,
    },
    applicantCgpa: {
      type: String,
      trim: true,
    },
    coverNote: {
      type: String,
      trim: true,
      default: '',
      maxlength: [2000, 'Cover note cannot exceed 2000 characters'],
    },

    // CV file metadata
    cvFile: {
      filename: String,
      path: String,
      size: Number,
      mimetype: String,
    },

    // Meta
    trackingId: {
      type: String,
      unique: true,
      index: true,
    },
    status: {
      type: String,
      enum: ['new', 'reviewed', 'shortlisted', 'interviewed', 'rejected', 'hired'],
      default: 'new',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Application', applicationSchema);
