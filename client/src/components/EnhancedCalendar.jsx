import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import LoadingSpinner from './LoadingSpinner';

const EnhancedCalendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showEventModal, setShowEventModal] = useState(false);
  const [newEvent, setNewEvent] = useState({ title: '', time: '', description: '' });

  // Mock events data
  const mockEvents = [
    {
      id: 1,
      title: 'JavaScript Mentorship',
      date: new Date(2025, 8, 25, 10, 0),
      time: '10:00 AM',
      description: 'Helping Sarah with JavaScript fundamentals',
      type: 'teaching'
    },
    {
      id: 2,
      title: 'Photography Lesson',
      date: new Date(2025, 8, 25, 14, 30),
      time: '2:30 PM',
      description: 'Learning portrait photography from Michael',
      type: 'learning'
    },
    {
      id: 3,
      title: 'UI/UX Workshop',
      date: new Date(2025, 8, 27, 11, 0),
      time: '11:00 AM',
      description: 'Group workshop on design principles',
      type: 'workshop'
    },
    {
      id: 4,
      title: 'Cooking Exchange',
      date: new Date(2025, 8, 28, 18, 0),
      time: '6:00 PM',
      description: 'Italian cooking with Maria',
      type: 'exchange'
    }
  ];

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setEvents(mockEvents);
      setLoading(false);
    }, 800);
  }, []);

  const getDaysInMonth = (year, month) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (year, month) => {
    return new Date(year, month, 1).getDay();
  };

  const formatDate = (date) => {
    return date.toISOString().split('T')[0];
  };

  const isSameDay = (date1, date2) => {
    return date1.toDateString() === date2.toDateString();
  };

  const hasEvents = (date) => {
    return events.some(event => isSameDay(event.date, date));
  };

  const getEventsForDate = (date) => {
    return events.filter(event => isSameDay(event.date, date));
  };

  const navigateMonth = (direction) => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      newDate.setMonth(prev.getMonth() + direction);
      return newDate;
    });
  };

  const handleDateClick = (day) => {
    const newSelectedDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    setSelectedDate(newSelectedDate);
  };

  const handleAddEvent = () => {
    if (newEvent.title && newEvent.time) {
      const [hours, minutes] = newEvent.time.split(':').map(Number);
      const eventDate = new Date(selectedDate);
      eventDate.setHours(hours, minutes);
      
      const event = {
        id: events.length + 1,
        title: newEvent.title,
        date: eventDate,
        time: newEvent.time,
        description: newEvent.description,
        type: 'custom'
      };
      
      setEvents([...events, event]);
      setNewEvent({ title: '', time: '', description: '' });
      setShowEventModal(false);
    }
  };

  const renderCalendarDays = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const daysInMonth = getDaysInMonth(year, month);
    const firstDayOfMonth = getFirstDayOfMonth(year, month);
    
    const days = [];
    
    // Empty cells for days before the first day of the month
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(<div key={`empty-${i}`} className="calendar-day empty"></div>);
    }
    
    // Cells for each day of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const isSelected = isSameDay(date, selectedDate);
      const isToday = isSameDay(date, new Date());
      const hasEvent = hasEvents(date);
      
      days.push(
        <motion.div
          key={day}
          className={`calendar-day ${isSelected ? 'selected' : ''} ${isToday ? 'today' : ''} ${hasEvent ? 'has-event' : ''}`}
          onClick={() => handleDateClick(day)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <div className="day-number">{day}</div>
          {hasEvent && <div className="event-indicator"></div>}
        </motion.div>
      );
    }
    
    return days;
  };

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  if (loading) {
    return <LoadingSpinner message="Loading calendar..." />;
  }

  return (
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
          <h1>Calendar</h1>
          <motion.button
            className="btn"
            onClick={() => setShowEventModal(true)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Add Event
          </motion.button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px' }}>
          <motion.div 
            className="card"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <motion.button
                className="btn btn-secondary"
                onClick={() => navigateMonth(-1)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                &lt; Prev
              </motion.button>
              <h2 style={{ margin: '0' }}>
                {currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
              </h2>
              <motion.button
                className="btn btn-secondary"
                onClick={() => navigateMonth(1)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Next &gt;
              </motion.button>
            </div>

            <div className="calendar-grid">
              <div className="calendar-header">
                {dayNames.map(day => (
                  <div key={day} className="calendar-day-header">
                    {day}
                  </div>
                ))}
              </div>
              <div className="calendar-days">
                {renderCalendarDays()}
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="card"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h3>
              {selectedDate.toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </h3>
            
            <div style={{ marginTop: '20px' }}>
              {getEventsForDate(selectedDate).length > 0 ? (
                getEventsForDate(selectedDate).map((event, index) => (
                  <motion.div
                    key={event.id}
                    className="interactive-card"
                    style={{ marginBottom: '15px' }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * index }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                      <h4 style={{ margin: '0' }}>{event.title}</h4>
                      <span className={`badge ${
                        event.type === 'teaching' ? 'badge-primary' :
                        event.type === 'learning' ? 'badge-success' :
                        event.type === 'workshop' ? 'badge-warning' : 'badge-secondary'
                      }`}>
                        {event.type}
                      </span>
                    </div>
                    <p style={{ margin: '5px 0', color: '#666' }}>⏱️ {event.time}</p>
                    {event.description && (
                      <p style={{ margin: '5px 0', color: '#666' }}>{event.description}</p>
                    )}
                  </motion.div>
                ))
              ) : (
                <p style={{ textAlign: 'center', color: '#666', fontStyle: 'italic' }}>
                  No events scheduled for this day
                </p>
              )}
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Event Modal */}
      {showEventModal && (
        <motion.div 
          className="modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setShowEventModal(false)}
        >
          <motion.div 
            className="modal-content"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 style={{ marginTop: '0' }}>Add New Event</h2>
            <div className="form-group">
              <label htmlFor="event-title">Event Title</label>
              <input
                type="text"
                id="event-title"
                value={newEvent.title}
                onChange={(e) => setNewEvent({...newEvent, title: e.target.value})}
                placeholder="Enter event title"
              />
            </div>
            <div className="form-group">
              <label htmlFor="event-time">Time</label>
              <input
                type="time"
                id="event-time"
                value={newEvent.time}
                onChange={(e) => setNewEvent({...newEvent, time: e.target.value})}
              />
            </div>
            <div className="form-group">
              <label htmlFor="event-description">Description</label>
              <textarea
                id="event-description"
                value={newEvent.description}
                onChange={(e) => setNewEvent({...newEvent, description: e.target.value})}
                placeholder="Enter event description"
                rows="3"
              />
            </div>
            <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
              <motion.button
                className="btn btn-success"
                onClick={handleAddEvent}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Add Event
              </motion.button>
              <motion.button
                className="btn btn-secondary"
                onClick={() => setShowEventModal(false)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Cancel
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default EnhancedCalendar;