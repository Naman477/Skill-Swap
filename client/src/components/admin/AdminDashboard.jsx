import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import LoadingSpinner from '../LoadingSpinner';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  // Mock stats data
  const mockStats = {
    totalUsers: 12400,
    activeSwaps: 3420,
    completedSwaps: 8760,
    newUsersThisMonth: 1240,
    userRetention: 87,
    avgRating: 4.6
  };

  // Mock users data
  const mockUsers = [
    { id: 1, name: 'Alex Johnson', email: 'alex@example.com', role: 'user', status: 'active', joinDate: '2023-01-15' },
    { id: 2, name: 'Sarah Williams', email: 'sarah@example.com', role: 'user', status: 'active', joinDate: '2023-02-20' },
    { id: 3, name: 'Michael Chen', email: 'michael@example.com', role: 'admin', status: 'active', joinDate: '2022-11-05' },
    { id: 4, name: 'Emma Rodriguez', email: 'emma@example.com', role: 'user', status: 'banned', joinDate: '2023-03-10' },
    { id: 5, name: 'David Kim', email: 'david@example.com', role: 'user', status: 'active', joinDate: '2023-04-18' }
  ];

  useEffect(() => {
    // Simulate API calls
    setTimeout(() => {
      setStats(mockStats);
      setUsers(mockUsers);
      setLoading(false);
    }, 1000);
  }, []);

  const handleUserAction = (userId, action) => {
    // Simulate API call
    console.log(`Performing ${action} on user ${userId}`);
    // In a real app, you would make an API call here
  };

  if (loading) {
    return <LoadingSpinner message="Loading dashboard..." />;
  }

  return (
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1>Admin Dashboard</h1>
        <p>Manage users, monitor activity, and view platform statistics.</p>

        <div style={{ display: 'flex', borderBottom: '1px solid #eee', marginBottom: '30px' }}>
          {['overview', 'users', 'reports'].map((tab) => (
            <motion.button
              key={tab}
              className={`btn ${activeTab === tab ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setActiveTab(tab)}
              style={{ 
                marginRight: '10px',
                borderRadius: '20px 20px 0 0',
                borderBottom: 'none'
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </motion.button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="stats-grid" style={{ marginBottom: '30px' }}>
              <motion.div 
                className="stat-card"
                whileHover={{ y: -10 }}
              >
                <div className="stat-icon">👥</div>
                <div className="stat-number">{stats.totalUsers.toLocaleString()}</div>
                <div className="stat-label">Total Users</div>
              </motion.div>
              
              <motion.div 
                className="stat-card"
                whileHover={{ y: -10 }}
              >
                <div className="stat-icon">🔄</div>
                <div className="stat-number">{stats.activeSwaps.toLocaleString()}</div>
                <div className="stat-label">Active Swaps</div>
              </motion.div>
              
              <motion.div 
                className="stat-card"
                whileHover={{ y: -10 }}
              >
                <div className="stat-icon">✅</div>
                <div className="stat-number">{stats.completedSwaps.toLocaleString()}</div>
                <div className="stat-label">Completed Swaps</div>
              </motion.div>
              
              <motion.div 
                className="stat-card"
                whileHover={{ y: -10 }}
              >
                <div className="stat-icon">⭐</div>
                <div className="stat-number">{stats.avgRating}</div>
                <div className="stat-label">Average Rating</div>
              </motion.div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
              <motion.div 
                className="card"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <h3>New Users This Month</h3>
                <div style={{ fontSize: '3rem', fontWeight: 'bold', color: '#667eea', textAlign: 'center', margin: '20px 0' }}>
                  {stats.newUsersThisMonth.toLocaleString()}
                </div>
                <div style={{ height: '200px', backgroundColor: '#f8f9fa', borderRadius: '10px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-around', padding: '10px' }}>
                  {[65, 70, 75, 80, 85, 90, 95, 100, 95, 90, 85, 80].map((height, index) => (
                    <motion.div
                      key={index}
                      style={{ 
                        width: '20px', 
                        height: `${height}%`, 
                        backgroundColor: '#667eea',
                        borderRadius: '4px 4px 0 0'
                      }}
                      initial={{ height: 0 }}
                      animate={{ height: `${height}%` }}
                      transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                    />
                  ))}
                </div>
              </motion.div>

              <motion.div 
                className="card"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                <h3>User Retention</h3>
                <div style={{ textAlign: 'center', margin: '20px 0' }}>
                  <div style={{ position: 'relative', width: '200px', height: '200px', margin: '0 auto' }}>
                    <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%' }}>
                      <circle
                        cx="50"
                        cy="50"
                        r="45"
                        fill="none"
                        stroke="#e9ecef"
                        strokeWidth="8"
                      />
                      <motion.circle
                        cx="50"
                        cy="50"
                        r="45"
                        fill="none"
                        stroke="#667eea"
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray="283"
                        initial={{ strokeDashoffset: 283 }}
                        animate={{ strokeDashoffset: 283 - (283 * stats.userRetention) / 100 }}
                        transition={{ duration: 2, delay: 0.5 }}
                        transform="rotate(-90 50 50)"
                      />
                    </svg>
                    <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', fontSize: '2rem', fontWeight: 'bold' }}>
                      {stats.userRetention}%
                    </div>
                  </div>
                  <p style={{ marginTop: '20px', color: '#666' }}>of users return monthly</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}

        {activeTab === 'users' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h3>User Management</h3>
                <div>
                  <input
                    type="text"
                    placeholder="Search users..."
                    style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc', marginRight: '10px' }}
                  />
                  <motion.button
                    className="btn"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Add User
                  </motion.button>
                </div>
              </div>
              
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ borderBottom: '2px solid #eee' }}>
                      <th style={{ textAlign: 'left', padding: '12px' }}>User</th>
                      <th style={{ textAlign: 'left', padding: '12px' }}>Email</th>
                      <th style={{ textAlign: 'left', padding: '12px' }}>Role</th>
                      <th style={{ textAlign: 'left', padding: '12px' }}>Status</th>
                      <th style={{ textAlign: 'left', padding: '12px' }}>Join Date</th>
                      <th style={{ textAlign: 'left', padding: '12px' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user, index) => (
                      <motion.tr
                        key={user.id}
                        style={{ borderBottom: '1px solid #eee' }}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <td style={{ padding: '12px' }}>
                          <div style={{ display: 'flex', alignItems: 'center' }}>
                            <div className="user-avatar" style={{
                              width: '30px',
                              height: '30px',
                              borderRadius: '50%',
                              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              color: 'white',
                              fontWeight: 'bold',
                              fontSize: '12px',
                              marginRight: '10px'
                            }}>
                              {user.name.charAt(0)}
                            </div>
                            {user.name}
                          </div>
                        </td>
                        <td style={{ padding: '12px' }}>{user.email}</td>
                        <td style={{ padding: '12px' }}>
                          <span className={`badge ${user.role === 'admin' ? 'badge-warning' : 'badge-primary'}`}>
                            {user.role}
                          </span>
                        </td>
                        <td style={{ padding: '12px' }}>
                          <span className={`badge ${user.status === 'active' ? 'badge-success' : 'badge-danger'}`}>
                            {user.status}
                          </span>
                        </td>
                        <td style={{ padding: '12px' }}>{user.joinDate}</td>
                        <td style={{ padding: '12px' }}>
                          <div style={{ display: 'flex', gap: '5px' }}>
                            <motion.button
                              className="btn btn-small btn-secondary"
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => handleUserAction(user.id, 'edit')}
                            >
                              Edit
                            </motion.button>
                            {user.status === 'active' ? (
                              <motion.button
                                className="btn btn-small btn-danger"
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => handleUserAction(user.id, 'ban')}
                              >
                                Ban
                              </motion.button>
                            ) : (
                              <motion.button
                                className="btn btn-small btn-success"
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => handleUserAction(user.id, 'unban')}
                              >
                                Unban
                              </motion.button>
                            )}
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'reports' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="card">
              <h3>Platform Reports</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginTop: '20px' }}>
                {[
                  { title: 'User Activity', value: '87%', change: '+12%', icon: '📈' },
                  { title: 'Swap Completion', value: '92%', change: '+5%', icon: '✅' },
                  { title: 'User Satisfaction', value: '4.6/5', change: '+0.2', icon: '⭐' },
                  { title: 'Platform Uptime', value: '99.9%', change: '0%', icon: '⏱️' }
                ].map((report, index) => (
                  <motion.div
                    key={index}
                    className="interactive-card"
                    whileHover={{ y: -5 }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <div style={{ fontSize: '2rem', marginBottom: '10px' }}>{report.icon}</div>
                        <h4 style={{ margin: '0 0 10px 0' }}>{report.title}</h4>
                        <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#667eea' }}>{report.value}</div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ color: '#28a745', fontWeight: 'bold' }}>{report.change}</div>
                        <div style={{ fontSize: '0.9rem', color: '#666' }}>from last month</div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default AdminDashboard;