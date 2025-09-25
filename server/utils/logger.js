const fs = require('fs');
const path = require('path');
const { format } = require('date-fns');

// Create logs directory if it doesn't exist
const logsDir = path.join(__dirname, '../logs');
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir, { recursive: true });
}

// Log levels
const LEVELS = {
  ERROR: 'ERROR',
  WARN: 'WARN',
  INFO: 'INFO',
  DEBUG: 'DEBUG'
};

// Get current timestamp
const getCurrentTimestamp = () => {
  return format(new Date(), 'yyyy-MM-dd HH:mm:ss');
};

// Write log to file
const writeLog = (level, message, meta = {}) => {
  const timestamp = getCurrentTimestamp();
  const logEntry = {
    timestamp,
    level,
    message,
    meta
  };

  // Format log entry as string
  const logString = `${timestamp} [${level}] ${message} ${Object.keys(meta).length ? JSON.stringify(meta) : ''}\n`;

  // Write to file
  const logFile = path.join(logsDir, `${format(new Date(), 'yyyy-MM-dd')}.log`);
  fs.appendFileSync(logFile, logString);

  // Also output to console for development
  console.log(`[${level}] ${message}`, Object.keys(meta).length ? meta : '');
};

// Logger functions
const logger = {
  error: (message, meta) => writeLog(LEVELS.ERROR, message, meta),
  warn: (message, meta) => writeLog(LEVELS.WARN, message, meta),
  info: (message, meta) => writeLog(LEVELS.INFO, message, meta),
  debug: (message, meta) => writeLog(LEVELS.DEBUG, message, meta)
};

module.exports = logger;