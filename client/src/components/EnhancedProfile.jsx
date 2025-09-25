import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import LoadingSpinner from './LoadingSpinner';

const EnhancedProfile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    location: '',
    bio: '',
    skillsOffered: [],
    skillsWanted: [],
    availability: 'weekdays'
  });

  // Mock profile data
  const mockProfile = {
    name: 'Alex Johnson',
    email: 'alex@example.com',
    location: 'San Francisco, CA',
    bio: 'Passionate developer and designer with 5 years of experience. Love teaching and learning new skills!',
    skillsOffered: ['JavaScript', 'React', 'UI/UX Design', 'Photography'],
    skillsWanted: ['Python', 'Data Science', 'Digital Marketing'],
    availability: 'weekends',
    joinDate: '2023-01-15',
    swapsCompleted: 24,
    rating: 4.8
  };

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setProfile(mockProfile);
      setFormData({
        name: mockProfile.name,
        email: mockProfile.email,
        location: mockProfile.location,
        bio: mockProfile.bio,
        skillsOffered: [...mockProfile.skillsOffered],
        skillsWanted: [...mockProfile.skillsWanted],
        availability: mockProfile.availability
      });
      setLoading(false);
    }, 1000);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSkillChange = (e, skillType) => {
    const skills = e.target.value.split(',').map(skill => skill.trim());
    setFormData({
      ...formData,
      [skillType]: skills
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API update
    setTimeout(() => {
      setProfile({
        ...profile,
        ...formData
      });
      setEditing(false);
    }, 500);
  };

  const addSkill = (skillType) => {
    const newSkill = prompt(`Enter a new skill for ${skillType}:`);
    if (newSkill) {
      setFormData({
        ...formData,
        [skillType]: [...formData[skillType], newSkill]
      });
    }
  };

  const removeSkill = (skillType, index) => {
    const newSkills = [...formData[skillType]];
    newSkills.splice(index, 1);
    setFormData({
      ...formData,
      [skillType]: newSkills
    });
  };

  if (loading) {
    return <LoadingSpinner message="Loading profile..." />;
  }

  return (
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
          <h1>My Profile</h1>
          <motion.button
            className={`btn ${editing ? 'btn-success' : 'btn-secondary'}`}
            onClick={() => setEditing(!editing)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {editing ? 'Save Profile' : 'Edit Profile'}
          </motion.button>
        </div>

        {editing ? (
          <motion.form onSubmit={handleSubmit} className="card">
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="location">Location</label>
              <input
                type="text"
                id="location"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="bio">Bio</label>
              <textarea
                id="bio"
                name="bio"
                value={formData.bio}
                onChange={handleInputChange}
                rows="4"
              />
            </div>

            <div className="form-group">
              <label>Skills Offered</label>
              <input
                type="text"
                value={formData.skillsOffered.join(', ')}
                onChange={(e) => handleSkillChange(e, 'skillsOffered')}
                placeholder="Enter skills separated by commas"
              />
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '10px' }}>
                {formData.skillsOffered.map((skill, index) => (
                  <motion.span
                    key={index}
                    className="skill-tag"
                    whileHover={{ scale: 1.1 }}
                  >
                    {skill}
                    <button
                      type="button"
                      onClick={() => removeSkill('skillsOffered', index)}
                      style={{ background: 'none', border: 'none', color: 'white', marginLeft: '8px', cursor: 'pointer' }}
                    >
                      ×
                    </button>
                  </motion.span>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label>Skills Wanted</label>
              <input
                type="text"
                value={formData.skillsWanted.join(', ')}
                onChange={(e) => handleSkillChange(e, 'skillsWanted')}
                placeholder="Enter skills separated by commas"
              />
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '10px' }}>
                {formData.skillsWanted.map((skill, index) => (
                  <motion.span
                    key={index}
                    className="skill-tag"
                    whileHover={{ scale: 1.1 }}
                  >
                    {skill}
                    <button
                      type="button"
                      onClick={() => removeSkill('skillsWanted', index)}
                      style={{ background: 'none', border: 'none', color: 'white', marginLeft: '8px', cursor: 'pointer' }}
                    >
                      ×
                    </button>
                  </motion.span>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="availability">Availability</label>
              <select
                id="availability"
                name="availability"
                value={formData.availability}
                onChange={handleInputChange}
              >
                <option value="weekdays">Weekdays</option>
                <option value="weekends">Weekends</option>
                <option value="evenings">Evenings</option>
                <option value="anytime">Anytime</option>
              </select>
            </div>

            <div style={{ display: 'flex', gap: '15px', marginTop: '20px' }}>
              <motion.button
                type="submit"
                className="btn btn-success"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Save Changes
              </motion.button>
              <motion.button
                type="button"
                className="btn btn-secondary"
                onClick={() => setEditing(false)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Cancel
              </motion.button>
            </div>
          </motion.form>
        ) : (
          <div>
            <motion.div className="card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '30px', marginBottom: '30px' }}>
                <div className="user-avatar" style={{
                  width: '100px',
                  height: '100px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontWeight: 'bold',
                  fontSize: '36px'
                }}>
                  {profile.name.charAt(0)}
                </div>
                <div>
                  <h2 style={{ margin: '0 0 10px 0' }}>{profile.name}</h2>
                  <p style={{ margin: '5px 0', color: '#666' }}>📍 {profile.location}</p>
                  <p style={{ margin: '5px 0', color: '#666' }}>📧 {profile.email}</p>
                  <p style={{ margin: '5px 0', color: '#666' }}>📅 Joined {new Date(profile.joinDate).toLocaleDateString()}</p>
                </div>
              </div>

              <div style={{ marginBottom: '30px' }}>
                <h3>About Me</h3>
                <p>{profile.bio}</p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px' }}>
                <div>
                  <h3>Skills I Offer</h3>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '15px' }}>
                    {profile.skillsOffered.map((skill, index) => (
                      <motion.span
                        key={index}
                        className="skill-tag"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ scale: 1.1 }}
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3>Skills I Want to Learn</h3>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '15px' }}>
                    {profile.skillsWanted.map((skill, index) => (
                      <motion.span
                        key={index}
                        className="skill-tag"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ scale: 1.1 }}
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>

              <div style={{ marginTop: '30px', paddingTop: '20px', borderTop: '1px solid #eee' }}>
                <div style={{ display: 'flex', justifyContent: 'space-around', textAlign: 'center' }}>
                  <div>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#667eea' }}>{profile.swapsCompleted}</div>
                    <div style={{ color: '#666' }}>Swaps Completed</div>
                  </div>
                  <div>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#667eea' }}>{profile.rating}</div>
                    <div style={{ color: '#666' }}>Average Rating</div>
                  </div>
                  <div>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#667eea' }}>
                      {profile.availability.charAt(0).toUpperCase() + profile.availability.slice(1)}
                    </div>
                    <div style={{ color: '#666' }}>Availability</div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="card"
              style={{ marginTop: '30px' }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <h3>Recent Activity</h3>
              <div style={{ marginTop: '20px' }}>
                {[1, 2, 3].map((item, index) => (
                  <motion.div
                    key={index}
                    style={{ display: 'flex', alignItems: 'center', padding: '15px 0', borderBottom: '1px solid #eee' }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                  >
                    <div className="user-avatar" style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      fontWeight: 'bold',
                      fontSize: '16px',
                      marginRight: '15px'
                    }}>
                      U
                    </div>
                    <div>
                      <p style={{ margin: '0 0 5px 0' }}><strong>User {item}</strong> requested a skill swap</p>
                      <p style={{ margin: '0', color: '#666', fontSize: '14px' }}>2 hours ago</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default EnhancedProfile;