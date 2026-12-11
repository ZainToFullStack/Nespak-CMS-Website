const mongoose = require('mongoose');

const adminJobSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true }, // e.g. NES-GET-2026
    title: { type: String, required: true },
    category: {
      type: String,
      required: true,
      enum: ['Experienced', 'Graduate', 'Internship', 'Fellowship', 'Mid-Level', 'High-Level'],
    },
    division: { type: String, required: true },
    location: { type: String, required: true },
    address: { type: String, trim: true, default: '' },
    mapUrl: { type: String, trim: true, default: '' },
    experience: { type: String, required: true },
    qualification: { type: String, required: true },
    pecRequired: { type: Boolean, default: false },
    // Store the selected date at the end of that UTC calendar day so the job
    // remains open throughout its deadline date regardless of server timezone.
    deadline: { type: Date, required: true },
    skills: [{ type: String }],
    description: { type: String, required: true },
    keyResponsibilities: [{ type: String }],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Job', adminJobSchema);
