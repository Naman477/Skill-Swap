const Feedback = require('../models/Feedback');
const Swap = require('../models/Swap');

// Create feedback for a completed swap
const createFeedback = async (req, res) => {
  try {
    const { swapId, toUserId, rating, comment } = req.body;
    
    // Check if swap exists and is completed
    const swap = await Swap.findById(swapId);
    if (!swap) {
      return res.status(404).json({ message: 'Swap not found' });
    }
    
    // Check if swap is accepted
    if (swap.status !== 'accepted') {
      return res.status(400).json({ message: 'Can only provide feedback for accepted swaps' });
    }
    
    // Check if user is part of the swap
    if (req.user._id.toString() !== swap.requester.toString() && 
        req.user._id.toString() !== swap.receiver.toString()) {
      return res.status(403).json({ message: 'Not authorized to provide feedback for this swap' });
    }
    
    // Check if feedback is for the other user in the swap
    if (req.user._id.toString() === toUserId) {
      return res.status(400).json({ message: 'Cannot provide feedback to yourself' });
    }
    
    // Check if the recipient is part of the swap
    if (toUserId !== swap.requester.toString() && toUserId !== swap.receiver.toString()) {
      return res.status(400).json({ message: 'Feedback recipient must be part of the swap' });
    }
    
    // Check if feedback already exists
    const existingFeedback = await Feedback.findOne({ swap: swapId, fromUser: req.user._id });
    if (existingFeedback) {
      return res.status(400).json({ message: 'Feedback already provided for this swap' });
    }
    
    // Create feedback
    const feedback = await Feedback.create({
      swap: swapId,
      fromUser: req.user._id,
      toUser: toUserId,
      rating,
      comment
    });
    
    res.status(201).json(feedback);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get feedback for a user
const getUserFeedback = async (req, res) => {
  try {
    const feedback = await Feedback.find({ toUser: req.params.userId })
      .populate('fromUser', 'name email profilePhoto')
      .populate('swap')
      .sort({ createdAt: -1 });
    
    res.json(feedback);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Admin: Get all feedback
const getAllFeedback = async (req, res) => {
  try {
    const feedback = await Feedback.find()
      .populate('fromUser', 'name email profilePhoto')
      .populate('toUser', 'name email profilePhoto')
      .populate('swap')
      .sort({ createdAt: -1 });
    
    res.json(feedback);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createFeedback,
  getUserFeedback,
  getAllFeedback
};