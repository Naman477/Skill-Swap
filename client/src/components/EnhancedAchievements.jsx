import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import LoadingSpinner from './LoadingSpinner';

const EnhancedAchievements = () => {
  const [achievements, setAchievements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('all');

  // Mock achievements data
  const mockAchievements = [
    {
      id: 1,
      title: 'First Swap',
      description: 'Complete your first skill swap',
      category: 'swaps',
      earned: true,
      dateEarned: '2023-01-15',
      icon: '🎉',
      progress: 100
    },
    {
      id: 2,
      title: 'Skill Master',
      description: 'Complete 10 skill swaps',
      category: 'swaps',
      earned: true,
      dateEarned: '2023-02-20',
      icon: '🏆',
      progress: 100
    },
    {
      id: 3,
      title: 'Community Builder',
      description: 'Refer 5 friends to Skill Swap',
      category: 'community',
      earned: false,
      dateEarned: null,
      icon: '👥',
      progress: 60
    },
    {
      id: 4,
      title: 'Knowledge Sharer',
      description: 'Teach a skill for 10 hours total',
      category: 'teaching',
      earned: false,
      dateEarned: null,
      icon: '📚',
      progress: 50
    },
    {
      id: 5,
      title: 'Lifelong Learner',
      description: 'Learn 5 new skills',
      category: 'learning',
      earned: true,
      dateEarned: '2023-03-10',
      icon: '🧠',
      progress: 100
    },
    {
      id: 6,
      title: 'Top Rated',
      description: 'Receive 5 five-star ratings',
      category: 'rating',
      earned: false,
      dateEarned: null,
      icon: '⭐',
      progress: 80
    }
  ];

  const categories = [
    { id: 'all', name: 'All Achievements' },
    { id: 'swaps', name: 'Swaps' },
    { id: 'learning', name: 'Learning' },
    { id: 'teaching', name: 'Teaching' },
    { id: 'community', name: 'Community' },
    { id: 'rating', name: 'Rating' }
  ];

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setAchievements(mockAchievements);
      setLoading(false);
    }, 800);
  }, []);

  const filteredAchievements = activeCategory === 'all' 
    ? achievements 
    : achievements.filter(achievement => achievement.category === activeCategory);

  const earnedCount = achievements.filter(a => a.earned).length;
  const totalCount = achievements.length;

  if (loading) {
    return <LoadingSpinner message="Loading achievements..." />;
  }

  return (
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1>Achievements</h1>
        <p>Earn badges and track your progress as you develop new skills and help others.</p>
        
        <motion.div 
          className="card"
          style={{ marginBottom: '30px' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div style={{ textAlign: 'center', padding: '30px' }}>
            <div style={{ fontSize: '4rem', marginBottom: '20px' }}>🏅</div>
            <h2 style={{ margin: '0 0 15px 0' }}>Achievement Progress</h2>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#667eea', margin: '0 0 20px 0' }}>
              {earnedCount} of {totalCount} Earned
            </div>
            <div style={{ 
              height: '12px', 
              backgroundColor: '#e9ecef', 
              borderRadius: '6px', 
              overflow: 'hidden',
              maxWidth: '400px',
              margin: '0 auto'
            }}>
              <motion.div 
                style={{ 
                  height: '100%', 
                  backgroundColor: '#667eea',
                  borderRadius: '6px'
                }}
                initial={{ width: 0 }}
                animate={{ width: `${(earnedCount / totalCount) * 100}%` }}
                transition={{ duration: 1, delay: 0.5 }}
              />
            </div>
          </div>
        </motion.div>

        <div style={{ marginBottom: '30px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '20px' }}>
            {categories.map((category) => (
              <motion.button
                key={category.id}
                className={`btn ${activeCategory === category.id ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setActiveCategory(category.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{ 
                  padding: '8px 16px',
                  borderRadius: '20px',
                  border: 'none',
                  cursor: 'pointer'
                }}
              >
                {category.name}
              </motion.button>
            ))}
          </div>
        </div>

        <div className="achievements-grid" style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', 
          gap: '25px' 
        }}>
          {filteredAchievements.map((achievement, index) => (
            <motion.div
              key={achievement.id}
              className="interactive-card"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              whileHover={{ y: -10 }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                <div style={{ 
                  width: '60px', 
                  height: '60px', 
                  borderRadius: '50%', 
                  background: achievement.earned 
                    ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' 
                    : '#e9ecef',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '24px'
                }}>
                  {achievement.icon}
                </div>
                {achievement.earned && (
                  <motion.span 
                    className="badge badge-success"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
                  >
                    Earned
                  </motion.span>
                )}
              </div>
              
              <h3 style={{ margin: '0 0 10px 0' }}>{achievement.title}</h3>
              <p style={{ color: '#666', marginBottom: '20px' }}>{achievement.description}</p>
              
              <div style={{ marginBottom: '15px' }}>
                <div style={{ 
                  height: '8px', 
                  backgroundColor: '#e9ecef', 
                  borderRadius: '4px', 
                  overflow: 'hidden',
                  marginBottom: '5px'
                }}>
                  <motion.div 
                    style={{ 
                      height: '100%', 
                      backgroundColor: achievement.earned ? '#28a745' : '#667eea',
                      borderRadius: '4px'
                    }}
                    initial={{ width: 0 }}
                    animate={{ width: `${achievement.progress}%` }}
                    transition={{ duration: 1, delay: 0.7 }}
                  />
                </div>
                <div style={{ fontSize: '14px', color: '#666' }}>
                  {achievement.progress}% complete
                </div>
              </div>
              
              {achievement.earned ? (
                <div style={{ fontSize: '14px', color: '#28a745' }}>
                  Earned on {new Date(achievement.dateEarned).toLocaleDateString()}
                </div>
              ) : (
                <motion.button
                  className="btn btn-secondary"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  style={{ width: '100%' }}
                >
                  View Progress
                </motion.button>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default EnhancedAchievements;