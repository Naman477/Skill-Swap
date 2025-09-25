import React, { useState } from 'react';
import { motion } from 'framer-motion';

const HelpSupport = () => {
  const [activeSection, setActiveSection] = useState('faq');
  const [searchQuery, setSearchQuery] = useState('');
  const [ticketData, setTicketData] = useState({
    subject: '',
    message: '',
    priority: 'medium'
  });

  const faqs = [
    {
      question: "How do I create a skill swap request?",
      answer: "To create a skill swap request, go to the 'Swaps' section and click the '+' button. Select the skill you want to offer and the skill you want to learn, then choose a user to send the request to."
    },
    {
      question: "How long does it take to get a response to my swap request?",
      answer: "Users typically respond to swap requests within 24-48 hours. You'll receive a notification when someone accepts or declines your request."
    },
    {
      question: "Can I cancel a swap request?",
      answer: "Yes, you can cancel a swap request at any time before it's accepted by the other user. Go to the 'Swaps' section, find your pending request, and click the 'Cancel' button."
    },
    {
      question: "How do I update my profile information?",
      answer: "You can update your profile by going to 'My Profile' and clicking the 'Edit' button. You can update your skills, availability, location, and other personal information."
    },
    {
      question: "What should I do if I'm having trouble logging in?",
      answer: "If you're having trouble logging in, try resetting your password using the 'Forgot Password' link on the login page. If you continue to experience issues, contact our support team."
    },
    {
      question: "How do I report inappropriate behavior?",
      answer: "If you encounter inappropriate behavior, you can report it by going to the user's profile and clicking the 'Report User' button. Our moderation team will review the report and take appropriate action."
    }
  ];

  const guides = [
    {
      title: "Getting Started with Skill Swap",
      description: "Learn the basics of using Skill Swap to exchange skills with other users.",
      link: "#"
    },
    {
      title: "Creating the Perfect Profile",
      description: "Tips for creating a profile that attracts other users for skill exchanges.",
      link: "#"
    },
    {
      title: "Maximizing Your Learning Experience",
      description: "Best practices for getting the most out of your skill swap sessions.",
      link: "#"
    },
    {
      title: "Safety Guidelines",
      description: "Important safety tips for meeting other users in person.",
      link: "#"
    }
  ];

  const handleTicketChange = (e) => {
    const { name, value } = e.target;
    setTicketData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmitTicket = (e) => {
    e.preventDefault();
    // In a real app, you would send this data to your backend
    console.log('Support ticket submitted:', ticketData);
    alert('Support ticket submitted successfully! We will get back to you soon.');
    setTicketData({ subject: '', message: '', priority: 'medium' });
  };

  const filteredFaqs = faqs.filter(faq => 
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="help-support-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="page-title">Help & Support</h1>
        
        <div className="help-support-content">
          {/* Search Bar */}
          <div className="search-container">
            <input
              type="text"
              placeholder="Search help articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
            <button className="search-button">🔍</button>
          </div>
          
          {/* Navigation Tabs */}
          <div className="help-tabs">
            <button
              className={`tab-button ${activeSection === 'faq' ? 'active' : ''}`}
              onClick={() => setActiveSection('faq')}
            >
              FAQ
            </button>
            <button
              className={`tab-button ${activeSection === 'guides' ? 'active' : ''}`}
              onClick={() => setActiveSection('guides')}
            >
              Guides
            </button>
            <button
              className={`tab-button ${activeSection === 'contact' ? 'active' : ''}`}
              onClick={() => setActiveSection('contact')}
            >
              Contact Support
            </button>
          </div>
          
          {/* Content Sections */}
          {activeSection === 'faq' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="faq-section"
            >
              <h2>Frequently Asked Questions</h2>
              {filteredFaqs.length > 0 ? (
                <div className="faq-list">
                  {filteredFaqs.map((faq, index) => (
                    <div key={index} className="faq-item">
                      <h3 className="faq-question">{faq.question}</h3>
                      <p className="faq-answer">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="no-results">No FAQs found matching your search.</p>
              )}
            </motion.div>
          )}
          
          {activeSection === 'guides' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="guides-section"
            >
              <h2>User Guides</h2>
              <div className="guides-grid">
                {guides.map((guide, index) => (
                  <div key={index} className="guide-card">
                    <h3>{guide.title}</h3>
                    <p>{guide.description}</p>
                    <button className="btn btn-secondary">Read Guide</button>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
          
          {activeSection === 'contact' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="contact-section"
            >
              <h2>Contact Support</h2>
              <form onSubmit={handleSubmitTicket} className="support-form">
                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={ticketData.subject}
                    onChange={handleTicketChange}
                    required
                    className="form-input"
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="priority">Priority</label>
                  <select
                    id="priority"
                    name="priority"
                    value={ticketData.priority}
                    onChange={handleTicketChange}
                    className="form-input"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="urgent">Urgent</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={ticketData.message}
                    onChange={handleTicketChange}
                    required
                    rows="6"
                    className="form-input"
                  ></textarea>
                </div>
                
                <button type="submit" className="btn btn-primary">
                  Submit Ticket
                </button>
              </form>
              
              <div className="contact-info">
                <h3>Other Ways to Get Help</h3>
                <div className="contact-methods">
                  <div className="contact-method">
                    <h4>Email Support</h4>
                    <p>support@skillswap.com</p>
                  </div>
                  <div className="contact-method">
                    <h4>Community Forum</h4>
                    <p>Join our community discussions</p>
                  </div>
                  <div className="contact-method">
                    <h4>Twitter</h4>
                    <p>@SkillSwapSupport</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default HelpSupport;