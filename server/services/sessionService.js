const jwt = require('jsonwebtoken');

// In production, you would use Redis for token blacklisting
// For development, we'll use an in-memory store
let blacklistedTokens = new Set();

// Generate access token
const generateAccessToken = (userId) => {
  return jwt.sign(
    { userId }, 
    process.env.JWT_SECRET || 'skillswap_secret', 
    { expiresIn: '15m' } // Short-lived access token
  );
};

// Generate refresh token
const generateRefreshToken = (userId) => {
  return jwt.sign(
    { userId, type: 'refresh' }, 
    process.env.JWT_REFRESH_SECRET || 'skillswap_refresh_secret', 
    { expiresIn: '7d' } // Longer-lived refresh token
  );
};

// Verify access token
const verifyAccessToken = (token) => {
  try {
    // Check if token is blacklisted
    if (isTokenBlacklisted(token)) {
      throw new Error('Token has been blacklisted');
    }
    
    return jwt.verify(token, process.env.JWT_SECRET || 'skillswap_secret');
  } catch (error) {
    throw new Error('Invalid access token');
  }
};

// Verify refresh token
const verifyRefreshToken = (token) => {
  try {
    // Check if token is blacklisted
    if (isTokenBlacklisted(token)) {
      throw new Error('Token has been blacklisted');
    }
    
    return jwt.verify(token, process.env.JWT_REFRESH_SECRET || 'skillswap_refresh_secret');
  } catch (error) {
    throw new Error('Invalid refresh token');
  }
};

// Blacklist a token (for logout)
const blacklistToken = (token) => {
  blacklistedTokens.add(token);
};

// Clear expired tokens (simplified for development)
const clearExpiredTokens = () => {
  // In a production environment with Redis, this would be handled automatically
  // For development, we'll periodically clear the set
  if (blacklistedTokens.size > 1000) {
    blacklistedTokens = new Set();
  }
};

// Check if token is blacklisted
const isTokenBlacklisted = (token) => {
  return blacklistedTokens.has(token);
};

// Function to reset blacklisted tokens (for testing)
const resetBlacklistedTokens = () => {
  blacklistedTokens = new Set();
};

module.exports = {
  generateAccessToken,
  generateRefreshToken,
  verifyAccessToken,
  verifyRefreshToken,
  blacklistToken,
  clearExpiredTokens,
  isTokenBlacklisted,
  resetBlacklistedTokens
};