// routes/authRoutes.js
const express = require('express');
const router = express.Router();

const {
  registerUser,
  loginUser,
  getUserProfile,
} = require('../controllers/authController');

const { validateRegisterInput } = require('../middleware/validateInput');
const upload = require('../middleware/upload'); // Multer for image upload


// 📌 Register with image upload (field: upload_img)
router.post(
  '/register',
  upload.single('upload_img'),
  validateRegisterInput,
  registerUser
);

router.post('/login', loginUser);
router.get('/profile/:email', getUserProfile);

module.exports = router;
