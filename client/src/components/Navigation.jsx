import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { handleLogout } from '../utils/auth';
import { motion, AnimatePresence } from 'framer-motion';
import './Navigation.css';

const Navigation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem('accessToken');
  const userRole = localStorage.getItem('role');
  const [showDropdown, setShowDropdown] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showPlusMenu, setShowPlusMenu] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // Check for saved theme preference or respect OS preference
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setDarkMode(true);
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  }, []);

  // Toggle dark mode
  const toggleDarkMode = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    document.documentElement.setAttribute('data-theme', newDarkMode ? 'dark' : 'light');
    localStorage.setItem('theme', newDarkMode ? 'dark' : 'light');
  };

  const handleLogoutClick = () => {
    handleLogout(navigate);
    setShowDropdown(false);
    setShowMobileMenu(false);
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  const getUserInitials = () => {
    // In a real app, you would get this from user data
    return 'U';
  };

  // Handle plus button actions
  const handleCreateSwap = () => {
    navigate('/swaps');
    setShowPlusMenu(false);
  };

  const handleCreateEvent = () => {
    navigate('/calendar');
    setShowPlusMenu(false);
  };

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (showDropdown && !event.target.closest('.user-menu')) {
        setShowDropdown(false);
      }
      if (showMobileMenu && !event.target.closest('.navbar-menu') && !event.target.closest('.mobile-menu-toggle')) {
        setShowMobileMenu(false);
      }
      if (showPlusMenu && !event.target.closest('.plus-menu')) {
        setShowPlusMenu(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [showDropdown, showMobileMenu, showPlusMenu]);

  return (
    <motion.nav 
      className="navbar"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100 }}
    >
      <div className="container">
        <Link to="/" className="navbar-brand">
          <motion.span 
            className="navbar-logo"
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.5 }}
          >
            🔄
          </motion.span>
          Skill Swap
        </Link>
        
        {/* Mobile menu button */}
        <button 
          className="mobile-menu-toggle"
          onClick={() => setShowMobileMenu(!showMobileMenu)}
        >
          ☰
        </button>
        
        <div className={`navbar-menu ${showMobileMenu ? 'show' : ''}`}>
          {token ? (
            <>
              <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>
                Home
              </Link>
              <Link to="/profile" className={`nav-link ${isActive('/profile') ? 'active' : ''}`}>
                My Profile
              </Link>
              <Link to="/swaps" className={`nav-link notification-badge ${isActive('/swaps') ? 'active' : ''}`} data-count="2">
                Swaps
              </Link>
              <Link to="/messages" className={`nav-link notification-badge ${isActive('/messages') ? 'active' : ''}`} data-count="3">
                Messages
              </Link>
              <Link to="/calendar" className={`nav-link ${isActive('/calendar') ? 'active' : ''}`}>
                Calendar
              </Link>
              <Link to="/achievements" className={`nav-link ${isActive('/achievements') ? 'active' : ''}`}>
                Achievements
              </Link>
              
              {userRole === 'admin' && (
                <Link to="/admin" className={`nav-link ${isActive('/admin') ? 'active' : ''}`}>
                  Admin
                </Link>
              )}
              
              {/* Plus button with dropdown menu */}
              <div className="plus-menu">
                <motion.button 
                  className="nav-button plus-button"
                  onClick={() => setShowPlusMenu(!showPlusMenu)}
                  aria-label="Create new"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  +
                </motion.button>
                <AnimatePresence>
                  {showPlusMenu && (
                    <motion.div 
                      className="plus-dropdown-menu"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                    >
                      <button onClick={handleCreateSwap} className="dropdown-item">
                        Create Swap Request
                      </button>
                      <button onClick={handleCreateEvent} className="dropdown-item">
                        Add Calendar Event
                      </button>
                      <button className="dropdown-item">
                        New Message
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              
              {/* Dark mode toggle */}
              <motion.button 
                className="nav-button"
                onClick={toggleDarkMode}
                aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                {darkMode ? '☀️' : '🌙'}
              </motion.button>
              
              <div className="user-menu">
                <motion.div 
                  className="user-avatar" 
                  onClick={() => setShowDropdown(!showDropdown)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {getUserInitials()}
                </motion.div>
                <AnimatePresence>
                  {showDropdown && (
                    <motion.div 
                      className={`dropdown-menu ${showDropdown ? 'show' : ''}`}
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Link to="/profile" className="dropdown-item">My Profile</Link>
                      <Link to="/settings" className="dropdown-item">Settings</Link>
                      <Link to="/help" className="dropdown-item">Help & Support</Link>
                      <div className="dropdown-divider"></div>
                      <button onClick={handleLogoutClick} className="dropdown-item logout-button">
                        Logout
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </>
          ) : (
            <>
              <Link to="/login" className={`nav-link ${isActive('/login') ? 'active' : ''}`}>
                Login
              </Link>
              <Link to="/register" className={`nav-link ${isActive('/register') ? 'active' : ''}`}>
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </motion.nav>
  );
};

export default Navigation;