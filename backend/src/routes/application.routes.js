const express = require('express');
const router = express.Router();
const { submitApplication } = require('../controllers/application.controller');
const { upload } = require('../middleware/upload.middleware');

// POST /api/applications — with CV upload (field name: "cv")
router.post('/', upload.single('cv'), submitApplication);

module.exports = router;