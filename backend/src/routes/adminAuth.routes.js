const express = require('express');
const router = express.Router();
const { loginAdmin } = require('../controllers/adminAuth.controller');

// POST /api/admin/login
router.post('/login', loginAdmin);

module.exports = router;