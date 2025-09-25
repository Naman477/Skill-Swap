import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Messages = () => {
  const [conversations, setConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [message, setMessage] = useState('');

  // Mock data for conversations
  const mockConversations = [
    {
      id: 1,
      user: {
        name: 'Alex Johnson',
        avatar: 'AJ'
      },
      lastMessage: 'Hey, are we still on for the JavaScript session tomorrow?',
      timestamp: '2 hours ago',
      unread: 2
    },
    {
      id: 2,
      user: {
        name: 'Maria Garcia',
        avatar: 'MG'
      },
      lastMessage: 'Thanks for the photography tips! They really helped.',
      timestamp: '1 day ago',
      unread: 0
    },
    {
      id: 3,
      user: {
        name: 'David Chen',
        avatar: 'DC'
      },
      lastMessage: 'I\'ve updated the Python project files. Check them out!',
      timestamp: '3 days ago',
      unread: 0
    }
  ];

  // Mock messages for selected conversation
  const mockMessages = [
    {
      id: 1,
      sender: 'Alex Johnson',
      content: 'Hi there! I saw your profile and I\'m interested in learning photography.',
      timestamp: '2023-05-15 10:30',
      isOwn: false
    },
    {
      id: 2,
      sender: 'You',
      content: 'Hello Alex! I\'d be happy to help. What level are you at with photography?',
      timestamp: '2023-05-15 10:35',
      isOwn: true
    },
    {
      id: 3,
      sender: 'Alex Johnson',
      content: 'I\'m a complete beginner. I just got my first DSLR camera last month.',
      timestamp: '2023-05-15 10:40',
      isOwn: false
    },
    {
      id: 4,
      sender: 'You',
      content: 'Great! I can help you with the basics. Would you like to schedule a session?',
      timestamp: '2023-05-15 10:42',
      isOwn: true
    },
    {
      id: 5,
      sender: 'Alex Johnson',
      content: 'Yes, that would be perfect! How about tomorrow at 3 PM?',
      timestamp: '2023-05-15 10:45',
      isOwn: false
    }
  ];

  useEffect(() => {
    setConversations(mockConversations);
    setSelectedConversation(mockConversations[0]);
  }, []);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (message.trim()) {
      // In a real app, this would send the message to the server
      console.log('Sending message:', message);
      setMessage('');
    }
  };

  return (
    <div className="container">
      <h1>Messages</h1>
      
      <div style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
        {/* Conversations List */}
        <div style={{ width: '300px' }}>
          <div className="card" style={{ padding: '0' }}>
            <div style={{ padding: '20px', borderBottom: '1px solid #e1e5e9' }}>
              <h2>Conversations</h2>
            </div>
            
            <div style={{ maxHeight: '600px', overflowY: 'auto' }}>
              {conversations.map(conversation => (
                <div 
                  key={conversation.id}
                  className="interactive-card"
                  style={{ 
                    margin: '0', 
                    borderRadius: '0', 
                    border: selectedConversation?.id === conversation.id ? '2px solid #667eea' : 'none',
                    cursor: 'pointer'
                  }}
                  onClick={() => setSelectedConversation(conversation)}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <div style={{ 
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
                      {conversation.user.avatar}
                    </div>
                    
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <h3 style={{ margin: '0 0 5px 0', fontSize: '16px' }}>{conversation.user.name}</h3>
                        <span style={{ fontSize: '12px', color: '#666' }}>{conversation.timestamp}</span>
                      </div>
                      <p style={{ margin: '0', fontSize: '14px', color: '#666', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {conversation.lastMessage}
                      </p>
                    </div>
                    
                    {conversation.unread > 0 && (
                      <div style={{ 
                        background: '#ff6b6b', 
                        color: 'white', 
                        borderRadius: '50%', 
                        width: '24px', 
                        height: '24px', 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center', 
                        fontSize: '12px' 
                      }}>
                        {conversation.unread}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Message Window */}
        <div style={{ flex: 1 }}>
          {selectedConversation ? (
            <div className="card" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '15px', 
                padding: '20px', 
                borderBottom: '1px solid #e1e5e9',
                marginBottom: '20px'
              }}>
                <div style={{ 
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
                  {selectedConversation.user.avatar}
                </div>
                <div>
                  <h2 style={{ margin: '0 0 5px 0' }}>{selectedConversation.user.name}</h2>
                  <p style={{ margin: '0', color: '#666', fontSize: '14px' }}>Online</p>
                </div>
              </div>
              
              <div style={{ flex: 1, overflowY: 'auto', padding: '0 20px' }}>
                {mockMessages.map(msg => (
                  <div 
                    key={msg.id} 
                    style={{ 
                      display: 'flex', 
                      justifyContent: msg.isOwn ? 'flex-end' : 'flex-start',
                      marginBottom: '20px'
                    }}
                  >
                    <div 
                      style={{ 
                        maxWidth: '70%', 
                        padding: '15px', 
                        borderRadius: '12px',
                        background: msg.isOwn ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#f1f3f5',
                        color: msg.isOwn ? 'white' : '#333'
                      }}
                    >
                      <p style={{ margin: '0 0 10px 0' }}>{msg.content}</p>
                      <div style={{ 
                        textAlign: 'right', 
                        fontSize: '12px', 
                        opacity: '0.8' 
                      }}>
                        {msg.timestamp}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <form onSubmit={handleSendMessage} style={{ marginTop: '20px' }}>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Type your message..."
                    style={{ 
                      flex: 1, 
                      padding: '12px', 
                      borderRadius: '20px', 
                      border: '1px solid #e1e5e9' 
                    }}
                  />
                  <button type="submit" className="btn" style={{ borderRadius: '20px' }}>
                    Send
                  </button>
                </div>
              </form>
            </div>
          ) : (
            <div className="card" style={{ textAlign: 'center', padding: '60px 20px' }}>
              <h2>Select a conversation</h2>
              <p>Choose a conversation from the list to start messaging</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Messages;