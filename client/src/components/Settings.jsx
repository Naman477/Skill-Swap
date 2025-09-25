import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [profileData, setProfileData] = useState({
    name: 'Alex Johnson',
    email: 'alex.johnson@example.com',
    location: 'San Francisco, CA',
    availability: 'weekdays',
    isPublic: true
  });
  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    pushNotifications: true,
    messageNotifications: true,
    swapNotifications: true
  });
  const [privacySettings, setPrivacySettings] = useState({
    profileVisibility: 'public',
    showEmail: false,
    showLocation: true
  });
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const showSuccess = (message) => {
    setSuccessMessage(message);
    setErrorMessage('');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const showError = (message) => {
    setErrorMessage(message);
    setSuccessMessage('');
    setTimeout(() => setErrorMessage(''), 3000);
  };

  const handleProfileChange = (e) => {
    const { name, value, type, checked } = e.target;
    setProfileData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleNotificationChange = (e) => {
    const { name, checked } = e.target;
    setNotificationSettings(prev => ({
      ...prev,
      [name]: checked
    }));
  };

  const handlePrivacyChange = (e) => {
    const { name, value, type, checked } = e.target;
    setPrivacySettings(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    // In a real app, you would send this data to your backend
    console.log('Profile data saved:', profileData);
    showSuccess('Profile settings saved successfully!');
  };

  const handleSaveNotifications = (e) => {
    e.preventDefault();
    // In a real app, you would send this data to your backend
    console.log('Notification settings saved:', notificationSettings);
    showSuccess('Notification settings saved successfully!');
  };

  const handleSavePrivacy = (e) => {
    e.preventDefault();
    // In a real app, you would send this data to your backend
    console.log('Privacy settings saved:', privacySettings);
    showSuccess('Privacy settings saved successfully!');
  };

  const handleUpdatePassword = () => {
    // In a real app, you would navigate to a password update page or show a modal
    alert('In a real application, this would open a password update form.');
  };

  const handleToggle2FA = (e) => {
    // In a real app, you would send this data to your backend
    const isEnabled = e.target.checked;
    console.log('2FA toggled:', isEnabled);
    showSuccess(`Two-factor authentication ${isEnabled ? 'enabled' : 'disabled'} successfully!`);
  };

  const handleLogoutSession = (session) => {
    // In a real app, you would send a request to logout the session
    console.log('Logging out session:', session);
    showSuccess(`Session "${session}" has been logged out.`);
  };

  const handleDeleteAccount = () => {
    const confirmDelete = window.confirm('Are you sure you want to delete your account? This action cannot be undone.');
    if (confirmDelete) {
      // In a real app, you would send a request to delete the account
      console.log('Account deletion requested');
      showSuccess('Account deletion request submitted. Check your email for confirmation.');
    }
  };

  const tabs = [
    { id: 'profile', label: 'Profile' },
    { id: 'notifications', label: 'Notifications' },
    { id: 'privacy', label: 'Privacy' },
    { id: 'security', label: 'Security' }
  ];

  return (
    <div className="settings-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="page-title">Settings</h1>
        
        {/* Success/Error Messages */}
        {successMessage && (
          <div className="alert alert-success" style={{ marginBottom: '20px' }}>
            {successMessage}
          </div>
        )}
        {errorMessage && (
          <div className="alert alert-error" style={{ marginBottom: '20px' }}>
            {errorMessage}
          </div>
        )}
        
        <div className="settings-content">
          {/* Tab Navigation */}
          <div className="settings-tabs">
            {tabs.map(tab => (
              <button
                key={tab.id}
                className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
          
          {/* Tab Content */}
          <div className="settings-form-container">
            {activeTab === 'profile' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <h2>Profile Settings</h2>
                <form onSubmit={handleSaveProfile} className="settings-form">
                  <div className="form-group">
                    <label htmlFor="name">Full Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={profileData.name}
                      onChange={handleProfileChange}
                      className="form-input"
                    />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={profileData.email}
                      onChange={handleProfileChange}
                      className="form-input"
                    />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="location">Location</label>
                    <input
                      type="text"
                      id="location"
                      name="location"
                      value={profileData.location}
                      onChange={handleProfileChange}
                      className="form-input"
                    />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="availability">Availability</label>
                    <select
                      id="availability"
                      name="availability"
                      value={profileData.availability}
                      onChange={handleProfileChange}
                      className="form-input"
                    >
                      <option value="weekdays">Weekdays</option>
                      <option value="weekends">Weekends</option>
                      <option value="evenings">Evenings</option>
                      <option value="anytime">Anytime</option>
                    </select>
                  </div>
                  
                  <div className="form-group checkbox-group">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        name="isPublic"
                        checked={profileData.isPublic}
                        onChange={handleProfileChange}
                      />
                      <span className="checkmark"></span>
                      Make my profile public
                    </label>
                  </div>
                  
                  <button type="submit" className="btn btn-primary">
                    Save Profile Settings
                  </button>
                </form>
              </motion.div>
            )}
            
            {activeTab === 'notifications' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <h2>Notification Settings</h2>
                <form onSubmit={handleSaveNotifications} className="settings-form">
                  <div className="form-group checkbox-group">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        name="emailNotifications"
                        checked={notificationSettings.emailNotifications}
                        onChange={handleNotificationChange}
                      />
                      <span className="checkmark"></span>
                      Email notifications
                    </label>
                  </div>
                  
                  <div className="form-group checkbox-group">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        name="pushNotifications"
                        checked={notificationSettings.pushNotifications}
                        onChange={handleNotificationChange}
                      />
                      <span className="checkmark"></span>
                      Push notifications
                    </label>
                  </div>
                  
                  <div className="form-group checkbox-group">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        name="messageNotifications"
                        checked={notificationSettings.messageNotifications}
                        onChange={handleNotificationChange}
                      />
                      <span className="checkmark"></span>
                      Message notifications
                    </label>
                  </div>
                  
                  <div className="form-group checkbox-group">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        name="swapNotifications"
                        checked={notificationSettings.swapNotifications}
                        onChange={handleNotificationChange}
                      />
                      <span className="checkmark"></span>
                      Swap request notifications
                    </label>
                  </div>
                  
                  <button type="submit" className="btn btn-primary">
                    Save Notification Settings
                  </button>
                </form>
              </motion.div>
            )}
            
            {activeTab === 'privacy' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <h2>Privacy Settings</h2>
                <form onSubmit={handleSavePrivacy} className="settings-form">
                  <div className="form-group">
                    <label>Profile Visibility</label>
                    <div className="radio-group">
                      <label className="radio-label">
                        <input
                          type="radio"
                          name="profileVisibility"
                          value="public"
                          checked={privacySettings.profileVisibility === 'public'}
                          onChange={handlePrivacyChange}
                        />
                        <span className="radio-checkmark"></span>
                        Public (visible to everyone)
                      </label>
                      
                      <label className="radio-label">
                        <input
                          type="radio"
                          name="profileVisibility"
                          value="private"
                          checked={privacySettings.profileVisibility === 'private'}
                          onChange={handlePrivacyChange}
                        />
                        <span className="radio-checkmark"></span>
                        Private (only visible to connections)
                      </label>
                    </div>
                  </div>
                  
                  <div className="form-group checkbox-group">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        name="showEmail"
                        checked={privacySettings.showEmail}
                        onChange={handlePrivacyChange}
                      />
                      <span className="checkmark"></span>
                      Show email on profile
                    </label>
                  </div>
                  
                  <div className="form-group checkbox-group">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        name="showLocation"
                        checked={privacySettings.showLocation}
                        onChange={handlePrivacyChange}
                      />
                      <span className="checkmark"></span>
                      Show location on profile
                    </label>
                  </div>
                  
                  <button type="submit" className="btn btn-primary">
                    Save Privacy Settings
                  </button>
                </form>
              </motion.div>
            )}
            
            {activeTab === 'security' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <h2>Security Settings</h2>
                <div className="settings-form">
                  <div className="form-group">
                    <label>Change Password</label>
                    <button 
                      className="btn btn-secondary"
                      onClick={handleUpdatePassword}
                    >
                      Update Password
                    </button>
                  </div>
                  
                  <div className="form-group">
                    <label>Two-Factor Authentication</label>
                    <div className="toggle-switch">
                      <input 
                        type="checkbox" 
                        id="2fa" 
                        onChange={handleToggle2FA}
                      />
                      <span className="toggle-slider"></span>
                    </div>
                    <p className="form-help">Add an extra layer of security to your account</p>
                  </div>
                  
                  <div className="form-group">
                    <label>Active Sessions</label>
                    <div className="session-item">
                      <div>
                        <p>Chrome on Windows</p>
                        <p className="session-details">Current session • San Francisco, CA</p>
                      </div>
                      <button 
                        className="btn btn-danger"
                        onClick={() => handleLogoutSession('Chrome on Windows')}
                      >
                        Log Out
                      </button>
                    </div>
                    <div className="session-item">
                      <div>
                        <p>Safari on iPhone</p>
                        <p className="session-details">Last active: 2 days ago • Los Angeles, CA</p>
                      </div>
                      <button 
                        className="btn btn-danger"
                        onClick={() => handleLogoutSession('Safari on iPhone')}
                      >
                        Log Out
                      </button>
                    </div>
                  </div>
                  
                  <div className="form-group">
                    <label>Delete Account</label>
                    <p className="form-help">Permanently delete your account and all associated data</p>
                    <button 
                      className="btn btn-danger"
                      onClick={handleDeleteAccount}
                    >
                      Delete Account
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Settings;