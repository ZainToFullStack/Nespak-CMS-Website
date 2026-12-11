const express = require('express');
const { getContentByKey, updateContent } = require('../controllers/content.controller');
const { protectAdmin } = require('../middleware/adminAuth.middleware');

const router = express.Router();
router.get('/:key', getContentByKey);
router.put('/:key', protectAdmin, updateContent);

module.exports = router;
