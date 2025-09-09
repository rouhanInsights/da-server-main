// controllers/uploadController.js
const path = require('path');
const { uploadBuffer } = require('../utils/s3');

function sanitizeFilename(name = 'file') {
  return name.replace(/[^\w.\-]+/g, '_');
}

const uploadDeliveryAgentGovtId = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file provided. Expect field name "file".' });
    }

    const { originalname = 'govtid.jpg', mimetype } = req.file;
    const safeName = sanitizeFilename(originalname);
    const key = `delivery-agent/${Date.now()}-${safeName}`;

    const { url } = await uploadBuffer(req.file.buffer, key, mimetype || 'image/jpeg');

    return res.status(201).json({
      message: 'Upload successful',
      key,
      url,
    });
  } catch (err) {
    console.error('❌ Upload error:', err);
    return res.status(500).json({ error: 'Upload failed', details: err.message });
  }
};

module.exports = { uploadDeliveryAgentGovtId };
