const express = require('express');
const router = express.Router();
const { 
  getUsers, 
  getUserById, 
  searchUsersBySkill,
  banUser,
  unbanUser
} = require('../controllers/userController');
const { auth, adminAuth } = require('../middleware/auth');

// Public routes
router.get('/', getUsers);
router.get('/search', searchUsersBySkill);

// Protected routes
router.get('/profile/:id', auth, getUserById);

// Admin routes
router.put('/:id/ban', auth, adminAuth, banUser);
router.put('/:id/unban', auth, adminAuth, unbanUser);

module.exports = router;