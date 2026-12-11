const express = require('express');
const router = express.Router();
const { getJobs, createJob, updateJob, deleteJob } = require('../controllers/adminJob.controller');
const { protectAdmin } = require('../middleware/adminAuth.middleware');

// Public GET (Frontend Careers.tsx fetch karega)
router.get('/', getJobs);

// Protected POST/DELETE (Sirf Admin kar sakta hai, bina token ke nahi)
router.post('/', protectAdmin, createJob);
router.put('/:id', protectAdmin, updateJob);
router.delete('/:id', protectAdmin, deleteJob);

module.exports = router;
