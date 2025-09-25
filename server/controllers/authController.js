const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { generateAccessToken, generateRefreshToken, blacklistToken, verifyRefreshToken } = require('../services/sessionService');
const logger = require('../utils/logger');

// Generate JWT token (deprecated - keeping for backward compatibility)
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'skillswap_secret', {
    expiresIn: '30d',
  });
};

// Register user
const registerUser = async (req, res) => {
  try {
    const { name, email, password, location } = req.body;

    // Validate required fields
    if (!name || !email || !password) {
      logger.warn('Registration attempt with missing required fields', { 
        hasName: !!name, 
        hasEmail: !!email, 
        hasPassword: !!password 
      });
      return res.status(400).json({ message: 'Name, email, and password are required' });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      logger.warn('Registration attempt with invalid email format', { email });
      return res.status(400).json({ message: 'Invalid email format' });
    }

    // Validate password length
    if (password.length < 6) {
      logger.warn('Registration attempt with weak password', { email });
      return res.status(400).json({ message: 'Password must be at least 6 characters' });
    }

    // Check if user exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      logger.warn('Registration attempt with existing email', { email });
      return res.status(400).json({ message: 'User already exists' });
    }

    // Create user
    const user = await User.create({
      name,
      email,
      password,
      location
    });

    if (user) {
      // Generate tokens
      const accessToken = generateAccessToken(user._id);
      const refreshToken = generateRefreshToken(user._id);
      
      // Set refresh token as HTTP-only cookie
      res.cookie('refreshToken', refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
      });
      
      logger.info('User registered successfully', { userId: user._id, email: user.email });
      
      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        location: user.location,
        accessToken: accessToken,
        refreshToken: refreshToken
      });
    } else {
      const error = new Error('Invalid user data');
      logger.error('Failed to create user', { error: error.message, email });
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error) {
    logger.error('Registration error', { error: error.message, stack: error.stack });
    res.status(500).json({ message: error.message });
  }
};

// Login user
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      logger.warn('Login attempt with non-existent email', { email });
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Check if banned
    if (user.isBanned) {
      logger.warn('Login attempt by banned user', { userId: user._id, email: user.email });
      return res.status(403).json({ message: 'User is banned' });
    }

    // Check password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      logger.warn('Login attempt with incorrect password', { userId: user._id, email: user.email });
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Generate tokens
    const accessToken = generateAccessToken(user._id);
    const refreshToken = generateRefreshToken(user._id);
    
    // Set refresh token as HTTP-only cookie
    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
    });
    
    logger.info('User logged in successfully', { userId: user._id, email: user.email });
    
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      location: user.location,
      role: user.role,
      accessToken: accessToken,
      refreshToken: refreshToken
    });
  } catch (error) {
    logger.error('Login error', { error: error.message, stack: error.stack });
    res.status(500).json({ message: error.message });
  }
};

// Refresh token
const refreshToken = async (req, res) => {
  const refreshToken = req.cookies.refreshToken;
  
  if (!refreshToken) {
    logger.warn('Refresh token not provided');
    return res.status(401).json({ message: 'Refresh token not provided' });
  }
  
  try {
    const { userId } = verifyRefreshToken(refreshToken);
    
    // Generate new tokens
    const newAccessToken = generateAccessToken(userId);
    const newRefreshToken = generateRefreshToken(userId);
    
    // Set new refresh token as HTTP-only cookie
    res.cookie('refreshToken', newRefreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
    });
    
    logger.info('Token refreshed successfully', { userId });
    
    res.json({
      accessToken: newAccessToken,
      refreshToken: newRefreshToken
    });
  } catch (error) {
    logger.error('Token refresh error', { error: error.message, stack: error.stack });
    res.status(401).json({ message: 'Invalid refresh token' });
  }
};

// Logout user
const logoutUser = async (req, res) => {
  try {
    const refreshToken = req.cookies.refreshToken;
    const authHeader = req.header('Authorization');
    const accessToken = authHeader?.replace('Bearer ', '');
    
    // Blacklist tokens if they exist
    if (refreshToken) {
      blacklistToken(refreshToken);
    }
    
    if (accessToken) {
      blacklistToken(accessToken);
    }
    
    // Clear the refresh token cookie
    res.clearCookie('refreshToken');
    
    logger.info('User logged out successfully', { 
      userId: req.user ? req.user._id : 'unknown',
      hasRefreshToken: !!refreshToken,
      hasAccessToken: !!accessToken
    });
    
    res.json({ message: 'Logged out successfully' });
  } catch (error) {
    logger.error('Logout error', { error: error.message, stack: error.stack });
    res.status(500).json({ message: 'Logout failed' });
  }
};

// Get user profile
const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    logger.info('User profile fetched', { userId: req.user._id });
    res.json(user);
  } catch (error) {
    logger.error('Get user profile error', { 
      userId: req.user._id, 
      error: error.message, 
      stack: error.stack 
    });
    res.status(500).json({ message: error.message });
  }
};

// Update user profile
const updateUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (user) {
      // Check if email is being changed and if it already exists
      if (req.body.email && req.body.email !== user.email) {
        const existingUser = await User.findOne({ email: req.body.email });
        if (existingUser) {
          logger.warn('Attempt to update profile with existing email', { 
            userId: req.user._id, 
            newEmail: req.body.email 
          });
          return res.status(400).json({ message: 'Email already exists' });
        }
        user.email = req.body.email;
      }

      // Update other fields
      if (req.body.name) user.name = req.body.name;
      if (req.body.location !== undefined) user.location = req.body.location;
      if (req.body.profilePhoto !== undefined) user.profilePhoto = req.body.profilePhoto;
      if (req.body.skillsOffered !== undefined) user.skillsOffered = req.body.skillsOffered;
      if (req.body.skillsWanted !== undefined) user.skillsWanted = req.body.skillsWanted;
      if (req.body.availability !== undefined) user.availability = req.body.availability;
      if (req.body.isPublic !== undefined) user.isPublic = req.body.isPublic;

      const updatedUser = await user.save();
      
      logger.info('User profile updated', { userId: req.user._id });

      res.json({
        _id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        location: updatedUser.location,
        profilePhoto: updatedUser.profilePhoto,
        skillsOffered: updatedUser.skillsOffered,
        skillsWanted: updatedUser.skillsWanted,
        availability: updatedUser.availability,
        isPublic: updatedUser.isPublic,
        role: updatedUser.role
      });
    } else {
      const error = new Error('User not found');
      logger.warn('User not found when updating profile', { userId: req.user._id });
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    logger.error('Update user profile error', { 
      userId: req.user._id, 
      error: error.message, 
      stack: error.stack 
    });
    // Handle duplicate key errors
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Email already exists' });
    }
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  registerUser,
  loginUser,
  refreshToken,
  logoutUser,
  getUserProfile,
  updateUserProfile,
};