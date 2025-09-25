import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Home from './components/Home';
import Login from './components/Login';
import Register from './components/Register';
import Profile from './components/Profile';
import EnhancedProfile from './components/EnhancedProfile';
import UserProfile from './components/UserProfile';
import SwapRequests from './components/SwapRequests';
import Messages from './components/Messages';
import Calendar from './components/Calendar';
import EnhancedCalendar from './components/EnhancedCalendar';
import Achievements from './components/Achievements';
import EnhancedAchievements from './components/EnhancedAchievements';
import AdminDashboard from './components/admin/AdminDashboard';
import Settings from './components/Settings';
import HelpSupport from './components/HelpSupport';
import ForgotPassword from './components/ForgotPassword';
import ResetPassword from './components/ResetPassword';
import Navigation from './components/Navigation';
import './App.css';

// Page transition animation component
const AnimatedRoutes = () => {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3 }}
        className="page-transition"
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile" element={<EnhancedProfile />} />
          <Route path="/user/:id" element={<UserProfile />} />
          <Route path="/swaps" element={<SwapRequests />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="/calendar" element={<EnhancedCalendar />} />
          <Route path="/achievements" element={<EnhancedAchievements />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/help" element={<HelpSupport />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
};

function App() {
  return (
    <Router>
      <div className="App">
        <Navigation />
        <main className="main-content">
          <AnimatedRoutes />
        </main>
      </div>
    </Router>
  );
}

export default App;