const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { verifyAccessToken, isTokenBlacklisted } = require('../services/sessionService');
const logger = require('../utils/logger');

const auth = async (req, res, next) => {
  try {
    // Extract token from Authorization header
    let token = req.header('Authorization')?.replace('Bearer ', '');
    
    // If no token in header, check cookies (for refresh token flow)
    if (!token) {
      logger.warn('No authentication token provided');
      return res.status(401).json({ message: 'No authentication token, access denied' });
    }
    
    // Check if token is blacklisted
    if (isTokenBlacklisted(token)) {
      logger.warn('Attempt to use blacklisted token', { token: token.substring(0, 10) + '...' });
      return res.status(401).json({ message: 'Token has been invalidated, access denied' });
    }
    
    // Verify token using our session service
    const decoded = verifyAccessToken(token);
    
    // Find user
    const user = await User.findById(decoded.userId).select('-password');
    
    if (!user) {
      logger.warn('Token invalid - user not found', { userId: decoded.userId });
      return res.status(401).json({ message: 'Token invalid, access denied' });
    }
    
    // Check if user is banned
    if (user.isBanned) {
      logger.warn('Banned user attempt to access', { userId: user._id, email: user.email });
      return res.status(403).json({ message: 'User is banned' });
    }
    
    // Attach user to request object
    req.user = user;
    logger.debug('Authentication successful', { userId: user._id, email: user.email });
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      logger.warn('Token expired', { error: error.message });
      return res.status(401).json({ message: 'Token expired, please log in again' });
    }
    if (error.name === 'JsonWebTokenError') {
      logger.warn('Invalid JWT token', { error: error.message });
      return res.status(401).json({ message: 'Invalid token, access denied' });
    }
    logger.error('Authentication error', { error: error.message, stack: error.stack });
    res.status(401).json({ message: 'Token invalid, access denied' });
  }
};

const adminAuth = (req, res, next) => {
  if (req.user.role !== 'admin') {
    logger.warn('Non-admin user attempt to access admin resource', { 
      userId: req.user._id, 
      email: req.user.email,
      role: req.user.role 
    });
    return res.status(403).json({ message: 'Access denied. Admin rights required.' });
  }
  logger.debug('Admin authorization successful', { userId: req.user._id, email: req.user.email });
  next();
};

module.exports = { auth, adminAuth };