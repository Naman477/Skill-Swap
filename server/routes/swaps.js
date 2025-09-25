const express = require('express');
const router = express.Router();
const { 
  createSwap,
  getUserSwaps,
  getSwapById,
  acceptSwap,
  rejectSwap,
  cancelSwap,
  getAllSwaps
} = require('../controllers/swapController');
const { auth, adminAuth } = require('../middleware/auth');

// Protected routes
router.post('/', auth, createSwap);
router.get('/my-swaps', auth, getUserSwaps);
router.get('/:id', auth, getSwapById);
router.put('/:id/accept', auth, acceptSwap);
router.put('/:id/reject', auth, rejectSwap);
router.put('/:id/cancel', auth, cancelSwap);

// Admin routes
router.get('/', auth, adminAuth, getAllSwaps);

module.exports = router;