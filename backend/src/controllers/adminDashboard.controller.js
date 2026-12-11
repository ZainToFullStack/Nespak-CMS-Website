const Application = require('../models/application.model');
const Contact = require('../models/contact.model');
const Job = require('../models/adminJob.model');
const mongoose = require('mongoose');

const getApplications = async (req, res) => {
  try {
    const applications = await Application.find().sort({ createdAt: -1 }).lean();

    const data = applications.map((application) => {
      if (application.cvFile?.path) {
        const normalizedPath = application.cvFile.path.replace(/\\/g, '/');
        const uploadsIndex = normalizedPath.lastIndexOf('uploads/');
        application.cvFile.path = uploadsIndex >= 0
          ? normalizedPath.slice(uploadsIndex)
          : normalizedPath.replace(/^\.\//, '');
      }
      return application;
    });

    res.status(200).json({ status: 'success', data });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};

const getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 }).lean();
    res.status(200).json({ status: 'success', data: contacts });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};

const getStats = async (req, res) => {
  try {
    const since = new Date();
    since.setDate(since.getDate() - 29);
    since.setHours(0, 0, 0, 0);
    const categories = ['Graduate', 'Experienced', 'Internship', 'Fellowship', 'Mid-Level', 'High-Level'];
    const [totalJobs, totalApplications, totalContacts, applicationActivity, categoryCounts] = await Promise.all([
      Job.countDocuments(),
      Application.countDocuments(),
      Contact.countDocuments(),
      Application.aggregate([
        { $match: { createdAt: { $gte: since } } },
        { $group: { _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } }, count: { $sum: 1 } } },
        { $sort: { _id: 1 } },
      ]),
      Job.aggregate([{ $group: { _id: '$category', count: { $sum: 1 } } }]),
    ]);

    const byCategory = new Map(categoryCounts.map((item) => [item._id, item.count]));

    res.status(200).json({
      status: 'success',
      data: {
        totalJobs, totalApplications, totalContacts,
        applicationsOverTime: applicationActivity.map((item) => ({ label: item._id, count: item.count })),
        jobsByCategory: categories.map((category) => ({ category, count: byCategory.get(category) || 0 })),
      },
    });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};

const updateApplicationStatus = async (req, res) => {
  const allowedStatuses = ['new', 'reviewed', 'shortlisted', 'rejected'];
  const status = typeof req.body.status === 'string' ? req.body.status.toLowerCase() : '';
  if (!allowedStatuses.includes(status)) {
    return res.status(400).json({ status: 'error', message: 'Status must be New, Reviewed, Shortlisted, or Rejected.' });
  }
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ status: 'error', message: 'Invalid application ID.' });
  }
  try {
    const application = await Application.findByIdAndUpdate(req.params.id, { status }, { new: true, runValidators: true });
    if (!application) return res.status(404).json({ status: 'error', message: 'Application not found.' });
    return res.status(200).json({ status: 'success', data: application });
  } catch (error) {
    return res.status(500).json({ status: 'error', message: error.message });
  }
};

const deleteApplication = async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ status: 'error', message: 'Invalid application ID.' });
  }
  try {
    const application = await Application.findById(req.params.id);
    if (!application) return res.status(404).json({ status: 'error', message: 'Application not found.' });
    await application.deleteOne();
    return res.status(200).json({ status: 'success', message: 'Application deleted successfully.' });
  } catch (error) {
    return res.status(500).json({ status: 'error', message: error.message });
  }
};

const deleteContact = async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ status: 'error', message: 'Invalid contact ID.' });
  }
  try {
    const contact = await Contact.findById(req.params.id);
    if (!contact) return res.status(404).json({ status: 'error', message: 'Contact message not found.' });
    await contact.deleteOne();
    return res.status(200).json({ status: 'success', message: 'Contact message deleted successfully.' });
  } catch (error) {
    return res.status(500).json({ status: 'error', message: error.message });
  }
};

module.exports = { getApplications, getContacts, getStats, updateApplicationStatus, deleteApplication, deleteContact };
