const Job = require('../models/adminJob.model');
const mongoose = require('mongoose');

// @desc    Get all jobs (Public - Frontend fetch karega)
const getJobs = async (req, res) => {
  try {
    const now = Date.now();
    const jobs = (await Job.find().sort({ createdAt: -1 })).filter((job) => {
      const deadline = new Date(job.deadline).getTime();
      return Number.isFinite(deadline) && deadline >= now;
    });
    res.status(200).json({ status: 'success', data: jobs });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};

// @desc    Create a new job (Admin only)
const createJob = async (req, res) => {
  try {
    const newJob = await Job.create(req.body);
    res.status(201).json({ status: 'success', data: newJob });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ status: 'error', message: 'Job ID must be unique' });
    }
    res.status(500).json({ status: 'error', message: error.message });
  }
};

// @desc Update an existing job (Admin only)
const updateJob = async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ status: 'error', message: 'Invalid job ID' });
  }
  try {
    const editableFields = ['id', 'title', 'category', 'division', 'location', 'address', 'mapUrl', 'experience', 'qualification', 'pecRequired', 'deadline', 'skills', 'description', 'keyResponsibilities'];
    const updates = Object.fromEntries(editableFields
      .filter((field) => Object.prototype.hasOwnProperty.call(req.body, field))
      .map((field) => [field, req.body[field]]));
    const job = await Job.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
      overwrite: false,
    });
    if (!job) return res.status(404).json({ status: 'error', message: 'Job not found' });
    return res.status(200).json({ status: 'success', data: job });
  } catch (error) {
    if (error.code === 11000) return res.status(400).json({ status: 'error', message: 'Job ID must be unique' });
    if (error.name === 'ValidationError') return res.status(400).json({ status: 'error', message: error.message });
    return res.status(500).json({ status: 'error', message: error.message });
  }
};

// @desc    Delete a job (Admin only)
const deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ status: 'error', message: 'Job not found' });
    }
    await job.deleteOne();
    res.status(200).json({ status: 'success', message: 'Job deleted successfully' });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};

module.exports = { getJobs, createJob, updateJob, deleteJob };
