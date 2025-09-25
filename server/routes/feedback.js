const express = require('express');
const router = express.Router();
const { 
  createFeedback,
  getUserFeedback,
  getAllFeedback
} = require('../controllers/feedbackController');
const { auth, adminAuth } = require('../middleware/auth');

// Protected routes
router.post('/', auth, createFeedback);
router.get('/user/:userId', getUserFeedback);

// Admin routes
router.get('/', auth, adminAuth, getAllFeedback);

module.exports = router;