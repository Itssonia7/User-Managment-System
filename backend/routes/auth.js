const express = require('express');
const router = express.Router();
const upload = require('../middleware/uploadMiddleware');
const { registerUser } = require('../controllers/authController');

// We use upload.single('profile_pic') because the assignment requires 
// the ability to upload profile pictures.
router.post('/register', upload.single('profilePic'), registerUser);

module.exports = router;