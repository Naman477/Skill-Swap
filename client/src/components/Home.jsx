import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { getUsers, searchUsersBySkill } from '../utils/api';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { staggeredFadeIn, floatingAnimation, pulseAnimation } from '../utils/animations';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    availability: 'all',
    skillLevel: 'all',
    location: ''
  });
  const [showFilters, setShowFilters] = useState(false);
  const token = localStorage.getItem('accessToken');
  const heroRef = useRef(null);
  const statsRef = useRef(null);
  const featuresRef = useRef(null);
  const shapeRefs = useRef([]);

  // Mock stats data
  const stats = [
    { number: '10K+', label: 'Active Users', icon: '👥' },
    { number: '50K+', label: 'Skills Shared', icon: '🔄' },
    { number: '95%', label: 'Success Rate', icon: '⭐' },
    { number: '24/7', label: 'Support', icon: '💬' }
  ];

  // Mock testimonials
  const testimonials = [
    {
      content: "Skill Swap helped me learn web development from a colleague in exchange for teaching them photography. It's been an amazing experience!",
      author: "Sarah Johnson",
      role: "Marketing Manager"
    },
    {
      content: "I've connected with over 20 people through Skill Swap. The platform makes it so easy to find people who complement your skills.",
      author: "Michael Chen",
      role: "Software Engineer"
    },
    {
      content: "As a teacher, I've found students who help me with technology in exchange for tutoring in languages. It's a win-win for everyone!",
      author: "Emma Rodriguez",
      role: "Language Teacher"
    }
  ];

  // Mock skill recommendations
  const recommendedSkills = [
    'JavaScript', 'Python', 'Photography', 'Cooking', 'UI/UX Design', 
    'Digital Marketing', 'Yoga', 'Music', 'Language Learning', 'Fitness Training'
  ];

  useEffect(() => {
    fetchUsers();
    
    // GSAP animations
    if (heroRef.current) {
      gsap.from(heroRef.current, {
        duration: 1,
        y: 50,
        opacity: 0,
        ease: "power3.out"
      });
    }
    
    // Animate background shapes
    shapeRefs.current.forEach((shape, index) => {
      if (shape) {
        floatingAnimation(shape, 10 + index * 5, 15 + index * 5);
      }
    });
    
    // Initialize common animations
    setTimeout(() => {
      const statCards = document.querySelectorAll('.stat-card');
      if (statCards.length > 0) {
        staggeredFadeIn(statCards, 0.2);
      }
      
      const featureCards = document.querySelectorAll('.feature-card');
      if (featureCards.length > 0) {
        staggeredFadeIn(featureCards, 0.3);
      }
      
      // Animate popular skill tags
      const popularTags = document.querySelectorAll('.skill-tag.popular');
      if (popularTags.length > 0) {
        popularTags.forEach(tag => {
          pulseAnimation(tag, 1.1, 2);
        });
      }
    }, 500);
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await getUsers();
      setUsers(response.data);
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) {
      fetchUsers();
      return;
    }
    
    try {
      setLoading(true);
      const response = await searchUsersBySkill(searchTerm);
      setUsers(response.data);
    } catch (error) {
      console.error('Error searching users:', error);
    } finally {
      setLoading(false);
    }
  };

  // Function to calculate skill match percentage (mock implementation)
  const calculateMatch = (user) => {
    // In a real app, this would be based on user's skills vs searched skills
    return Math.floor(Math.random() * 40) + 60; // Random between 60-100%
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

  // Function to filter users based on filters
  const filterUsers = (users) => {
    return users.filter(user => {
      // Availability filter
      if (filters.availability !== 'all' && user.availability !== filters.availability) {
        return false;
      }
      
      // Location filter
      if (filters.location && user.location && 
          !user.location.toLowerCase().includes(filters.location.toLowerCase())) {
        return false;
      }
      
      return true;
    });
  };

  // Apply filters to users
  const filteredUsers = filterUsers(users);

  if (!token) {
    return (
      <div className="container">
        {/* Animated Background */}
        <div className="animated-bg">
          <span 
            ref={el => shapeRefs.current[0] = el}
            className="shape"
          ></span>
          <span 
            ref={el => shapeRefs.current[1] = el}
            className="shape"
          ></span>
          <span 
            ref={el => shapeRefs.current[2] = el}
            className="shape"
          ></span>
        </div>
        
        <motion.div 
          ref={heroRef}
          className="hero-section"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Exchange Skills, Expand Your Horizons
          </motion.h1>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            Skill Swap connects people who want to learn from each other. 
            Share your expertise and gain new skills without spending a dime.
          </motion.p>
          <motion.div 
            className="hero-buttons"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <Link to="/register" className="btn-primary">
              Get Started
            </Link>
            <Link to="/login" className="btn-secondary-outline">
              Sign In
            </Link>
          </motion.div>
        </motion.div>
        
        {/* Stats Section */}
        <div ref={statsRef} className="stats-grid">
          {stats.map((stat, index) => (
            <motion.div 
              key={index} 
              className="stat-card"
              whileHover={{ y: -10, boxShadow: "0 15px 30px rgba(0, 0, 0, 0.2)" }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="stat-icon">{stat.icon}</div>
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </motion.div>
          ))}
        </div>
        
        {/* Recommended Skills */}
        <motion.div 
          className="card" 
          style={{ marginTop: '40px' }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2>Popular Skills to Learn</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '20px' }}>
            {recommendedSkills.map((skill, index) => (
              <motion.span 
                key={index} 
                className="skill-tag"
                style={{ cursor: 'pointer' }}
                onClick={() => {
                  setSearchTerm(skill);
                  document.getElementById('search-input').value = skill;
                }}
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
        
        <motion.div 
          ref={featuresRef}
          className="features-section"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2>How Skill Swap Works</h2>
          <div className="features-grid">
            <motion.div 
              className="feature-card"
              whileHover={{ y: -10 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="feature-icon">📋</div>
              <h3>List Your Skills</h3>
              <p>Create a profile showcasing the skills you're willing to share with others in the community.</p>
            </motion.div>
            
            <motion.div 
              className="feature-card"
              whileHover={{ y: -10 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="feature-icon">🔍</div>
              <h3>Find Skill Matches</h3>
              <p>Search for people who offer the skills you want to learn and have what you can teach.</p>
            </motion.div>
            
            <motion.div 
              className="feature-card"
              whileHover={{ y: -10 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="feature-icon">🔄</div>
              <h3>Swap Skills</h3>
              <p>Connect with matches and arrange skill exchange sessions at mutually convenient times.</p>
            </motion.div>
          </div>
        </motion.div>
        
        {/* Testimonials Section */}
        <motion.div 
          className="testimonials-section"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2>What Our Users Say</h2>
          {testimonials.map((testimonial, index) => (
            <motion.div 
              key={index} 
              className="testimonial-card"
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <div className="testimonial-content">
                "{testimonial.content}"
              </div>
              <div className="testimonial-author">
                <div className="author-avatar">
                  {testimonial.author.charAt(0)}
                </div>
                <div className="author-info">
                  <h4>{testimonial.author}</h4>
                  <p>{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    );
  }

  return (
    <div className="container">
      <motion.div 
        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div>
          <h1>Find Skill Swap Partners</h1>
          <p>Discover people in the community who can help you learn new skills</p>
        </div>
        <motion.button 
          className="btn"
          onClick={() => setShowFilters(!showFilters)}
          style={{ display: 'flex', alignItems: 'center', gap: '5px' }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {showFilters ? 'Hide Filters' : 'Show Filters'} ⚙️
        </motion.button>
      </motion.div>
      
      <motion.form 
        onSubmit={handleSearch} 
        className="search-form"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <div className="form-group">
          <input
            id="search-input"
            type="text"
            placeholder="Search by skill (e.g. Photography, JavaScript, Cooking)"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <motion.button 
            type="submit" 
            className="btn"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Search
          </motion.button>
        </div>
      </motion.form>
      
      {/* Filters */}
      {showFilters && (
        <motion.div 
          className="card" 
          style={{ marginBottom: '20px' }}
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
        >
          <h3>Filters</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', marginTop: '15px' }}>
            <div>
              <label htmlFor="availability">Availability</label>
              <select
                id="availability"
                value={filters.availability}
                onChange={(e) => setFilters({...filters, availability: e.target.value})}
                style={{ width: '100%', padding: '10px', marginTop: '5px' }}
              >
                <option value="all">All</option>
                <option value="weekdays">Weekdays</option>
                <option value="weekends">Weekends</option>
                <option value="evenings">Evenings</option>
                <option value="anytime">Anytime</option>
              </select>
            </div>
            
            <div>
              <label htmlFor="location">Location</label>
              <input
                id="location"
                type="text"
                placeholder="Filter by location"
                value={filters.location}
                onChange={(e) => setFilters({...filters, location: e.target.value})}
                style={{ width: '100%', padding: '10px', marginTop: '5px' }}
              />
            </div>
          </div>
        </motion.div>
      )}
      
      {loading ? (
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading users...</p>
        </div>
      ) : (
        <motion.div 
          className="users-grid"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {filteredUsers.map((user, index) => (
            <motion.div 
              key={user._id} 
              className="interactive-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5, boxShadow: "0 15px 30px rgba(0, 0, 0, 0.15)" }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <div className="user-avatar" style={{ 
                    width: '50px', 
                    height: '50px', 
                    borderRadius: '50%', 
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontWeight: 'bold',
                    fontSize: '18px'
                  }}>
                    {getUserInitials(user.name)}
                  </div>
                  <div>
                    <h3 style={{ margin: '0 0 5px 0' }}>{user.name}</h3>
                    {user.location && <p style={{ margin: '0', color: '#666', fontSize: '14px' }}>📍 {user.location}</p>}
                  </div>
                </div>
                <span className={`badge ${user.role === 'admin' ? 'badge-warning' : 'badge-primary'}`}>
                  {user.role === 'admin' ? 'Admin' : 'Member'}
                </span>
              </div>
              
              <div className="skill-match-meter">
                <span className="match-percentage">{calculateMatch(user)}% Match</span>
                <div className="match-bar-container">
                  <motion.div 
                    className="match-bar" 
                    style={{ width: `${calculateMatch(user)}%` }}
                    initial={{ width: 0 }}
                    animate={{ width: `${calculateMatch(user)}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                  ></motion.div>
                </div>
              </div>
              
              <div className="skills-section">
                <h4>Skills Offered:</h4>
                <div>
                  {user.skillsOffered && user.skillsOffered.slice(0, 4).map((skill, index) => (
                    <motion.span 
                      key={index} 
                      className={`skill-tag ${isPopularSkill(skill) ? 'popular' : ''} ${isNewSkill(skill) ? 'new' : ''}`}
                      whileHover={{ scale: 1.1 }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                  {user.skillsOffered && user.skillsOffered.length > 4 && (
                    <span className="skill-tag" style={{ background: '#6c757d' }}>
                      +{user.skillsOffered.length - 4} more
                    </span>
                  )}
                </div>
              </div>
              
              <div className="skills-section">
                <h4>Skills Wanted:</h4>
                <div>
                  {user.skillsWanted && user.skillsWanted.slice(0, 4).map((skill, index) => (
                    <motion.span 
                      key={index} 
                      className={`skill-tag ${isPopularSkill(skill) ? 'popular' : ''} ${isNewSkill(skill) ? 'new' : ''}`}
                      whileHover={{ scale: 1.1 }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                  {user.skillsWanted && user.skillsWanted.length > 4 && (
                    <span className="skill-tag" style={{ background: '#6c757d' }}>
                      +{user.skillsWanted.length - 4} more
                    </span>
                  )}
                </div>
              </div>
              
              <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ fontSize: '14px', color: '#666' }}>
                  Available: {user.availability}
                </div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link to={`/user/${user._id}`} className="btn" style={{ padding: '8px 16px' }}>
                    View Profile
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}
      
      {/* Floating Action Button */}
      <motion.button 
        className="fab"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
      >
        +
      </motion.button>
    </div>
  );
};

export default Home;