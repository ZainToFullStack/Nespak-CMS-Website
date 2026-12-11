const express = require('express');
const router = express.Router();
const { submitContact } = require('../controllers/contact.controller'); //  Path update

// POST /api/contact
router.post('/', submitContact);

module.exports = router;