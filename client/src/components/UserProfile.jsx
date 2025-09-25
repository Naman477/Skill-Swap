import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getUserById, createSwap, createFeedback } from '../utils/api';

const UserProfile = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showSwapForm, setShowSwapForm] = useState(false);
  const [showMessageForm, setShowMessageForm] = useState(false);
  const [swapData, setSwapData] = useState({
    requesterSkill: '',
    receiverSkill: '',
    message: ''
  });
  const [messageData, setMessageData] = useState({
    subject: '',
    content: ''
  });
  const [activeTab, setActiveTab] = useState('skills');
  const [rating, setRating] = useState(0);

  useEffect(() => {
    fetchUser();
  }, [id]);

  const fetchUser = async () => {
    try {
      const response = await getUserById(id);
      setUser(response.data);
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to fetch user');
    } finally {
      setLoading(false);
    }
  };

  const handleSwapSubmit = async (e) => {
    e.preventDefault();
    try {
      await createSwap({
        receiverId: id,
        ...swapData
      });
      alert('Swap request sent successfully!');
      setShowSwapForm(false);
      setSwapData({ requesterSkill: '', receiverSkill: '', message: '' });
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to send swap request');
    }
  };

  const handleMessageSubmit = async (e) => {
    e.preventDefault();
    try {
      // In a real app, this would call a sendMessage API
      alert('Message sent successfully!');
      setShowMessageForm(false);
      setMessageData({ subject: '', content: '' });
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to send message');
    }
  };

  const handleFeedbackSubmit = async (e) => {
    e.preventDefault();
    try {
      await createFeedback({
        userId: id,
        rating: rating,
        comment: messageData.content
      });
      alert('Feedback submitted successfully!');
      setMessageData({ subject: '', content: '' });
      setRating(0);
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to submit feedback');
    }
  };

  // Function to get user avatar initials
  const getUserInitials = (name) => {
    if (!name) return 'U';
    const names = name.split(' ');
    let initials = names[0].substring(0, 1).toUpperCase();
    if (names.length > 1) {
      initials += names[names.length - 1].substring(0, 1).toUpperCase();
    }
    return initials;
  };

  // Function to determine if a skill is popular
  const isPopularSkill = (skill) => {
    const popularSkills = ['JavaScript', 'Python', 'Photography', 'Cooking', 'Design'];
    return popularSkills.includes(skill);
  };

  // Function to determine if a skill is new
  const isNewSkill = (skill) => {
    const newSkills = ['AI', 'Blockchain', 'VR', 'Cybersecurity'];
    return newSkills.includes(skill);
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading user profile...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <div className="alert alert-error">{error}</div>
        <button className="btn" onClick={() => window.history.back()}>
          Go Back
        </button>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="container">
        <div className="alert alert-error">User not found</div>
        <button className="btn" onClick={() => window.history.back()}>
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="container">
      {/* User Header */}
      <div className="card" style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{ 
            width: '80px', 
            height: '80px', 
            borderRadius: '50%', 
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontWeight: 'bold',
            fontSize: '24px'
          }}>
            {getUserInitials(user.name)}
          </div>
          <div>
            <h1 style={{ margin: '0 0 10px 0' }}>{user.name}</h1>
            <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
              {user.location && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <span>📍</span>
                  <span>{user.location}</span>
                </div>
              )}
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <span>🕒</span>
                <span>Available: {user.availability}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <span>⭐</span>
                <span>4.8 Rating</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div style={{ 
        display: 'flex', 
        gap: '5px', 
        marginBottom: '20px', 
        borderBottom: '1px solid #e1e5e9' 
      }}>
        <button 
          className={`btn ${activeTab === 'skills' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('skills')}
          style={{ borderRadius: '20px 20px 0 0' }}
        >
          Skills
        </button>
        <button 
          className={`btn ${activeTab === 'reviews' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('reviews')}
          style={{ borderRadius: '20px 20px 0 0' }}
        >
          Reviews
        </button>
        <button 
          className={`btn ${activeTab === 'activity' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('activity')}
          style={{ borderRadius: '20px 20px 0 0' }}
        >
          Activity
        </button>
      </div>

      {activeTab === 'skills' && (
        <div className="user-profile">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div className="card">
              <h2>Skills Offered</h2>
              <div>
                {user.skillsOffered && user.skillsOffered.length > 0 ? (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                    {user.skillsOffered.map((skill, index) => (
                      <span 
                        key={index} 
                        className={`skill-tag ${isPopularSkill(skill) ? 'popular' : ''} ${isNewSkill(skill) ? 'new' : ''}`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p>No skills offered</p>
                )}
              </div>
              
              <div style={{ marginTop: '20px' }}>
                <h3>Skill Levels</h3>
                {user.skillsOffered && user.skillsOffered.slice(0, 3).map((skill, index) => (
                  <div key={index} style={{ marginBottom: '15px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                      <span>{skill}</span>
                      <span>Expert</span>
                    </div>
                    <div className="skill-progress">
                      <div className="skill-progress-bar" style={{ width: '90%' }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="card">
              <h2>Skills Wanted</h2>
              <div>
                {user.skillsWanted && user.skillsWanted.length > 0 ? (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                    {user.skillsWanted.map((skill, index) => (
                      <span 
                        key={index} 
                        className={`skill-tag ${isPopularSkill(skill) ? 'popular' : ''} ${isNewSkill(skill) ? 'new' : ''}`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p>No skills wanted</p>
                )}
              </div>
              
              <div style={{ marginTop: '20px' }}>
                <h3>Learning Goals</h3>
                {user.skillsWanted && user.skillsWanted.slice(0, 3).map((skill, index) => (
                  <div key={index} style={{ marginBottom: '15px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                      <span>{skill}</span>
                      <span>Beginner</span>
                    </div>
                    <div className="skill-progress">
                      <div className="skill-progress-bar" style={{ width: '30%' }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
            {!showSwapForm && !showMessageForm && (
              <>
                <button className="btn" onClick={() => setShowSwapForm(true)}>
                  Request Skill Swap
                </button>
                <button className="btn btn-secondary" onClick={() => setShowMessageForm(true)}>
                  Send Message
                </button>
              </>
            )}
          </div>
          
          {showSwapForm && (
            <div className="card" style={{ marginTop: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2>Request Skill Swap</h2>
                <button 
                  className="btn btn-secondary" 
                  onClick={() => setShowSwapForm(false)}
                  style={{ padding: '5px 10px' }}
                >
                  ×
                </button>
              </div>
              {error && <div className="alert alert-error">{error}</div>}
              <form onSubmit={handleSwapSubmit}>
                <div className="form-group">
                  <label htmlFor="requesterSkill">Your Skill to Offer:</label>
                  <select
                    id="requesterSkill"
                    value={swapData.requesterSkill}
                    onChange={(e) => setSwapData({...swapData, requesterSkill: e.target.value})}
                    required
                    style={{ width: '100%', padding: '12px', fontSize: '16px' }}
                  >
                    <option value="">Select your skill</option>
                    <option value="JavaScript">JavaScript</option>
                    <option value="Photography">Photography</option>
                    <option value="Cooking">Cooking</option>
                    <option value="Guitar">Guitar</option>
                    <option value="Fitness Training">Fitness Training</option>
                    <option value="Spanish">Spanish</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label htmlFor="receiverSkill">Skill You Want:</label>
                  <select
                    id="receiverSkill"
                    value={swapData.receiverSkill}
                    onChange={(e) => setSwapData({...swapData, receiverSkill: e.target.value})}
                    required
                    style={{ width: '100%', padding: '12px', fontSize: '16px' }}
                  >
                    <option value="">Select desired skill</option>
                    {user.skillsOffered && user.skillsOffered.map((skill, index) => (
                      <option key={index} value={skill}>{skill}</option>
                    ))}
                  </select>
                </div>
                
                <div className="form-group">
                  <label htmlFor="message">Message (optional):</label>
                  <textarea
                    id="message"
                    value={swapData.message}
                    onChange={(e) => setSwapData({...swapData, message: e.target.value})}
                    rows="3"
                    placeholder="Tell the user why you'd like to swap skills..."
                  />
                </div>
                
                <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                  <button type="submit" className="btn">
                    Send Request
                  </button>
                  <button 
                    type="button" 
                    className="btn btn-secondary" 
                    onClick={() => setShowSwapForm(false)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}
          
          {showMessageForm && (
            <div className="card" style={{ marginTop: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2>Send Message</h2>
                <button 
                  className="btn btn-secondary" 
                  onClick={() => setShowMessageForm(false)}
                  style={{ padding: '5px 10px' }}
                >
                  ×
                </button>
              </div>
              {error && <div className="alert alert-error">{error}</div>}
              <form onSubmit={handleMessageSubmit}>
                <div className="form-group">
                  <label htmlFor="subject">Subject:</label>
                  <input
                    type="text"
                    id="subject"
                    value={messageData.subject}
                    onChange={(e) => setMessageData({...messageData, subject: e.target.value})}
                    required
                    placeholder="Message subject"
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="content">Message:</label>
                  <textarea
                    id="content"
                    value={messageData.content}
                    onChange={(e) => setMessageData({...messageData, content: e.target.value})}
                    rows="5"
                    required
                    placeholder={`Hi ${user.name}, I'm interested in...`}
                  />
                </div>
                
                <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                  <button type="submit" className="btn">
                    Send Message
                  </button>
                  <button 
                    type="button" 
                    className="btn btn-secondary" 
                    onClick={() => setShowMessageForm(false)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      )}

      {activeTab === 'reviews' && (
        <div className="card">
          <h2>Reviews & Ratings</h2>
          <div style={{ marginBottom: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
              <div style={{ fontSize: '48px', fontWeight: 'bold' }}>4.8</div>
              <div>
                <div className="rating">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span key={star} className={`star ${star <= 5 ? 'filled' : ''}`}>★</span>
                  ))}
                </div>
                <div>Based on 12 reviews</div>
              </div>
            </div>
          </div>
          
          {/* Add Review Form */}
          <div className="card" style={{ marginBottom: '30px' }}>
            <h3>Leave a Review</h3>
            <form onSubmit={handleFeedbackSubmit}>
              <div className="form-group">
                <label>Rating:</label>
                <div className="rating">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span 
                      key={star} 
                      className={`star ${star <= rating ? 'filled' : ''}`}
                      onClick={() => setRating(star)}
                      style={{ cursor: 'pointer', fontSize: '24px' }}
                    >
                      ★
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="form-group">
                <label htmlFor="review-content">Your Review:</label>
                <textarea
                  id="review-content"
                  value={messageData.content}
                  onChange={(e) => setMessageData({...messageData, content: e.target.value})}
                  rows="4"
                  placeholder="Share your experience with this user..."
                />
              </div>
              
              <button type="submit" className="btn">Submit Review</button>
            </form>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {[1, 2, 3].map((review) => (
              <div key={review} className="card" style={{ marginBottom: '0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ 
                      width: '40px', 
                      height: '40px', 
                      borderRadius: '50%', 
                      background: '#e1e5e9',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 'bold'
                    }}>
                      U
                    </div>
                    <div>
                      <div style={{ fontWeight: 'bold' }}>User {review}</div>
                      <div className="rating">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <span key={star} className={`star ${star <= (review === 1 ? 5 : review === 2 ? 4 : 5) ? 'filled' : ''}`}>★</span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div style={{ color: '#666', fontSize: '14px' }}>2 days ago</div>
                </div>
                <p>
                  {review === 1 
                    ? "Alex is an amazing teacher! I learned so much about photography in just a few sessions." 
                    : review === 2 
                    ? "Great experience swapping cooking skills. Alex was patient and knowledgeable." 
                    : "Highly recommend Alex for JavaScript lessons. Very clear explanations and practical examples."}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'activity' && (
        <div className="card">
          <h2>Recent Activity</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div style={{ display: 'flex', gap: '15px' }}>
              <div style={{ 
                width: '40px', 
                height: '40px', 
                borderRadius: '50%', 
                background: '#1dd1a1',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white'
              }}>
                ✓
              </div>
              <div>
                <div style={{ fontWeight: 'bold' }}>Completed Skill Swap</div>
                <div>Completed JavaScript lessons with Maria Garcia</div>
                <div style={{ color: '#666', fontSize: '14px' }}>3 days ago</div>
              </div>
            </div>
            
            <div style={{ display: 'flex', gap: '15px' }}>
              <div style={{ 
                width: '40px', 
                height: '40px', 
                borderRadius: '50%', 
                background: '#667eea',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white'
              }}>
                🔄
              </div>
              <div>
                <div style={{ fontWeight: 'bold' }}>New Swap Request</div>
                <div>Requested skill swap with David Chen (Photography for Python)</div>
                <div style={{ color: '#666', fontSize: '14px' }}>1 week ago</div>
              </div>
            </div>
            
            <div style={{ display: 'flex', gap: '15px' }}>
              <div style={{ 
                width: '40px', 
                height: '40px', 
                borderRadius: '50%', 
                background: '#ff9f43',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white'
              }}>
                ⭐
              </div>
              <div>
                <div style={{ fontWeight: 'bold' }}>New Review</div>
                <div>Received 5-star review from Sarah Williams</div>
                <div style={{ color: '#666', fontSize: '14px' }}>2 weeks ago</div>
              </div>
            </div>
            
            <div style={{ display: 'flex', gap: '15px' }}>
              <div style={{ 
                width: '40px', 
                height: '40px', 
                borderRadius: '50%', 
                background: '#ff6b6b',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white'
              }}>
                💬
              </div>
              <div>
                <div style={{ fontWeight: 'bold' }}>New Message</div>
                <div>Received message from James Wilson</div>
                <div style={{ color: '#666', fontSize: '14px' }}>3 weeks ago</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserProfile;