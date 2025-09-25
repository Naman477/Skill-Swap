const express = require('express');
const router = express.Router();
const { registerUser, loginUser, refreshToken, logoutUser, getUserProfile, updateUserProfile } = require('../controllers/authController');
const { auth } = require('../middleware/auth');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/refresh', refreshToken);
router.post('/logout', logoutUser);
router.get('/profile', auth, getUserProfile);
router.put('/profile', auth, updateUserProfile);

module.exports = router;