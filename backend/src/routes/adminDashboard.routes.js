const express = require('express');
const { getApplications, getContacts, getStats, updateApplicationStatus, deleteApplication, deleteContact } = require('../controllers/adminDashboard.controller');
const { protectAdmin } = require('../middleware/adminAuth.middleware');

const router = express.Router();

router.use(protectAdmin);
router.get('/applications', getApplications);
router.put('/applications/:id/status', updateApplicationStatus);
router.delete('/applications/:id', deleteApplication);
router.get('/contacts', getContacts);
router.delete('/contacts/:id', deleteContact);
router.get('/stats', getStats);

module.exports = router;
