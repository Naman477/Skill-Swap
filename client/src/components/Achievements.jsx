import React, { useState, useEffect } from 'react';

const Achievements = () => {
  const [achievements, setAchievements] = useState([]);
  const [activeTab, setActiveTab] = useState('all');

  // Mock achievements data
  const mockAchievements = [
    {
      id: 1,
      title: 'First Skill Swap',
      description: 'Complete your first skill exchange',
      icon: '🎉',
      earned: true,
      dateEarned: '2023-05-15',
      category: 'milestone'
    },
    {
      id: 2,
      title: 'Skill Master',
      description: 'Teach 10 different skills to others',
      icon: '🎓',
      earned: true,
      dateEarned: '2023-05-10',
      category: 'teaching'
    },
    {
      id: 3,
      title: 'Community Builder',
      description: 'Refer 5 friends to Skill Swap',
      icon: '👥',
      earned: true,
      dateEarned: '2023-05-05',
      category: 'community'
    },
    {
      id: 4,
      title: 'Polyglot',
      description: 'Learn 3 new skills',
      icon: '📚',
      earned: true,
      dateEarned: '2023-04-28',
      category: 'learning'
    },
    {
      id: 5,
      title: 'Consistent Learner',
      description: 'Complete skill swaps for 30 days in a row',
      icon: '🔥',
      earned: false,
      category: 'milestone'
    },
    {
      id: 6,
      title: 'Top Instructor',
      description: 'Receive 5 five-star reviews',
      icon: '⭐',
      earned: false,
      category: 'teaching'
    },
    {
      id: 7,
      title: 'Global Citizen',
      description: 'Connect with users from 5 different countries',
      icon: '🌍',
      earned: false,
      category: 'community'
    },
    {
      id: 8,
      title: 'Knowledge Seeker',
      description: 'Complete 20 skill swaps',
      icon: '💡',
      earned: false,
      category: 'learning'
    }
  ];

  useEffect(() => {
    setAchievements(mockAchievements);
  }, []);

  // Filter achievements based on active tab
  const filteredAchievements = activeTab === 'all' 
    ? achievements 
    : achievements.filter(achievement => achievement.category === activeTab);

  // Count earned achievements
  const earnedCount = achievements.filter(a => a.earned).length;
  const totalCount = achievements.length;

  return (
    <div className="container">
      <h1>Achievements</h1>
      <p>Celebrate your learning journey and skill development</p>
      
      {/* Progress Summary */}
      <div className="card" style={{ marginBottom: '30px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2>Your Progress</h2>
            <p style={{ margin: '5px 0 0 0', color: '#666' }}>
              {earnedCount} of {totalCount} achievements earned
            </p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#667eea' }}>
              {Math.round((earnedCount / totalCount) * 100)}%
            </div>
            <div style={{ color: '#666' }}>Completion</div>
          </div>
        </div>
        
        <div className="skill-progress" style={{ marginTop: '15px' }}>
          <div 
            className="skill-progress-bar" 
            style={{ width: `${(earnedCount / totalCount) * 100}%` }}
          ></div>
        </div>
      </div>
      
      {/* Category Tabs */}
      <div style={{ 
        display: 'flex', 
        gap: '5px', 
        marginBottom: '20px', 
        borderBottom: '1px solid #e1e5e9' 
      }}>
        <button 
          className={`btn ${activeTab === 'all' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('all')}
          style={{ borderRadius: '20px 20px 0 0' }}
        >
          All Achievements
        </button>
        <button 
          className={`btn ${activeTab === 'milestone' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('milestone')}
          style={{ borderRadius: '20px 20px 0 0' }}
        >
          Milestones
        </button>
        <button 
          className={`btn ${activeTab === 'teaching' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('teaching')}
          style={{ borderRadius: '20px 20px 0 0' }}
        >
          Teaching
        </button>
        <button 
          className={`btn ${activeTab === 'learning' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('learning')}
          style={{ borderRadius: '20px 20px 0 0' }}
        >
          Learning
        </button>
        <button 
          className={`btn ${activeTab === 'community' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('community')}
          style={{ borderRadius: '20px 20px 0 0' }}
        >
          Community
        </button>
      </div>
      
      {/* Achievements Grid */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', 
        gap: '20px' 
      }}>
        {filteredAchievements.map(achievement => (
          <div 
            key={achievement.id} 
            className="card"
            style={{ 
              opacity: achievement.earned ? 1 : 0.6,
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            {!achievement.earned && (
              <div style={{ 
                position: 'absolute', 
                top: '10px', 
                right: '10px', 
                background: '#6c757d', 
                color: 'white', 
                padding: '2px 8px', 
                borderRadius: '12px', 
                fontSize: '12px' 
              }}>
                Locked
              </div>
            )}
            
            <div style={{ textAlign: 'center' }}>
              <div style={{ 
                fontSize: '48px', 
                marginBottom: '15px' 
              }}>
                {achievement.icon}
              </div>
              
              <h3 style={{ margin: '0 0 10px 0' }}>{achievement.title}</h3>
              <p style={{ 
                margin: '0 0 15px 0', 
                color: '#666', 
                minHeight: '40px' 
              }}>
                {achievement.description}
              </p>
              
              {achievement.earned ? (
                <div style={{ 
                  background: 'linear-gradient(135deg, #1dd1a1 0%, #10ac84 100%)', 
                  color: 'white', 
                  padding: '8px 15px', 
                  borderRadius: '20px', 
                  fontSize: '14px' 
                }}>
                  Earned on {achievement.dateEarned}
                </div>
              ) : (
                <div style={{ 
                  background: '#e9ecef', 
                  color: '#6c757d', 
                  padding: '8px 15px', 
                  borderRadius: '20px', 
                  fontSize: '14px' 
                }}>
                  Not yet earned
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      
      {/* Stats Section */}
      <div className="card" style={{ marginTop: '30px' }}>
        <h2>Your Skill Swap Stats</h2>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
          gap: '20px',
          marginTop: '20px'
        }}>
          <div className="stat-card">
            <div className="stat-icon">🔄</div>
            <div className="stat-number">24</div>
            <div className="stat-label">Skill Swaps</div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon">🎓</div>
            <div className="stat-number">8</div>
            <div className="stat-label">Skills Taught</div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon">📚</div>
            <div className="stat-number">12</div>
            <div className="stat-label">Skills Learned</div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon">⭐</div>
            <div className="stat-number">4.8</div>
            <div className="stat-label">Average Rating</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Achievements;