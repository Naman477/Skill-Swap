import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { register } from '../utils/api';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [location, setLocation] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [skillLevel, setSkillLevel] = useState('beginner');
  const [interests, setInterests] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Predefined interests for users to select
  const predefinedInterests = [
    'Web Development', 'Mobile Apps', 'Photography', 'Cooking', 
    'Language Learning', 'Music', 'Art & Design', 'Fitness',
    'Business Skills', 'Writing', 'Gardening', 'DIY Projects'
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate terms acceptance
    if (!acceptTerms) {
      setError('Please accept the terms and conditions');
      return;
    }
    
    // Validate passwords match
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    
    // Validate password length
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    
    setLoading(true);
    setError('');
    
    try {
      await register({ name, email, password, location });
      navigate('/login');
    } catch (error) {
      setError(error.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const toggleInterest = (interest) => {
    if (interests.includes(interest)) {
      setInterests(interests.filter(i => i !== interest));
    } else {
      setInterests([...interests, interest]);
    }
  };

  // Password strength indicator
  const getPasswordStrength = () => {
    if (password.length === 0) return 0;
    if (password.length < 6) return 25;
    if (password.length < 10) return 50;
    if (/[A-Z]/.test(password) && /[0-9]/.test(password)) return 100;
    return 75;
  };

  const passwordStrength = getPasswordStrength();

  return (
    <div className="auth-container">
      {/* Animated Background */}
      <div className="animated-bg">
        <span className="shape"></span>
        <span className="shape"></span>
        <span className="shape"></span>
      </div>
      
      <div className="auth-card">
        <div className="auth-header">
          <h1>Create Account</h1>
          <p>Join our community of skill sharers</p>
        </div>
        
        {error && <div className="alert alert-error">{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              placeholder="Enter your full name"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="Enter your email"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div className="password-container">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Create a password"
                minLength="6"
              />
              <button
                type="button"
                className="toggle-password"
                onClick={togglePasswordVisibility}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
            
            {/* Password strength indicator */}
            <div style={{ marginTop: '10px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#666' }}>
                <span>Password strength</span>
                <span>{password.length}/6+ characters</span>
              </div>
              <div className="skill-progress" style={{ height: '6px', marginTop: '5px' }}>
                <div 
                  className="skill-progress-bar" 
                  style={{ 
                    width: `${passwordStrength}%`,
                    background: passwordStrength < 50 ? '#ff6b6b' : 
                               passwordStrength < 75 ? '#ff9f43' : '#1dd1a1'
                  }}
                ></div>
              </div>
            </div>
          </div>
          
          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <div className="password-container">
              <input
                type={showPassword ? "text" : "password"}
                id="confirmPassword"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                placeholder="Confirm your password"
              />
              <button
                type="button"
                className="toggle-password"
                onClick={togglePasswordVisibility}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>
          
          <div className="form-group">
            <label htmlFor="location">Location (optional)</label>
            <input
              type="text"
              id="location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Where are you located?"
            />
          </div>
          
          <div className="form-group">
            <label>Skill Level</label>
            <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
              {['beginner', 'intermediate', 'advanced', 'expert'].map((level) => (
                <label key={level} style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                  <input
                    type="radio"
                    name="skillLevel"
                    value={level}
                    checked={skillLevel === level}
                    onChange={(e) => setSkillLevel(e.target.value)}
                    style={{ marginRight: '5px' }}
                  />
                  {level.charAt(0).toUpperCase() + level.slice(1)}
                </label>
              ))}
            </div>
          </div>
          
          <div className="form-group">
            <label>Interests (Select at least 3)</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '10px' }}>
              {predefinedInterests.map((interest) => (
                <span
                  key={interest}
                  className={`skill-tag ${interests.includes(interest) ? 'popular' : ''}`}
                  onClick={() => toggleInterest(interest)}
                  style={{ cursor: 'pointer' }}
                >
                  {interest}
                </span>
              ))}
            </div>
            <div style={{ marginTop: '10px', fontSize: '14px', color: '#666' }}>
              Selected: {interests.length} of 3 minimum
            </div>
          </div>
          
          <div className="form-group">
            <label style={{ display: 'flex', alignItems: 'flex-start', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={acceptTerms}
                onChange={(e) => setAcceptTerms(e.target.checked)}
                style={{ marginTop: '4px', marginRight: '10px' }}
                required
              />
              <span>
                I agree to the <Link to="/terms" className="auth-link">Terms of Service</Link> and <Link to="/privacy" className="auth-link">Privacy Policy</Link>
              </span>
            </label>
          </div>
          
          <button 
            type="submit" 
            className="btn" 
            disabled={loading || !acceptTerms || interests.length < 3}
          >
            {loading ? (
              <>
                <div className="spinner" style={{ marginRight: '10px' }}></div>
                Creating Account...
              </>
            ) : (
              'Create Account'
            )}
          </button>
        </form>
        
        <div className="auth-divider">
          <span>or sign up with</span>
        </div>
        
        <div className="social-login">
          <button className="social-btn" title="Sign up with Google">
            G
          </button>
          <button className="social-btn" title="Sign up with Facebook">
            f
          </button>
          <button className="social-btn" title="Sign up with LinkedIn">
            in
          </button>
        </div>
        
        <p style={{ textAlign: 'center', marginTop: '20px' }}>
          Already have an account? <Link to="/login" className="auth-link">Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;