const express = require('express');
const router = express.Router();
const upload = require('../middleware/uploadMiddleware');
const { registerUser, loginUser, getProfile, updateProfile } = require('../controllers/authController');

const auth = require('../middleware/authMiddleware');
router.get('/profile', auth, getProfile); // Notice we put 'auth' in the middle

router.post('/login', loginUser);

// PUT is used for updating existing data
router.put('/update', auth, updateProfile);

// We use upload.single('profile_pic') because the assignment requires 
// the ability to upload profile pictures.
router.post('/register', upload.single('profilePic'), registerUser);



module.exports = router;