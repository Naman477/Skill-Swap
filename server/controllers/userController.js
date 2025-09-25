const User = require('../models/User');
const Swap = require('../models/Swap');
const logger = require('../utils/logger');

// Get all users (public profiles only)
const getUsers = async (req, res) => {
  try {
    const users = await User.find({ isPublic: true, isBanned: false })
      .select('-password')
      .sort({ createdAt: -1 });
    logger.info('Fetched all public users', { count: users.length });
    res.json(users);
  } catch (error) {
    logger.error('Error fetching users', { error: error.message, stack: error.stack });
    res.status(500).json({ message: error.message });
  }
};

// Get user by ID
const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
      .select('-password');
    
    if (!user) {
      logger.warn('User not found by ID', { userId: req.params.id });
      return res.status(404).json({ message: 'User not found' });
    }
    
    // If user profile is private and requester is not the user themselves
    if (!user.isPublic && req.user && req.user._id.toString() !== user._id.toString() && req.user.role !== 'admin') {
      logger.warn('Attempt to access private profile', { 
        requestedUserId: req.params.id,
        requesterUserId: req.user._id
      });
      return res.status(403).json({ message: 'Access to private profile denied' });
    }
    
    logger.info('User profile fetched by ID', { 
      userId: user._id,
      requesterUserId: req.user ? req.user._id : 'anonymous'
    });
    res.json(user);
  } catch (error) {
    logger.error('Error fetching user by ID', { 
      userId: req.params.id,
      error: error.message, 
      stack: error.stack 
    });
    res.status(500).json({ message: error.message });
  }
};

// Search users by skill
const searchUsersBySkill = async (req, res) => {
  try {
    const { skill } = req.query;
    
    if (!skill) {
      logger.warn('Skill parameter missing in search');
      return res.status(400).json({ message: 'Skill parameter is required' });
    }
    
    const users = await User.find({
      $and: [
        { isPublic: true },
        { isBanned: false },
        {
          $or: [
            { skillsOffered: { $regex: skill, $options: 'i' } },
            { skillsWanted: { $regex: skill, $options: 'i' } }
          ]
        }
      ]
    }).select('-password').sort({ createdAt: -1 });
    
    logger.info('Users searched by skill', { skill, count: users.length });
    res.json(users);
  } catch (error) {
    logger.error('Error searching users by skill', { 
      skill: req.query.skill,
      error: error.message, 
      stack: error.stack 
    });
    res.status(500).json({ message: error.message });
  }
};

// Admin: Ban user
const banUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    
    if (!user) {
      logger.warn('User not found for banning', { userId: req.params.id });
      return res.status(404).json({ message: 'User not found' });
    }
    
    user.isBanned = true;
    await user.save();
    
    logger.info('User banned successfully', { 
      userId: user._id,
      adminId: req.user._id
    });
    
    res.json({ message: 'User banned successfully' });
  } catch (error) {
    logger.error('Error banning user', { 
      userId: req.params.id,
      adminId: req.user._id,
      error: error.message, 
      stack: error.stack 
    });
    res.status(500).json({ message: error.message });
  }
};

// Admin: Unban user
const unbanUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    
    if (!user) {
      logger.warn('User not found for unbanning', { userId: req.params.id });
      return res.status(404).json({ message: 'User not found' });
    }
    
    user.isBanned = false;
    await user.save();
    
    logger.info('User unbanned successfully', { 
      userId: user._id,
      adminId: req.user._id
    });
    
    res.json({ message: 'User unbanned successfully' });
  } catch (error) {
    logger.error('Error unbanning user', { 
      userId: req.params.id,
      adminId: req.user._id,
      error: error.message, 
      stack: error.stack 
    });
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getUsers,
  getUserById,
  searchUsersBySkill,
  banUser,
  unbanUser
};