// utils/s3.js
const { S3Client, PutObjectCommand } = require('@aws-sdk/client-s3');

const REGION = process.env.AWS_REGION || 'ap-south-1';
const BUCKET = process.env.AWS_BUCKET_NAME;
const ENDPOINT = process.env.AWS_S3_ENDPOINT; // e.g., https://s3.ap-south-1.amazonaws.com

if (!process.env.AWS_ACCESS_KEY_ID || !process.env.AWS_SECRET_ACCESS_KEY || !BUCKET || !ENDPOINT) {
  console.error('❌ Missing AWS env vars. Check AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY, AWS_BUCKET_NAME, AWS_S3_ENDPOINT');
}

const s3 = new S3Client({
  region: REGION,
  endpoint: ENDPOINT,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  },
  forcePathStyle: false, // Lightsail/S3 virtual-hosted-style URLs
});

/**
 * Upload a buffer to S3 at a key. Returns the public URL.
 * @param {Buffer} body
 * @param {string} key - e.g., 'delivery-agent/17123456789-abc.jpg'
 * @param {string} contentType
 * @returns {Promise<{ key: string, url: string }>}
 */
async function uploadBuffer(body, key, contentType = 'application/octet-stream') {
  const putCmd = new PutObjectCommand({
    Bucket: BUCKET,
    Key: key,
    Body: body,
    ContentType: contentType,
    ACL: 'public-read', // remove if you use private objects
  });

  await s3.send(putCmd);

  // Public URL using virtual-hosted style
  const url = `https://${BUCKET}.s3.${REGION}.amazonaws.com/${encodeURI(key)}`;
  return { key, url };
}

module.exports = {
  s3,
  uploadBuffer,
  REGION,
  BUCKET,
};
