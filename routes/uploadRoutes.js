// routes/uploadRoutes.js
const express = require('express');
const router = express.Router();

const upload = require('../middleware/upload');
const { uploadDeliveryAgentGovtId } = require('../controllers/uploadController');

// POST /api/uploads/delivery-agent  (field: file)
router.post('/delivery-agent', upload.single('file'), uploadDeliveryAgentGovtId);

module.exports = router;
