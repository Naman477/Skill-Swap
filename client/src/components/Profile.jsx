import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getProfile, updateProfile } from '../utils/api';

const Profile = () => {
  const [profile, setProfile] = useState({
    name: '',
    email: '',
    location: '',
    profilePhoto: '',
    skillsOffered: [],
    skillsWanted: [],
    availability: 'anytime',
    isPublic: true
  });
  const [newSkillOffered, setNewSkillOffered] = useState('');
  const [newSkillWanted, setNewSkillWanted] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [activeTab, setActiveTab] = useState('basic');
  const [skillLevels, setSkillLevels] = useState({}); // Track skill levels
  const navigate = useNavigate();

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await getProfile();
      setProfile({
        ...response.data,
        skillsOffered: response.data.skillsOffered || [],
        skillsWanted: response.data.skillsWanted || []
      });
      
      // Initialize skill levels if not present
      const initialLevels = {};
      (response.data.skillsOffered || []).forEach(skill => {
        initialLevels[skill] = 'intermediate';
      });
      (response.data.skillsWanted || []).forEach(skill => {
        initialLevels[skill] = 'beginner';
      });
      setSkillLevels(initialLevels);
    } catch (error) {
      console.error('Error fetching profile:', error);
      if (error.response?.status === 401) {
        navigate('/login');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setProfile({
      ...profile,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleAddSkillOffered = () => {
    if (newSkillOffered.trim() && !profile.skillsOffered.includes(newSkillOffered.trim())) {
      setProfile({
        ...profile,
        skillsOffered: [...profile.skillsOffered, newSkillOffered.trim()]
      });
      setSkillLevels({
        ...skillLevels,
        [newSkillOffered.trim()]: 'intermediate'
      });
      setNewSkillOffered('');
    }
  };

  const handleRemoveSkillOffered = (skill) => {
    setProfile({
      ...profile,
      skillsOffered: profile.skillsOffered.filter(s => s !== skill)
    });
    const newLevels = { ...skillLevels };
    delete newLevels[skill];
    setSkillLevels(newLevels);
  };

  const handleAddSkillWanted = () => {
    if (newSkillWanted.trim() && !profile.skillsWanted.includes(newSkillWanted.trim())) {
      setProfile({
        ...profile,
        skillsWanted: [...profile.skillsWanted, newSkillWanted.trim()]
      });
      setSkillLevels({
        ...skillLevels,
        [newSkillWanted.trim()]: 'beginner'
      });
      setNewSkillWanted('');
    }
  };

  const handleRemoveSkillWanted = (skill) => {
    setProfile({
      ...profile,
      skillsWanted: profile.skillsWanted.filter(s => s !== skill)
    });
    const newLevels = { ...skillLevels };
    delete newLevels[skill];
    setSkillLevels(newLevels);
  };

  const handleSkillLevelChange = (skill, level) => {
    setSkillLevels({
      ...skillLevels,
      [skill]: level
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setUpdating(true);
    setError('');
    setSuccess('');
    
    try {
      await updateProfile(profile);
      setSuccess('Profile updated successfully!');
      // Clear success message after 3 seconds
      setTimeout(() => setSuccess(''), 3000);
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to update profile');
    } finally {
      setUpdating(false);
    }
  };

  // Function to calculate profile completeness
  const calculateProfileCompleteness = () => {
    let completed = 0;
    let total = 5;
    
    if (profile.name) completed++;
    if (profile.email) completed++;
    if (profile.location) completed++;
    if (profile.skillsOffered.length > 0) completed++;
    if (profile.skillsWanted.length > 0) completed++;
    
    return Math.round((completed / total) * 100);
  };

  const profileCompleteness = calculateProfileCompleteness();

  if (loading) {
    return (
      <div className="container">
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1>My Profile</h1>
        <div className="notification-badge" data-count="3">
          <button className="btn btn-secondary">Notifications</button>
        </div>
      </div>
      
      {/* Profile Completeness Meter */}
      <div className="card" style={{ marginBottom: '20px' }}>
        <h3>Profile Completeness</h3>
        <div className="skill-match-meter">
          <span className="match-percentage">{profileCompleteness}%</span>
          <div className="match-bar-container">
            <div 
              className="match-bar" 
              style={{ 
                width: `${profileCompleteness}%`,
                background: profileCompleteness < 50 ? '#ff6b6b' : 
                           profileCompleteness < 75 ? '#ff9f43' : '#1dd1a1'
              }}
            ></div>
          </div>
        </div>
        <p style={{ marginTop: '10px', fontSize: '14px', color: '#666' }}>
          {profileCompleteness < 100 
            ? 'Complete your profile to get more matches!' 
            : 'Your profile is complete! Great job!'}
        </p>
      </div>
      
      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}
      
      {/* Tab Navigation */}
      <div style={{ 
        display: 'flex', 
        gap: '5px', 
        marginBottom: '20px', 
        borderBottom: '1px solid #e1e5e9' 
      }}>
        <button 
          className={`btn ${activeTab === 'basic' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('basic')}
          style={{ borderRadius: '20px 20px 0 0' }}
        >
          Basic Info
        </button>
        <button 
          className={`btn ${activeTab === 'skills' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('skills')}
          style={{ borderRadius: '20px 20px 0 0' }}
        >
          Skills
        </button>
        <button 
          className={`btn ${activeTab === 'preferences' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('preferences')}
          style={{ borderRadius: '20px 20px 0 0' }}
        >
          Preferences
        </button>
      </div>
      
      <form onSubmit={handleSubmit}>
        {activeTab === 'basic' && (
          <div className="card">
            <h2>Basic Information</h2>
            <div className="form-group">
              <label htmlFor="name">Name:</label>
              <input
                type="text"
                id="name"
                name="name"
                value={profile.name}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="email">Email:</label>
              <input
                type="email"
                id="email"
                name="email"
                value={profile.email}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="location">Location (optional):</label>
              <input
                type="text"
                id="location"
                name="location"
                value={profile.location}
                onChange={handleChange}
                placeholder="Where are you located?"
              />
            </div>
            
            <div className="form-group">
              <label>Profile Photo</label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                <div style={{ 
                  width: '80px', 
                  height: '80px', 
                  borderRadius: '50%', 
                  backgroundColor: '#e1e5e9',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '30px'
                }}>
                  {profile.name ? profile.name.charAt(0) : '👤'}
                </div>
                <button type="button" className="btn btn-secondary">
                  Upload Photo
                </button>
              </div>
            </div>
          </div>
        )}
        
        {activeTab === 'skills' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div className="card">
              <h2>Skills Offered</h2>
              <div className="form-group">
                <div className="skill-input-group">
                  <input
                    type="text"
                    value={newSkillOffered}
                    onChange={(e) => setNewSkillOffered(e.target.value)}
                    placeholder="Add a skill you offer"
                  />
                  <button type="button" className="btn" onClick={handleAddSkillOffered}>
                    Add
                  </button>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '15px' }}>
                  {profile.skillsOffered.map((skill, index) => (
                    <div key={index} style={{ width: '100%' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '5px' }}>
                        <span className="skill-tag">
                          {skill}
                        </span>
                        <button 
                          type="button" 
                          onClick={() => handleRemoveSkillOffered(skill)}
                          style={{ 
                            background: 'none', 
                            border: 'none', 
                            color: '#dc3545', 
                            marginLeft: '8px', 
                            cursor: 'pointer',
                            fontWeight: 'bold'
                          }}
                        >
                          ×
                        </button>
                      </div>
                      <div style={{ display: 'flex', gap: '5px', marginBottom: '15px' }}>
                        {['beginner', 'intermediate', 'advanced', 'expert'].map(level => (
                          <button
                            key={level}
                            type="button"
                            className={`btn btn-small ${skillLevels[skill] === level ? 'btn-primary' : 'btn-secondary'}`}
                            onClick={() => handleSkillLevelChange(skill, level)}
                            style={{ 
                              padding: '5px 10px', 
                              fontSize: '12px',
                              textTransform: 'capitalize'
                            }}
                          >
                            {level}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="card">
              <h2>Skills Wanted</h2>
              <div className="form-group">
                <div className="skill-input-group">
                  <input
                    type="text"
                    value={newSkillWanted}
                    onChange={(e) => setNewSkillWanted(e.target.value)}
                    placeholder="Add a skill you want"
                  />
                  <button type="button" className="btn" onClick={handleAddSkillWanted}>
                    Add
                  </button>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '15px' }}>
                  {profile.skillsWanted.map((skill, index) => (
                    <div key={index} style={{ width: '100%' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '5px' }}>
                        <span className="skill-tag">
                          {skill}
                        </span>
                        <button 
                          type="button" 
                          onClick={() => handleRemoveSkillWanted(skill)}
                          style={{ 
                            background: 'none', 
                            border: 'none', 
                            color: '#dc3545', 
                            marginLeft: '8px', 
                            cursor: 'pointer',
                            fontWeight: 'bold'
                          }}
                        >
                          ×
                        </button>
                      </div>
                      <div style={{ display: 'flex', gap: '5px', marginBottom: '15px' }}>
                        {['beginner', 'intermediate', 'advanced', 'expert'].map(level => (
                          <button
                            key={level}
                            type="button"
                            className={`btn btn-small ${skillLevels[skill] === level ? 'btn-primary' : 'btn-secondary'}`}
                            onClick={() => handleSkillLevelChange(skill, level)}
                            style={{ 
                              padding: '5px 10px', 
                              fontSize: '12px',
                              textTransform: 'capitalize'
                            }}
                          >
                            {level}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
        
        {activeTab === 'preferences' && (
          <div className="card">
            <h2>Preferences</h2>
            <div className="form-group">
              <label htmlFor="availability">Availability:</label>
              <select
                id="availability"
                name="availability"
                value={profile.availability}
                onChange={handleChange}
                style={{ padding: '12px', fontSize: '16px' }}
              >
                <option value="weekdays">Weekdays</option>
                <option value="weekends">Weekends</option>
                <option value="evenings">Evenings</option>
                <option value="anytime">Anytime</option>
              </select>
            </div>
            
            <div className="form-group">
              <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  name="isPublic"
                  checked={profile.isPublic}
                  onChange={handleChange}
                  style={{ marginRight: '10px', transform: 'scale(1.3)' }}
                />
                <span>Make profile public</span>
              </label>
              <p style={{ fontSize: '14px', color: '#666', marginTop: '5px' }}>
                Public profiles are visible to all users on the platform
              </p>
            </div>
            
            <div className="form-group">
              <label>Email Notifications</label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '10px' }}>
                <label style={{ display: 'flex', alignItems: 'center' }}>
                  <div className="toggle-switch" style={{ marginRight: '10px' }}>
                    <input type="checkbox" defaultChecked />
                    <span className="toggle-slider"></span>
                  </div>
                  <span>New skill swap requests</span>
                </label>
                <label style={{ display: 'flex', alignItems: 'center' }}>
                  <div className="toggle-switch" style={{ marginRight: '10px' }}>
                    <input type="checkbox" defaultChecked />
                    <span className="toggle-slider"></span>
                  </div>
                  <span>Messages from other users</span>
                </label>
                <label style={{ display: 'flex', alignItems: 'center' }}>
                  <div className="toggle-switch" style={{ marginRight: '10px' }}>
                    <input type="checkbox" />
                    <span className="toggle-slider"></span>
                  </div>
                  <span>Platform updates and news</span>
                </label>
              </div>
            </div>
          </div>
        )}
        
        <button type="submit" className="btn" disabled={updating} style={{ marginTop: '20px' }}>
          {updating ? (
            <>
              <div className="spinner" style={{ marginRight: '10px' }}></div>
              Updating Profile...
            </>
          ) : (
            'Update Profile'
          )}
        </button>
      </form>
    </div>
  );
};

export default Profile;