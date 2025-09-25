const Swap = require('../models/Swap');
const User = require('../models/User');

// Create a swap request
const createSwap = async (req, res) => {
  try {
    const { receiverId, requesterSkill, receiverSkill, message } = req.body;
    
    // Check if receiver exists
    const receiver = await User.findById(receiverId);
    if (!receiver) {
      return res.status(404).json({ message: 'Receiver not found' });
    }
    
    // Check if receiver is banned
    if (receiver.isBanned) {
      return res.status(400).json({ message: 'Cannot send swap request to banned user' });
    }
    
    // Check if users are trying to swap with themselves
    if (req.user._id.toString() === receiverId) {
      return res.status(400).json({ message: 'Cannot send swap request to yourself' });
    }
    
    // Create swap
    const swap = await Swap.create({
      requester: req.user._id,
      receiver: receiverId,
      requesterSkill,
      receiverSkill,
      message
    });
    
    res.status(201).json(swap);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all swaps for current user (as requester or receiver)
const getUserSwaps = async (req, res) => {
  try {
    const swaps = await Swap.find({
      $or: [
        { requester: req.user._id },
        { receiver: req.user._id }
      ]
    })
    .populate('requester', 'name email profilePhoto')
    .populate('receiver', 'name email profilePhoto')
    .sort({ createdAt: -1 });
    
    res.json(swaps);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get swap by ID
const getSwapById = async (req, res) => {
  try {
    const swap = await Swap.findById(req.params.id)
      .populate('requester', 'name email profilePhoto')
      .populate('receiver', 'name email profilePhoto');
    
    if (!swap) {
      return res.status(404).json({ message: 'Swap not found' });
    }
    
    // Check if user is involved in this swap
    if (req.user._id.toString() !== swap.requester.toString() && 
        req.user._id.toString() !== swap.receiver.toString() && 
        req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to view this swap' });
    }
    
    res.json(swap);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Accept swap request
const acceptSwap = async (req, res) => {
  try {
    const swap = await Swap.findById(req.params.id);
    
    if (!swap) {
      return res.status(404).json({ message: 'Swap not found' });
    }
    
    // Check if user is the receiver
    if (req.user._id.toString() !== swap.receiver.toString()) {
      return res.status(403).json({ message: 'Not authorized to accept this swap' });
    }
    
    // Check if swap is still pending
    if (swap.status !== 'pending') {
      return res.status(400).json({ message: `Swap is already ${swap.status}` });
    }
    
    swap.status = 'accepted';
    await swap.save();
    
    res.json({ message: 'Swap accepted successfully', swap });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Reject swap request
const rejectSwap = async (req, res) => {
  try {
    const swap = await Swap.findById(req.params.id);
    
    if (!swap) {
      return res.status(404).json({ message: 'Swap not found' });
    }
    
    // Check if user is the receiver
    if (req.user._id.toString() !== swap.receiver.toString()) {
      return res.status(403).json({ message: 'Not authorized to reject this swap' });
    }
    
    // Check if swap is still pending
    if (swap.status !== 'pending') {
      return res.status(400).json({ message: `Swap is already ${swap.status}` });
    }
    
    swap.status = 'rejected';
    await swap.save();
    
    res.json({ message: 'Swap rejected successfully', swap });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Cancel swap request (only if pending and user is requester)
const cancelSwap = async (req, res) => {
  try {
    const swap = await Swap.findById(req.params.id);
    
    if (!swap) {
      return res.status(404).json({ message: 'Swap not found' });
    }
    
    // Check if user is the requester
    if (req.user._id.toString() !== swap.requester.toString()) {
      return res.status(403).json({ message: 'Not authorized to cancel this swap' });
    }
    
    // Check if swap is still pending
    if (swap.status !== 'pending') {
      return res.status(400).json({ message: `Swap is already ${swap.status}` });
    }
    
    swap.status = 'cancelled';
    await swap.save();
    
    res.json({ message: 'Swap cancelled successfully', swap });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Admin: Get all swaps
const getAllSwaps = async (req, res) => {
  try {
    const { status } = req.query;
    let filter = {};
    
    if (status) {
      filter.status = status;
    }
    
    const swaps = await Swap.find(filter)
      .populate('requester', 'name email profilePhoto')
      .populate('receiver', 'name email profilePhoto')
      .sort({ createdAt: -1 });
    
    res.json(swaps);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createSwap,
  getUserSwaps,
  getSwapById,
  acceptSwap,
  rejectSwap,
  cancelSwap,
  getAllSwaps
};